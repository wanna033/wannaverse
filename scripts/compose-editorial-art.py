import hashlib
import json
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageEnhance, ImageOps

ROOT = Path(__file__).resolve().parent.parent
HERITAGE_SOURCES = ROOT / "assets" / "artwork" / "heritage" / "sources.json"
MUSEUM_SOURCES = ROOT / "assets" / "artwork" / "museum" / "sources.json"
ORIGINAL_DIR = ROOT / "assets" / "artwork" / "original"
OUT_DIR = ROOT / "assets" / "illustrations" / "editorial"
OUT_DIR.mkdir(parents=True, exist_ok=True)

WIDTH, HEIGHT = 1200, 675
SCENES_PER_CHAPTER = 4

BOOK_THEME_MAP = {
    "principito": ["principito_heritage", "cosmos", "fantasy", "nature"],
    "alicia": ["alicia_heritage", "fantasy", "nature", "cosmos"],
    "esopo": ["esopo_heritage", "nature", "fantasy", "human"],
    "habitos-atomicos": ["mind", "strategy", "human", "nature"],
    "monje-ferrari": ["mind", "nature", "cosmos", "human"],
    "padre-rico": ["strategy", "human", "mind", "nature"],
    "ganar-amigos": ["human", "strategy", "mind", "fantasy"],
    "hombre-sentido": ["mind", "cosmos", "human", "nature"],
    "el-alquimista": ["cosmos", "nature", "strategy", "fantasy"],
    "piense-rico": ["strategy", "mind", "human", "cosmos"],
    "siete-habitos": ["mind", "nature", "strategy", "human"],
    "lean-startup": ["strategy", "human", "mind", "cosmos"],
    "cero-a-uno": ["strategy", "cosmos", "mind", "human"],
    "porque": ["human", "mind", "strategy", "cosmos"],
    "psicologia-dinero": ["strategy", "human", "mind", "nature"],
    "babilonia": ["strategy", "cosmos", "human", "mind"],
    "semana-4-horas": ["cosmos", "nature", "strategy", "human"],
    "mente-millonaria": ["mind", "strategy", "human", "cosmos"],
    "vaca-purpura": ["fantasy", "human", "strategy", "nature"],
    "reinicia": ["strategy", "human", "mind", "nature"],
    "influencia": ["human", "strategy", "fantasy", "mind"],
    "sobresalir": ["strategy", "mind", "nature", "human"],
    "pensar-rapido": ["mind", "human", "strategy", "cosmos"],
    "mindset": ["mind", "nature", "human", "cosmos"],
    "centrate": ["mind", "nature", "cosmos", "human"],
    "grit": ["nature", "mind", "strategy", "human"],
    "poder-habitos": ["mind", "human", "nature", "strategy"],
    "esencialismo": ["mind", "nature", "cosmos", "strategy"],
    "inteligencia-emocional": ["human", "mind", "nature", "cosmos"],
    "sapiens": ["strategy", "nature", "cosmos", "human"],
    "arte-guerra": ["strategy", "mind", "nature", "cosmos"],
    "meditaciones": ["mind", "strategy", "cosmos", "nature"],
    "faro-preguntas": ["cosmos", "fantasy", "nature", "mind"],
}

FRAMINGS = [
    {"center": (0.50, 0.48), "tint": (250, 245, 235), "sat": 1.06, "contrast": 1.05, "border": (212, 175, 108)},
    {"center": (0.45, 0.42), "tint": (244, 248, 252), "sat": 1.04, "contrast": 1.07, "border": (176, 198, 214)},
    {"center": (0.55, 0.52), "tint": (252, 244, 236), "sat": 1.08, "contrast": 1.04, "border": (208, 168, 128)},
    {"center": (0.50, 0.40), "tint": (245, 250, 244), "sat": 1.05, "contrast": 1.06, "border": (162, 196, 172)},
]

# Cinematic storyboard crops for bespoke chapter-specific original art
ORIGINAL_CROPS = [
    # (zoom, anchor_x, anchor_y, label)
    (1.00, 0.50, 0.50, "Escena principal"),
    (1.26, 0.24, 0.46, "Detalle narrativo"),
    (1.26, 0.76, 0.46, "Perspectiva de la escena"),
    (1.34, 0.50, 0.38, "Primer plano"),
]

SCENE_LABELS = [
    "Apertura visual",
    "Escena clave",
    "Detalle del capítulo",
    "Cierre ilustrado",
]

def load_all_sources():
    pools = {
        "principito_heritage": [],
        "alicia_heritage": [],
        "esopo_heritage": [],
        "heritage_general": [],
        "cosmos": [],
        "fantasy": [],
        "nature": [],
        "mind": [],
        "strategy": [],
        "human": [],
    }
    if HERITAGE_SOURCES.exists():
        raw = json.loads(HERITAGE_SOURCES.read_text(encoding="utf-8"))
        items = raw if isinstance(raw, list) else raw.get("sources", [])
        for s in items:
            fpath = s.get("file") or s.get("path") or ""
            full = ROOT / fpath
            if not full.exists():
                continue
            sid = s.get("id", full.stem)
            entry = {
                "id": sid,
                "file": full,
                "title": s.get("title") or sid,
                "credit": s.get("credit") or s.get("attribution") or "Colección patrimonial (Dominio público)",
                "creditUrl": s.get("creditUrl") or s.get("url") or "https://commons.wikimedia.org/",
            }
            if sid.startswith("proyecto-"):
                pools["principito_heritage"].append(entry)
            elif sid.startswith("tenniel-"):
                pools["alicia_heritage"].append(entry)
            elif sid.startswith("aesop-"):
                pools["esopo_heritage"].append(entry)
            else:
                pools["heritage_general"].append(entry)

    if MUSEUM_SOURCES.exists():
        for s in json.loads(MUSEUM_SOURCES.read_text(encoding="utf-8")):
            full = ROOT / s["file"]
            if not full.exists():
                continue
            th = s.get("theme", "mind")
            pools.setdefault(th, []).append({
                "id": s["id"],
                "file": full,
                "title": s.get("title") or "Obra de museo",
                "credit": s.get("credit") or "Cleveland Museum of Art (CC0)",
                "creditUrl": s.get("creditUrl") or "https://www.clevelandart.org/",
            })
    return pools

def sentence_offsets(sentence_count, count=SCENES_PER_CHAPTER):
    if sentence_count <= count:
        return list(range(sentence_count))
    offsets = [0]
    for i in range(1, count):
        pos = int(round(i * (sentence_count - 1) / count))
        pos = max(offsets[-1] + 1, min(sentence_count - 1, pos))
        offsets.append(pos)
    return offsets

def compose_original_plate(orig_path, book_id, ch_id, v_idx, cache):
    zoom, ax, ay, _ = ORIGINAL_CROPS[v_idx % len(ORIGINAL_CROPS)]
    mtime = int(orig_path.stat().st_mtime)
    key = f"orig|{book_id}|{ch_id}|v{v_idx}|{zoom:.2f}|{mtime}"
    digest = hashlib.sha256(key.encode("utf-8")).hexdigest()[:16]
    rel = f"assets/illustrations/editorial/{digest}.webp"
    if digest in cache:
        return rel
    out_path = OUT_DIR / f"{digest}.webp"
    if not out_path.exists():
        with Image.open(orig_path) as raw:
            src = raw.convert("RGB")
            w, h = src.size
            if zoom <= 1.01:
                plate = ImageOps.fit(src, (WIDTH, HEIGHT), method=Image.Resampling.LANCZOS)
            else:
                cw = int(round(w / zoom))
                ch = int(round(h / zoom))
                cx = int(round(w * ax))
                cy = int(round(h * ay))
                x0 = max(0, min(w - cw, cx - cw // 2))
                y0 = max(0, min(h - ch, cy - ch // 2))
                crop = src.crop((x0, y0, x0 + cw, y0 + ch))
                plate = crop.resize((WIDTH, HEIGHT), Image.Resampling.LANCZOS)
            plate.save(out_path, "WEBP", quality=88, method=5)
    cache.add(digest)
    return rel

def compose_plate(source_entry, variant_idx, cache):
    key = f"{source_entry['id']}|v{variant_idx % len(FRAMINGS)}|1200x675"
    digest = hashlib.sha256(key.encode("utf-8")).hexdigest()[:16]
    rel = f"assets/illustrations/editorial/{digest}.webp"
    if digest in cache:
        return rel
    out_path = OUT_DIR / f"{digest}.webp"
    if not out_path.exists():
        preset = FRAMINGS[variant_idx % len(FRAMINGS)]
        with Image.open(source_entry["file"]) as raw:
            src = raw.convert("RGB")
            fitted = ImageOps.fit(src, (WIDTH, HEIGHT), method=Image.Resampling.LANCZOS, centering=preset["center"])
            fitted = ImageEnhance.Color(fitted).enhance(preset["sat"])
            fitted = ImageEnhance.Contrast(fitted).enhance(preset["contrast"])
            tint_layer = Image.new("RGB", (WIDTH, HEIGHT), preset["tint"])
            plate = Image.blend(fitted, tint_layer, 0.05)
            draw = ImageDraw.Draw(plate)
            draw.rectangle([16, 16, WIDTH - 17, HEIGHT - 17], outline=preset["border"], width=2)
            plate.save(out_path, "WEBP", quality=84, method=5)
    cache.add(digest)
    return rel

def build_book_pool(book_id, pools):
    themes = BOOK_THEME_MAP.get(book_id, ["mind", "strategy", "nature", "human"])
    combined = []
    seen = set()
    for th in themes:
        for item in pools.get(th, []):
            if item["id"] not in seen:
                seen.add(item["id"])
                combined.append(item)
    for item in pools.get("heritage_general", []):
        if item["id"] not in seen:
            seen.add(item["id"])
            combined.append(item)
    book_seed = int(hashlib.sha256(book_id.encode("utf-8")).hexdigest()[:8], 16)
    sig_prefixes = ("proyecto-", "tenniel-", "aesop-")
    sig = [x for x in combined if x["id"].startswith(sig_prefixes)]
    rest = [x for x in combined if not x["id"].startswith(sig_prefixes)]
    if rest:
        rot = book_seed % len(rest)
        rest = rest[rot:] + rest[:rot]
    return sig + rest

def main():
    plan_json = subprocess.check_output(
        ["node", str(ROOT / "scripts" / "export-illustration-plan.cjs")],
        cwd=str(ROOT),
        text=True,
        encoding="utf-8",
    )
    plan = json.loads(plan_json)
    pools = load_all_sources()
    cache = set()
    editorial = {}
    total_slots = 0
    original_chapters = 0

    for book in plan:
        book_id = book["id"]
        pool = build_book_pool(book_id, pools)
        book_scenes = {}
        cursor = 0
        for ch_idx, chapter in enumerate(book["chapters"]):
            ch_id = chapter["id"]
            ch_title = chapter.get("title") or f"Capítulo {ch_idx + 1}"
            s_count = int(chapter.get("sentenceCount") or 5)
            offsets = sentence_offsets(s_count, SCENES_PER_CHAPTER)
            raw_captions = chapter.get("captions") or []

            orig_path = ORIGINAL_DIR / book_id / f"{ch_id}.webp"
            scenes = []
            if orig_path.exists():
                original_chapters += 1
                for v_idx, from_s in enumerate(offsets):
                    src = compose_original_plate(orig_path, book_id, ch_id, v_idx, cache)
                    label = ORIGINAL_CROPS[v_idx % len(ORIGINAL_CROPS)][3]
                    cap = raw_captions[v_idx] if v_idx < len(raw_captions) and raw_captions[v_idx] else f"{label} · {ch_title}"
                    scenes.append({
                        "src": src,
                        "caption": cap,
                        "fromSentence": from_s,
                        "credit": "Ilustración original WannaVerse",
                        "creditUrl": "",
                    })
                    total_slots += 1
            else:
                used_in_chapter = set()
                for v_idx, from_s in enumerate(offsets):
                    chosen = None
                    for step in range(len(pool)):
                        cand = pool[(cursor + step) % len(pool)]
                        if cand["id"] not in used_in_chapter:
                            chosen = cand
                            cursor = (cursor + step + 1) % len(pool)
                            break
                    if chosen is None:
                        chosen = pool[cursor % len(pool)]
                        cursor = (cursor + 1) % len(pool)
                    used_in_chapter.add(chosen["id"])
                    wrap_round = (ch_idx * SCENES_PER_CHAPTER + v_idx) // max(1, len(pool))
                    variant = (v_idx + wrap_round) % len(FRAMINGS)
                    src = compose_plate(chosen, variant, cache)
                    cap = raw_captions[v_idx] if v_idx < len(raw_captions) and raw_captions[v_idx] else f"{SCENE_LABELS[v_idx % len(SCENE_LABELS)]} · {ch_title}"
                    scenes.append({
                        "src": src,
                        "caption": cap,
                        "fromSentence": from_s,
                        "credit": chosen["credit"],
                        "creditUrl": chosen["creditUrl"],
                    })
                    total_slots += 1
            book_scenes[ch_id] = scenes
        editorial[book_id] = book_scenes

    removed = 0
    for f in OUT_DIR.glob("*.webp"):
        if f.stem not in cache:
            f.unlink()
            removed += 1

    (ROOT / "editorial-scenes.js").write_text(
        "window.WannaEditorialScenes = " + json.dumps(editorial, ensure_ascii=False, separators=(",", ":")) + ";\n",
        encoding="utf-8",
    )
    print(f"Generated {len(cache)} unique WebP plates ({original_chapters} chapters with bespoke original art, {total_slots} total scene slots). Cleaned {removed} old plates.")

if __name__ == "__main__":
    main()
