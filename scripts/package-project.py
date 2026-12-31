"""Empaqueta los archivos del proyecto sin incluir el propio ZIP ni dependencias."""
from pathlib import Path
from subprocess import check_output
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parent.parent
archive = root / "wannaverse-github.zip"
paths = check_output(
    ["git", "ls-files", "--cached", "--others", "--exclude-standard", "-z"], cwd=root
).decode("utf-8").split("\0")
with ZipFile(archive, "w", compression=ZIP_DEFLATED, compresslevel=6) as output:
    for name in sorted(set(paths)):
        path = root / name
        if name and path.is_file() and path != archive:
            output.write(path, name)
print(f"Paquete actualizado: {archive.name}")
