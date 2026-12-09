# Bouwt de fixtures voor de app-schermen van de rondleidingsfilm (tijdelijk, niet gecommit).
# NL: de echte demo-antwoorden, met de datum op vandaag en de ploeg van de demo.
# FR: dezelfde, vertaald met het woordenboek van demo-fr (TestData/demo-fr.json), zodat ze bij demo-fr passen.
import json, sys, re, datetime
APP = sys.argv[1]; VANDAAG = sys.argv[2]
FR = json.load(open('/Users/dominique/projects/adm-nimble/src/Host/Nimble.Host.Web/TestData/demo-fr.json', encoding='utf-8'))
EXTRA = {'Residentie ': 'Résidence '}
sleutels = sorted([k for k in FR if len(k) >= 6], key=len, reverse=True)
onvertaald = set()
PATROON = re.compile('|'.join(re.escape(k) for k in sorted(sleutels + list(EXTRA), key=len, reverse=True)))
def fr(s):
    if s in FR: return FR[s]
    # Eén doorgang, langste sleutel eerst: wat al vertaald is, wordt niet opnieuw doorzocht ("sanitaire" → "sanitairee").
    t = PATROON.sub(lambda m: {**FR, **EXTRA}[m.group(0)], s)
    if t == s and re.search(r'[a-z]{3}', s): onvertaald.add(s)
    return t
def vertaal(o, sleutel=None):
    if isinstance(o, dict): return {k: vertaal(v, k) for k, v in o.items()}
    if isinstance(o, list): return [vertaal(v) for v in o]
    if isinstance(o, str) and sleutel not in ('id','dag','status','uitkomst','soort','sinds','code','werkorderCode','eenheid','artikelId','land') and not re.fullmatch(r'[0-9a-f-]{36}', o):
        return fr(o)
    return o
lees = lambda n: json.load(open(f'{APP}/test/fixtures/{n}', encoding='utf-8'))
# Vandaag: de echte demodag, op vandaag gezet.
v = lees('vandaag_demo.json'); v['dag'] = VANDAAG
# Een botsingsmelding tussen twee blokken hoort niet in een rondleiding: de opmerking van het tweede blok valt weg.
for blok in v['blokken']:
    if blok.get('opmerking') == 'Botst met de werf ervoor.': blok['opmerking'] = None
# De werkbon: WO-2026-002 van vandaag, de ploeg zoals in de demo, de klok gestart door de ploegbaas.
w = lees('werkbon_demo.json')
w['dag'] = VANDAAG; w['ploegbaas'] = True; w['metReistijd'] = False; w['uitkomst'] = 'OpSchema'
w['omschrijving'] = 'Appartement 3 gedaan. In appartement 4 zat een balk waar de leiding door moest.'
w['uren'] = [u for u in w['uren'] if u['naam'] not in ('Jan Monteur', 'Lien Vergauwen')]
for u in w['uren']: u['ikZelf'] = u['naam'] == 'Kris Van Damme'; u['uren'] = None
w['meerwerk'] = {'gemeld': True, 'omschrijving': 'Kernboring door de dragende balk — niet in de offerte begrepen.', 'bedrag': 480.0, 'status': 'Gemeld', 'beslist': False}
w['materiaal'] = [
  {'id': '00000000-0000-0000-0000-0000000000a1', 'artikelId': '00000000-0000-0000-0000-0000000000b1', 'code': 'SAN-1040', 'naam': 'Meerlagenbuis 16x2 mm', 'eenheid': 'm', 'hoeveelheid': 24.0},
  {'id': '00000000-0000-0000-0000-0000000000a2', 'artikelId': '00000000-0000-0000-0000-0000000000b2', 'code': 'SAN-1050', 'naam': 'Afvoerbuis PVC 40 mm', 'eenheid': 'm', 'hoeveelheid': 6.0},
  {'id': '00000000-0000-0000-0000-0000000000a3', 'artikelId': '00000000-0000-0000-0000-0000000000b3', 'code': 'SAN-1001', 'naam': 'Wastafel keramiek 60 cm', 'eenheid': 'st', 'hoeveelheid': 1.0},
]
for taal in ('nl', 'fr'):
    for naam, o in (('vandaag', v), ('werkbon', w)):
        uit = o if taal == 'nl' else vertaal(o)
        json.dump(uit, open(f'{APP}/test/fixtures/film_{naam}_{taal}.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('ONVERTAALD (FR):', sorted(onvertaald))
