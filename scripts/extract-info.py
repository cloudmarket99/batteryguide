import re,html,json,glob,os
out=[]
order=[l.strip('/') for l in re.findall(r'href="/practical-info/([^"/]+)/"',open('docs/research/dansuim/pages/practical-info.html',encoding='utf8').read())]
seen=[];[seen.append(x) for x in order if x not in seen]
for slug in seen:
    s=open(f'docs/research/dansuim/info/{slug}.html',encoding='utf8').read()
    s=re.sub(r'<script.*?</script>|<style.*?</style>|<svg.*?</svg>','',s,flags=re.S)
    t=[html.unescape(x.strip()) for x in re.sub(r'<[^>]+>','\n',s).split('\n') if x.strip()]
    i=t.index('실용 정보로 돌아가기')
    cat,read,title,summ,lead=t[i+1],t[i+3],t[i+4],t[i+5],t[i+6]
    j=t.index('바로 확인할 체크리스트') if '바로 확인할 체크리스트' in t else None
    body=t[i+7:j] if j else t[i+7:t.index('상담 연락처')]
    secs=[dict(h=body[k],p=body[k+1]) for k in range(0,len(body)-1,2)]
    check=[];pts=[]
    if j:
        k=j+1
        while t[k]!='핵심 포인트':
            if not t[k].isdigit(): check.append(t[k])
            k+=1
        k+=1
        while t[k]!='상담 연락처': pts.append(t[k]);k+=1
    out.append(dict(slug=slug,category=cat,read=read,title=title,summary=summ,lead=lead,sections=secs,checklist=check,points=pts,image=f'/sites/dansuim/practical-info/{slug}.jpg'))
json.dump(out,open('src/data/info.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
print(len(out),[len(o['sections']) for o in out][:8],[len(o['checklist']) for o in out][:8])
