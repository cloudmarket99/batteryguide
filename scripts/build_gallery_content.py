"""Build new src/data/gallery.json from batterymonster source + local images.
New unique titles (5-pattern rotation), TL;DR + story sections per writing guide,
핵심요약/작업기준 format preserved, local image links, source attribution."""
import json, re

DET = "docs/research/batterymonster/gallery_detail.json"
FILES = "docs/research/batterymonster/gallery_files.json"
OUT = "src/data/gallery.json"

data = json.load(open(DET, encoding="utf-8"))
files = json.load(open(FILES, encoding="utf-8"))

BRANDS = ["아트라스BX", "로케트", "델코", "세방전지", "GS", "파나소닉"]
MODEL_RE = re.compile(r"\b([A-Z]{2,4}\d{2,4}[A-Z]?)\b")
CAP_RE = re.compile(r"(\d{2,4}\s?AH|\d{2}V)\b")

def brand_of(t):
    for b in BRANDS:
        if b in t:
            return b
    if "Atlas" in t:
        return "아트라스BX"
    if "Rocket" in t:
        return "로케트"
    if "Delkor" in t:
        return "델코"
    return "산업용 배터리"

def model_of(t):
    m = MODEL_RE.findall(t)
    if m:
        # prefer most frequent-looking (longest) token
        return sorted(m, key=len, reverse=True)[0]
    c = CAP_RE.findall(t)
    return c[0].replace(" ", "") if c else ""

def site_of(t, brand, model):
    s = t
    s = s.replace("산업용배터리 교체설치 사례", "").replace("산업용배터리 교체 설치 사례", "")
    s = s.replace("교체설치 사례", "").replace("교체 설치 사례", "")
    for tok in [brand, model, "아트라스BX", "로케트", "델코", "세방전지", "AtlasBX", "  "]:
        s = s.replace(tok, "")
    s = re.sub(r"\s+", " ", s).strip(" -·|,")
    return s or "현장"

def classify(site, model=""):
    s = site
    if re.search(r"은행|농협|증권|보험|WM센터|인재원|그룹본사|전원시스템|시스템|산업\b", s):
        return ("금융·기업시설", "UPS·전산전원")
    if re.search(r"병원|의료원|요양", s):
        return ("의료시설", "비상발전기·의료전원")
    if re.search(r"시청|구청|세무서|주민센터|공사|관리사무소|터널|구청", s):
        return ("공공기관", "UPS·비상전원")
    if re.search(r"대학교|학교|법학관|연구소", s):
        return ("교육·연구시설", "UPS·실험전원")
    if re.search(r"아파트|오피스텔|주상복합|데시앙|한아름|자이|래미안", s):
        return ("공동주택", "비상발전기")
    if re.search(r"백화점|CC\b|골프|호텔|사격장|파크|GS\b|애경", s):
        return ("상업·레저시설", "UPS·비상전원")
    if re.search(r"공장|산단|산업|물류|LCNG|발전|에너지|소각장|정류기|ESS", s):
        return ("공장·에너지현장", "UPS·설비전원")
    m = model.strip()
    if m:
        return (f"{m} 교체 현장", "UPS·비상전원")
    return ("산업용 현장", "UPS·비상전원")

def short_model(brand, model):
    return f"{brand} {model}".strip() if model else brand

used_titles = set()

def new_title(i, site, brand, model, fac, equip, n):
    bm = short_model(brand, model)
    pats = [
        f"{site} 정전 대비 {model or '배터리'} 교체 — {fac} 전원 안정화 기록",
        f"{site} {bm} 설치 현장: 교체 전 점검 5가지와 전·후 사진 {n}장",
        f"{site} {bm} {n}장 기록, 백업전원 복구까지 5단계",
        f"노후 방전 vs 신품 {model or '배터리'}: {site} 교체 사례로 보는 차이",
        f"{site}, {bm}로 {equip} 걱정 끝낸 방법",
    ]
    t = pats[i % 5]
    if t in used_titles:
        t = f"{t} · 추가 기록"
    used_titles.add(t)
    return t

out = []
for i, it in enumerate(data):
    f = files.get(it["detail_url"], {})
    slug = f.get("slug", f"case-{i+1:03d}")
    images = f.get("images", [])
    brand = brand_of(it["title"])
    model = model_of(it["title"])
    site = site_of(it["title"], brand, model)
    fac, equip = classify(site, model)
    n = len(images)
    paras = it.get("body_paras", [])
    bullets = it.get("bullets", [])
    faqs = it.get("faq_pairs", [])[:5]

    def P(idx, fb=""):
        return paras[idx] if idx < len(paras) else fb

    tldr = [
        P(1, f"{site}의 {short_model(brand, model)} 교체로 {equip} 안정성을 높인 작업입니다."),
        (P(0)[:150] + ("…" if len(P(0)) > 150 else "")) if P(0) else "",
        (P(6)[:150] + ("…" if len(P(6)) > 150 else "")) if len(paras) > 6 else "",
    ]
    story = [
        {"h": "이번 현장에서 교체가 필요했던 이유", "p": P(2)},
        {"h": f"{short_model(brand, model)} 적용 포인트", "p": P(3)},
        {"h": "작업 전 확인한 안전 체크리스트", "p": P(4), "list": bullets},
        {"h": "현장 작업은 이렇게 진행됐습니다", "p": P(5)},
        {"h": "교체 후 관리 방법", "p": P(6)},
    ]
    story = [s for s in story if s["p"]]
    cta = next((p for p in paras if "보내주세요" in p or "상담 안내" in p), "")
    tags = [brand, model, fac, "UPS배터리교체", "산업용배터리", "폐배터리회수"]
    tags += [h for h in it.get("hashtags", [])[:4] if h not in tags]
    tags = [t for t in tags if t][:8]

    entry = {
        "slug": slug,
        "category": fac,
        "date": it.get("published") or "2026-01-01",
        "title": new_title(i, site, brand, model, fac, equip, n),
        "summary": (f"{site} {fac}의 {equip} 안정화를 위한 {short_model(brand, model)} 교체 현장 기록입니다. "
                    f"교체 전 진단과 {n}장의 설치 전·후 사진, 단자 체결 확인부터 폐배터리 회수까지 정리했습니다."),
        "work": f"{fac} {equip} 배터리 교체 및 설치",
        "battery": short_model(brand, model) or "현장 규격 산업용 배터리",
        "steps": "사전 준비, 기존 배터리 점검, 분리 작업, 신품 설치, 마무리 확인",
        "img": images[0] if images else (it.get("thumb") or ""),
        "images": images,
        "site": site,
        "brand": brand,
        "model": model,
        "facility": fac,
        "tldr": [t for t in tldr if t],
        "story": story,
        "checklist": bullets,
        "faq": faqs,
        "tags": tags,
        "cta": cta,
        "source_url": it["detail_url"],
        "source_title": it["title"],
    }
    out.append(entry)

# uniqueness assertions
titles = [e["title"] for e in out]
slugs = [e["slug"] for e in out]
assert len(set(titles)) == len(titles), "duplicate titles!"
assert len(set(slugs)) == len(slugs), "duplicate slugs!"

json.dump(out, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("wrote", len(out), "->", OUT)
print("sample:", out[0]["slug"], "|", out[0]["title"])
print("cats:", dict(sorted(__import__("collections").Counter(e["category"] for e in out).items())))
