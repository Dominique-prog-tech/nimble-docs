// ── DE INSTALLATEURSFILM (11/12/2026): een storing aan een warmtepomp, van het telefoontje tot de factuur ─────────────────────────
//
// De eerste segmentfilm voor de website (Dominique, 11/12/2026: "Ja, installateurs"; scenario "zoals voorgesteld" goedgekeurd).
// Het scenario staat in adm-nimble/docs/scenario-installateursfilm.md. Tenant: demo-installateur, met de voorbeeldset van een
// proefversie (DemoDataGenerator.TenantCodeFilm): wat de film toont, vindt een bezoeker terug in zijn eigen proef.
//
//   FILM_BASIS=http://localhost:5197 FILM_TENANT=demo-installateur node tools/films.mjs installateur --uitvoering=segmentfilm --meet --stem=say
//
// ⚠️ DE GESPROKEN TEKST STAAT IN HET SCENARIO, NIET HIER. Elke scène leest haar alinea uit het scenario (de regels die met `>`
//    beginnen, per kopje). Telt een kopje meer of minder alinea's dan het draaiboek er gebruikt, dan stopt het laden met de naam van
//    dat kopje.
//
// ⚠️ TWEE SCÈNES VERANDEREN DE TENANT: `werkorder` maakt de werkorder van SV-2026-0001 (ploeg verwarming), `planning` sleept ze naar
//    de eerste vrije dag van die ploeg in de week erna. Na ELKE ronde, ook een meetronde, de tenant opnieuw opbouwen:
//      1. de app stoppen (preview_stop; nooit een proces killen);
//      2. docker exec nimble-db psql -U postgres -c "drop database tenant_nimble_demo_installateur with (force)" \
//                                                -c "create database tenant_nimble_demo_installateur owner postgres"
//      3. de app starten (preview_start nimble-web-eigen): die migreert de lege databank;
//      4. FILM_BASIS=http://localhost:5197 FILM_TENANT=demo-installateur node tools/installateur-vul.mjs   (drie rondes, de laatste 0 nieuw)
//    Het venster Factureren in regie wordt enkel geopend en gesloten: niemand klikt Klad-factuur maken.
//
// ⚠️ NOOIT KLIKKEN: "Ophalen bij de bank" (Afpunten) en "Nu draaien" naast Bank ophalen. Lokaal praat de app met de PRODUCTIEhub.

import { readFileSync } from 'node:fs';
import { BASIS } from './aansturing.mjs';
import { beweegNaar, klik } from '/Users/dominique/projects/adm-appkit/tools/schermmachinerie/browser.mjs';
import { toonKaart, wisselStraks } from './filmhulp.mjs';

// ── De tekst uit het scenario ──────────────────────────────────────────────────────────────────────────────────────────────
// Het Nederlands is goedgekeurd op 11/12/2026; het Frans staat in een eigen bestand met dezelfde kopjes (de vertaling, ter keuring).
const SCENARIO = { nl: '/Users/dominique/projects/adm-nimble/docs/scenario-installateursfilm.md',
                   fr: '/Users/dominique/projects/adm-nimble/docs/scenario-installateursfilm-fr.md' };
const EINDKOP = { nl: '## Beslist op', fr: '## Einde van de tekst' };

/** De gesproken alinea's per kopje: { '0': [...], '1': [...], …, '9': [...] }. Een alinea = opeenvolgende regels met `>`. */
function leesScenario(taal) {
  const bron = readFileSync(SCENARIO[taal], 'utf8');
  const begin = bron.indexOf('## 0 · Opening'), einde = bron.indexOf(EINDKOP[taal]);
  if (begin < 0 || einde < 0) throw new Error(`scenario: "## 0 · Opening" of "${EINDKOP[taal]}" niet gevonden in ${SCENARIO[taal]}`);
  const uit = {};
  let kop = null, buf = [];
  const sluit = () => { if (buf.length && kop) (uit[kop] ??= []).push(buf.join(' ').replace(/\s+/g, ' ').trim()); buf = []; };
  for (const regel of bron.slice(begin, einde).split('\n')) {
    const m = regel.match(/^#{2,3} (\d+(?:\.\d+)?)\b/);
    if (m) { sluit(); kop = m[1]; continue; }
    if (regel.startsWith('>')) { const t = regel.slice(1).trim(); if (t) buf.push(t); else sluit(); }
    else sluit();
  }
  sluit();
  return uit;
}
const ALINEAS = leesScenario('nl');
const ALINEAS_FR = leesScenario('fr');
const gebruikt = new Map();
/** De alinea `i` van kopje `kop`, in beide talen, als tekst van de uitvoering segmentfilm. */
const T = (kop, i) => {
  const nl = ALINEAS[kop]?.[i], fr = ALINEAS_FR[kop]?.[i];
  if (!nl) throw new Error(`scenario: kopje ${kop} heeft geen alinea ${i + 1}`);
  if (!fr) throw new Error(`scenario (Frans): kopje ${kop} heeft geen alinea ${i + 1}`);
  gebruikt.set(kop, Math.max(gebruikt.get(kop) ?? 0, i + 1));
  return { nl, fr };
};
/** Elke scène draait op de tenant van haar taal: een Franse tekst over een Nederlands scherm meldt zichzelf niet. */
const FILMTENANT = { nl: 'demo-installateur', fr: 'demo-installateur-fr' };

// ── Hulp ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// ⚠️ Elke scène schrijft haar `p.goto` zelf uit: de motor kijkt in de TEKST van `doe` of de eerste scène van een selectie navigeert.
const geladen = async p => { await p.waitForLoadState('networkidle'); await p.waitForTimeout(900); };
const rij = (p, wat) => p.locator('.dxbl-grid-table tbody tr:visible', { hasText: wat }).first();
async function openRij(p, wat, klaar = '.adm-fiche') {
  const r = rij(p, wat);
  await r.waitFor({ state: 'visible', timeout: 15000 });
  await beweegNaar(p, r);
  await r.dblclick();
  await p.waitForSelector(klaar, { timeout: 15000 });
  await p.waitForTimeout(1200);
}
const venster = p => p.locator('[role="dialog"]:visible').last();
/** Het invoerveld onder een label (de velden van een fiche of venster hebben hun label erboven). */
const veldOnder = (binnen, label) => binnen.getByText(label).first().locator('xpath=following::input[1]');

// ── De film ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const H = {
  opening: { nl: 'Opening', fr: 'Ouverture' },
  melding: { nl: 'De melding', fr: 'La demande' },
  installatie: { nl: 'De installatie', fr: "L'installation" },
  planning: { nl: 'Planning en werkbon', fr: 'Planning et bon de travail' },
  factuur: { nl: 'Factuur en onderhoud', fr: 'Facture et entretien' },
  slot: { nl: 'Slot', fr: 'Pour finir' },
};

const SCENES = [
  // 0 · Opening
  { naam: 'opening', kop: H.opening, segmentfilm: T('0', 0), merk: /Nimble/,
    doe: async (p, _f, { tekst }) => {
      if (process.env.FILM_TENANT !== FILMTENANT[tekst])
        throw new Error(`de ${tekst}-film hoort op FILM_TENANT=${FILMTENANT[tekst]} (nu: ${process.env.FILM_TENANT}); neem één taal per ronde op met --taal=`);
      await p.goto('about:blank'); await toonKaart(p, tekst, 'opening-merk');
    } },

  // 1 · De melding
  { naam: 'melding', kop: H.melding, segmentfilm: T('1', 0), merk: /Warmtepomp bibliotheek valt uit|pompe à chaleur de la bibliothèque se coupe/,
    doe: async p => {
      await p.goto(`${BASIS}/werk/serviceverzoeken`); await geladen(p);
      await beweegNaar(p, rij(p, 'SV-2026-0001'));
      await beweegNaar(p, rij(p, 'SV-2026-0001').getByText(/^(Dringend|Urgent)$/).first());
    } },
  { naam: 'portaal', kop: H.melding, segmentfilm: T('1', 1), merk: /Ventilatie maakt een luid zoemend geluid|La ventilation fait un fort bourdonnement/,
    // Het verzoek van De Wilde Interieur kwam via het portaal (de lijst toont geen kanaal: aanwijzen volstaat).
    doe: async p => { await beweegNaar(p, rij(p, 'SV-2026-0005')); } },

  // 2 · De fiche
  { naam: 'fiche', kop: H.melding, segmentfilm: T('2', 0), merk: /onder garantie tot|sous garantie jusqu'au/,
    doe: async p => {
      await openRij(p, 'SV-2026-0001');
      await beweegNaar(p, p.getByText(/De installatie is onder garantie tot|L'installation est sous garantie jusqu'au/).first());
      await beweegNaar(p, p.getByText(/hoort bij het onderhoudscontract|fait partie du contrat d'entretien/).first());
    } },
  { naam: 'werkorder', kop: H.melding, segmentfilm: T('2', 1), merk: /Nog te starten|À démarrer/,
    // LIVE, BEWAARD: de werkorder voor de ploeg verwarming (het project stelt het venster zelf voor: dat van de installatie).
    doe: async (p, _f, { tekst }) => {
      const maak = /^(Werkorder maken|Créer un ordre de travail)$/;
      const PLOEG = tekst === 'fr' ? /Équipe chauffage/ : /Ploeg verwarming/;
      await klik(p, p.getByRole('button', { name: maak }).first());
      const v = venster(p);
      await v.waitFor({ timeout: 10000 });
      const ploeg = veldOnder(v, /^(Ploeg|Équipe)$/);
      await klik(p, ploeg);
      await ploeg.pressSequentially(tekst === 'fr' ? 'chau' : 'verw', { delay: 70 });
      // Wachttijden zoals de meting die slaagde (11/12): de lijst filtert via de server, en de waarde komt pas na een rondgang
      // terug. Eén keer meteen na Tab kijken las nog het lege veld (proefrit 11/12, gevallen vóór de klik: niets aangemaakt).
      await p.waitForTimeout(800);
      await ploeg.press('Enter'); await p.waitForTimeout(600);
      await ploeg.press('Tab'); await p.waitForTimeout(600);
      let gekozen = '';
      for (let i = 0; i < 8 && !PLOEG.test(gekozen); i++) { gekozen = await ploeg.inputValue(); if (!PLOEG.test(gekozen)) await p.waitForTimeout(500); }
      if (!PLOEG.test(gekozen)) throw new Error(`werkorder: de ploeg verwarming is niet gekozen (veld: "${gekozen}")`);
      await klik(p, v.getByRole('button', { name: maak }));
      await p.getByText(/Nog te starten|À démarrer/).first().waitFor({ timeout: 10000 });
      await beweegNaar(p, p.getByText(/Nog te starten|À démarrer/).first());
    } },

  // 3 · De installatie
  { naam: 'installatie', kop: H.installatie, segmentfilm: T('3', 0), merk: /Een maand vooraf komt er een taak|Un mois avant, une tâche est créée/,
    doe: async p => {
      await klik(p, p.getByText(/^(Installatie openen|Ouvrir l'installation)$/).first());
      await p.getByText(/Een maand vooraf komt er een taak|Un mois avant, une tâche est créée/).first().waitFor({ timeout: 15000 });
      await p.waitForTimeout(900);
      await beweegNaar(p, veldOnder(p.locator('main'), /^(Serienummer|Numéro de série)$/));
      await beweegNaar(p, veldOnder(p.locator('main'), /^(Naam van de locatie|Nom de l'emplacement)$/));
      await beweegNaar(p, p.getByText(/Een maand vooraf komt er een taak|Un mois avant, une tâche est créée/).first());
      await beweegNaar(p, p.getByRole('button', { name: /^(Etiket afdrukken|Imprimer l'étiquette)$/ }).first());
    } },

  // 4 · De planning
  { naam: 'planning', kop: H.planning, segmentfilm: T('4', 0), merk: /Warmtepomp bibliotheek|pompe à chaleur de la bibliothèque/,
    // LIVE, BEWAARD: het blok naar de eerste vrije dag van de ploeg verwarming, de week erna (deze week kan al bijna voorbij zijn).
    doe: async (p, _f, { tekst }) => {
      const WP = tekst === 'fr' ? /pompe à chaleur de la bibliothèque/ : /Warmtepomp bibliotheek/;
      const PLOEG = tekst === 'fr' ? 'Équipe chauffage' : 'Ploeg verwarming';
      await p.goto(`${BASIS}/werk/planning`); await geladen(p);
      await klik(p, p.getByRole('button', { name: /Volgende week|Semaine suivante/ }).first());
      await p.waitForTimeout(1500);
      const blok = p.locator('.pb-kaart.pb-klaar', { hasText: WP }).first();
      await beweegNaar(p, blok);
      await p.waitForTimeout(700);
      const cellen = p.locator(`[data-cel^="${PLOEG}|"]`);
      const vrij = await cellen.evaluateAll(es => es.findIndex(e => !e.innerText.trim()));
      if (vrij < 0) throw new Error('planning: de ploeg verwarming heeft de week erna geen vrije dag');
      const doel = cellen.nth(vrij);
      const a = await blok.boundingBox(), d = await doel.boundingBox();
      await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
      await p.mouse.down();
      await p.mouse.move(d.x + d.width / 2, d.y + d.height / 2, { steps: 30 });
      await p.mouse.up();
      await p.waitForTimeout(1500);
      if (!WP.test(await doel.innerText())) throw new Error('planning: het blok staat na het slepen niet bij de ploeg verwarming');
      await beweegNaar(p, doel);
    } },

  // 5 · De app
  { naam: 'app', kop: H.planning, segmentfilm: T('5', 0), merk: /./,
    // De telefoonkaart van de rondleiding: de klok, dan het materiaal, dan de handtekening, op de maat van de zin. Is een scherm te
    // vroeg of te laat bij de huisstem, pas dan enkel deze getallen aan.
    doe: async (p, _f, { tekst }) => {
      await toonKaart(p, tekst, 'app', 'klok');
      await wisselStraks(p, 'materiaal', 2600);
      await wisselStraks(p, 'handtekening', 4400);
    } },

  // 6 · De werkbon op kantoor
  { naam: 'werkbon', kop: H.planning, segmentfilm: T('6', 0), merk: /Gewerkte uren|Heures prestées/,
    doe: async p => {
      await p.goto(`${BASIS}/werk/werkorders`); await geladen(p);
      await openRij(p, /WO-2026-005(?!\d)/);
      await beweegNaar(p, p.getByText(/^(Gewerkte uren|Heures prestées)$/).first());
      await beweegNaar(p, p.getByText(/hoofdkanalen opgehangen|gaines principales suspendues/).first());
    } },

  // 7 · De factuur
  { naam: 'regie', kop: H.factuur, segmentfilm: T('7', 0), merk: /Eén regel per werkbon en per uurartikel|Une ligne par bon de travail et par article horaire/,
    // Het venster enkel openen: de volgende scène sluit het met Annuleren. Nooit Klad-factuur maken.
    doe: async p => {
      await p.goto(`${BASIS}/werk/projecten`); await geladen(p);
      await openRij(p, 'P2026-004');
      await klik(p, p.getByRole('button', { name: /Factureren in regie|Facturer en régie/ }).first());
      const v = venster(p);
      await v.getByText(/Eén regel per werkbon en per uurartikel|Une ligne par bon de travail et par article horaire/).waitFor({ timeout: 10000 });
      await beweegNaar(p, v.getByText(/WO-2026-005 — (Werkuur installateur|Heure de travail installateur)/).first());
    } },

  // 8 · Het onderhoud
  { naam: 'onderhoud', kop: H.factuur, segmentfilm: T('8', 0), merk: /Controle warmtepomp bibliotheek|Contrôle pompe à chaleur bibliothèque/,
    doe: async p => {
      await klik(p, venster(p).getByRole('button', { name: /^(Annuleren|Annuler)$/ }));
      await p.waitForTimeout(600);
      await p.goto(`${BASIS}/werk/onderhoud`); await geladen(p);
      await beweegNaar(p, rij(p, /Jaarlijks onderhoud gastoestellen|Entretien annuel des appareils au gaz/));
      await beweegNaar(p, rij(p, /Controle warmtepomp bibliotheek|Contrôle pompe à chaleur bibliothèque/));
    } },

  // 9 · Slot
  { naam: 'slot', kop: H.slot, segmentfilm: T('9', 0), merk: /Nimble/,
    doe: async (p, _f, { tekst }) => { await toonKaart(p, tekst, 'slot-proef'); } },
];

// De grendel op het scenario: elk kopje gebruikt al zijn alinea's, en geen kopje van het scenario ontbreekt.
for (const [kop, alineas] of Object.entries(ALINEAS))
  if ((gebruikt.get(kop) ?? 0) !== alineas.length || (ALINEAS_FR[kop]?.length ?? 0) !== alineas.length)
    throw new Error(`scenario: kopje ${kop} heeft ${alineas.length} alinea's, het draaiboek gebruikt er ${gebruikt.get(kop) ?? 0}. `
      + `, de Franse tekst ${ALINEAS_FR[kop]?.length ?? 0}. Pas draaiboek-installateur.mjs of het scenario aan (een scène per alinea).`);
if (Object.keys(ALINEAS_FR).join() !== Object.keys(ALINEAS).join())
  throw new Error(`scenario: de kopjes van het Frans (${Object.keys(ALINEAS_FR)}) zijn niet die van het Nederlands (${Object.keys(ALINEAS)})`);

const ENKEL = process.argv.includes('--meet') && process.env.FILM_SCENES ? process.env.FILM_SCENES.split(',') : null;

export const INSTALLATEURSFILM = ['installateur', {
  pagina: null,                      // geen handleidingspagina: een segmentfilm voor de website
  titel: { nl: 'Een storing bij een warmtepomp, van het telefoontje tot de factuur',
           fr: "Une panne de pompe à chaleur, du coup de téléphone jusqu'à la facture" },
  omschrijving: {
    nl: 'Nimble voor installateurs: het serviceverzoek en de werkorder, de installatie met haar garantie en QR-sticker, de planning per '
      + 'ploeg, de werkbon in de app, factureren in regie en het onderhoudscontract',
    fr: "Nimble pour les installateurs : la demande d'intervention et l'ordre de travail, l'installation avec sa garantie et son "
      + "autocollant QR, le planning par équipe, le bon de travail dans l'application, la facturation en régie et le contrat d'entretien",
  },
  uitvoeringen: {
    // Eén taal per ronde (--taal=nl of --taal=fr), elk op zijn eigen tenant (FILMTENANT; de opening weigert een verkeerde).
    segmentfilm: { stem: true, talen: [{ ui: 'nl-BE', tekst: 'nl' }, { ui: 'fr-BE', tekst: 'fr' }], ...(ENKEL ? { scenes: ENKEL } : {}) },
  },
  scenes: SCENES,
}];
