import re,html,sys
s=open(sys.argv[1],encoding='utf8').read()
s=re.sub(r'<script.*?</script>|<style.*?</style>|<svg.*?</svg>','',s,flags=re.S)
imgs=re.findall(r'<img[^>]+src="([^"]+)"',s)
t=re.sub(r'<[^>]+>','\n',s)
t=[html.unescape(x.strip()) for x in t.split('\n') if x.strip()]
print('\n'.join(t)[:int(sys.argv[2])]);print('IMGS',imgs[:12])
