// ── DE INTERIEURFILM (11/12/2026): een maatkeuken, van de offerte met opties tot een plaatsing die voorbereid is ───────────────────────
//
// De derde segmentfilm voor de website (Dominique, 11/12/2026: "Ja, scenario"; "Goed, zoals voorgesteld"). Het scenario staat in
// adm-nimble/docs/scenario-interieurfilm.md. Tenants: demo-interieur en demo-interieur-fr, met een eigen generator (adm-nimble,
// TestData/Interieur) die op demo-interieur-fr alles in het Frans zet. Een websitepagina enkel op Dominiques woord; naar Bunny enkel op
// zijn "upload".
//
//   FILM_BASIS=http://localhost:5197 FILM_TENANT=demo-interieur node tools/films.mjs interieur --uitvoering=segmentfilm --taal=nl --meet --stem=say
//
// ⚠️ EERST DE NEDERLANDSE FILM KEUREN (vraag 4 van het scenario). Er is nog geen Franse tekst: zolang scenario-interieurfilm-fr.md niet
//    bestaat, kent de film enkel --taal=nl. Komt de Franse tekst er, dan schakelt het Frans vanzelf in (de woorden van het scherm staan
//    hieronder al, gemeten op demo-interieur-fr op 11/12).
//
// ⚠️ DE GESPROKEN TEKST STAAT IN HET SCENARIO, NIET HIER. Elke scène leest haar alinea uit het scenario (de regels die met `>`
//    beginnen, per kopje). Telt een kopje meer of minder alinea's dan het draaiboek er gebruikt, dan stopt het laden met de naam van
//    dat kopje.
//
// ⚠️ VIER SCÈNES VERANDEREN DE TENANT: `keuze` aanvaardt de offerte en kiest een optie, `materiaal` neemt het materiaal over, `bestellen`
//    bewaart een bestelling, `voorbereiding` vinkt een punt af. Na ELKE ronde, ook een meetronde, de tenant opnieuw opbouwen:
//      1. de app stoppen (preview_stop; nooit een proces killen);
//      2. docker exec nimble-db psql -U postgres -c "drop database tenant_nimble_demo_interieur with (force)" \
//                                                -c "create database tenant_nimble_demo_interieur owner postgres"
//         (Frans: tenant_nimble_demo_interieur_fr)
//      3. de app starten (preview_start nimble-web-eigen): die migreert de lege databank;
//      4. FILM_BASIS=http://localhost:5197 FILM_TENANT=demo-interieur node tools/interieur-vul.mjs   (drie rondes, de laatste 0 nieuw)
//    De generator rekent vanaf vandaag: bouw de tenant op DE DAG VAN DE OPNAME opnieuw op.
//
// ⚠️ NOOIT KLIKKEN: "Online voorleggen" (maakt een pagina op de PRODUCTIEhub), "Mailen" op de offerte, en op de bestelling verzenden.

import { existsSync, readFileSync } from 'node:fs';
import { BASIS } from './aansturing.mjs';
import { beweegNaar, klik } from '/Users/dominique/projects/adm-appkit/tools/schermmachinerie/browser.mjs';
import { toonKaart } from './filmhulp.mjs';

// ── De tekst uit het scenario ──────────────────────────────────────────────────────────────────────────────────────────────
const SCENARIO = { nl: '/Users/dominique/projects/adm-nimble/docs/scenario-interieurfilm.md',
                   fr: '/Users/dominique/projects/adm-nimble/docs/scenario-interieurfilm-fr.md' };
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
const FILMTENANT = { nl: 'demo-interieur', fr: 'demo-interieur-fr' };

// ── De gegevens van demo-interieur (adm-nimble, TestData/Interieur) ───────────────────────────────────────────────────────────
const OFFERTE = 'OFF-2026-0006';                         // in beide talen hetzelfde nummer
const WERF = 'P-2026-006';
const KLANT_AKKOORD = { nl: 'Sarah Vermeulen', fr: 'Julie Delvaux' };
const OPTIE = { nl: 'Verlichting onder de bovenkasten', fr: 'Éclairage sous les meubles hauts' };
const ANDERE_OPTIE = { nl: 'Afvalsorteersysteem in de onderkast', fr: 'Tri des déchets dans le meuble bas' };
const BESLAG = { nl: 'Beslaghuis Durme BV', fr: 'Quincaillerie Ourthe SRL' };
// Zonder ^: de tekst van de rij begint met de lege cel van het vinkje (meetronde 11/12: met ^ paste geen enkele rij).
const PUNT = { nl: /Materiaal: besteld/, fr: /Matériel : commandé/ };
/** De woorden van het scherm in de taal van de film (Vertalingen/SchermTeksten.cs; de knoppen gemeten op beide tenants, 11/12). */
const W = {
  optiesTotaal: { nl: /^Opties \(incl\. btw, niet in het totaal\)/, fr: /^Options \(TVA comprise, hors total\)/ },
  aanvaard: { nl: /^Markeren als aanvaard$/, fr: /^Marquer comme accepté$/ },
  aanvaardTitel: { nl: /^Offerte aanvaarden$/, fr: /^Accepter le devis$/ },
  wie: { nl: 'Wie bij de klant', fr: 'Qui chez le client' },
  aanvaarden: { nl: /^Aanvaarden$/, fr: /^Accepter$/ },
  meer: { nl: /^Meer…$/, fr: /^Plus…$/ },
  optiesKiezen: { nl: 'Opties kiezen', fr: 'Choisir les options' },
  optiesSamen: { nl: /^Gekozen opties samen/, fr: /^Options choisies au total/ },
  gekozen: { nl: /^gekozen optie$/, fr: /^option choisie$/ },
  bewaren: { nl: /^Bewaren$/, fr: /^Enregistrer$/ },
  materiaal: { nl: /^Materiaal$/, fr: /^Matériel$/ },
  overnemenUit: { nl: /^Overnemen uit offerte$/, fr: /^Reprendre du devis$/ },
  overnemen: { nl: /^Overnemen$/, fr: /^Reprendre$/ },
  nietOvergenomen: { nl: /^Niet overgenomen$/, fr: /^Non repris$/ },
  bestellingMaken: { nl: /^Bestelling maken$/, fr: /^Créer la commande$/ },
  voorbereiding: { nl: /^Voorbereiding$/, fr: /^Préparation$/ },
  stand: { nl: /van \d+ verplichte punten afgevinkt/, fr: /sur \d+ points obligatoires/ },
  orderboekTegel: { nl: /^Orderboek · aanvaard/, fr: /^Carnet de commandes · accepté/ },
  perMaand: { nl: /^Per maand$/, fr: /^Par mois$/ },
  perProject: { nl: /^Per project$/, fr: /^Par projet$/ },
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
const tab = (p, naam) => p.getByRole('tab', { name: naam }).first();
/** Het zichtbare venster dat het laatst openging. */
const venster = p => p.locator('.dxbl-modal-content:visible, [role=dialog]:visible').last();
/** Het invoerveld waarvan de WAARDE past: de omschrijving van een offerteregel staat in een veld, niet als tekst. */
async function veldMetWaarde(p, tekst) {
  const velden = p.locator('main input:visible, main textarea:visible');
  const i = await velden.evaluateAll((els, t) => els.findIndex(e => e.value === t), tekst);
  if (i < 0) throw new Error(`geen veld met de waarde "${tekst}"`);
  return velden.nth(i);
}

/**
 * Handelingen die doorlopen TERWIJL de stem spreekt (zoals in draaiboek-dak.mjs): de motor spreekt pas als `doe` klaar is, dus alles in
 * `doe` is stilte vóór de zin. Een scène doet in stilte enkel wat haar zin aankondigt en geeft de rest hier mee; de VOLGENDE scène wacht er
 * eerst op (`klaarAchter`), en een fout valt daar.
 */
let achter = Promise.resolve();
/** `naam` staat in de fout: die valt pas in de VOLGENDE scène, en zonder naam wijst de melding naar de verkeerde (meetronde 11/12). */
const opDeAchtergrond = (naam, werk) => {
  achter = werk().catch(e => { e.message = `${naam}, op de achtergrond: ${e.message}`; throw e; });
  achter.catch(() => {});
};
const klaarAchter = async () => { const w = achter; achter = Promise.resolve(); await w; };

// ── De film ────────────────────────────────────────────────────────────────────────────────────────────────────────────────
const H = {
  opening: { nl: 'Opening', fr: 'Ouverture' },
  offerte: { nl: 'De offerte', fr: 'Le devis' },
  materiaal: { nl: 'Het materiaal', fr: 'Le matériel' },
  voorbereiding: { nl: 'De voorbereiding', fr: 'La préparation' },
  orderboek: { nl: 'Het orderboek', fr: 'Le carnet de commandes' },
  slot: { nl: 'Slot', fr: 'Pour finir' },
};

const SCENES = [
  // 0 · Opening
  { naam: 'opening', kop: H.opening, segmentfilm: T('0', 0), merk: /Nimble/,
    doe: async (p, _f, { tekst }) => {
      if (process.env.FILM_TENANT !== FILMTENANT[tekst])
        throw new Error(`de ${tekst}-interieurfilm hoort op FILM_TENANT=${FILMTENANT[tekst]} (nu: ${process.env.FILM_TENANT}); één taal per ronde met --taal=`);
      await p.goto('about:blank'); await toonKaart(p, tekst, 'opening-merk');
    } },

  // 1 · De offerte
  { naam: 'offerte', kop: H.offerte, segmentfilm: T('1', 0), merk: /Opties \(incl|Options/,
    doe: async (p, _f, { tekst }) => {
      await p.goto(`${BASIS}/verkoop/offertes`); await geladen(p);
      await openRij(p, OFFERTE, W.optiesTotaal[tekst]);
      opDeAchtergrond('offerte', async () => {
        const optie = await veldMetWaarde(p, OPTIE[tekst]);
        await optie.scrollIntoViewIfNeeded();
        await beweegNaar(p, optie);
        await beweegNaar(p, await veldMetWaarde(p, ANDERE_OPTIE[tekst]));
        const totaal = zicht(p, W.optiesTotaal[tekst]);
        await totaal.scrollIntoViewIfNeeded();
        await beweegNaar(p, totaal);
        await p.waitForTimeout(800);
      });
    } },

  // 2 · De keuze van de klant
  { naam: 'keuze', kop: H.offerte, segmentfilm: T('2', 0), merk: /Offerte aanvaarden|Accepter le devis/,
    // LIVE, BEWAARD: de offerte aanvaard, met wie akkoord ging; daarna één optie gekozen.
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      const aanvaard = knop(p, W.aanvaard[tekst]);
      await aanvaard.scrollIntoViewIfNeeded();
      await klik(p, aanvaard);
      await zicht(p, W.aanvaardTitel[tekst]).waitFor({ timeout: 10000 });
      opDeAchtergrond('keuze', async () => {
        const v = venster(p);
        const wie = v.getByText(W.wie[tekst]).first().locator('xpath=following::input[1]');
        await klik(p, wie);
        await wie.pressSequentially(KLANT_AKKOORD[tekst], { delay: 70 });
        await wie.press('Tab');
        await klik(p, v.getByRole('button', { name: W.aanvaarden[tekst] }));
        await knop(p, W.aanvaard[tekst]).waitFor({ state: 'detached', timeout: 15000 });
        await geladen(p);
        await klik(p, knop(p, W.meer[tekst]));
        await p.waitForTimeout(600);
        await klik(p, zicht(p, W.optiesKiezen[tekst]));
        const keuze = venster(p);
        const optie = keuze.locator(`li[data-oopt-regel="${OPTIE[tekst]}"] .dxbl-checkbox`).first();
        await optie.waitFor({ timeout: 10000 });
        await klik(p, optie);
        await p.waitForTimeout(700);
        await beweegNaar(p, keuze.getByText(W.optiesSamen[tekst]).first());
        await klik(p, keuze.getByRole('button', { name: W.bewaren[tekst] }));
        const badge = zicht(p, W.gekozen[tekst]);
        await badge.waitFor({ timeout: 10000 });
        await badge.scrollIntoViewIfNeeded();
        await beweegNaar(p, badge);
        await p.waitForTimeout(800);
      });
    } },

  // 3 · Het materiaal
  { naam: 'materiaal', kop: H.materiaal, segmentfilm: T('3', 0), merk: /Overnemen uit offerte|Reprendre du devis/,
    // LIVE, BEWAARD: het materiaal uit de aanvaarde offerte overgenomen.
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      await p.goto(`${BASIS}/werk/projecten`); await geladen(p);
      await openRij(p, WERF, W.materiaal[tekst]);
      await klik(p, tab(p, W.materiaal[tekst]));
      await knop(p, W.overnemenUit[tekst]).waitFor({ timeout: 10000 });
      await p.waitForTimeout(600);
      opDeAchtergrond('materiaal', async () => {
        await klik(p, knop(p, W.overnemenUit[tekst]));
        const v = venster(p);
        await v.getByRole('button', { name: W.overnemen[tekst] }).waitFor({ timeout: 15000 });
        await p.waitForTimeout(800);
        for (const code of [/^PAN-EIK/, /^SCH-DEMP/, /^LADE-GEL/, /^LED-STRIP/]) await beweegNaar(p, v.getByText(code).first());
        const niet = v.getByText(W.nietOvergenomen[tekst]).first();
        await niet.scrollIntoViewIfNeeded();
        await beweegNaar(p, niet);
        await klik(p, v.getByRole('button', { name: W.overnemen[tekst] }));
        await rij(p, 'PAN-EIK').waitFor({ timeout: 15000 });
        await beweegNaar(p, rij(p, 'LED-STRIP'));
        await p.waitForTimeout(800);
      });
    } },

  // 4 · Bestellen
  { naam: 'bestellen', kop: H.materiaal, segmentfilm: T('4', 0), merk: /Bestelling maken|Créer la commande/,
    // LIVE, BEWAARD: een bestelling bij de leverancier van het beslag (een klad: niets verzonden).
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      await p.goto(`${BASIS}/inkoop/te-bestellen`); await geladen(p);
      await beweegNaar(p, zicht(p, BESLAG[tekst]));
      opDeAchtergrond('bestellen', async () => {
        const blok = p.locator('.card, section, .adm-card', { hasText: BESLAG[tekst] }).first();
        await beweegNaar(p, blok.getByText(WERF).first());
        await klik(p, blok.getByRole('button', { name: W.bestellingMaken[tekst] }));
        await p.waitForURL(/\/inkoop\/bestellingen\/new/, { timeout: 15000 });
        await geladen(p);
        const regel = zicht(p, /^SCH-DEMP/);
        await regel.scrollIntoViewIfNeeded();
        await beweegNaar(p, regel);
        await klik(p, knop(p, W.bewaren[tekst]));
        await zicht(p, /^B2026\d{4}$/).waitFor({ timeout: 15000 });
        await beweegNaar(p, zicht(p, /^B2026\d{4}$/));
        await p.waitForTimeout(800);
      });
    } },

  // 5 · De voorbereiding
  { naam: 'voorbereiding', kop: H.voorbereiding, segmentfilm: T('5', 0), merk: /verplichte punten|points obligatoires/,
    // LIVE, BEWAARD: één punt afgevinkt (bewaart meteen, met de datum van vandaag).
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      await p.goto(`${BASIS}/werk/projecten`); await geladen(p);
      await openRij(p, WERF, W.voorbereiding[tekst]);
      await klik(p, tab(p, W.voorbereiding[tekst]));
      await zicht(p, W.stand[tekst]).waitFor({ timeout: 10000 });
      await p.waitForTimeout(600);
      opDeAchtergrond('voorbereiding', async () => {
        await beweegNaar(p, zicht(p, W.stand[tekst]));
        await p.waitForTimeout(1500);
        const punt = p.locator('main tr', { hasText: PUNT[tekst] }).first();
        const voor = await zicht(p, W.stand[tekst]).innerText();
        await klik(p, punt.locator('.dxbl-checkbox').first());
        for (let i = 0; i < 20 && (await zicht(p, W.stand[tekst]).innerText()) === voor; i++) await p.waitForTimeout(250);
        if ((await zicht(p, W.stand[tekst]).innerText()) === voor) throw new Error(`voorbereiding: de stand bleef "${voor}"`);
        await beweegNaar(p, zicht(p, W.stand[tekst]));
        await p.waitForTimeout(800);
      });
    } },
  { naam: 'openstaand', kop: H.voorbereiding, segmentfilm: T('5', 1), merk: new RegExp(WERF),
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      await p.goto(`${BASIS}/werk/openstaande-punten`); await geladen(p);
      opDeAchtergrond('openstaand', async () => {
        await beweegNaar(p, rij(p, 'P-2026-004'));
        await beweegNaar(p, rij(p, 'P-2026-005'));
        await beweegNaar(p, rij(p, WERF));
        await p.waitForTimeout(600);
      });
    } },

  // 6 · Het orderboek
  { naam: 'orderboek', kop: H.orderboek, segmentfilm: T('6', 0), merk: /Orderboek · aanvaard|Carnet de commandes · accepté/,
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      await p.goto(`${BASIS}/verkoop/orderboek`); await geladen(p);
      opDeAchtergrond('orderboek', async () => {
        await beweegNaar(p, zicht(p, W.orderboekTegel[tekst]));
        await beweegNaar(p, zicht(p, W.perMaand[tekst]));
        const kop = zicht(p, W.perProject[tekst]);
        await kop.scrollIntoViewIfNeeded();
        await beweegNaar(p, kop);
        await beweegNaar(p, rij(p, WERF));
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
      + (MET_FRANS ? `, de Franse tekst ${ALINEAS_FR[kop]?.length ?? 0}` : '') + '. Pas draaiboek-interieur.mjs of het scenario aan (een scène per alinea).');
if (MET_FRANS && Object.keys(ALINEAS_FR).join() !== Object.keys(ALINEAS).join())
  throw new Error(`scenario: de kopjes van het Frans (${Object.keys(ALINEAS_FR)}) zijn niet die van het Nederlands (${Object.keys(ALINEAS)})`);

const ENKEL = process.argv.includes('--meet') && process.env.FILM_SCENES ? process.env.FILM_SCENES.split(',') : null;

export const INTERIEURFILM = ['interieur', {
  pagina: null,                      // geen handleidingspagina: een segmentfilm (de website: /voor-wie, vak Hout en interieur, via content-hub)
  titel: { nl: 'Een maatkeuken, van de offerte met opties tot een voorbereide plaatsing',
           fr: "Une cuisine sur mesure, du devis avec options à une pose préparée" },
  omschrijving: {
    nl: 'Nimble voor schrijnwerkers en interieurbouwers: offertes met opties, het materiaal uit de offerte, bestellen bij uw '
      + 'leveranciers, de werfvoorbereiding en het orderboek',
    fr: "Nimble pour les menuisiers et les agenceurs : des devis avec options, le matériel repris du devis, les commandes à vos "
      + "fournisseurs, la préparation du chantier et le carnet de commandes",
  },
  uitvoeringen: {
    // Eén taal per ronde, elk op haar eigen tenant (FILMTENANT; de opening weigert een verkeerde). Het Frans pas met een Franse tekst.
    segmentfilm: { stem: true, talen: [{ ui: 'nl-BE', tekst: 'nl' }, ...(MET_FRANS ? [{ ui: 'fr-BE', tekst: 'fr' }] : [])],
                   ...(ENKEL ? { scenes: ENKEL } : {}) },
  },
  scenes: SCENES,
}];
