"""Download generated images, resize to display size and save as WebP under public/assets."""
import io
import json
import re
import urllib.request
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "src" / "content" / "images.js"
OUT_DIR = ROOT / "public" / "assets"

# Max width per image group (2x the largest rendered size).
WIDTHS = {"showcase": 1280, "agent": 160, "testimonial": 440}


def target_width(name: str) -> int:
    return next(width for prefix, width in WIDTHS.items() if name.startswith(prefix))


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    mapping = dict(re.findall(r'"([\w-]+)":\s*"(https://[^"]+)"', SOURCE.read_text(encoding="utf-8")))
    local = {}
    for name, url in mapping.items():
        with urllib.request.urlopen(url, timeout=60) as resp:
            image = Image.open(io.BytesIO(resp.read())).convert("RGB")
        width = target_width(name)
        if image.width > width:
            image = image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)
        dest = OUT_DIR / f"{name}.webp"
        image.save(dest, "WEBP", quality=78, method=6)
        local[name] = f"/assets/{name}.webp"
        print(f"{name}: {dest.stat().st_size // 1024} KB")

    body = json.dumps(local, indent=2, ensure_ascii=False)
    SOURCE.write_text(f"export const IMG = {body};\n", encoding="utf-8")


if __name__ == "__main__":
    main()
