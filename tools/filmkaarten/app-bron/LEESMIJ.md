# Bron van de app-schermen in de rondleiding (`../app/*.png`)

De zes schermen per taal (vandaag, klok, materiaal, meerwerk, overzicht, handtekening) komen uit een **widgettest** van de
mobiele app, gevoed met demogegevens. Ze staan hier zodat ze opnieuw te maken zijn: de appkloon zelf is tijdelijk en hoort niet
in git. Gemaakt op 09/12/2026 voor de rondleidingsfilm (beslist door Dominique: de app op een filmkaart).

**Opnieuw maken** (bv. bij een nieuwe appversie, of het klokbeeld 's ochtends):

```bash
git clone --branch v2.11.0 ~/projects/adm-nimble-flutter <kloon>   # een tag van de app; niet in de werkmap zelf
cp zz_film_tijdelijk_test.dart <kloon>/test/
python3 film_fixtures.py <kloon> <datum JJJJ-MM-DD>       # schrijft test/fixtures/film_{vandaag,werkbon}_{nl,fr}.json
cd <kloon> && flutter pub get && flutter test test/zz_film_tijdelijk_test.dart --dart-define=UIT=<map>
cp <map>/*.png ../app/                                      # 12 bestanden, 804 × 1748
```

⚠️ **Het klokbeeld volgt de klok van de computer.** Vóór 16 u laat de test de klok om 07:30 starten; daarna "nu min 2 u 14",
en dan staat er bv. *"Werk sinds 16:16"*. Maak de schermen dus in de voormiddag, en altijd alle zes met dezelfde datum (de kop van
de werkbon toont de datum van de fixtures).

Daarna de film opnieuw opnemen **zonder nieuwe stemkosten**: `node tools/films.mjs rondleiding --uitvoering=rondleiding --taal=nl
--uit-cache` (FR: met `FILM_TENANT=demo-fr` en `--taal=fr`).
