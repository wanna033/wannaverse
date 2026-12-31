"""Import locally cached historical plates and project watercolors for offline composition.

The resulting source files and credits are committed. See ARTWORK.md for editions.
"""
import json
import os
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
TEMP = Path(os.environ["TEMP"])
DEST = ROOT / "assets/artwork/heritage"
DEST.mkdir(parents=True, exist_ok=True)
records = []

def add(path, key, title, credit, url, kind, tags=""):
    if not path.is_file():
        return
    target = DEST / (key + ".jpg")
    with Image.open(path) as image:
        image = ImageOps.exif_transpose(image).convert("RGB")
        image.thumbnail((1800, 1800), Image.Resampling.LANCZOS)
        image.save(target, quality=92, optimize=True)
    records.append(dict(id=key, file=target.name, title=title, credit=credit,
                        url=url, kind=kind, tags=tags))

cache = TEMP / "wannaverse-gutenberg-art"
for path in sorted((cache / "51223").rglob("*-l.jpg")):
    add(path, "durer-" + path.stem, "Deutsche Landschaften",
        "Albrecht Dürer · paisaje", "https://www.gutenberg.org/ebooks/51223",
        "landscape", "camino montaña viaje naturaleza horizonte paisaje meta")
for path in sorted((cache / "26998").rglob("img-*.jpg")):
    if path.stem[4:].isdigit() and path.stat().st_size > 200000:
        add(path, "barrie-" + path.stem, "Peter Pan in Kensington Gardens",
            "Arthur Rackham · Peter Pan", "https://www.gutenberg.org/ebooks/26998",
            "plate", "jardín bosque noche fantasía infancia aventura")
for path in sorted((cache / "37381").rglob("pl*.jpg")):
    add(path, "snowdrop-" + path.stem, "Snowdrop and Other Tales",
        "Arthur Rackham · cuentos", "https://www.gutenberg.org/ebooks/37381",
        "plate", "cuento bosque viaje cambio fantasía camino invierno")
for path in sorted((cache / "11339").rglob("*.jpg")):
    if path.stem in {"01hare","02moon","03fir","04crab","05quack","06ship","07black","08pots","09venus","10trav"}:
        add(path, "aesop-" + path.stem, "Aesop's Fables",
            "Arthur Rackham · Fábulas", "https://www.gutenberg.org/ebooks/11339",
            "plate", "esopo fábula animal " + path.stem)
heritage = TEMP / "wannaverse-heritage-art"
for record in json.loads((heritage / "sources.json").read_text(encoding="utf-8-sig")):
    if "Nursery Alice" in record["title"]:
        key = "tenniel-" + Path(record["file"]).stem
        add(heritage / record["file"], key, "The Nursery Alice",
            "John Tenniel · Alicia", record["url"], "plate", "alicia conejo sombrerero reina")
for n in range(1, 5):
    add(TEMP / f"wv-prev-{n:02}.jpg", f"proyecto-{n}", "Acuarela del proyecto",
        "Acuarela del proyecto", "", "landscape", "principito viaje planeta desierto zorro")
if not records:
    raise RuntimeError("No se encontraron los archivos de origen.")
(DEST / "sources.json").write_text(json.dumps(records, ensure_ascii=False, indent=2), encoding="utf8")
print(f"{len(records)} obras importadas.")
