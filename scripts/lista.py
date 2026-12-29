# Elenco di tutto cio' che serve senza rete: file del sito (dentro sw.js) e immagini usate (dati/offline.json)
import re,json,glob,os
G=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(G)
t=open('index.html').read()
loc=["./","./index.html","./manifest.webmanifest","./favicon.png","./crediti.html","./privacy.html","./insegnanti.html","./config.js"]
loc+=["./"+s for s in re.findall(r'<script src="([\w-]+\.js\?v=\d+)"',t)]
loc+=sorted("./"+f for d in('icons','fonts') for f in glob.glob(d+'/*'))
dati=sorted("./"+f for f in glob.glob('dati/*.json')+glob.glob('dati/confini/*.json') if not f.endswith(('offline.json','aggiornamenti.json')))
im=set()
for f in sorted(glob.glob('*.js'))+['index.html']:
    if f in('sw.js','offline.js','config.js'):continue
    x=open(f).read()
    for m in re.findall(r'"((?:[^"\\\n]|\\.){3,240}?\.(?:jpe?g|png|svg|webp|gif|tiff?))"',x,re.I):
        try:n=json.loads('"'+m+'"')
        except Exception:continue
        if '/' in n or n.startswith(('http','data:','.')) or '<' in n or '=' in n:continue
        im.add(n)
json.dump({"dati":dati,"img":sorted(im)},open('dati/offline.json','w'),ensure_ascii=False,separators=(',',':'))
s=open('sw.js').read();a=s.index('/*LISTA*/');b=s.index('/*FINE*/')
open('sw.js','w').write(s[:a]+'/*LISTA*/'+json.dumps(loc,ensure_ascii=False)+s[b:])
print('file',len(loc),'dati',len(dati),'immagini',len(im))
