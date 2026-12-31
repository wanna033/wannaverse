"""Build credited editorial illustrations from the local art collection.

Requires Pillow and Node. All inputs are included in assets/artwork/heritage.
"""
import hashlib
import json
import random
import subprocess
from functools import lru_cache
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "assets/artwork/heritage"
OUTPUT = ROOT / "assets/illustrations/editorial"
OUTPUT.mkdir(parents=True, exist_ok=True)
W, H = 1200, 675

def digest(text):
    return hashlib.sha256(text.encode("utf8")).hexdigest()

@lru_cache(maxsize=1)
def paper():
    rng = random.Random(42)
    texture = Image.new("L", (W, H))
    texture.putdata([rng.randrange(0, 12) for _ in range(W * H)])
    return ImageOps.colorize(texture, "#f8efda", "#efe3c8")

def trim_scan(image):
    # Remove printed captions and the blank outer margins on the plates.
    image = image.crop((int(image.width*.035), int(image.height*.04),
                        int(image.width*.965), int(image.height*.88)))
    gray = ImageOps.grayscale(image)
    bounds = gray.point(lambda p: 255 if p < 190 else 0).getbbox()
    if bounds:
        l, t, r, b = bounds
        pad = int(min(image.size)*.025)
        image = image.crop((max(0,l-pad), max(0,t-pad),
                            min(image.width,r+pad), min(image.height,b+pad)))
    return image

def plate(image, variant):
    image = trim_scan(image.convert("RGB"))
    canvas = paper().copy()
    target = (int(W*.81), int(H*.88)) if image.width > image.height else (int(W*.65), int(H*.88))
    image = ImageOps.contain(image, target, Image.Resampling.LANCZOS)
    image = ImageChops.multiply(image, Image.new("RGB", image.size, "#fffaf0"))
    x = (W-image.width)//2 + (8 if variant else -8)
    y = (H-image.height)//2
    mask = Image.new("L", image.size, 255)
    ImageDraw.Draw(mask).rectangle((0,0,image.width-1,image.height-1), outline=0, width=2)
    mask = mask.filter(ImageFilter.GaussianBlur(3))
    canvas.paste(image, (x,y), mask)
    draw = ImageDraw.Draw(canvas)
    draw.rectangle((22,22,W-23,H-23), outline="#bca47c", width=1)
    return canvas

def landscape(image, variant):
    center = [(0.50,.48),(.43,.40),(.58,.52),(.48,.59)][variant % 4]
    canvas = ImageOps.fit(image.convert("RGB"), (W,H), Image.Resampling.LANCZOS, centering=center)
    return ImageEnhance.Color(canvas).enhance(1.03)

def choose(records, book, chapter, variant):
    bid = book["id"]
    text = (chapter["title"] + " " + chapter["description"]).lower()
    if bid == "principito":
        if any(w in text for w in ("zorro","amistad","domesticar","trigo")):
            preferred = "proyecto-4"
        elif any(w in text for w in ("desierto","avión","piloto","arena")):
            preferred = "proyecto-2"
        elif any(w in text for w in ("estrella","planeta","universo","astro")):
            preferred = "proyecto-3"
        else:
            preferred = "proyecto-1"
        if variant:
            preferred = {"proyecto-1":"proyecto-3","proyecto-2":"proyecto-1",
                         "proyecto-3":"proyecto-1","proyecto-4":"proyecto-2"}[preferred]
        return next(r for r in records if r["id"] == preferred)
    if bid == "alicia":
        pool = [r for r in records if r["id"].startswith("tenniel-")]
    elif bid == "esopo":
        pool = [r for r in records if r["id"].startswith("aesop-")]
    else:
        pool = [r for r in records if r["id"].startswith("durer-")]
        if variant and int(digest(bid + chapter["id"])[:2], 16) % 3 == 0:
            pool = [r for r in records if r["id"].startswith("snowdrop-")]
        elif variant and any(w in text for w in ("sueño","fantasía","misterio","jardín","infancia")):
            pool = [r for r in records if r["id"].startswith("barrie-") and r["id"] != "barrie-img-001"]
    index = int(digest(bid + chapter["id"] + str(variant))[:12], 16) % len(pool)
    return pool[index]

def main():
    records = json.loads((SOURCE / "sources.json").read_text(encoding="utf8"))
    books = json.loads(subprocess.check_output(["node", "scripts/export-illustration-plan.cjs"], cwd=ROOT))
    manifest, built = {}, set()
    for book in books:
        manifest[book["id"]] = {}
        for chapter in book["chapters"]:
            scenes = []
            for variant in range(2):
                record = choose(records, book, chapter, variant)
                style = variant if record["kind"] == "plate" else int(digest(chapter["id"]+str(variant))[:4],16) % 4
                name = digest(record["id"] + str(style))[:16] + ".webp"
                if name not in built:
                    with Image.open(SOURCE / record["file"]) as image:
                        art = plate(image, style) if record["kind"] == "plate" else landscape(image, style)
                        art.save(OUTPUT / name, "WEBP", quality=86, method=5)
                    built.add(name)
                scenes.append(dict(src="assets/illustrations/editorial/"+name,
                    caption="Lámina editorial · " + chapter["title"],
                    fromSentence=0 if variant == 0 else max(1, chapter["sentenceCount"] // 2),
                    credit=record["credit"], creditUrl=record["url"]))
            manifest[book["id"]][chapter["id"]] = scenes
    (ROOT / "editorial-scenes.js").write_text("window.WannaEditorialScenes = " +
        json.dumps(manifest, ensure_ascii=False, separators=(",",":")) + ";\n", encoding="utf8")
    print(f"{len(books)} libros, {len(built)} composiciones editoriales.")

if __name__ == "__main__":
    main()
