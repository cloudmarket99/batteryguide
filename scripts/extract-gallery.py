import re,html,json,os,sys,urllib.request,urllib.parse
R='docs/research/dansuim/gal'
out=[]
for fn in sorted(os.listdir(R),key=lambda x:-int(re.search(r'\d+',x).group())):
    slug=fn[:-5]; s=open(f'{R}/{fn}',encoding='utf8').read()
    s=re.sub(r'<script.*?</script>|<style.*?</style>|<svg.*?</svg>','',s,flags=re.S)
    t=[html.unescape(x.strip()) for x in re.sub(r'<[^>]+>','\n',s).split('\n') if x.strip()]
    try:
        i=t.index('설치 사례로 돌아가기')
    except ValueError: continue
    cat=t[i+1]; date=t[i+2].lstrip('· ').strip(); title=t[i+3]; summ=t[i+4]
    def after(k):
        return t[t.index(k)+1] if k in t else ''
    imgs=[]
    for m in re.findall(r'https://bf\.dansuim\.com/api/v1/download/[^"\'\&<\s)]+',s):
        m=urllib.parse.unquote(m).replace('&#x27;','')
        if m not in imgs: imgs.append(m)
    out.append(dict(slug=slug,category=cat,date=date.replace('.','-'),title=title,summary=summ,work=after('작업 구분'),battery=after('적용 배터리'),steps=after('진행 단계'),img=imgs[0] if imgs else ''))
json.dump(out,open('src/data/gallery.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print(len(out),sum(1 for o in out if o['img']))
