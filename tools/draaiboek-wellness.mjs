// ── DE WELLNESSFILM (11/12/2026): één groot maatwerkproject, van de online aanvaarde offerte tot het laatste opleverpunt ──────────────────
//
// De vijfde segmentfilm voor de website (Dominique, 11/12/2026: "Ok, volgende stap graag"; "Goed, zoals voorgesteld"). Het scenario staat in
// adm-nimble/docs/scenario-wellnessfilm.md. Tenants: demo-wellness en demo-wellness-fr, met een eigen generator (adm-nimble, TestData/Wellness)
// die op demo-wellness-fr alles in het Frans zet. Een websitepagina enkel op Dominiques woord; naar Bunny enkel op zijn "upload".
//
//   FILM_BASIS=http://localhost:5197 FILM_TENANT=demo-wellness node tools/films.mjs wellness --uitvoering=segmentfilm --taal=nl --meet --stem=say
//
// ⚠️ EERST DE NEDERLANDSE FILM KEUREN (vraag 5 van het scenario). Zolang scenario-wellnessfilm-fr.md niet bestaat, kent de film enkel --taal=nl;
//    komt de Franse tekst er, dan schakelt het Frans vanzelf in (de woorden van het scherm staan hieronder al).
//
// ⚠️ DE GESPROKEN TEKST STAAT IN HET SCENARIO, NIET HIER. Elke scène leest haar alinea uit het scenario (de regels die met `>` beginnen, per
//    kopje). Telt een kopje meer of minder alinea's dan het draaiboek er gebruikt, dan stopt het laden met de naam van dat kopje.
//
// ⚠️ DRIE SCÈNES VERANDEREN DE TENANT: `aanvaard` opent de offerte (het online antwoord staat daarna op gezien, het belletje is leeg),
//    `oplevering` voegt een opleverpunt toe, `handtekening` laat het opleverdocument tekenen. Na ELKE ronde, ook een meetronde, de tenant
//    opnieuw opbouwen:
//      1. de app stoppen (preview_stop; nooit een proces killen): dat zet ook "gelezen" in het belletje terug (dat staat in het geheugen);
//      2. docker exec nimble-db psql -U postgres -c "drop database tenant_nimble_demo_wellness with (force)" \
//                                                -c "create database tenant_nimble_demo_wellness owner postgres"
//         (Frans: tenant_nimble_demo_wellness_fr)
//      3. de app starten (preview_start nimble-web-eigen): die migreert de lege databank;
//      4. FILM_BASIS=http://localhost:5197 FILM_TENANT=demo-wellness node tools/wellness-vul.mjs   (drie rondes, de laatste 0 nieuw)
//    De generator rekent vanaf vandaag (de werf is "vandaag" opgeleverd): bouw de tenant op DE DAG VAN DE OPNAME opnieuw op. En niet over een
//    nacht heen laten staan: de nachtelijke ronde van het facturatieschema zet dan de saldofactuur klaar, en scène 3 zegt dat ze er nog niet is.
//
// ⚠️ HET MERKTEKEN IS WAT ER BIJ HET BEGIN VAN DE SCÈNE AL STAAT, NIET HET RESULTAAT. De motor begint pas te spreken als het merkteken in beeld
//    is (filmgenerator/films.mjs, "wachten op een toestand"). De eerste opname (12/12) nam het resultaat ("online, door de klant", het nieuwe
//    punt, "Getekend door"): dan liep het werk van de achtergrond in stilte af en kwam de zin pas erna (10 en 17 s stilte). Of het werk lukte,
//    toetst de achtergrond zelf; een fout valt bij de volgende klaarAchter.
//
// ⚠️ NOOIT KLIKKEN: "Online voorleggen" (maakt een pagina op de PRODUCTIEhub), "Mailen", "Doorsturen per mail", en op een factuur
//    "Definitief maken" of verzenden. De film opent geen factuur.

import { existsSync, readFileSync } from 'node:fs';
import { BASIS } from './aansturing.mjs';
import { beweegNaar, klik, tabblad } from '/Users/dominique/projects/adm-appkit/tools/schermmachinerie/browser.mjs';
import { toonKaart } from './filmhulp.mjs';

// ── De tekst uit het scenario ──────────────────────────────────────────────────────────────────────────────────────────────
const SCENARIO = { nl: '/Users/dominique/projects/adm-nimble/docs/scenario-wellnessfilm.md',
                   fr: '/Users/dominique/projects/adm-nimble/docs/scenario-wellnessfilm-fr.md' };
const EINDKOP = { nl: '## Het gegevensplan', fr: '## Einde van de tekst' };
const MET_FRANS = existsSync(SCENARIO.fr);

/** De gesproken alinea's per kopje: { '0': [...], '1': [...], …, '7': [...] }. Een alinea = opeenvolgende regels met `>`. */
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
const ALINEAS_FR = MET_FRANS ? leesScenario('fr') : null;
const gebruikt = new Map();
/** De alinea `i` van kopje `kop`, in de talen die er zijn, als tekst van de uitvoering segmentfilm. */
const T = (kop, i) => {
  const nl = ALINEAS[kop]?.[i], fr = ALINEAS_FR?.[kop]?.[i];
  if (!nl) throw new Error(`scenario: kopje ${kop} heeft geen alinea ${i + 1}`);
  if (MET_FRANS && !fr) throw new Error(`scenario (Frans): kopje ${kop} heeft geen alinea ${i + 1}`);
  gebruikt.set(kop, Math.max(gebruikt.get(kop) ?? 0, i + 1));
  return MET_FRANS ? { nl, fr } : { nl };
};
/** Elke scène draait op de tenant van haar taal: een Franse tekst over een Nederlands scherm meldt zichzelf niet. */
const FILMTENANT = { nl: 'demo-wellness', fr: 'demo-wellness-fr' };

// ── De gegevens van demo-wellness (adm-nimble, TestData/Wellness) ─────────────────────────────────────────────────────────────
const OFFERTE = 'OFF-2026-0001';                         // de enige offerte; in beide talen hetzelfde nummer
const WERF = 'P-2026-003';                               // na de twee eerdere projecten
const ONDERTEKENAAR = { nl: 'Karen Desmet', fr: 'Sophie Lambert' };
const BLOKKEN = { nl: ['Sauna', 'Stoomcabine', 'Techniek', 'Afwerking'], fr: ['Sauna', 'Hammam', 'Technique', 'Finitions'] };
/** Het punt dat de film live toevoegt, met de medewerker die het opneemt (de ploegbaas plaatsing). */
const NIEUW_PUNT = { nl: 'Thermometer in de sauna vervangen', fr: 'Remplacer le thermomètre du sauna' };
const EIGENAAR = { nl: ['Tim', 'Tim Aerts'], fr: ['Maxime', 'Maxime Leroy'] };
/** De projecten met open punten op Openstaande punten. */
const ANDERE_PROJECTEN = { nl: ['Van Gorp', 'Rozenhof'], fr: ['Renard', 'Roseraie'] };
/** De woorden van het scherm in de taal van de film (Vertalingen/SchermTeksten.cs; Notifications/NimbleMeldingen.cs; OfferteBeslissing). */
const W = {
  meldingen: { nl: /^Meldingen$/, fr: /^Notifications$/ },
  melding: { nl: /online beantwoord door de klant/, fr: /réponse en ligne du client/ },
  online: { nl: /online, door de klant/, fr: /en ligne, par le client/ },
  schema: { nl: /^Facturatieschema$/, fr: /^Échéancier de facturation$/ },
  oplevering: { nl: /^\s*Oplevering(\s|$)/, fr: /^\s*Réception(\s|$)/ },
  open: { nl: /^Nog open$/, fr: /^Encore ouverts$/ },
  zonderEigenaar: { nl: /^Zonder eigenaar$/, fr: /^Sans responsable$/ },
  wat: { nl: /^Wat$/, fr: /^Quoi$/ },
  eigenaar: { nl: /^Eigenaar$/, fr: /^Responsable$/ },
  tegen: { nl: /^Tegen$/, fr: /^Pour le$/ },
  toevoegen: { nl: /^Punt toevoegen$/, fr: /^Ajouter un point$/ },
  opdoc: { nl: /^Opleverdocument$/, fr: /^Procès-verbal de réception$/ },
  tekenen: { nl: /^Laten tekenen$/, fr: /^Faire signer$/ },
  bewaren: { nl: /^Bewaren$/, fr: /^Enregistrer$/ },
  getekend: { nl: /Getekend door/, fr: /Signé par/ },
};

// ── Hulp ──────────────────────────────────────────────────────────────────────────────────────────────────────────────────
// ⚠️ Elke scène schrijft haar `p.goto` zelf uit: de motor kijkt in de TEKST van `doe` of de eerste scène van een selectie navigeert.
const geladen = async p => { await p.waitForLoadState('networkidle'); await p.waitForTimeout(900); };
/** Enkel zichtbare tekst: het zijmenu draagt verborgen namen, en die komen eerst. */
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
const knop = (p, naam) => p.getByRole('button', { name: naam }).first();
/** Het zichtbare venster dat het laatst openging. */
const venster = p => p.locator('.dxbl-modal-content:visible, [role=dialog]:visible').last();

/** Het invoerveld waarvan de WAARDE de tekst bevat: de omschrijving van een factuurregel staat in een veld, niet als tekst (meetronde 11/12). */
async function veldDatBevat(p, tekst) {
  const velden = p.locator('main input:visible, main textarea:visible');
  const i = await velden.evaluateAll((els, t) => els.findIndex(e => e.value.includes(t)), tekst);
  if (i < 0) throw new Error(`geen veld dat "${tekst}" bevat`);
  return velden.nth(i);
}

/**
 * Handelingen die doorlopen TERWIJL de stem spreekt (zoals in draaiboek-interieur.mjs en draaiboek-tuin.mjs): de motor spreekt pas als `doe` klaar is, dus alles in
 * `doe` is stilte vóór de zin. Een scène doet in stilte enkel wat haar zin aankondigt en geeft de rest hier mee; de VOLGENDE scène wacht er
 * eerst op (`klaarAchter`), en een fout valt daar, met de naam van de scène erin.
 */
let achter = Promise.resolve();
const opDeAchtergrond = (naam, werk) => {
  achter = werk().catch(e => { e.message = `${naam}, op de achtergrond: ${e.message}`; throw e; });
  achter.catch(() => {});
};
const klaarAchter = async () => { const w = achter; achter = Promise.resolve(); await w; };


/** Het invoerveld onder het bijschrift van een ZICHTBAAR veld (DxFormLayout: het label staat erboven). Enkel zichtbare labels: in het Frans
 *  heet ook de projectverantwoordelijke op het (verborgen) tabblad Algemeen *Responsable*, en dat label kwam eerst (FR-meting 12/12). */
const veldOnder = (binnen, label) => binnen.locator('label:visible', { hasText: label }).first().locator('xpath=following::input[1]');
/** Typt in een veld zoals een mens, en verlaat het met Tab (een datumveld neemt pas over bij het verlaten). */
async function typ(p, veld, tekst) {
  await klik(p, veld);
  await veld.fill('');
  await veld.pressSequentially(String(tekst), { delay: 55 });
  await veld.press('Tab');
}
/** Een werkdag een week na vandaag, als dd/MM/jjjj: de deadline van het nieuwe punt. */
function binnenEenWeek() {
  const d = new Date(); d.setDate(d.getDate() + 7);
  while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);
  return d.toLocaleDateString('nl-BE', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

// ── De film ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const H = {
  opening: { nl: 'Opening', fr: 'Ouverture' },
  offerte: { nl: 'De offerte', fr: 'Le devis' },
  schijven: { nl: 'In schijven', fr: 'Par tranches' },
  oplevering: { nl: 'De oplevering', fr: 'La réception' },
  punten: { nl: 'Openstaande punten', fr: 'Points ouverts' },
  slot: { nl: 'Slot', fr: 'Pour finir' },
};

const SCENES = [
  // 0 · Opening
  { naam: 'opening', kop: H.opening, segmentfilm: T('0', 0), merk: /Nimble/,
    doe: async (p, _f, { tekst }) => {
      if (process.env.FILM_TENANT !== FILMTENANT[tekst])
        throw new Error(`de ${tekst}-wellnessfilm hoort op FILM_TENANT=${FILMTENANT[tekst]} (nu: ${process.env.FILM_TENANT}); één taal per ronde met --taal=`);
      await p.goto('about:blank'); await toonKaart(p, tekst, 'opening-merk');
    } },

  // 1 · Online aanvaard
  { naam: 'aanvaard', kop: H.offerte, segmentfilm: T('1', 0), merk: /Vervallen opleverpunten|Points de réception échus/,   // het dashboard: het belletje en de offerte komen ONDER de zin
    // Het belletje, de melding, de offerte. ⚠️ De offerte openen zet het online antwoord op gezien: na deze scène is het belletje leeg.
    doe: async (p, _f, { tekst }) => {
      await p.goto(`${BASIS}/`); await geladen(p);
      const bel = p.getByTitle(W.meldingen[tekst]).first();
      await bel.waitFor({ timeout: 15000 });
      opDeAchtergrond('aanvaard', async () => {
        await p.waitForTimeout(1500);
        await klik(p, bel);
        const melding = zicht(p, W.melding[tekst]);
        await melding.waitFor({ timeout: 10000 });
        await p.waitForTimeout(1500);
        await klik(p, melding);
        await p.waitForURL(/\/verkoop\/offertes(\?|$)/, { timeout: 15000 });
        await geladen(p);
        await openRij(p, OFFERTE, W.online[tekst]);
        await beweegNaar(p, zicht(p, W.online[tekst]));
        await p.waitForTimeout(1200);
      });
    } },

  // 2 · De offerte
  { naam: 'blokken', kop: H.offerte, segmentfilm: T('2', 0), merk: /12[.\s\u202f]836,00/,   // het subtotaal van het blok Stoomcabine
    // De naam van een blok staat in een (alleen-lezen) veld, niet als tekst: daarom het veld op zijn field-text (gemeten 11/12), en het
    // merkteken op het subtotaal van het tweede blok.
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      const blokKop = blok => p.locator(`.sectie-naam-veld[field-text="${blok}"]`).first();
      await blokKop(BLOKKEN[tekst][0]).waitFor({ timeout: 15000 });
      opDeAchtergrond('blokken', async () => {
        for (const [i, blok] of BLOKKEN[tekst].entries()) {
          const k = blokKop(blok);
          await k.scrollIntoViewIfNeeded();
          await beweegNaar(p, k);
          await p.waitForTimeout(700);
          await beweegNaar(p, p.locator('table.offerte-regels').nth(i).locator('tr').last());
          await p.waitForTimeout(500);
        }
      });
    } },

  // 3 · In schijven
  { naam: 'schijven', kop: H.schijven, segmentfilm: T('3', 0), merk: /Al klaargezet|Déjà préparé/,
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      const kop = zicht(p, W.schema[tekst]);
      await kop.scrollIntoViewIfNeeded();
      await beweegNaar(p, kop);
      opDeAchtergrond('schijven', async () => {
        for (const stap of await p.locator('[data-schema-stap]:visible').all()) { await beweegNaar(p, stap); await p.waitForTimeout(1200); }
      });
    } },

  // 4 · De oplevering
  { naam: 'oplevering', kop: H.oplevering, segmentfilm: T('4', 0), merk: /Nog open|Encore ouverts/,   // de tellers; het nieuwe punt komt ONDER de zin (de achtergrond toetst het)
    // LIVE, BEWAARD: een opleverpunt met een eigenaar en een datum.
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      await p.goto(`${BASIS}/werk/projecten`); await geladen(p);
      await openRij(p, WERF, W.oplevering[tekst]);
      await klik(p, tabblad(p, W.oplevering[tekst]));
      await zicht(p, W.open[tekst]).waitFor({ timeout: 10000 });
      opDeAchtergrond('oplevering', async () => {
        for (const t of [W.open[tekst], W.zonderEigenaar[tekst]]) { await beweegNaar(p, zicht(p, t)); await p.waitForTimeout(700); }
        const main = p.locator('main');
        await typ(p, veldOnder(main, W.wat[tekst]), NIEUW_PUNT[tekst]);
        const eigenaar = veldOnder(main, W.eigenaar[tekst]);
        await klik(p, eigenaar);
        await eigenaar.pressSequentially(EIGENAAR[tekst][0], { delay: 90 });
        const treffer = p.locator('[role="option"]:visible', { hasText: EIGENAAR[tekst][1] }).first();
        await treffer.waitFor({ state: 'visible', timeout: 10000 });
        await klik(p, treffer);
        await typ(p, veldOnder(main, W.tegen[tekst]), binnenEenWeek());
        await klik(p, knop(p, W.toevoegen[tekst]));
        const rijNieuw = p.locator('tr', { hasText: NIEUW_PUNT[tekst] }).first();
        await rijNieuw.waitFor({ timeout: 10000 });
        if (!(await rijNieuw.innerText()).includes(EIGENAAR[tekst][1])) throw new Error('oplevering: het nieuwe punt draagt de eigenaar niet');
        await beweegNaar(p, rijNieuw);
        await p.waitForTimeout(800);
      });
    } },

  // 5 · De handtekening
  { naam: 'handtekening', kop: H.oplevering, segmentfilm: T('5', 0), merk: /Opleverdocument|Procès-verbal de réception/,   // "Getekend door" komt ONDER de zin (de achtergrond toetst het)
    // LIVE, BEWAARD: het venster Laten tekenen, de naam, de handtekening, Bewaren (het project zelf blijft onveranderd).
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      const opdoc = zicht(p, W.opdoc[tekst]);
      await opdoc.scrollIntoViewIfNeeded();
      await beweegNaar(p, opdoc);
      opDeAchtergrond('handtekening', async () => {
        await klik(p, knop(p, W.tekenen[tekst]));
        const v = venster(p);
        await v.waitFor({ timeout: 10000 });
        await typ(p, v.locator('input').first(), ONDERTEKENAAR[tekst]);
        const vlak = v.locator('canvas').first();
        await vlak.scrollIntoViewIfNeeded();
        const b = await vlak.boundingBox();
        if (!b) throw new Error('handtekening: het tekenvlak staat niet in beeld');
        await p.mouse.move(b.x + b.width * 0.15, b.y + b.height * 0.6);
        await p.mouse.down();
        for (const [x, y] of [[0.25, 0.35], [0.33, 0.7], [0.42, 0.3], [0.5, 0.65], [0.6, 0.4], [0.7, 0.55], [0.82, 0.45]])
          await p.mouse.move(b.x + b.width * x, b.y + b.height * y, { steps: 6 });
        await p.mouse.up();
        await p.waitForTimeout(600);
        await klik(p, v.getByRole('button', { name: W.bewaren[tekst] }));
        await v.waitFor({ state: 'hidden', timeout: 10000 });
        const getekend = zicht(p, W.getekend[tekst]);
        await getekend.waitFor({ timeout: 10000 });
        await beweegNaar(p, getekend);
        await p.waitForTimeout(800);
      });
    } },

  // 6 · Openstaande punten
  { naam: 'punten', kop: H.punten, segmentfilm: T('6', 0), merk: /Rozenhof|Roseraie/,
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      await p.goto(`${BASIS}/werk/openstaande-punten`); await geladen(p);
      await rij(p, ANDERE_PROJECTEN[tekst][1]).waitFor({ timeout: 15000 });
      opDeAchtergrond('punten', async () => {
        for (const wat of [NIEUW_PUNT[tekst], ...ANDERE_PROJECTEN[tekst]]) { await beweegNaar(p, rij(p, wat)); await p.waitForTimeout(900); }
      });
    } },

  // 7 · Slot
  { naam: 'slot', kop: H.slot, segmentfilm: T('7', 0), merk: /Nimble/,
    doe: async (p, _f, { tekst }) => { await klaarAchter(); await toonKaart(p, tekst, 'slot-proef'); } },
];

// De grendel op het scenario: elk kopje gebruikt al zijn alinea's, en geen kopje van het scenario ontbreekt.
for (const [kop, alineas] of Object.entries(ALINEAS))
  if ((gebruikt.get(kop) ?? 0) !== alineas.length || (MET_FRANS && (ALINEAS_FR[kop]?.length ?? 0) !== alineas.length))
    throw new Error(`scenario: kopje ${kop} heeft ${alineas.length} alinea's, het draaiboek gebruikt er ${gebruikt.get(kop) ?? 0}`
      + (MET_FRANS ? `, de Franse tekst ${ALINEAS_FR[kop]?.length ?? 0}` : '') + '. Pas draaiboek-wellness.mjs of het scenario aan (een scène per alinea).');
if (MET_FRANS && Object.keys(ALINEAS_FR).join() !== Object.keys(ALINEAS).join())
  throw new Error(`scenario: de kopjes van het Frans (${Object.keys(ALINEAS_FR)}) zijn niet die van het Nederlands (${Object.keys(ALINEAS)})`);

const ENKEL = process.argv.includes('--meet') && process.env.FILM_SCENES ? process.env.FILM_SCENES.split(',') : null;

export const WELLNESSFILM = ['wellness', {
  pagina: null,                      // geen handleidingspagina: een segmentfilm (de website: /voor-wie, vak Wellness, via content-hub)
  titel: { nl: 'Een wellnessruimte op maat, van de offerte tot het laatste opleverpunt',
           fr: "Un espace wellness sur mesure, du devis au dernier point de réception" },
  omschrijving: {
    nl: 'Nimble voor wellness en sauna: een offerte in blokken die de klant online aanvaardt, facturen in schijven volgens een schema, '
      + 'opleverpunten met een eigenaar en een datum, het opleverdocument laten tekenen en de open punten van alle projecten',
    fr: 'Nimble pour le wellness et les saunas : un devis en blocs que le client accepte en ligne, des factures par tranches selon un '
      + 'échéancier, des points de réception avec un responsable et une date, la signature du procès-verbal et les points ouverts de tous les projets',
  },
  uitvoeringen: {
    // Eén taal per ronde, elk op haar eigen tenant (FILMTENANT; de opening weigert een verkeerde). Het Frans pas met een Franse tekst.
    segmentfilm: { stem: true, talen: [{ ui: 'nl-BE', tekst: 'nl' }, ...(MET_FRANS ? [{ ui: 'fr-BE', tekst: 'fr' }] : [])],
                   ...(ENKEL ? { scenes: ENKEL } : {}) },
  },
  scenes: SCENES,
}];
