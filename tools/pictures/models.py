"""Downloads the free models that the scenes use into work/models (about 280 MB, once). Everything here is CC0 (public domain).

People     MakeHuman: base mesh, skeleton, clothes and hair   makehumancommunity.org
Vehicles   Free Low Poly Vehicles Pack by rgsdev              opengameart.org/content/free-low-poly-vehicles-pack
Furniture  Ultimate House Interior Pack by Quaternius         opengameart.org/content/lowpoly-house-interior-pack
Writing    Homemade Apple (Apache 2.0) and Nothing You Could Do (OFL), Google Fonts
"""
import os, shutil, urllib.request, zipfile
HERE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "work")
OGA = "https://opengameart.org/sites/default/files/"
MH = "https://raw.githubusercontent.com/makehumancommunity/makehuman/master/makehuman/data/"
GF = "https://raw.githubusercontent.com/google/fonts/main/"
ZIPS = {"veh": OGA + "free_low_poly_vehicles_pack_by_rgsdev.zip", "house": OGA + "ultimate_house_interior_pack_-_june_2020.zip",
        "mh": "https://files.makehumancommunity.org/asset_packs/makehuman_system_assets/makehuman_system_assets_cc0.zip"}
FILES = {"models/base.obj": MH + "3dobjs/base.obj", "models/default.mhskel": MH + "rigs/default.mhskel", "models/default_weights.mhw": MH + "rigs/default_weights.mhw",
         "fonts/homemadeapple.ttf": GF + "apache/homemadeapple/HomemadeApple-Regular.ttf", "fonts/nothingyoucoulddo.ttf": GF + "ofl/nothingyoucoulddo/NothingYouCouldDo.ttf"}
MACRO = [f"{r}-{g}-{a}" for r in ("caucasian", "african", "asian") for g in ("male", "female") for a in ("young", "old")] + [f"universal-{g}-{a}-averagemuscle-averageweight" for g in ("male", "female") for a in ("young", "old")]
FACE = ["mouth-open", "mouth-depression", "eyebrows-left-inner-up", "eyebrows-right-inner-up"]
FILES.update({f"models/targets/{n}.target": MH + "targets/macrodetails/" + n + ".target" for n in MACRO})
FILES.update({f"models/targets/{n}.target": MH + "targets/expression/units/caucasian/" + n + ".target" for n in FACE})

def get(url, path):
    if os.path.exists(path): return
    os.makedirs(os.path.dirname(path), exist_ok=True); print("downloading", os.path.basename(path), flush=True)
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "talist-pictures/1.0"}), timeout=120) as r, open(path + ".part", "wb") as f: shutil.copyfileobj(r, f)
    os.replace(path + ".part", path)

def fetch():
    for name, url in FILES.items(): get(url, os.path.join(HERE, name))
    for name, url in ZIPS.items():
        folder = os.path.join(HERE, "models", name)
        if os.path.isdir(folder): continue
        z = os.path.join(HERE, name + ".zip"); get(url, z)
        with zipfile.ZipFile(z) as f:
            for i in f.infolist(): # vehicles and furniture: only the model files, without their folders; people: the folders matter
                if i.is_dir() or (name != "mh" and not i.filename.lower().endswith((".fbx" if name == "veh" else (".obj", ".mtl")))): continue
                part = i.filename if name == "mh" else os.path.basename(i.filename); to = os.path.normpath(os.path.join(folder, part))
                if not to.startswith(folder + os.sep): continue
                os.makedirs(os.path.dirname(to), exist_ok=True)
                with f.open(i) as r, open(to, "wb") as w: shutil.copyfileobj(r, w)

if __name__ == "__main__": fetch()
