import json,glob,re,os,html,sys
def nk(d): return re.sub(r'[^a-z0-9]','_',d.lower().strip().replace('https://doi.org/',''))
cache={}
for f in glob.glob('pipeline/.cache/pubmed/*.json'):
  d=json.load(open(f, encoding='utf-8')); a=html.unescape(d.get('abstract','')+' '+d.get('title','')).replace('·','.').replace(' ',' ').replace('\xa0',' ')
  a=re.sub(r'(?<=\d)[ ,](?=\d{3}\b)','',a)
  a=re.sub(r'(?<![\d.])\.(\d)',r'0.\1',a)
  cache[nk(os.path.basename(f)[:-5])]=a
NUM=re.compile(r'(?<![\w.])\d+(?:[.,]\d+)?(?![\w])')
def vals(a):
  out=set()
  for m in NUM.finditer(a):
    try: out.add(round(float(m.group().replace(',','.')),6))
    except: pass
  return out
cv={k:vals(v) for k,v in cache.items()}
SKIP={1,2,3,4,5,6,7,8,9,10,11,12,14,18,20,21,24,25,28,30,36,50,60,95,90,99,100}
raw_files=sys.argv[1:]
files = []
for rf in raw_files:
  matched = glob.glob(rf)
  if matched:
    files.extend(matched)
  else:
    files.append(rf)
res={};BODIES={}
for f in files:
  for b in re.split(r'\n(?=## )',open(f, encoding='utf-8').read()):
    if not b.startswith('## '): continue
    h=b.split('\n')[0]; i=re.search(r'`(\w{8})`',h); 
    if not i: continue
    dois=[nk(x.rstrip('.,;')) for x in re.findall(r'\[(10\.\d{4,9}/[^\]\s]+)\]',b)+re.findall(r'(10\.\d{4,9}/(?:[^\s\]`*()]|\([^\s()]*\))+)',b)]
    pool=set().union(*[cv.get(d,set()) for d in dois]) if dois else set()
    body=re.split(r'\*\*Abstract Snapshot:\*\*',b)[0]
    body=re.sub(r'\(?10\.\d{4,9}/(?:[^\s\]`*()]|\([^\s()]*\))+','',body)
    body='\n'.join(l for l in body.split('\n') if not re.search(r'UUID|Source Key|Dificultad|PMID|\*\*Fase|\*\*N:|Guía clínica|\d{4};\s*\d+|Cita|Referencia|Vancouver',l))
    miss=sorted({n for n in NUM.findall(body) if round(float(n.replace(',','.')),6) not in SKIP and round(float(n.replace(',','.')),6) not in pool})
    tipo='ENSAYO' if '[ENSAYO]' in h else 'CASO' if '[CASO' in h else 'OTRO'
    if miss and dois: BODIES[i.group(1)]=body; res[i.group(1)]=(f.split('/')[2],tipo,re.sub(r'.*\] ','',h).split(' · ')[0][:60],miss)
for k,(s,t,ti,m) in res.items():
  m=[n for n in m if not re.fullmatch(r'(19|20)\d\d|\d{4,}',n)]
  if not m: continue
  print(f"\n### {s} {t} {k} {ti} -> {m}")
  for n in m:
    for c in re.finditer(r'.{0,70}(?<![\w.])'+re.escape(n)+r'(?![\w]).{0,40}',BODIES[k]): print('   ·',c.group().strip()); break
print('piezas con cifras fuera de los abstracts citados:',len(res))
