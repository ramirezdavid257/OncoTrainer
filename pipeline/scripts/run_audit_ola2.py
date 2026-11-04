import json, glob, re, os, html, sys

def nk(d):
    return re.sub(r'[^a-z0-9]', '_', d.lower().strip().replace('https://doi.org/', ''))

cache = {}
for f in glob.glob('pipeline/.cache/pubmed/*.json'):
    d = json.load(open(f, encoding='utf-8'))
    a = html.unescape(d.get('abstract', '') + ' ' + d.get('title', '')).replace('·', '.').replace('\u2009', ' ').replace('\xa0', ' ')
    a = re.sub(r'(?<=\d)[ ,](?=\d{3}\b)', '', a)
    a = re.sub(r'(?<![\d.])\.(\d)', r'0.\1', a)
    cache[nk(os.path.basename(f)[:-5])] = a

NUM = re.compile(r'(?<![\w.])\d+[.,]\d+(?![\w])')

def vals(a):
    return {round(float(m.group().replace(',', '.')), 6) for m in NUM.finditer(a)}

# Acronym mapping from 2026-11-01-estado-completo.md
acr = {}
for f in glob.glob('docs/review/*/2026-11-01-estado-completo.md'):
    for m in re.finditer(r'\| `[0-9a-f-]{36}` \| \*\*(.+?)\*\* \|.*?\| `(10\.[^`]+)`', open(f, encoding='utf-8').read()):
        acr[m.group(1)] = nk(m.group(2))

base = {}
for k in acr:
    b = re.sub(r'\s*\(.*\)$', '', k)
    base.setdefault(b, []).append(k)

out = 0
for f in sorted(glob.glob('docs/review/*/2026-11-02-ola2-lote1.md')):
    for b in re.split(r'\n(?=## \d+\. )', open(f, encoding='utf-8').read()):
        h = b.split('\n')[0]
        if not re.search(r'\[CASO CLÍNICO\]', h):
            continue
        # Only inspect the question body, exclude Checks section and Metadata
        body = re.split(r'\*\*Checks de verificación:\*\*', b)[0]
        body = re.split(r'\n---', body)[0]
        vig = re.search(r'\*\*Viñeta:\*\*(.*?)\*\*Pregunta', body, re.S)
        if vig:
            body = body.replace(vig.group(1), '')
        body = '\n'.join(l for l in body.split('\n') if not re.search(r'UUID|Guía clínica|Ensayos respaldados', l))
        body = re.sub(r'10\.\d{4,9}/\S+', '', body) # remove DOIs

        names = [n for bn, ks in base.items() if re.search(r'(?<![\w-])' + re.escape(bn) + r'(?![\w-])', body, re.I) for n in ks]
        dois = [nk(x.rstrip('.,;')) for x in re.findall(r'\[(10\.\d{4,9}/[^\]\s]+)\]', b) + re.findall(r'(10\.\d{4,9}/(?:[^\s\]`*()]|\([^\s()]*\))+)', b)]
        pool = set().union(*[vals(cache.get(acr.get(n, ''), '')) for n in names]) if names else set()
        pool = pool.union(*[vals(cache.get(d, '')) for d in dois])
        miss = []
        for m in NUM.finditer(body):
            v = round(float(m.group().replace(',', '.')), 6)
            ctx = body[max(0, m.start() - 60):m.end() + 25]
            if v in pool:
                continue
            if re.search(r'mg|mL|g/dL|cm\b|/m2|m²|mm|UI|µ|kg|ULN|LSN|mmol|ng', body[m.end():m.end() + 8]):
                continue
            if re.search(r'HR|IC|p [=<]|meses|odds|OR |%|pCR|ratio', ctx):
                miss.append((m.group(), ctx.replace('\n', ' ')))
        if miss:
            out += 1
            i = re.search(r'`(\w{8})`', b)
            iid = i.group(1) if i else '?'
            parts = os.path.normpath(f).split(os.sep)
            sc = parts[2] if len(parts) > 2 else parts[-2]
            print(f"\n## {sc} {iid} trials={names}")
            for n, c in miss[:6]:
                print('   ', n, '|', c)

print('\npiezas con cifras clínicas no respaldadas en texto de pregunta/opciones/justificación:', out)
