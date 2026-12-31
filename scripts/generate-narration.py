"""Generate neural narration and sentence cues for the public catalog.

Install edge-tts in a virtual environment, then run this script with Python.
The online Edge speech endpoint is unofficial and may change.
"""
import argparse
import asyncio
import difflib
import hashlib
import json
import re
import subprocess
import tempfile
import unicodedata
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "narration"
CACHE = Path(tempfile.gettempdir()) / "wannaverse-narration-cache"
VOICE = "es-EC-LuisNeural"
TICKS = 10_000_000


def words(text):
    for match in re.finditer(r"[^\W_]+", text, re.UNICODE):
        word = unicodedata.normalize("NFKD", match.group().casefold())
        yield "".join(c for c in word if not unicodedata.combining(c))


def align(segments, boundaries):
    source, owners = [], []
    for i, segment in enumerate(segments):
        tokens = list(words(segment))
        source.extend(tokens)
        owners.extend([i] * len(tokens))
    spoken, times = [], []
    for boundary in boundaries:
        tokens = list(words(boundary["text"]))
        spoken.extend(tokens)
        times.extend([boundary["offset"] / TICKS] * len(tokens))
    if not source or not spoken:
        raise ValueError("No hay marcas de palabras.")
    matcher = difflib.SequenceMatcher(None, source, spoken, autojunk=False)
    anchors = {}
    for a, b, size in matcher.get_matching_blocks():
        for j in range(size):
            anchors.setdefault(owners[a+j], times[b+j])
    if len(anchors) != len(segments):
        raise ValueError("No se pudieron alinear todas las frases.")
    cues = [round(anchors[i], 4) for i in range(len(segments))]
    cues[0] = 0
    if any(b <= a for a, b in zip(cues, cues[1:])):
        raise ValueError("Las marcas no son crecientes.")
    return cues


async def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--jobs", type=int, default=4)
    args = parser.parse_args()
    tracks = json.loads(subprocess.check_output(["node", "scripts/export-narration.cjs"], cwd=ROOT))
    OUT.mkdir(parents=True, exist_ok=True)
    CACHE.mkdir(parents=True, exist_ok=True)
    semaphore = asyncio.Semaphore(max(1, args.jobs))
    result, failed = {}, []
    manifest_path = OUT / "manifest.js"
    existing = {}
    if manifest_path.exists():
        raw = manifest_path.read_text(encoding="utf8").strip()
        prefix = "window.WannaNarrationManifest = "
        if raw.startswith(prefix):
            existing = json.loads(raw[len(prefix):].removesuffix(";"))

    async def generate(track):
        key, segments = track["key"], track["segments"]
        prior = existing.get(key)
        if prior and prior["segments"] == segments and (ROOT / prior["src"]).is_file():
            result[key] = prior
            return
        digest = hashlib.sha256(json.dumps([VOICE, segments], ensure_ascii=False).encode()).hexdigest()[:24]
        mp3, meta = OUT / (digest + ".mp3"), CACHE / (digest + ".json")
        if mp3.exists() and meta.exists():
            result[key] = json.loads(meta.read_text(encoding="utf8"))
            return
        async with semaphore:
            for attempt in range(4):
                try:
                    audio, boundaries = bytearray(), []
                    speech = edge_tts.Communicate("\n".join(segments), VOICE, boundary="WordBoundary")
                    async def receive():
                        async for chunk in speech.stream():
                            if chunk["type"] == "audio":
                                audio.extend(chunk["data"])
                            elif chunk["type"] == "WordBoundary":
                                boundaries.append(chunk)
                    await asyncio.wait_for(receive(), timeout=75)
                    if len(audio) < 1000:
                        raise ValueError("Audio vacío.")
                    cues = align(segments, boundaries)
                    entry = {"src": "assets/narration/" + mp3.name, "cues": cues, "segments": segments}
                    mp3.write_bytes(audio)
                    meta.write_text(json.dumps(entry, ensure_ascii=False), encoding="utf8")
                    result[key] = entry
                    if len(result) % 25 == 0:
                        print(f"{len(result)}/{len(tracks)}", flush=True)
                    return
                except Exception as error:
                    if attempt == 3:
                        failed.append((key, str(error)))
                    else:
                        await asyncio.sleep(2 ** attempt)

    await asyncio.gather(*(generate(track) for track in tracks))
    manifest = "window.WannaNarrationManifest = " + json.dumps(result, ensure_ascii=False, separators=(",", ":")) + ";\n"
    if not failed:
        manifest_path.write_text(manifest, encoding="utf8")
    print(f"Generados {len(result)} de {len(tracks)} audios.", flush=True)
    if failed:
        for key, error in failed:
            print(key, error)
        raise SystemExit(1)


if __name__ == "__main__":
    asyncio.run(main())
