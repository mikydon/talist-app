"""Renders Talist's case pictures. Only needed to change a picture; the app itself uses the finished files in pictures/.

    pip install bpy pillow numpy fonttools brotli
    python tools/pictures/render.py one-way-tracks          one picture (the first run downloads the models, see models.py)
    python tools/pictures/render.py --preview the-reading   small and quick, stays in tools/pictures/work
    python tools/pictures/render.py                         all of them (about half an hour on four cores)
"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); sys.path.insert(0, HERE)
import models; models.fetch()
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image
import kit, scenes

PARTS = {"sunrise_photo": ["rooftop"], "fast_drive": ["gate", "petrol"]}  # pictures inside pictures come first
ALL = [f[:-5] for f in sorted(os.listdir(os.path.join(ROOT, "pictures"))) if f.endswith(".webp")]
args = [a for a in sys.argv[1:] if a != "--preview"]; preview = "--preview" in sys.argv
os.makedirs(os.path.join(kit.WORK, "sub"), exist_ok=True)
for src, name, weight in (("hanken", "ui", 650), ("literata-italic", "book", 500)):
    font = instantiateVariableFont(TTFont(os.path.join(ROOT, "fonts", src + ".woff2")), {"wght": weight}); font.flavor = None; font.save(kit.WORK + "fonts/" + name + ".ttf")

def draw(name, path, *size):
    kit.start(); exposure = getattr(scenes, name)() or 0; kit.render(path, *size, exp=exposure)

for case in args or ALL:
    name = case.replace("-", "_")
    for part in PARTS.get(name, []): draw(part, kit.WORK + "sub/" + part + ".png", 800, 560, 40 if preview else 128)
    png = kit.WORK + case + ".png"; draw(name, png, *((720, 400, 20) if preview else (1080, 600, 128)))
    if not preview: Image.open(png).convert("RGB").save(os.path.join(ROOT, "pictures", case + ".webp"), quality=84, method=6)
    print("done", case, flush=True)
