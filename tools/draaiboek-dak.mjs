// ── DE DAKFILM (11/12/2026): een plat dak op een appartementsgebouw, van de aanvaarde offerte tot de tweede vorderingsstaat ──────────
//
// De tweede segmentfilm voor de website (Dominique, 11/12/2026: "Eigen daktenant"; scenario "Goed, zoals voorgesteld"). Het scenario
// staat in adm-nimble/docs/scenario-dakfilm.md, de Franse tekst in scenario-dakfilm-fr.md (11/12/2026, Dominique: "Neem de Franse
// dakfilm op"). Tenants: demo-dak en demo-dak-fr, met een eigen generator (adm-nimble, TestData/Dak) die op demo-dak-fr alles in het
// Frans zet. Eén taal per ronde, elk op haar eigen tenant (FILMTENANT; de opening weigert een verkeerde). Een websitepagina enkel op
// Dominiques woord; naar Bunny enkel op zijn "upload".
//
//   FILM_BASIS=http://localhost:5197 FILM_TENANT=demo-dak node tools/films.mjs dak --uitvoering=segmentfilm --taal=nl --meet --stem=say
//   FILM_BASIS=http://localhost:5197 FILM_TENANT=demo-dak-fr node tools/films.mjs dak --uitvoering=segmentfilm --taal=fr --meet --stem=say
//
// ⚠️ DE GESPROKEN TEKST STAAT IN HET SCENARIO, NIET HIER. Elke scène leest haar alinea uit het scenario (de regels die met `>`
//    beginnen, per kopje). Telt een kopje meer of minder alinea's dan het draaiboek er gebruikt, dan stopt het laden met de naam van
//    dat kopje.
//
// ⚠️ VIER SCÈNES VERANDEREN DE TENANT: `goedkeuren` zet het meerwerk op Goedgekeurd, `staat` maakt Staat 2, `posten` bewaart twee
//    posten, `factureren` dient in, keurt goed en maakt een kladfactuur. Na ELKE ronde, ook een meetronde, de tenant opnieuw opbouwen:
//      1. de app stoppen (preview_stop; nooit een proces killen);
//      2. docker exec nimble-db psql -U postgres -c "drop database tenant_nimble_demo_dak with (force)" \
//                                                -c "create database tenant_nimble_demo_dak owner postgres"
//         (Frans: tenant_nimble_demo_dak_fr)
//      3. de app starten (preview_start nimble-web-eigen): die migreert de lege databank;
//      4. FILM_BASIS=http://localhost:5197 FILM_TENANT=demo-dak node tools/dak-vul.mjs   (drie rondes, de laatste 0 nieuw; Frans: demo-dak-fr)
//    De generator rekent vanaf vandaag: bouw de tenant op DE DAG VAN DE OPNAME opnieuw op, anders klopt "ligt er al 1 dag" niet meer.
//
// ⚠️ NOOIT KLIKKEN: "Mailen naar de klant" op de staat, en op de factuur "Definitief maken" of verzenden. De factuur blijft een klad.

import { readFileSync } from 'node:fs';
import { BASIS } from './aansturing.mjs';
import { beweegNaar, klik } from '/Users/dominique/projects/adm-appkit/tools/schermmachinerie/browser.mjs';
import { toonKaart } from './filmhulp.mjs';

// ── De tekst uit het scenario ──────────────────────────────────────────────────────────────────────────────────────────────
const SCENARIO = { nl: '/Users/dominique/projects/adm-nimble/docs/scenario-dakfilm.md',
                   fr: '/Users/dominique/projects/adm-nimble/docs/scenario-dakfilm-fr.md' };
const EINDKOP = { nl: '## Het gegevensplan', fr: '## Einde van de tekst' };

/** De gesproken alinea's per kopje: { '0': [...], '1': [...], …, '8': [...] }. Een alinea = opeenvolgende regels met `>`. */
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
const FILMTENANT = { nl: 'demo-dak', fr: 'demo-dak-fr' };

// ── De gegevens van demo-dak (adm-nimble, TestData/Dak) ───────────────────────────────────────────────────────────────────────
const WERF = 'P-2026-002';                              // in beide talen hetzelfde nummer
const MEERWERK = /Rot dakbeschot vervangen|Remplacement du voligeage pourri/;
const KLANT_AKKOORD = { nl: 'Nadia Peeters', fr: 'Sophie Martin' };   // de syndicus van de VME
// Twee posten van Staat 2: een hoeveelheid in m², en een percentage bij een forfaitaire post (Staat 1 stond op 0,5 = 50 %).
const POST_M2 = { post: { nl: 'EPDM-dakbedekking, gekleefd', fr: 'Membrane EPDM, collée' }, veld: 0, waarde: '300' };
const POST_PCT = { post: { nl: 'Werfinrichting en veiligheid (dakrandbeveiliging, materiaallift)',
                           fr: 'Installation de chantier et sécurité (garde-corps de rive, monte-matériaux)' }, veld: 1, waarde: '75' };
/** De woorden van het scherm in de taal van de film (Vertalingen/SchermTeksten.cs en Navigation/NimbleNav.cs in adm-nimble). */
const W = {
  financieel: { nl: /^Financieel\b/, fr: /^Financier\b/ },
  documenten: { nl: /^Offertes en facturen$/, fr: /^Devis et factures$/ },
  ploeg: { nl: 'Ploeg dakwerken', fr: 'Équipe toiture' },
  werfkaart: { nl: /Zonneweide|EPDM/, fr: /Beau Soleil|EPDM/ },
  werfkaartLater: { nl: /Zonneweide|Opstanden|Dakranden|Oplevering/, fr: /Beau Soleil|Relevés|Rives|Réception/ },
  volgendeWeek: { nl: /Volgende week/, fr: /Semaine suivante/ },
  nogTeBeslissen: { nl: /nog te beslissen/, fr: /à décider/ },
  ligtErAl: { nl: /ligt er al/, fr: /attend depuis/ },
  meerwerkVlag: { nl: /^Er is meerwerk vastgesteld$|^Stand$/, fr: /^État$/ },
  stand: { nl: /^Stand$/, fr: /^État$/ },
  goedgTyp: { nl: 'Goedg', fr: 'Appro' },
  goedgekeurd: { nl: /Goedgekeurd/, fr: /Approuvé/ },
  beslistOp: { nl: /^Beslist op$/, fr: /^Décidé le$/ },
  beslistDoor: { nl: /^Beslist door$/, fr: /^Décidé par$/ },
  bewaren: { nl: /^Bewaren$/, fr: /^Enregistrer$/ },
  bewaard: { nl: /bewaard/i, fr: /enregistré/i },
  staten: { nl: /^Vorderingsstaten$/, fr: /^États d'avancement$/ },
  gefactureerd: { nl: /Gefactureerd/, fr: /Facturé/ },
  nieuweStaat: { nl: /^Nieuwe vorderingsstaat$/, fr: /^Nouvel état d'avancement$/ },
  staat2: { nl: /Staat 2/, fr: /État 2/ },
  bedragDeze: { nl: /Bedrag deze staat, excl\. btw/, fr: /Montant de cet état, hors TVA/ },
  staatBewaard: { nl: /Vorderingsstaat bewaard/, fr: /État d'avancement enregistré/ },
  indienen: { nl: /^Indienen$/, fr: /^Soumettre$/ },
  goedkeuren: { nl: /^Goedkeuren$/, fr: /^Approuver$/ },
  factureren: { nl: /^Factureren$/, fr: /^Facturer$/ },
};

// ── Hulp ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// ⚠️ Elke scène schrijft haar `p.goto` zelf uit: de motor kijkt in de TEKST van `doe` of de eerste scène van een selectie navigeert.
const geladen = async p => { await p.waitForLoadState('networkidle'); await p.waitForTimeout(900); };
/** Enkel zichtbare tekst: het zijmenu draagt verborgen namen ("Vorderingsstaten" onder VERKOOP), en die komen eerst (gemeten 11/12). */
const zicht = (p, tekst) => p.getByText(tekst).locator('visible=true').first();
const rij = (p, wat) => p.locator('.dxbl-grid-table tbody tr:visible', { hasText: wat }).first();
async function openRij(p, wat, klaar) {
  const r = rij(p, wat);
  await r.waitFor({ state: 'visible', timeout: 15000 });
  await beweegNaar(p, r);
  await r.dblclick();
  await zicht(p, klaar).waitFor({ timeout: 15000 });
  await p.waitForTimeout(1200);
}
/** Het invoerveld onder een label (de velden van een fiche hebben hun label erboven). */
const veldOnder = (binnen, label) => binnen.getByText(label).first().locator('xpath=following::input[1]');
/** Typt een getal in een DxSpinEdit: alles selecteren, typen, Tab (een `fill` zet de waarde niet in het circuit). */
async function typGetal(p, veld, waarde) {
  // ⚠️ De waarde komt pas na een rondgang naar de server terug in het veld. Tijdens een opname duurt die langer dan in de meetstand:
  //    één keer lezen na 700 ms las "0" (opname 11/12, de meetronde ervoor slaagde). Dus tot 4 s wachten, en één keer opnieuw typen.
  const leest = async () => (await veld.inputValue()).replace(/[^\d,.]/g, '');
  for (let poging = 1; poging <= 2; poging++) {
    await klik(p, veld);
    await p.waitForTimeout(300);
    await veld.press('ControlOrMeta+a');
    await veld.pressSequentially(waarde, { delay: 110 });
    await veld.press('Tab');
    for (let i = 0; i < 10; i++) { await p.waitForTimeout(400); if ((await leest()).startsWith(waarde)) return; }
  }
  throw new Error(`typGetal: "${waarde}" getypt, het veld toont "${await leest()}"`);
}
const knop = (p, naam) => p.getByRole('button', { name: naam }).first();

/**
 * Handelingen die doorlopen TERWIJL de stem spreekt. De motor spreekt pas als `doe` klaar is (adm-appkit/tools/filmgenerator/films.mjs),
 * dus alles in `doe` is stilte vóór de zin: de eerste opname (11/12) had 10 à 12 s stilte vóór drie zinnen. Nu doet een scène in stilte
 * enkel wat de zin aankondigt, en geeft ze de rest hier mee; de VOLGENDE scène wacht er eerst op (`klaarAchter`), en een fout valt daar.
 * ⚠️ Het merkteken van zo'n scène moet al in beeld staan vóór de achtergrond begint: de motor wacht anders tot het verschijnt, en dan is
 *    er niets gewonnen.
 */
let achter = Promise.resolve();
const opDeAchtergrond = werk => { achter = werk(); achter.catch(() => {}); };   // de fout komt in klaarAchter, niet als onopgevangen belofte
const klaarAchter = async () => { const w = achter; achter = Promise.resolve(); await w; };

// ── De film ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const H = {
  opening: { nl: 'Opening', fr: 'Ouverture' },
  dossier: { nl: 'Het dossier', fr: 'Le dossier' },
  werf: { nl: 'De werf', fr: 'Le chantier' },
  meerwerk: { nl: 'Het meerwerk', fr: 'Les travaux supplémentaires' },
  staat: { nl: 'De vorderingsstaat', fr: "L'état d'avancement" },
  slot: { nl: 'Slot', fr: 'Pour finir' },
};

const SCENES = [
  // 0 · Opening
  { naam: 'opening', kop: H.opening, segmentfilm: T('0', 0), merk: /Nimble/,
    doe: async (p, _f, { tekst }) => {
      if (process.env.FILM_TENANT !== FILMTENANT[tekst])
        throw new Error(`de ${tekst}-dakfilm hoort op FILM_TENANT=${FILMTENANT[tekst]} (nu: ${process.env.FILM_TENANT}); één taal per ronde met --taal=`);
      await p.goto('about:blank'); await toonKaart(p, tekst, 'opening-merk');
    } },

  // 1 · Het dossier
  { naam: 'dossier', kop: H.dossier, segmentfilm: T('1', 0), merk: /Financieel|Financier/,
    doe: async (p, _f, { tekst }) => {
      await p.goto(`${BASIS}/werk/projecten`); await geladen(p);
      await openRij(p, WERF, W.financieel[tekst]);
      await beweegNaar(p, zicht(p, W.financieel[tekst]));
      await beweegNaar(p, zicht(p, W.documenten[tekst]));
      await beweegNaar(p, zicht(p, /F-2026-0001/));
    } },

  // 2 · De planning
  { naam: 'planning', kop: H.werf, segmentfilm: T('2', 0), merk: /Ploeg dakwerken|Équipe toiture/,
    doe: async (p, _f, { tekst }) => {
      await p.goto(`${BASIS}/werk/planning`); await geladen(p);
      // De rij van de ploeg (het label draagt ook de namen van de ploeg, dus geen exacte tekst; gemeten 11/12).
      await beweegNaar(p, p.locator(`[data-cel^="${W.ploeg[tekst]}|"]`).first());
      await beweegNaar(p, p.locator('.pb-kaart', { hasText: W.werfkaart[tekst] }).first());
      await klik(p, knop(p, W.volgendeWeek[tekst]));
      await p.waitForTimeout(1500);
      await beweegNaar(p, p.locator('.pb-kaart', { hasText: W.werfkaartLater[tekst] }).first());
    } },

  // 3 · De app
  { naam: 'app', kop: H.werf, segmentfilm: T('3', 0), merk: /./,
    doe: async (p, _f, { tekst }) => { await toonKaart(p, tekst, 'app', 'meerwerk-dak'); } },

  // 4 · Het meerwerk
  { naam: 'meerwerken', kop: H.meerwerk, segmentfilm: T('4', 0), merk: /ligt er al|attend depuis/,
    doe: async (p, _f, { tekst }) => {
      await p.goto(`${BASIS}/werk/meerwerken`); await geladen(p);
      await beweegNaar(p, zicht(p, W.nogTeBeslissen[tekst]));
      await beweegNaar(p, zicht(p, W.ligtErAl[tekst]));
      await beweegNaar(p, rij(p, MEERWERK));
    } },
  { naam: 'goedkeuren', kop: H.meerwerk, segmentfilm: T('4', 1), merk: /Beslist door|Décidé par/,
    // LIVE, BEWAARD: de stand op Goedgekeurd, met wie akkoord ging.
    doe: async (p, _f, { tekst }) => {
      await openRij(p, MEERWERK, W.meerwerkVlag[tekst]);
      const stand = veldOnder(p.locator('main'), W.stand[tekst]);
      await stand.scrollIntoViewIfNeeded();
      await klik(p, stand);
      await stand.press('ControlOrMeta+a');
      await stand.pressSequentially(W.goedgTyp[tekst], { delay: 90 });
      await p.waitForTimeout(600);
      await stand.press('Enter'); await p.waitForTimeout(400);
      await stand.press('Tab'); await p.waitForTimeout(800);
      if (!W.goedgekeurd[tekst].test(await stand.inputValue()))
        throw new Error(`goedkeuren: de stand is niet ${W.goedgekeurd[tekst]} ("${await stand.inputValue()}")`);
      opDeAchtergrond(async () => {
        // Beslist op vult zich niet vanzelf (gemeten 11/12: zonder bleef de datum leeg), dus vandaag invullen.
        const op = veldOnder(p.locator('main'), W.beslistOp[tekst]);
        await op.waitFor({ timeout: 5000 });
        const v = new Date(), vandaag = `${String(v.getDate()).padStart(2, '0')}/${String(v.getMonth() + 1).padStart(2, '0')}/${v.getFullYear()}`;
        await klik(p, op);
        await op.press('ControlOrMeta+a');
        await op.pressSequentially(vandaag, { delay: 70 });
        await op.press('Tab'); await p.waitForTimeout(600);
        if (!(await op.inputValue()).includes(vandaag)) throw new Error(`goedkeuren: Beslist op toont "${await op.inputValue()}", niet ${vandaag}`);
        const door = veldOnder(p.locator('main'), W.beslistDoor[tekst]);
        await door.waitFor({ timeout: 5000 });
        await klik(p, door);
        await door.pressSequentially(KLANT_AKKOORD[tekst], { delay: 70 });
        await door.press('Tab');
        await klik(p, knop(p, W.bewaren[tekst]));
        await zicht(p, W.bewaard[tekst]).waitFor({ timeout: 10000 });
        await p.waitForTimeout(800);
      });
    } },

  // 5 · De vorderingsstaat
  { naam: 'staat', kop: H.staat, segmentfilm: T('5', 0), merk: /Nieuwe vorderingsstaat|Nouvel état d'avancement/,
    // LIVE, BEWAARD: Staat 2, met de posten van de offerte en het goedgekeurde meerwerk. In stilte naar het tabblad; de nieuwe staat
    // maken gebeurt onder de zin die het zegt.
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      await p.goto(`${BASIS}/werk/projecten`); await geladen(p);
      await openRij(p, WERF, W.staten[tekst]);
      await klik(p, zicht(p, W.staten[tekst]));
      await p.waitForTimeout(1200);
      await beweegNaar(p, rij(p, W.gefactureerd[tekst]));
      opDeAchtergrond(async () => {
        await klik(p, knop(p, W.nieuweStaat[tekst]));
        await zicht(p, W.staat2[tekst]).waitFor({ timeout: 15000 });
        await p.waitForTimeout(1200);
        const kop = p.locator('tr[data-vs-blok="Meerwerk"]').first();   // de enumnaam: in beide talen dezelfde
        await kop.waitFor({ timeout: 5000 });
        await beweegNaar(p, kop);
        await beweegNaar(p, p.locator('tr[data-vs-post]', { hasText: MEERWERK }).first());
      });
    } },

  // 6 · De posten
  { naam: 'posten', kop: H.staat, segmentfilm: T('6', 0), merk: /Bedrag deze staat|Montant de cet état/,
    // LIVE, BEWAARD: twee posten, en Bewaren.
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      for (const { post, veld, waarde } of [POST_M2, POST_PCT]) {
        const r = p.locator(`tr[data-vs-post="${post[tekst]}"]`).first();
        await r.scrollIntoViewIfNeeded();
        await typGetal(p, r.locator('input').nth(veld), waarde);
        await beweegNaar(p, r.locator('td.fw-semibold').first());   // Deze staat, bedrag
      }
      await beweegNaar(p, zicht(p, W.bedragDeze[tekst]));
      await klik(p, knop(p, W.bewaren[tekst]));
      await zicht(p, W.staatBewaard[tekst]).waitFor({ timeout: 10000 });
    } },

  // 7 · Goedkeuren en factureren
  { naam: 'factureren', kop: H.staat, segmentfilm: T('7', 0), merk: /Staat 2|État 2|F-2026/,
    // LIVE, BEWAARD: indienen in stilte; goedkeuren en factureren onder de zin. Naar de kladfactuur; niets definitief, niets verzonden.
    doe: async (p, _f, { tekst }) => {
      await klik(p, knop(p, W.indienen[tekst]));
      await knop(p, W.goedkeuren[tekst]).waitFor({ timeout: 10000 }); await p.waitForTimeout(600);
      opDeAchtergrond(async () => {
        await klik(p, knop(p, W.goedkeuren[tekst]));
        await knop(p, W.factureren[tekst]).waitFor({ timeout: 10000 }); await p.waitForTimeout(700);
        await klik(p, knop(p, W.factureren[tekst]));
        await p.waitForURL(/\/verkoop\/facturen\//, { timeout: 20000 });
        await geladen(p);
        // De kladfactuur even in beeld (opname 11/12: zonder dit stond ze er een halve seconde, dan kwam de slotkaart).
        await beweegNaar(p, p.locator('main h1, main .adm-fiche-titel').first());
        await p.waitForTimeout(1800);
      });
    } },

  // 8 · Slot
  { naam: 'slot', kop: H.slot, segmentfilm: T('8', 0), merk: /Nimble/,
    doe: async (p, _f, { tekst }) => { await klaarAchter(); await toonKaart(p, tekst, 'slot-proef'); } },
];

// De grendel op het scenario: elk kopje gebruikt al zijn alinea's, en geen kopje van het scenario ontbreekt.
for (const [kop, alineas] of Object.entries(ALINEAS))
  if ((gebruikt.get(kop) ?? 0) !== alineas.length || (ALINEAS_FR[kop]?.length ?? 0) !== alineas.length)
    throw new Error(`scenario: kopje ${kop} heeft ${alineas.length} alinea's, het draaiboek gebruikt er ${gebruikt.get(kop) ?? 0}`
      + `, de Franse tekst ${ALINEAS_FR[kop]?.length ?? 0}. Pas draaiboek-dak.mjs of het scenario aan (een scène per alinea).`);
if (Object.keys(ALINEAS_FR).join() !== Object.keys(ALINEAS).join())
  throw new Error(`scenario: de kopjes van het Frans (${Object.keys(ALINEAS_FR)}) zijn niet die van het Nederlands (${Object.keys(ALINEAS)})`);

const ENKEL = process.argv.includes('--meet') && process.env.FILM_SCENES ? process.env.FILM_SCENES.split(',') : null;

export const DAKFILM = ['dak', {
  pagina: null,                      // geen handleidingspagina: een segmentfilm (de website: /voor-wie, vak Dak en gevel, via content-hub)
  titel: { nl: 'Een plat dak, van de aanvaarde offerte tot de tweede vorderingsstaat',
           fr: "Un toit plat, de l'offre acceptée au deuxième état d'avancement" },
  omschrijving: {
    nl: 'Nimble voor dakwerkers: het projectdossier, de planning per ploeg, meerwerk melden in de app en laten goedkeuren, '
      + 'en de vorderingsstaat van posten tot factuur',
    fr: "Nimble pour les couvreurs : le dossier du chantier, le planning par équipe, signaler des travaux supplémentaires dans "
      + "l'application et les faire approuver, et l'état d'avancement des postes jusqu'à la facture",
  },
  uitvoeringen: {
    // Eén taal per ronde (--taal=nl of --taal=fr), elk op zijn eigen tenant (FILMTENANT; de opening weigert een verkeerde).
    segmentfilm: { stem: true, talen: [{ ui: 'nl-BE', tekst: 'nl' }, { ui: 'fr-BE', tekst: 'fr' }], ...(ENKEL ? { scenes: ENKEL } : {}) },
  },
  scenes: SCENES,
}];
