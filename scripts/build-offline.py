import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
src = (ROOT / "index.html").read_text(encoding="utf-8")

# 1. Start authenticated so #auth-gate never blocks offline usage
out = src.replace('<html lang="es" class="dark">', '<html lang="es" class="dark wv-authenticated">', 1)

# 2. Update page title to indicate offline mode clearly
out = out.replace(
    "<title>WannaVerse — Escucha, entiende y domina cada libro</title>",
    "<title>WannaVerse (Sin WiFi) — Escucha, entiende y domina cada libro</title>",
    1,
)

# 3. Replace Firebase/cloud scripts with a pure local offline WannaCloud provider (zero network calls)
offline_cloud_script = """  <script>
    window.WannaCloud = {
      isOffline: true,
      queue() {},
      panel() {
        return `<section class="wv-panel wv-account mb-5">
          <div class="wv-kicker mb-2">Modo sin WiFi</div>
          <h2 class="text-xl font-black mb-1">WannaVerse Offline</h2>
          <p class="wv-status opacity-80" role="status">100% local · Todos los 33 libros, 33 portadas, 902 ilustraciones y 1.029 audios de Luis funcionan sin internet. Tu progreso se guarda en este dispositivo.</p>
        </section>`;
      }
    };
  </script>"""

out, count = re.subn(
    r'\s*<script src="config\.js"></script>\s*<script src="assets/firebase\.js"></script>\s*<script src="cloud\.js"></script>',
    "\n" + offline_cloud_script,
    out,
    count=1,
)
assert count == 1, "No se encontró el bloque de scripts de Firebase/cloud.js en index.html"

dest = ROOT / "offline.html"
dest.write_text(out, encoding="utf-8")
print(f"Generado {dest.name} ({dest.stat().st_size} bytes)")
