import concurrent.futures
import json
import time
import urllib.parse
import urllib.request
from io import BytesIO
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
MUSEUM_DIR = ROOT / "assets" / "artwork" / "museum"
MUSEUM_DIR.mkdir(parents=True, exist_ok=True)
SOURCES_FILE = MUSEUM_DIR / "sources.json"

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) WannaVerseArt/2.0"

# Single-word queries work best with CMA Open Access API (CC0 Public Domain)
THEMES = {
    "cosmos": ["moon", "night", "desert", "rose", "stars", "sunset", "twilight", "sea", "coast"],
    "fantasy": ["castle", "palace", "garden", "bridge", "fairy", "dream", "knight", "tower", "myth"],
    "nature": ["forest", "river", "bird", "lion", "horse", "deer", "meadow", "tree", "flowers"],
    "mind": ["mountain", "temple", "waterfall", "lake", "bamboo", "scholar", "library", "monk", "zen"],
    "strategy": ["ship", "harbor", "city", "cathedral", "map", "egypt", "rome", "ruins", "architecture"],
    "human": ["music", "cafe", "traveler", "road", "books", "candle", "violin", "village", "market"],
}

def fetch_json(url, timeout=18):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))

def fetch_bytes(url, timeout=22):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()

def search_cma(query, limit=12):
    params = urllib.parse.urlencode({
        "has_image": "1",
        "cc0": "1",
        "type": "Painting",
        "q": query,
        "limit": str(limit),
    })
    url = f"https://openaccess-api.clevelandart.org/api/artworks/?{params}"
    items = []
    try:
        items = fetch_json(url).get("data") or []
    except Exception:
        pass
    if len(items) < 6:
        params2 = urllib.parse.urlencode({
            "has_image": "1",
            "cc0": "1",
            "type": "Print",
            "q": query,
            "limit": str(limit),
        })
        try:
            items += fetch_json(f"https://openaccess-api.clevelandart.org/api/artworks/?{params2}").get("data") or []
        except Exception:
            pass
    return items

def download_artwork(item, theme):
    aid = item.get("id")
    web_img = (item.get("images") or {}).get("web") or {}
    img_url = web_img.get("url")
    if not aid or not img_url:
        return None
    slug = f"cma-{aid}"
    out_path = MUSEUM_DIR / f"{slug}.jpg"
    title = (item.get("title") or "Obra de museo").strip()
    creators = item.get("creators") or []
    artist = (creators[0].get("description") if creators and isinstance(creators[0], dict) else "") or (item.get("culture") or ["Colección CMA"])[0]
    artist = str(artist).split("(")[0].strip() or "Colección del Cleveland Museum of Art"
    date = (item.get("creation_date") or "").strip()
    credit = f"{artist} — {title}" + (f" ({date})" if date else "") + " · Cleveland Museum of Art (CC0)"
    credit_url = item.get("url") or f"https://www.clevelandart.org/art/{item.get('accession_number', aid)}"

    try:
        if not (out_path.exists() and out_path.stat().st_size > 15000):
            raw = fetch_bytes(img_url, timeout=22)
            img = Image.open(BytesIO(raw)).convert("RGB")
            w, h = img.size
            if w < 500 or h < 350:
                return None
            ratio = max(w / h, h / w)
            if ratio > 2.4:
                return None
            if max(w, h) > 1400:
                img.thumbnail((1400, 1400), Image.Resampling.LANCZOS)
            img.save(out_path, "JPEG", quality=88, optimize=True)
        return {
            "id": slug,
            "file": f"assets/artwork/museum/{slug}.jpg",
            "theme": theme,
            "title": title,
            "credit": credit,
            "creditUrl": credit_url,
        }
    except Exception:
        return None

def main():
    existing = {}
    if SOURCES_FILE.exists():
        try:
            for s in json.loads(SOURCES_FILE.read_text(encoding="utf-8")):
                if (ROOT / s["file"]).exists():
                    existing[s["id"]] = s
        except Exception:
            pass

    seen = set(existing.keys())
    candidates = []

    for theme, queries in THEMES.items():
        theme_count = 0
        for q in queries:
            items = search_cma(q, limit=10)
            for it in items:
                aid = it.get("id")
                if not aid:
                    continue
                slug = f"cma-{aid}"
                if slug in seen:
                    continue
                seen.add(slug)
                candidates.append((it, theme))
                theme_count += 1
            time.sleep(0.05)
        print(f"Theme '{theme}': {theme_count} new candidates")

    # Cap total new downloads at 360 for fast crisp generation
    candidates = candidates[:360]
    print(f"Downloading {len(candidates)} CC0 paintings & prints from CMA (threads=10)...")
    results = list(existing.values())
    ok = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as ex:
        futs = [ex.submit(download_artwork, it, th) for it, th in candidates]
        for fut in concurrent.futures.as_completed(futs):
            res = fut.result()
            if res:
                results.append(res)
                ok += 1
                if ok % 50 == 0:
                    print(f"  Saved {ok} new artworks...")

    dedup = {r["id"]: r for r in results}
    final_list = sorted(dedup.values(), key=lambda x: (x["theme"], x["id"]))
    SOURCES_FILE.write_text(json.dumps(final_list, ensure_ascii=False, indent=2), encoding="utf-8")
    by_theme = {}
    for r in final_list:
        by_theme[r["theme"]] = by_theme.get(r["theme"], 0) + 1
    print(f"\nTotal museum artworks saved: {len(final_list)} | By theme: {by_theme}")

if __name__ == "__main__":
    main()
