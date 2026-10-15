"""Fetch each tl_gallery detail page -> structured JSON (body, images, faqs, date)."""
import re, json, os, time, html as htmlmod
import requests
from bs4 import BeautifulSoup

BASE = "https://batterymonster.kr"
SRC = "docs/research/batterymonster/gallery_list.json"
OUT = "docs/research/batterymonster/gallery_detail.json"
os.makedirs(os.path.dirname(OUT), exist_ok=True)

items = json.load(open(SRC, encoding="utf-8"))
sess = requests.Session()
sess.headers.update({"User-Agent": "Mozilla/5.0 (batteryguide-content-sync)"})

results = []
for i, it in enumerate(items):
    url = it["detail_url"]
    try:
        r = sess.get(url, timeout=30)
        r.raise_for_status()
    except Exception as e:
        print(f"[{i+1}/{len(items)}] FAIL {url} {e}")
        results.append({**it, "error": str(e)})
        continue
    soup = BeautifulSoup(r.text, "html.parser")
    con = soup.select_one("#bo_v_con")
    body_paras, headings, bullets, faqs, hashtags = [], [], [], [], []
    images = []
    if con:
        for img in con.select("img"):
            src = img.get("src", "")
            if src.startswith("/"):
                src = BASE + src
            if src and "batterymonster.kr/data/" in src and "thumb-" not in src:
                alt = img.get("alt", "")
                if src not in [x["src"] for x in images]:
                    images.append({"src": src, "alt": alt})
        # text blocks in order
        for el in con.select("p, h2, h3, li"):
            t = htmlmod.unescape(el.get_text(" ", strip=True))
            if not t or len(t) < 2:
                continue
            if el.name == "h2":
                headings.append(t)
            elif el.name == "h3":
                faqs.append(t)
            elif el.name == "li":
                bullets.append(t)
            else:
                if t.startswith("#"):
                    hashtags = re.findall(r"#(\S+)", t)
                else:
                    body_paras.append(t)
    # pair h3 questions with following p answers
    faq_pairs = []
    if con:
        for h3 in con.select("h3"):
            q = h3.get_text(strip=True)
            a = ""
            nxt = h3.find_next_sibling()
            while nxt and nxt.name not in ("h2", "h3"):
                if nxt.name == "p":
                    a += nxt.get_text(" ", strip=True) + " "
                nxt = nxt.find_next_sibling()
            faq_pairs.append({"q": q, "a": a.strip()})
    # published date
    pub = ""
    m = soup.select_one('meta[property="article:published_time"]')
    if m and m.has_attr("content"):
        pub = m["content"][:10]
    og_img = ""
    og = soup.select_one('meta[property="og:image"]')
    if og and og.has_attr("content"):
        og_img = og["content"]
    results.append({
        **it, "published": pub, "og_image": og_img,
        "body_paras": body_paras, "headings": headings,
        "bullets": bullets, "faq_pairs": faq_pairs,
        "hashtags": hashtags, "detail_images": images,
    })
    print(f"[{i+1}/{len(items)}] {it['title'][:40]} | paras={len(body_paras)} imgs={len(images)} faqs={len(faq_pairs)}")
    time.sleep(0.3)

json.dump(results, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
ok = sum(1 for x in results if not x.get("error"))
print("saved", len(results), "ok:", ok, "->", OUT)
