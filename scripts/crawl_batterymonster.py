"""Crawl batterymonster.kr tl_gallery list pages -> raw JSON."""
import re, json, os, time, html as htmlmod
import requests
from bs4 import BeautifulSoup

BASE = "https://batterymonster.kr"
OUT = "docs/research/batterymonster/gallery_list.json"
os.makedirs(os.path.dirname(OUT), exist_ok=True)

sess = requests.Session()
sess.headers.update({"User-Agent": "Mozilla/5.0 (batteryguide-content-sync)"})

items = {}  # detail_url -> record
page = 1
while True:
    url = f"{BASE}/bbs/board.php?bo_table=tl_gallery&page={page}"
    r = sess.get(url, timeout=30)
    r.raise_for_status()
    soup = BeautifulSoup(r.text, "html.parser")
    lis = soup.select("#gall_ul li.gall_li")
    if not lis:
        print(f"page {page}: no items, stop")
        break
    print(f"page {page}: {len(lis)} items")
    for li in lis:
        a_tit = li.select_one("a.bo_tit")
        a_img = li.select_one(".gall_img a")
        img = li.select_one(".gall_img img")
        cat = li.select_one("a.bo_cate_link")
        excerpt = li.select_one("span.bo_cnt")
        date = li.select_one(".gall_date")
        views = li.select_one(".gall_view")
        detail = (a_tit or a_img)["href"] if (a_tit or a_img) else ""
        if detail.startswith("/"):
            detail = BASE + detail
        title = htmlmod.unescape(a_tit.get_text(strip=True)) if a_tit else ""
        rec = {
            "detail_url": detail,
            "title": title,
            "category": cat.get_text(strip=True) if cat else "",
            "excerpt": excerpt.get_text(strip=True) if excerpt else "",
            "thumb": img["src"] if img and img.has_attr("src") else "",
            "thumb_alt": img.get("alt", "") if img else "",
            "date": date.get_text(strip=True) if date else "",
            "views": re.sub(r"\D", "", views.get_text() if views else ""),
            "list_page": page,
        }
        items[detail] = rec
    # next page link check
    nxt = soup.select_one("a.pg_page_next, .pg_next")
    total_m = re.search(r"Total\s*(\d+)건", r.text)
    if total_m:
        print("  total:", total_m.group(1))
    page += 1
    if page > 20:
        break
    time.sleep(0.4)

data = list(items.values())
json.dump(data, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("saved", len(data), "->", OUT)
