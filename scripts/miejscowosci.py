"""Buduje podpowiedzi miejscowości (public/miejscowosci/*.json) z danych GeoNames (CC BY 4.0).

Pobierz z https://download.geonames.org/export/dump/ do jednego folderu:
PL.txt (z PL.zip) i admin2Codes.txt. Potem:
    python3 scripts/miejscowosci.py <folder>
"""
import collections, json, pathlib, re, shutil, sys, unicodedata

src = pathlib.Path(sys.argv[1])
out = pathlib.Path(__file__).parent.parent / 'public' / 'miejscowosci'
WOJ = {'72': 'dolnośląskie', '73': 'kujawsko-pomorskie', '74': 'łódzkie', '75': 'lubelskie', '76': 'lubuskie', '77': 'małopolskie',
       '78': 'mazowieckie', '79': 'opolskie', '80': 'podkarpackie', '81': 'podlaskie', '82': 'pomorskie', '83': 'śląskie',
       '84': 'świętokrzyskie', '85': 'warmińsko-mazurskie', '86': 'wielkopolskie', '87': 'zachodniopomorskie'}

ANGIELSKIE = {'Warsaw': 'Warszawa'}  # GeoNames podaje tu nazwę angielską


def norm(s):  # to samo robi src/places.ts
    s = unicodedata.normalize('NFD', s.lower().replace('ł', 'l').replace('ß', 'ss').replace('ø', 'o'))
    return ' '.join(re.sub(r'[^a-z0-9]+', ' ', ''.join(c for c in s if not unicodedata.combining(c))).split())


def rows(name):
    with open(src / name, encoding='utf-8') as f:
        for line in f:
            yield line.rstrip('\n').split('\t')


powiat = {r[0]: r[1] for r in rows('admin2Codes.txt') if r[0].startswith('PL.')}
places = []
seen = set()
for r in rows('PL.txt'):
    if r[6] != 'P' or r[7] in ('PPLX', 'PPLH', 'PPLQ', 'PPLW', 'PPLCH'):
        continue
    p = powiat.get(f'PL.{r[10]}.{r[11]}', '')
    p = p.replace('Powiat ', 'pow. ', 1) if p.startswith('Powiat ') and p[7:8].islower() else ''
    region = ', '.join(x for x in (p, WOJ.get(r[10], '')) if x)
    name = ANGIELSKIE.get(r[1], r[1])
    if (name, region) in seen:
        continue
    seen.add((name, region))
    places.append((-int(r[14] or 0), name, region, round(float(r[4]), 2), round(float(r[5]), 2)))
places.sort()
shards = collections.defaultdict(list)
for _, name, region, lat, lon in places:
    key = norm(name)[:2].replace(' ', '')
    if len(key) == 2:
        shards[key].append([name, region, lat, lon])
shutil.rmtree(out, ignore_errors=True)
out.mkdir(parents=True)
for key, items in shards.items():
    (out / f'{key}.json').write_text(json.dumps(items, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
print(len(places), 'nazw,', len(shards), 'plików')
