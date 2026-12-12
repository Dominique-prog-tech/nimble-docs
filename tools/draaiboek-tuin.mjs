// ── DE TUINFILM (11/12/2026): de dagen van een ploeg, van de planning tot de factuur en de aanmaning ────────────────────────────────
//
// De vierde segmentfilm voor de website (Dominique, 11/12/2026: "Ok, volgende stap graag"; "Goed, zoals voorgesteld"). Het scenario staat in
// adm-nimble/docs/scenario-tuinfilm.md. Tenants: demo-tuin en demo-tuin-fr, met een eigen generator (adm-nimble, TestData/Tuin) die op
// demo-tuin-fr alles in het Frans zet. Een websitepagina enkel op Dominiques woord; naar Bunny enkel op zijn "upload".
//
//   FILM_BASIS=http://localhost:5197 FILM_TENANT=demo-tuin node tools/films.mjs tuin --uitvoering=segmentfilm --taal=nl --meet --stem=say
//
// ⚠️ EERST DE NEDERLANDSE FILM KEUREN (vraag 4 van het scenario). Zolang scenario-tuinfilm-fr.md niet bestaat, kent de film enkel --taal=nl;
//    komt de Franse tekst er, dan schakelt het Frans vanzelf in (de woorden van het scherm staan hieronder al).
//
// ⚠️ DE GESPROKEN TEKST STAAT IN HET SCENARIO, NIET HIER. Elke scène leest haar alinea uit het scenario (de regels die met `>` beginnen, per
//    kopje). Telt een kopje meer of minder alinea's dan het draaiboek er gebruikt, dan stopt het laden met de naam van dat kopje.
//
// ⚠️ TWEE SCÈNES VERANDEREN DE TENANT: `planning` plant het klaargezette blok in, `factuur` maakt een klad-factuur in regie. Na ELKE ronde,
//    ook een meetronde, de tenant opnieuw opbouwen:
//      1. de app stoppen (preview_stop; nooit een proces killen);
//      2. docker exec nimble-db psql -U postgres -c "drop database tenant_nimble_demo_tuin with (force)" \
//                                                -c "create database tenant_nimble_demo_tuin owner postgres"
//         (Frans: tenant_nimble_demo_tuin_fr)
//      3. de app starten (preview_start nimble-web-eigen): die migreert de lege databank;
//      4. FILM_BASIS=http://localhost:5197 FILM_TENANT=demo-tuin node tools/tuin-vul.mjs   (drie rondes, de laatste 0 nieuw)
//    De generator rekent vanaf vandaag: bouw de tenant op DE DAG VAN DE OPNAME opnieuw op. Het app-beeld (filmkaarten/app/klok-tuin.png)
//    draagt de dag van de opname in zijn kop: maak het opnieuw voor een andere dag (filmkaarten/app-bron/LEESMIJ.md).
//
// ⚠️ NOOIT KLIKKEN: "Versturen en optekenen" in het venster van de aanmaning (er vertrekt een mail), "Alleen optekenen", en op de
//    klad-factuur "Definitief maken" of verzenden. Het aanmaningsvenster gaat dicht met Annuleren.

import { existsSync, readFileSync } from 'node:fs';
import { BASIS } from './aansturing.mjs';
import { beweegNaar, klik } from '/Users/dominique/projects/adm-appkit/tools/schermmachinerie/browser.mjs';
import { toonKaart } from './filmhulp.mjs';

// ── De tekst uit het scenario ──────────────────────────────────────────────────────────────────────────────────────────────
const SCENARIO = { nl: '/Users/dominique/projects/adm-nimble/docs/scenario-tuinfilm.md',
                   fr: '/Users/dominique/projects/adm-nimble/docs/scenario-tuinfilm-fr.md' };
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
const FILMTENANT = { nl: 'demo-tuin', fr: 'demo-tuin-fr' };

// ── De gegevens van demo-tuin (adm-nimble, TestData/Tuin) ──────────────────────────────────────────────────────────────────────
const WERF = 'P-2026-008';                               // de vierde aanvaarde offerte met een werf; in beide talen hetzelfde nummer
const BON_GRONDWERK = 'WO-2026-0006', BON_TERRAS = 'WO-2026-0007';
const FACTUUR_TE_LAAT = 'F-2026-0004';
const PLOEG = { nl: 'Ploeg aanleg', fr: 'Équipe aménagement' };
const ANDERE_PLOEGEN = { nl: ['Ploeg bestrating', 'Ploeg onderhoud'], fr: ['Équipe pavage', 'Équipe entretien'] };
const KLAARGEZET = { nl: 'Beplanting en gazon', fr: 'Plantations et gazon' };
/** De woorden van het scherm in de taal van de film (Vertalingen/SchermTeksten.cs). */
const W = {
  ploegBewerken: { nl: /^Ploeg bewerken$/, fr: /^Modifier l'équipe$/ },
  annuleren: { nl: /^Annuleren$/, fr: /^Annuler$/ },
  volgendeWeek: { nl: /Volgende week/, fr: /Semaine suivante/ },
  urenPer: { nl: /^Uren per medewerker$/, fr: /^Heures par collaborateur$/ },
  regie: { nl: /^Factureren in regie$/, fr: /^Facturer en régie$/ },
  regieUitleg: { nl: /^Eén regel per werkbon/, fr: /^Une ligne par bon/ },
  kladMaken: { nl: /^Klad-factuur maken$/, fr: /^Créer un brouillon de facture$/ },
  eerste: { nl: /^Eerste aanmaning$/, fr: /^Premier rappel$/ },
  versturen: { nl: /^Versturen…$/, fr: /^Envoyer…$/ },
  mailTitel: { nl: /^Aanmaning versturen$/, fr: /^Envoyer un rappel$/ },
  pdf: { nl: /^De factuur gaat mee als pdf/, fr: /^La facture est jointe en pdf/ },
  vanzelf: { nl: /Er vertrekt niets vanzelf/, fr: /Rien ne part automatiquement/ },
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

/** De datum van een cel van het planbord (data-cel "Ploeg|dd/MM"): het jaar van vandaag, of het volgende als de maand een half jaar vroeger
 *  valt (een bord eind december toont al januari). */
const celDatum = (cel, vandaag) => {
  const [d, m] = cel.split('|')[1].split('/').map(Number);
  const jaar = vandaag.getFullYear() + (m < vandaag.getMonth() + 1 - 6 ? 1 : 0);
  return new Date(jaar, m - 1, d);
};
/** De eerste lege cel van de ploeg ná vandaag op het bord dat nu openstaat, of null. */
async function vrijeCel(p, ploeg) {
  const cellen = p.locator(`[data-cel^="${ploeg}|"]`);
  const lijst = await cellen.evaluateAll(es => es.map(e => ({ cel: e.getAttribute('data-cel'), leeg: !e.innerText.trim() })));
  const vandaag = new Date(); vandaag.setHours(0, 0, 0, 0);
  const i = lijst.findIndex(c => c.leeg && celDatum(c.cel, vandaag) > vandaag);
  return i < 0 ? null : cellen.nth(i);
}

/**
 * Handelingen die doorlopen TERWIJL de stem spreekt (zoals in draaiboek-interieur.mjs): de motor spreekt pas als `doe` klaar is, dus alles in
 * `doe` is stilte vóór de zin. Een scène doet in stilte enkel wat haar zin aankondigt en geeft de rest hier mee; de VOLGENDE scène wacht er
 * eerst op (`klaarAchter`), en een fout valt daar, met de naam van de scène erin.
 */
let achter = Promise.resolve();
const opDeAchtergrond = (naam, werk) => {
  achter = werk().catch(e => { e.message = `${naam}, op de achtergrond: ${e.message}`; throw e; });
  achter.catch(() => {});
};
const klaarAchter = async () => { const w = achter; achter = Promise.resolve(); await w; };

// ── De film ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const H = {
  opening: { nl: 'Opening', fr: 'Ouverture' },
  planning: { nl: 'De planning', fr: 'Le planning' },
  uren: { nl: 'De uren', fr: 'Les heures' },
  factuur: { nl: 'De factuur', fr: 'La facture' },
  aanmaning: { nl: 'De aanmaning', fr: 'Le rappel' },
  slot: { nl: 'Slot', fr: 'Pour finir' },
};

const SCENES = [
  // 0 · Opening
  { naam: 'opening', kop: H.opening, segmentfilm: T('0', 0), merk: /Nimble/,
    doe: async (p, _f, { tekst }) => {
      if (process.env.FILM_TENANT !== FILMTENANT[tekst])
        throw new Error(`de ${tekst}-tuinfilm hoort op FILM_TENANT=${FILMTENANT[tekst]} (nu: ${process.env.FILM_TENANT}); één taal per ronde met --taal=`);
      await p.goto('about:blank'); await toonKaart(p, tekst, 'opening-merk');
    } },

  // 1 · De ploeg
  { naam: 'ploeg', kop: H.planning, segmentfilm: T('1', 0), merk: /Ploeg aanleg|Équipe aménagement/,
    doe: async (p, _f, { tekst }) => {
      await p.goto(`${BASIS}/werk/ploegen`); await geladen(p);
      await rij(p, PLOEG[tekst]).waitFor({ timeout: 15000 });
      opDeAchtergrond('ploeg', async () => {
        for (const andere of ANDERE_PLOEGEN[tekst]) await beweegNaar(p, rij(p, andere));
        await openRij(p, PLOEG[tekst], W.ploegBewerken[tekst]);
        const v = venster(p);
        for (const tag of await v.locator('.dxbl-tagbox-tag, .dxbl-tag').all()) await beweegNaar(p, tag);
        await p.waitForTimeout(1200);
        await klik(p, v.getByRole('button', { name: W.annuleren[tekst] }));   // niets bewaard
        await zicht(p, W.ploegBewerken[tekst]).waitFor({ state: 'hidden', timeout: 10000 });
      });
    } },

  // 2 · De planning
  { naam: 'planning', kop: H.planning, segmentfilm: T('2', 0), merk: /Beplanting en gazon|Plantations et gazon/,
    // LIVE, BEWAARD: het klaargezette blok naar de eerste vrije dag van de ploeg aanleg ná vandaag. Valt die in de volgende week (een opname
    // op vrijdag), dan bladert het bord eerst een week verder.
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      await p.goto(`${BASIS}/werk/planning`); await geladen(p);
      await p.locator('.pb-kaart.pb-klaar', { hasText: KLAARGEZET[tekst] }).first().waitFor({ timeout: 15000 });
      opDeAchtergrond('planning', async () => {
        await beweegNaar(p, zicht(p, PLOEG[tekst]));
        for (const c of await p.locator(`[data-cel^="${PLOEG[tekst]}|"]`).all())
          if ((await c.innerText()).trim()) await beweegNaar(p, c);
        const blok = p.locator('.pb-kaart.pb-klaar', { hasText: KLAARGEZET[tekst] }).first();
        await beweegNaar(p, blok);
        await p.waitForTimeout(700);
        let doel = await vrijeCel(p, PLOEG[tekst]);
        if (!doel) {
          await klik(p, knop(p, W.volgendeWeek[tekst]));
          await p.waitForTimeout(1500);
          doel = await vrijeCel(p, PLOEG[tekst]);
          if (!doel) throw new Error('planning: de ploeg aanleg heeft deze én volgende week geen vrije dag na vandaag');
        }
        const a = await blok.boundingBox(), d = await doel.boundingBox();
        await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
        await p.mouse.down();
        await p.mouse.move(d.x + d.width / 2, d.y + d.height / 2, { steps: 30 });
        await p.mouse.up();
        await p.waitForTimeout(1500);
        if (!(await doel.innerText()).includes(KLAARGEZET[tekst]))
          throw new Error('planning: het blok staat na het slepen niet bij de ploeg aanleg');
        await beweegNaar(p, doel);
        await p.waitForTimeout(800);
      });
    } },

  // 3 · De app
  { naam: 'app', kop: H.uren, segmentfilm: T('3', 0), merk: /./,
    doe: async (p, _f, { tekst }) => { await klaarAchter(); await toonKaart(p, tekst, 'app', 'klok-tuin'); } },

  // 4 · De werkbonnen
  { naam: 'werkbonnen', kop: H.uren, segmentfilm: T('4', 0), merk: new RegExp(BON_TERRAS),
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      await p.goto(`${BASIS}/werk/werkbonnen`); await geladen(p);
      await rij(p, BON_TERRAS).waitFor({ timeout: 15000 });
      opDeAchtergrond('werkbonnen', async () => {
        await beweegNaar(p, rij(p, BON_GRONDWERK));
        await openRij(p, BON_TERRAS, W.urenPer[tekst]);
        const uren = zicht(p, W.urenPer[tekst]);
        await uren.scrollIntoViewIfNeeded();
        await beweegNaar(p, uren);
        await p.waitForTimeout(1000);
      });
    } },

  // 5 · De factuur
  { naam: 'factuur', kop: H.factuur, segmentfilm: T('5', 0), merk: /Factureren in regie|Facturer en régie/,
    // LIVE, BEWAARD: een klad-factuur met de open werkbonuren (niets definitief, niets verstuurd).
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      await p.goto(`${BASIS}/werk/projecten`); await geladen(p);
      await openRij(p, WERF, W.regie[tekst]);
      opDeAchtergrond('factuur', async () => {
        await klik(p, knop(p, W.regie[tekst]));
        const v = venster(p);
        await v.getByText(W.regieUitleg[tekst]).first().waitFor({ timeout: 15000 });
        await p.waitForTimeout(600);
        for (const code of [BON_GRONDWERK, BON_TERRAS]) await beweegNaar(p, v.getByText(new RegExp(code)).first());
        await klik(p, v.getByRole('button', { name: W.kladMaken[tekst] }));
        await p.waitForURL(/\/verkoop\/facturen\/[0-9a-f-]{36}/, { timeout: 15000 });
        await geladen(p);
        const regel = await veldDatBevat(p, BON_TERRAS);
        await regel.scrollIntoViewIfNeeded();
        await beweegNaar(p, regel);
        await p.waitForTimeout(800);
      });
    } },

  // 6 · De aanmaning
  { naam: 'aanmaning', kop: H.aanmaning, segmentfilm: T('6', 0), merk: new RegExp(FACTUUR_TE_LAAT),
    // Het venster gaat open en weer dicht met Annuleren: er vertrekt niets.
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      await p.goto(`${BASIS}/verkoop/rappels`); await geladen(p);
      opDeAchtergrond('aanmaning', async () => {
        const kaart = p.locator('.adm-card, .card', { hasText: FACTUUR_TE_LAAT }).last();
        await beweegNaar(p, kaart.getByText(new RegExp(FACTUUR_TE_LAAT)).first());
        await beweegNaar(p, kaart.getByText(W.eerste[tekst]).first());
        await klik(p, kaart.getByRole('button', { name: W.versturen[tekst] }));
        const v = venster(p);
        await v.getByText(W.mailTitel[tekst]).first().waitFor({ timeout: 15000 });
        await p.waitForTimeout(1500);
        const pdf = v.getByText(W.pdf[tekst]).first();
        await pdf.scrollIntoViewIfNeeded();
        await beweegNaar(p, pdf);
        await p.waitForTimeout(1200);
        await klik(p, v.getByRole('button', { name: W.annuleren[tekst] }));   // NOOIT "Versturen en optekenen"
        await v.waitFor({ state: 'hidden', timeout: 10000 });
        await beweegNaar(p, zicht(p, W.vanzelf[tekst]));
        await p.waitForTimeout(800);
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
      + (MET_FRANS ? `, de Franse tekst ${ALINEAS_FR[kop]?.length ?? 0}` : '') + '. Pas draaiboek-tuin.mjs of het scenario aan (een scène per alinea).');
if (MET_FRANS && Object.keys(ALINEAS_FR).join() !== Object.keys(ALINEAS).join())
  throw new Error(`scenario: de kopjes van het Frans (${Object.keys(ALINEAS_FR)}) zijn niet die van het Nederlands (${Object.keys(ALINEAS)})`);

const ENKEL = process.argv.includes('--meet') && process.env.FILM_SCENES ? process.env.FILM_SCENES.split(',') : null;

export const TUINFILM = ['tuin', {
  pagina: null,                      // geen handleidingspagina: een segmentfilm (de website: /voor-wie, vak Tuin, via content-hub)
  titel: { nl: 'Een tuinaanleg, van de planning van de ploeg tot de factuur en de aanmaning',
           fr: "Un aménagement de jardin, du planning de l'équipe à la facture et au rappel" },
  omschrijving: {
    nl: 'Nimble voor tuinaannemers: ploegen plannen door te slepen, de klok van de ploeg in de app, werkbonnen met wie er stond en '
      + 'hoeveel uur, factureren in regie en aanmaningen',
    fr: "Nimble pour les jardiniers et paysagistes : planifier les équipes par glisser-déposer, le chronomètre de l'équipe dans l'app, "
      + "des bons de travail avec qui était là et combien d'heures, la facturation en régie et les rappels",
  },
  uitvoeringen: {
    // Eén taal per ronde, elk op haar eigen tenant (FILMTENANT; de opening weigert een verkeerde). Het Frans pas met een Franse tekst.
    segmentfilm: { stem: true, talen: [{ ui: 'nl-BE', tekst: 'nl' }, ...(MET_FRANS ? [{ ui: 'fr-BE', tekst: 'fr' }] : [])],
                   ...(ENKEL ? { scenes: ENKEL } : {}) },
  },
  scenes: SCENES,
}];
