# Bouwt de fixtures voor het app-scherm van de tuinfilm (tijdelijk, niet gecommit in de app): de werkbon van vandaag op de tuinwerf, met de klok
# die de ploegbaas om 07:00 startte voor de hele ploeg, zoals de tuingenerator de werf in Nimble zet (adm-nimble, TestData/Tuin): Nederlands
# zoals demo-tuin, Frans zoals demo-tuin-fr.
#
#   python3 film_fixtures_tuin.py <kloon> <dag JJJJ-MM-DD>      # de dag van de opname ("vandaag" van de werf)
#
# Schrijft test/fixtures/film_werkbon_tuin_{nl,fr}.json. De namen, de werkorder en het project MOETEN gelijk zijn aan die in de tenant van die
# taal: de film toont meteen daarna de werkbonnen van dezelfde werf.
import json, sys
APP = sys.argv[1]; DAG = sys.argv[2]
TAAL = {
    'nl': dict(werkorder='Terras afwerken en invoegen', project='Tuinaanleg familie Wauters',
               ploeg=['Dries Vermeulen', 'Robbe Van Hoof', 'Jasper Geens']),
    'fr': dict(werkorder='Finition et jointoiement de la terrasse', project='Aménagement de jardin famille Leclercq',
               ploeg=['Bastien Moreau', 'Florian Henrard', 'Quentin Lacroix']),
}
for taal, t in TAAL.items():
    w = json.load(open(f'{APP}/test/fixtures/werkbon_demo.json', encoding='utf-8'))
    w['dag'] = DAG
    w['werkorderCode'] = 'WO-2026-0008'   # de vierde werf van de generator, derde fase: vast zolang de volgorde van de werven niet wijzigt
    w['werkorderOmschrijving'] = t['werkorder']
    w['projectNaam'] = t['project']
    w['omschrijving'] = None   # 's ochtends: nog geen dagrapport
    w['uitkomst'] = 'OpSchema'; w['volgendeStap'] = None
    w['ploegbaas'] = True; w['metReistijd'] = False
    w['meerwerk'] = {'gemeld': False, 'status': 'Gemeld', 'beslist': False}
    # de ploeg aanleg, ploegbaas eerst; de uren komen pas bij Stop
    w['uren'] = [{'medewerkerId': f'00000000-0000-0000-0000-0000000000a{i}', 'naam': n, 'uren': None, 'inPloeg': True, 'ikZelf': i == 1}
                 for i, n in enumerate(t['ploeg'], 1)]
    w['materiaal'] = []
    w['klok'] = {'soort': 'Werk', 'sinds': f'{DAG}T06:00:00Z', 'gestartDoor': t['ploeg'][0], 'leden': len(t['ploeg']), 'vergeten': False}
    json.dump(w, open(f'{APP}/test/fixtures/film_werkbon_tuin_{taal}.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(f'film_werkbon_tuin_{taal}.json geschreven voor', DAG)
