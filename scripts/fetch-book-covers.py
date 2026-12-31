import json
import time
import urllib.parse
import urllib.request
from io import BytesIO
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageEnhance

ROOT = Path(__file__).resolve().parent.parent
COVERS_DIR = ROOT / "assets" / "covers"
COVERS_DIR.mkdir(parents=True, exist_ok=True)

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) WannaVerseCovers/1.0"

BOOKS = [
    ("principito", "El Principito", "Antoine de Saint-Exupéry", ["9788498381498", "9780156012195", "9788478887194"], "El Principito Saint-Exupery"),
    ("alicia", "Alicia en el País de las Maravillas", "Lewis Carroll", ["9788420674209", "9780141439761", "9788491050605"], "Alicia en el pais de las maravillas Lewis Carroll"),
    ("esopo", "Fábulas de Esopo", "Esopo", ["9788467042283", "9780140446494", "9788491051473"], "Fabulas de Esopo"),
    ("habitos-atomicos", "Hábitos Atómicos", "James Clear", ["9788418118036", "9780735211292", "9786077476719"], "Habitos Atomicos James Clear"),
    ("monje-ferrari", "El monje que vendió su Ferrari", "Robin Sharma", ["9788499087122", "9780062515674", "9788497592581"], "El monje que vendio su Ferrari Robin Sharma"),
    ("padre-rico", "Padre Rico, Padre Pobre", "Robert T. Kiyosaki", ["9788466332125", "9781612680194", "9786073131742"], "Padre Rico Padre Pobre Robert Kiyosaki"),
    ("ganar-amigos", "Cómo ganar amigos e influir sobre las personas", "Dale Carnegie", ["9788493664923", "9780671027032", "9789500738187"], "Como ganar amigos e influir sobre las personas Dale Carnegie"),
    ("hombre-sentido", "El hombre en busca de sentido", "Viktor E. Frankl", ["9788425432026", "9780807014295", "9788425423314"], "El hombre en busca de sentido Viktor Frankl"),
    ("el-alquimista", "El Alquimista", "Paulo Coelho", ["9780062511409", "9788408045076", "9780062315007"], "El Alquimista Paulo Coelho"),
    ("piense-rico", "Piense y hágase rico", "Napoleon Hill", ["9788497778213", "9781585424337", "9786074000511"], "Piense y hagase rico Napoleon Hill"),
    ("siete-habitos", "Los 7 hábitos de la gente altamente efectiva", "Stephen R. Covey", ["9788408143987", "9781982137274", "9789688531822"], "Los 7 habitos de la gente altamente efectiva Stephen Covey"),
    ("lean-startup", "El método Lean Startup", "Eric Ries", ["9788423409495", "9780307887894"], "El metodo Lean Startup Eric Ries"),
    ("cero-a-uno", "De cero a uno", "Peter Thiel", ["9788498753417", "9780804139298"], "De cero a uno Peter Thiel"),
    ("porque", "Empieza con el porqué", "Simon Sinek", ["9788416029938", "9781591846444"], "Empieza con el porque Simon Sinek"),
    ("psicologia-dinero", "La psicología del dinero", "Morgan Housel", ["9788416720897", "9780857197689"], "La psicologia del dinero Morgan Housel"),
    ("babilonia", "El hombre más rico de Babilonia", "George S. Clason", ["9788497772341", "9780451205360"], "El hombre mas rico de Babilonia George Clason"),
    ("semana-4-horas", "La semana laboral de 4 horas", "Timothy Ferriss", ["9788490624739", "9780307465351"], "La semana laboral de 4 horas Timothy Ferriss"),
    ("mente-millonaria", "Los secretos de la mente millonaria", "T. Harv Eker", ["9788478086085", "9780060763282"], "Los secretos de la mente millonaria Harv Eker"),
    ("vaca-purpura", "La vaca púrpura", "Seth Godin", ["9788498750218", "9781591843177"], "La vaca purpura Seth Godin"),
    ("reinicia", "Reinicia", "Jason Fried y David Heinemeier Hansson", ["9788498750911", "9780307463746"], "Reinicia Rework Jason Fried"),
    ("influencia", "Influencia", "Robert B. Cialdini", ["9788492921171", "9780061241895"], "Influencia Robert Cialdini"),
    ("sobresalir", "Empresas que sobresalen", "Jim Collins", ["9789580468189", "9780066620992"], "Empresas que sobresalen Good to Great Jim Collins"),
    ("pensar-rapido", "Pensar rápido, pensar despacio", "Daniel Kahneman", ["9788490322505", "9780374533557"], "Pensar rapido pensar despacio Daniel Kahneman"),
    ("mindset", "Mindset: la actitud del éxito", "Carol S. Dweck", ["9788416579174", "9780345472328"], "Mindset la actitud del exito Carol Dweck"),
    ("centrate", "Céntrate (Deep Work)", "Cal Newport", ["9788499425627", "9781455586691"], "Centrate Deep Work Cal Newport"),
    ("grit", "Grit: el poder de la pasión y la perseverancia", "Angela Duckworth", ["9788492916993", "9781501111112"], "Grit Angela Duckworth"),
    ("poder-habitos", "El poder de los hábitos", "Charles Duhigg", ["9788492916436", "9780812981605"], "El poder de los habitos Charles Duhigg"),
    ("esencialismo", "Esencialismo", "Greg McKeown", ["9788416029259", "9780804137386"], "Esencialismo Greg McKeown"),
    ("inteligencia-emocional", "Inteligencia emocional", "Daniel Goleman", ["9788472453715", "9780553383713", "9780553095036"], "Inteligencia emocional Daniel Goleman"),
    ("sapiens", "Sapiens: de animales a dioses", "Yuval Noah Harari", ["9788499926223", "9780062316097", "9780099590088"], "Sapiens Yuval Noah Harari"),
    ("arte-guerra", "El arte de la guerra", "Sun Tzu", ["9788491050698", "9781590302255", "9788441405608"], "El arte de la guerra Sun Tzu"),
    ("meditaciones", "Meditaciones", "Marco Aurelio", ["9788424936785", "9780812968255", "9780140449334"], "Meditaciones Marco Aurelio"),
    ("faro-preguntas", "El faro de las preguntas", "WannaVerse", [], None),
]

def fetch_bytes(url, timeout=15):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()

def valid_cover_image(data):
    try:
        img = Image.open(BytesIO(data))
        w, h = img.size
        if w < 150 or h < 200:
            return None
        rgb = img.convert("RGB")
        extrema = rgb.getextrema()
        if all(hi - lo < 12 for lo, hi in extrema):
            return None
        return rgb
    except Exception:
        return None

def try_openlibrary_isbn(isbn):
    url = f"https://covers.openlibrary.org/b/isbn/{isbn}-L.jpg?default=false"
    try:
        data = fetch_bytes(url, timeout=12)
        img = valid_cover_image(data)
        if img:
            return img, f"Open Library (ISBN {isbn})"
    except Exception:
        pass
    return None, None

def try_google_books(query):
    url = "https://www.googleapis.com/books/v1/volumes?q=" + urllib.parse.quote(query) + "&maxResults=8"
    try:
        data = json.loads(fetch_bytes(url, timeout=12).decode("utf-8"))
        for item in data.get("items", []):
            links = item.get("volumeInfo", {}).get("imageLinks", {})
            for key in ("extraLarge", "large", "medium", "thumbnail"):
                raw = links.get(key)
                if not raw:
                    continue
                u = raw.replace("http://", "https://").replace("&edge=curl", "")
                if "zoom=1" in u:
                    try:
                        img = valid_cover_image(fetch_bytes(u.replace("zoom=1", "zoom=2"), timeout=12))
                        if img:
                            return img, "Google Books"
                    except Exception:
                        pass
                try:
                    img = valid_cover_image(fetch_bytes(u, timeout=12))
                    if img:
                        return img, "Google Books"
                except Exception:
                    pass
    except Exception:
        pass
    return None, None

def try_openlibrary_search(query):
    url = "https://openlibrary.org/search.json?q=" + urllib.parse.quote(query) + "&limit=8&fields=title,cover_i"
    try:
        data = json.loads(fetch_bytes(url, timeout=12).decode("utf-8"))
        for doc in data.get("docs", []):
            cid = doc.get("cover_i")
            if cid:
                try:
                    img = valid_cover_image(fetch_bytes(f"https://covers.openlibrary.org/b/id/{cid}-L.jpg?default=false", timeout=12))
                    if img:
                        return img, f"Open Library (ID {cid})"
                except Exception:
                    pass
    except Exception:
        pass
    return None, None

def make_faro_cover():
    w, h = 600, 900
    base_candidates = [
        ROOT / "assets" / "artwork" / "heritage" / "barrie-img-016.jpg",
        ROOT / "assets" / "artwork" / "heritage" / "barrie-img-001.jpg",
    ]
    base_path = next((p for p in base_candidates if p.exists()), None)
    if base_path:
        img = ImageOps.fit(Image.open(base_path).convert("RGB"), (w, h), method=Image.Resampling.LANCZOS)
        img = ImageEnhance.Brightness(img).enhance(0.62)
        img = ImageEnhance.Contrast(img).enhance(1.15)
    else:
        img = Image.new("RGB", (w, h), (15, 32, 54))
    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    for y in range(h):
        if y < 320:
            a = int(195 * (1 - y / 320))
            draw.line([(0, y), (w, y)], fill=(10, 23, 40, a))
        elif y > 580:
            a = int(215 * ((y - 580) / 320))
            draw.line([(0, y), (w, y)], fill=(10, 23, 40, a))
    draw.rectangle([28, 28, w - 28, h - 28], outline=(245, 198, 102, 190), width=3)
    draw.rectangle([38, 38, w - 38, h - 38], outline=(245, 198, 102, 95), width=1)
    def load_font(names, size):
        for n in names:
            p = Path("C:/Windows/Fonts") / n
            if p.exists():
                return ImageFont.truetype(str(p), size)
        return ImageFont.load_default()
    f_kicker = load_font(["segoeuib.ttf", "arialbd.ttf"], 20)
    f_title = load_font(["georgiab.ttf", "timesbd.ttf", "arialbd.ttf"], 58)
    f_author = load_font(["georgia.ttf", "times.ttf", "arial.ttf"], 28)
    draw.text((w // 2, 92), "HISTORIA ORIGINAL", fill=(245, 198, 102, 240), font=f_kicker, anchor="mm")
    draw.text((w // 2, 190), "El faro de", fill=(255, 250, 240, 255), font=f_title, anchor="mm")
    draw.text((w // 2, 258), "las preguntas", fill=(255, 250, 240, 255), font=f_title, anchor="mm")
    draw.line([(w // 2 - 80, 312), (w // 2 + 80, 312)], fill=(245, 198, 102, 210), width=2)
    draw.text((w // 2, 815), "WannaVerse", fill=(240, 236, 224, 240), font=f_author, anchor="mm")
    return Image.alpha_composite(img.convert("RGBA"), overlay).convert("RGB"), "Portada original WannaVerse"

def save_cover(book_id, img):
    w, h = img.size
    target_w = 600
    target_h = int(round(h * (target_w / w)))
    if target_h < 680 or target_h > 1050:
        img = ImageOps.fit(img, (600, 900), method=Image.Resampling.LANCZOS)
    else:
        img = img.resize((target_w, target_h), Image.Resampling.LANCZOS)
    out_path = COVERS_DIR / f"{book_id}.webp"
    img.save(out_path, "WEBP", quality=88, method=6)
    return f"assets/covers/{book_id}.webp", img.size

def main():
    manifest = {}
    missing = []
    for book_id, title, author, isbns, query in BOOKS:
        out_path = COVERS_DIR / f"{book_id}.webp"
        if out_path.exists() and out_path.stat().st_size > 10000 and book_id != "faro-preguntas":
            manifest[book_id] = {"src": f"assets/covers/{book_id}.webp", "title": title, "source": "Portada original"}
            print(f"SKIP {book_id:24s} (already downloaded)")
            continue
        img, source = None, ""
        if book_id == "faro-preguntas":
            img, source = make_faro_cover()
        else:
            for isbn in isbns:
                img, source = try_openlibrary_isbn(isbn)
                if img:
                    break
            if not img and query:
                img, source = try_google_books(query)
            if not img and query:
                img, source = try_openlibrary_search(query)
            if not img:
                img, source = try_openlibrary_search(f"{title} {author}")
        if img:
            rel_src, sz = save_cover(book_id, img)
            manifest[book_id] = {"src": rel_src, "title": title, "source": source}
            print(f"OK   {book_id:24s} {sz[0]}x{sz[1]} ({source})")
        else:
            missing.append(book_id)
            print(f"MISS {book_id:24s} ({title})")
        time.sleep(0.1)

    (ROOT / "book-covers.js").write_text(
        "window.WannaBookCovers = " + json.dumps(manifest, ensure_ascii=False, separators=(",", ":")) + ";\n",
        encoding="utf-8",
    )
    print(f"\nSaved {len(manifest)} / {len(BOOKS)} covers to book-covers.js. Missing: {missing}")

if __name__ == "__main__":
    main()
