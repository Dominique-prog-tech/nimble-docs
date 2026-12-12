# Bouwt de fixtures voor het app-scherm van de dakfilm (tijdelijk, niet gecommit in de app): de werkbon van de dakwerf met het meerwerk
# "rot dakbeschot", zoals de dakgenerator het in Nimble zet (adm-nimble, TestData/Dak): Nederlands zoals demo-dak, Frans zoals demo-dak-fr.
#
#   python3 film_fixtures_dak.py <kloon> <dag JJJJ-MM-DD>      # de dag van de werkbon met het meerwerk (de werkdag vóór de opname)
#
# Schrijft test/fixtures/film_werkbon_dak_{nl,fr}.json. De namen, de werkorder en de tekst van het meerwerk MOETEN gelijk zijn aan die in
# de tenant van die taal: de film toont meteen daarna het scherm Meerwerken met dezelfde rij.
import json, sys
APP = sys.argv[1]; DAG = sys.argv[2]
TAAL = {
    'nl': dict(werkorder='EPDM-dakdichting', project='Renovatie plat dak Residentie Zonneweide', bon='Naden en details EPDM',
               meerwerk='Rot dakbeschot vervangen aan de noordkant, ±6 m² OSB 18 mm',
               ploeg=['Kenny Claes', 'Arne Verhoeven', 'Bart Mertens', 'Sam Hermans']),
    'fr': dict(werkorder='Étanchéité EPDM', project='Rénovation toit plat Résidence Beau Soleil', bon='Joints et détails EPDM',
               meerwerk='Remplacement du voligeage pourri côté nord, ±6 m² OSB 18 mm',
               ploeg=['Kevin Lambotte', 'Thomas Collard', 'Romain Hubert', 'Nicolas Simon']),
}
for taal, t in TAAL.items():
    w = json.load(open(f'{APP}/test/fixtures/werkbon_demo.json', encoding='utf-8'))
    w['dag'] = DAG
    w['werkorderCode'] = 'WO-2026-0004'
    w['werkorderOmschrijving'] = t['werkorder']
    w['projectNaam'] = t['project']
    w['omschrijving'] = t['bon']
    w['uitkomst'] = 'OpSchema'; w['volgendeStap'] = None
    w['ploegbaas'] = True; w['metReistijd'] = False
    w['meerwerk'] = {'gemeld': True, 'omschrijving': t['meerwerk'], 'bedrag': 540.0, 'status': 'Gemeld', 'beslist': False}
    # de ploeg dakwerken, ploegleider eerst; 8 u elk, zoals in de tenant
    w['uren'] = [{'medewerkerId': f'00000000-0000-0000-0000-0000000000d{i}', 'naam': n, 'uren': 8.0, 'inPloeg': True, 'ikZelf': i == 1}
                 for i, n in enumerate(t['ploeg'], 1)]
    w['materiaal'] = []   # een dakwerker boekt hier geen voorraad: de posten komen uit de offerte
    json.dump(w, open(f'{APP}/test/fixtures/film_werkbon_dak_{taal}.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f'film_werkbon_dak_{taal}.json geschreven voor', DAG)
