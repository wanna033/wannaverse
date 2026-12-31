"""Package the project and split narration into independently extractable ZIPs."""
from pathlib import Path
from subprocess import check_output
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parent.parent
paths = check_output(
    ["git", "ls-files", "--cached", "--others", "--exclude-standard", "-z"], cwd=root
).decode("utf-8").split("\0")
files = []
for name in sorted(set(paths)):
    path = root / name
    if not name or not path.is_file():
        continue
    if name == "wannaverse-github.zip" or (name.startswith("wannaverse-audio-") and name.endswith(".zip")):
        continue
    files.append((name, path))

audio = [(name, path) for name, path in files if name.startswith("assets/narration/") and name.endswith(".mp3")]
project = [(name, path) for name, path in files if (name, path) not in audio]

def write_archive(name, entries):
    with ZipFile(root / name, "w", compression=ZIP_DEFLATED, compresslevel=6) as output:
        for relative, path in entries:
            output.write(path, relative)
    print(name, round((root / name).stat().st_size / 1024**2, 1), "MiB")

write_archive("wannaverse-github.zip", project)
volume, size, index = [], 0, 1
for item in audio:
    length = item[1].stat().st_size
    if volume and size + length > 40 * 1024**2:
        write_archive(f"wannaverse-audio-{index:02}.zip", volume)
        volume, size, index = [], 0, index + 1
    volume.append(item)
    size += length
if volume:
    write_archive(f"wannaverse-audio-{index:02}.zip", volume)
