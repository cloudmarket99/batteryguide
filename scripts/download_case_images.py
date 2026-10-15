"""Download detail images -> public/sites/dansuim/cases/<slug>/NN.webp (max 1200w, q78)."""
import json, os, re, time, io
import requests
from PIL import Image

SRC = "docs/research/batterymonster/gallery_detail.json"
OUT = "docs/research/batterymonster/gallery_files.json"
DEST = "public/sites/dansuim/cases"
os.makedirs(DEST, exist_ok=True)

data = json.load(open(SRC, encoding="utf-8"))
sess = requests.Session()
sess.headers.update({"User-Agent": "Mozilla/5.0 (batteryguide-content-sync)"})

MODEL_RE = re.compile(r"\b([A-Z]{1,4}\d{2,4}[A-Z]?\d*)\b")

def model_of(title):
    m = MODEL_RE.findall(title)
    return (m[0].lower() if m else "battery")

files = {}
total_bytes = 0
for i, it in enumerate(data):
    slug = f"case-{i+1:03d}-{model_of(it['title'])}"
    d = os.path.join(DEST, slug)
    os.makedirs(d, exist_ok=True)
    local = []
    for j, im in enumerate(it.get("detail_images", [])):
        name = f"{j+1:02d}.webp"
        fp = os.path.join(d, name)
        if not os.path.exists(fp):
            try:
                r = sess.get(im["src"], timeout=40)
                r.raise_for_status()
                img = Image.open(io.BytesIO(r.content)).convert("RGB")
                if img.width > 1200:
                    img = img.resize((1200, int(img.height * 1200 / img.width)), Image.LANCZOS)
                img.save(fp, "WEBP", quality=78, method=6)
                time.sleep(0.15)
            except Exception as e:
                print(f"  SKIP {slug} {j+1}: {e}")
                continue
        total_bytes += os.path.getsize(fp) if os.path.exists(fp) else 0
        local.append(f"/sites/dansuim/cases/{slug}/{name}")
    files[it["detail_url"]] = {"slug": slug, "images": local}
    print(f"[{i+1}/{len(data)}] {slug} n={len(local)}")
    # checkpoint every 20
    if (i + 1) % 20 == 0:
        json.dump(files, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

json.dump(files, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"done: {len(files)} cases, {total_bytes/1048576:.1f} MB")
