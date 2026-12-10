# Bron van de app-schermen in de rondleiding (`../app/*.png`)

De zes schermen per taal (vandaag, klok, materiaal, meerwerk, overzicht, handtekening) komen uit een **widgettest** van de
mobiele app, gevoed met demogegevens. Ze staan hier zodat ze opnieuw te maken zijn: de appkloon zelf is tijdelijk en hoort niet
in git. Gemaakt op 09/12/2026 voor de rondleidingsfilm (beslist door Dominique: de app op een filmkaart); het klokbeeld op
10/12/2026 vervangen.

**Opnieuw maken** (bv. bij een nieuwe appversie):

```bash
git clone --branch v2.11.0 ~/projects/adm-nimble-flutter <kloon>   # een tag van de app; niet in de werkmap zelf
cp zz_film_tijdelijk_test.dart <kloon>/test/
python3 film_fixtures.py <kloon> <datum JJJJ-MM-DD>       # schrijft test/fixtures/film_{vandaag,werkbon}_{nl,fr}.json
```

⚠️ **Het klokbeeld rekent met de klok van de computer** (`werkbon_scherm.dart`: `klokDuur(k.sinds, DateTime.now())`). De test
laat de klok om 07:00 starten; zonder ingreep toont het beeld dus de echte tijd sindsdien (om 06:00 negatief, om 16:00 "9 u").
Zet daarom in de KLOON (nooit in de app-repo) die ene `DateTime.now()` op een vaste tijd, zoals op 10/12/2026:

```bash
cd <kloon> && python3 - <<'PY'
p='lib/features/werkbon/werkbon_scherm.dart'; t=open(p).read()
a="Text(klokDuur(k.sinds, DateTime.now(), fr: fr)"
b="Text(klokDuur(k.sinds, const String.fromEnvironment('FILM_NU').isEmpty ? DateTime.now() : DateTime.parse(const String.fromEnvironment('FILM_NU')), fr: fr)"
assert t.count(a) == 1, 'regel niet gevonden: de app is veranderd, zoek de klokduur opnieuw'
open(p,'w').write(t.replace(a,b))
PY
flutter pub get && flutter test test/zz_film_tijdelijk_test.dart --dart-define=UIT=<map> --dart-define=FILM_NU=<datum>T09:30:00
for f in <map>/film-app-*.png; do cp "$f" ../app/"${f##*/film-app-}"; done   # 12 bestanden, 804 × 1748
```

Gebruik voor `FILM_NU` dezelfde datum als de fixtures: de kop van de werkbon toont die dag, en dan staat er
*"Werk sinds 07:00 · 2 u 30 min"*. Maak altijd alle twaalf schermen in één keer, met dezelfde datum.

Daarna de film opnieuw opnemen **zonder nieuwe stemkosten**: `node tools/films.mjs rondleiding --uitvoering=rondleiding --taal=nl
--uit-cache` (FR: met `FILM_TENANT=demo-fr` en `--taal=fr`).

⚠️ **Een nieuwe opname verschuift de hoofdstuktijden, en de website kent die niet vanzelf.** Sinds 10/12/2026 staat de rondleiding
op www.nimble-erp.eu/rondleiding (en /fr/visite-guidee, /en/tour) met klikbare hoofdstukken. De begintijden staan met de hand in
`nimble-website/src/data/rondleiding.ts`. Na een nieuwe upload (`bunny.mjs publiceer`, `naar-website`, push) moet je content-hub dus
ook per hoofdstuk "stem begint" en "klik" bezorgen. Klik = einde van de stem van het vorige hoofdstuk + 1 s, naar beneden afgerond;
het eerste hoofdstuk is 0. Beide waarden staan in `films-uitslag.json` onder `hoofdstukken`.
