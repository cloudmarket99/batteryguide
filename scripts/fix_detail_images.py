"""Re-fetch detail pages for full image sets (attached files live outside #bo_v_con)."""
import re, json, time
import requests
from bs4 import BeautifulSoup

BASE = "https://batterymonster.kr"
PATH = "docs/research/batterymonster/gallery_detail.json"
data = json.load(open(PATH, encoding="utf-8"))
sess = requests.Session()
sess.headers.update({"User-Agent": "Mozilla/5.0 (batteryguide-content-sync)"})

SKIP_SUB = ("/theme/", "/plugin/", "/img/", "no_profile", "share_", "kakao-icon", "home_btn")

for i, it in enumerate(data):
    try:
        r = sess.get(it["detail_url"], timeout=30)
        r.raise_for_status()
    except Exception as e:
        print(f"[{i+1}/{len(data)}] FAIL {e}")
        continue
    soup = BeautifulSoup(r.text, "html.parser")
    art = soup.select_one("article#bo_v") or soup
    imgs = []
    for img in art.select("img"):
        src = img.get("src", "")
        if not src or "/data/" not in src:
            continue
        if any(s in src for s in SKIP_SUB):
            continue
        if src.startswith("/"):
            src = BASE + src
        if "_400x260" in src:  # list thumbnail; large variant ends _1200x900
            continue
        alt = img.get("alt", "")
        if src not in [x["src"] for x in imgs]:
            imgs.append({"src": src, "alt": alt})
    it["detail_images"] = imgs
    print(f"[{i+1}/{len(data)}] {it['title'][:38]} imgs={len(imgs)}")
    time.sleep(0.25)

json.dump(data, open(PATH, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
from collections import Counter
print(dict(sorted(Counter(len(x.get("detail_images", [])) for x in data).items())))
