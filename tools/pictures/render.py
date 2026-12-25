"""Renders Talist's case pictures. Only needed to change a picture; the app itself uses the finished files in pictures/.

    pip install bpy pillow numpy fonttools brotli
    python tools/pictures/render.py one-way-tracks          one picture (the first run downloads the models, see models.py)
    python tools/pictures/render.py --preview the-reading   small and quick, stays in tools/pictures/work
    python tools/pictures/render.py                         all of them (about half an hour on four cores)
    python tools/pictures/render.py --space the-reading     the space around a picture, from spaces.py (about ten minutes each); goes to spaces/the-reading-new.webp.
                                                            Give it the next number and write that number in js/space.js, so that phones fetch the new one
"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); sys.path.insert(0, HERE)
import models; models.fetch()
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from PIL import Image, ImageDraw
import kit, scenes, spaces

PARTS = {"sunrise_photo": ["rooftop"], "fast_drive": ["gate", "petrol"]}  # pictures inside pictures come first
SHEETS = {"memory_palace": ["palace_door", "palace_mirror", "palace_stairs", "palace_bed"]}  # four pictures on one sheet, two by two
ALL = [f[:-5] for f in sorted(os.listdir(os.path.join(ROOT, "pictures"))) if f.endswith(".webp")]
args = [a for a in sys.argv[1:] if not a.startswith("--")]; preview = "--preview" in sys.argv
os.makedirs(os.path.join(kit.WORK, "sub"), exist_ok=True)
for src, name, weight in (("hanken", "ui", 650), ("literata-italic", "book", 500)):
    font = instantiateVariableFont(TTFont(os.path.join(ROOT, "fonts", src + ".woff2")), {"wght": weight}); font.flavor = None; font.save(kit.WORK + "fonts/" + name + ".ttf")

def draw(name, path, *size):
    kit.start(); exposure = getattr(scenes, name)() or 0; kit.render(path, *size, exp=exposure)

for case in args or ALL:
    name = case.replace("-", "_")
    if "--space" in sys.argv:
        if not hasattr(spaces, name): continue
        png = kit.WORK + "space-" + case + ".png"; kit.start(); exposure = getattr(spaces, name)() or 0; kit.space(png, *((5, 12) if preview else (20, 48)), exposure)
        if not preview: os.makedirs(os.path.join(ROOT, "spaces"), exist_ok=True); Image.open(png).convert("RGB").save(os.path.join(ROOT, "spaces", case + "-new.webp"), quality=80, method=6)
        print("done", case, flush=True); continue
    for part in PARTS.get(name, []): draw(part, kit.WORK + "sub/" + part + ".png", 800, 560, 40 if preview else 128)
    if name in SHEETS:
        for part in SHEETS[name]: draw(part, kit.WORK + "sub/" + part + ".png", 540, 300, 24 if preview else 128)
        sheet = Image.new("RGBA", (1080, 600)); mask = Image.new("L", (2160, 1200)); ImageDraw.Draw(mask).rounded_rectangle((20, 20, 2139, 1179), 130, fill=255); mask = mask.resize((540, 300), Image.LANCZOS)
        for i, part in enumerate(SHEETS[name]): sheet.paste(Image.open(kit.WORK + "sub/" + part + ".png").convert("RGB"), (i % 2 * 540, i // 2 * 300), mask)
        sheet.save(kit.WORK + case + ".png") if preview else sheet.save(os.path.join(ROOT, "pictures", case + ".webp"), quality=86, method=6)
        print("done", case, flush=True); continue
    png = kit.WORK + case + ".png"; draw(name, png, *((720, 400, 20) if preview else (1080, 600, 128)))
    if not preview: Image.open(png).convert("RGB").save(os.path.join(ROOT, "pictures", case + ".webp"), quality=84, method=6)
    print("done", case, flush=True)
