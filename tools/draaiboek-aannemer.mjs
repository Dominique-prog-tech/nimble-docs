// ── DE AANNEMERSFILM (12/12/2026): van de aanvraag op de website tot de betaalde factuur ─────────────────────────────────────────────────
//
// De zesde en laatste segmentfilm voor /voor-wie (Dominique, 12/12/2026: "Ok, volgende stap graag"; "Goed, zoals voorgesteld"). Het scenario
// staat in adm-nimble/docs/scenario-aannemersfilm.md. Tenants: demo-aannemer en demo-aannemer-fr, met een eigen generator (adm-nimble,
// TestData/Aannemer) die op demo-aannemer-fr alles in het Frans zet. Naar Bunny enkel op Dominiques woord; de website via content-hub.
//
//   FILM_BASIS=http://localhost:5197 FILM_TENANT=demo-aannemer node tools/films.mjs aannemer --uitvoering=segmentfilm --taal=nl --meet --stem=say
//
// ⚠️ EERST DE NEDERLANDSE FILM KEUREN (vraag 5 van het scenario). Zolang scenario-aannemersfilm-fr.md niet bestaat, kent de film enkel
//    --taal=nl; komt de Franse tekst er, dan schakelt het Frans vanzelf in (de woorden van het scherm staan hieronder al).
//
// ⚠️ DE GESPROKEN TEKST STAAT IN HET SCENARIO, NIET HIER. Elke scène leest haar alinea uit het scenario (de regels die met `>` beginnen, per
//    kopje). Telt een kopje meer of minder alinea's dan het draaiboek er gebruikt, dan stopt het laden met de naam van dat kopje.
//
// ⚠️ DRIE SCÈNES VERANDEREN DE TENANT: `offerte` zet de lead om naar een klant en bewaart een offerte, `factureren` maakt een kladfactuur,
//    `afpunten` boekt een betaling. Na ELKE ronde, ook een meetronde, de tenant opnieuw opbouwen:
//      1. de app stoppen (preview_stop; nooit een proces killen);
//      2. docker exec nimble-db psql -U postgres -c "drop database tenant_nimble_demo_aannemer with (force)" \
//                                                -c "create database tenant_nimble_demo_aannemer owner postgres"
//         (Frans: tenant_nimble_demo_aannemer_fr)
//      3. de app starten (preview_start nimble-web-eigen): die migreert de lege databank;
//      4. FILM_BASIS=http://localhost:5197 FILM_TENANT=demo-aannemer node tools/aannemer-vul.mjs   (drie rondes, de laatste 0 nieuw)
//    De generator rekent vanaf vandaag (de aanvraag kwam "vandaag" binnen): bouw de tenant op DE DAG VAN DE OPNAME opnieuw op.
//
// ⚠️ HET MERKTEKEN IS WAT ER BIJ HET BEGIN VAN DE SCÈNE AL STAAT, NIET HET RESULTAAT (les van de wellnessfilm, 12/12): de motor begint pas te
//    spreken als het merkteken in beeld is. Het werk loopt op de achtergrond terwijl de stem spreekt; een fout valt bij de volgende klaarAchter.
//
// ⚠️ NOOIT KLIKKEN: "Ophalen bij de bank" (vraagt het op bij de PRODUCTIEhub), "Online voorleggen", "Mailen", "Mailen naar de klant",
//    "Doorsturen per mail", en op een factuur "Definitief maken", "Downloaden" of verzenden. Het venster van de e-factuur gaat dicht met Sluiten.

import { existsSync, readFileSync } from 'node:fs';
import { BASIS } from './aansturing.mjs';
import { beweegNaar, klik, tabblad } from '/Users/dominique/projects/adm-appkit/tools/schermmachinerie/browser.mjs';
import { toonKaart } from './filmhulp.mjs';

// ── De tekst uit het scenario ──────────────────────────────────────────────────────────────────────────────────────────────
const SCENARIO = { nl: '/Users/dominique/projects/adm-nimble/docs/scenario-aannemersfilm.md',
                   fr: '/Users/dominique/projects/adm-nimble/docs/scenario-aannemersfilm-fr.md' };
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
const FILMTENANT = { nl: 'demo-aannemer', fr: 'demo-aannemer-fr' };

// ── De gegevens van demo-aannemer (adm-nimble, TestData/Aannemer) ─────────────────────────────────────────────────────────────
const AANVRAGER = { nl: 'Sarah Peeters', fr: 'Sarah Lambotte' };            // de lead van vandaag, uit het websiteformulier
const AANVRAAG_ONDERWERP = { nl: 'Offerteaanvraag verbouwing', fr: 'Demande de devis transformation' };
const GEWONNEN_OFFERTE = 'OFF-2026-0001';                                   // de aanvaarde offerte van de gewonnen lead
const EFACTUUR = 'F-2026-0003';                                             // de praktijk: een bedrijf met btw-nummer en een bestelbon
const PRAKTIJK = { nl: 'Kinepraktijk Lievens', fr: 'Kiné Lievens' };
const FAMILIE = { nl: 'Familie Martens', fr: 'Famille Hardy' };             // betaalt met de gestructureerde mededeling: Zeker
const FAMILIE_FACTUUR = 'F-2026-0002';
const PRAKTIJK_MEDEDELING = { nl: 'verbouwing praktijk', fr: 'transformation cabinet' };
/** De woorden van het scherm in de taal van de film (Vertalingen/SchermTeksten.cs en de woordenboeken van de pagina's). */
const W = {
  journaal: { nl: /^Journaal$/, fr: /^Journal$/ },
  notities: { nl: /^Notities$/, fr: /^Notes$/ },
  algemeen: { nl: /^Algemeen$/, fr: /^Général$/ },
  offerteMaken: { nl: /^Offerte maken$/, fr: /^Créer un devis$/ },
  lead: { nl: /^Lead$/, fr: /^Lead$/ },
  bewaren: { nl: /^Bewaren$/, fr: /^Enregistrer$/ },
  aanvaardOp: { nl: /Aanvaard op/, fr: /Accepté le/ },
  factureren: { nl: /^Factureren$/, fr: /^Facturer$/ },
  regels: { nl: /^Regels$/, fr: /^Lignes$/ },
  efactuur: { nl: /^E-factuur \(Peppol\)$/, fr: /^Facture électronique \(Peppol\)$/ },
  downloaden: { nl: /^Downloaden$/, fr: /^Télécharger$/ },
  sluiten: { nl: /^Sluiten$/, fr: /^Fermer$/ },
  zeker: { nl: /^Zeker$/, fr: /^Certain$/ },
  boeken: { nl: /^Boeken$/, fr: /^Lettrer$/ },
  betaald: { nl: /Betaald/, fr: /Payée/ },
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
const knop = (p, naam) => p.getByRole('button', { name: naam }).locator('visible=true').first();
/** Een tabblad op zijn naam; enkel het zichtbare. */
const tab = (p, naam) => p.getByRole('tab', { name: naam }).locator('visible=true').first();

/**
 * Handelingen die doorlopen TERWIJL de stem spreekt (zoals in draaiboek-wellness.mjs): de motor spreekt pas als `doe` klaar is, dus alles in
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
  aanvraag: { nl: 'De aanvraag', fr: 'La demande' },
  offerte: { nl: 'De offerte', fr: 'Le devis' },
  factureren: { nl: 'Factureren', fr: 'Facturer' },
  efactuur: { nl: 'De e-factuur', fr: 'La facture électronique' },
  bank: { nl: 'De bank', fr: 'La banque' },
  afpunten: { nl: 'Afpunten', fr: 'Le lettrage' },
  slot: { nl: 'Slot', fr: 'Pour finir' },
};

const SCENES = [
  // 0 · Opening
  { naam: 'opening', kop: H.opening, segmentfilm: T('0', 0), merk: /Nimble/,
    doe: async (p, _f, { tekst }) => {
      if (process.env.FILM_TENANT !== FILMTENANT[tekst])
        throw new Error(`de ${tekst}-aannemersfilm hoort op FILM_TENANT=${FILMTENANT[tekst]} (nu: ${process.env.FILM_TENANT}); één taal per ronde met --taal=`);
      await p.goto('about:blank'); await toonKaart(p, tekst, 'opening-merk');
    } },

  // 1 · De aanvraag
  { naam: 'aanvraag', kop: H.aanvraag, segmentfilm: T('1', 0), merk: new RegExp(AANVRAGER.nl + '|' + AANVRAGER.fr),   // het bord; de fiche komt ONDER de zin
    doe: async (p, _f, { tekst }) => {
      await p.goto(`${BASIS}/crm/leads`); await geladen(p);
      const kaart = p.locator('.pijplijn-kaart:visible', { hasText: AANVRAGER[tekst] }).first();
      await kaart.waitFor({ timeout: 15000 });
      opDeAchtergrond('aanvraag', async () => {
        await p.waitForTimeout(1200);
        await beweegNaar(p, kaart);
        await p.waitForTimeout(600);
        await kaart.dblclick();
        await p.waitForURL(/\/crm\/leads\/[0-9a-f-]{36}/, { timeout: 15000 });
        await geladen(p);
        await klik(p, tab(p, W.journaal[tekst]));
        await klik(p, tab(p, W.notities[tekst]));
        const notitie = zicht(p, AANVRAAG_ONDERWERP[tekst]);
        await notitie.waitFor({ timeout: 10000 });
        await beweegNaar(p, notitie);
        await p.waitForTimeout(1500);
        await beweegNaar(p, zicht(p, /Oppervlakte|Surface/));
        await p.waitForTimeout(800);
      });
    } },

  // 2 · De offerte
  { naam: 'offerte', kop: H.offerte, segmentfilm: T('2', 0), merk: /Offerte maken|Créer un devis/,   // de knop; de offerte komt ONDER de zin
    // LIVE, BEWAARD: de lead wordt klant, en de nieuwe offerte (met de lead) wordt bewaard.
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      await klik(p, tab(p, W.algemeen[tekst]));
      const maak = knop(p, W.offerteMaken[tekst]);
      await maak.waitFor({ timeout: 10000 });
      await beweegNaar(p, maak);
      opDeAchtergrond('offerte', async () => {
        await p.waitForTimeout(1500);
        await klik(p, maak);
        await p.waitForURL(/\/verkoop\/offertes\/new/, { timeout: 20000 });
        await geladen(p);
        const lead = p.locator('[data-testid=offerte-lead]:visible').first();
        await lead.waitFor({ timeout: 15000 });
        await beweegNaar(p, lead);
        await p.waitForTimeout(1500);
        await klik(p, knop(p, W.bewaren[tekst]));
        await p.waitForURL(/\/verkoop\/offertes\/[0-9a-f-]{36}/, { timeout: 20000 });
        await geladen(p);
      });
    } },

  // 3 · Factureren
  { naam: 'factureren', kop: H.factureren, segmentfilm: T('3', 0), merk: /Aanvaard op|Accepté le/,   // de aanvaarde offerte; de factuur komt ONDER de zin
    // LIVE, BEWAARD: een kladfactuur met de regels van de offerte. Ze wordt niet uitgereikt.
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      await p.goto(`${BASIS}/verkoop/offertes`); await geladen(p);
      await openRij(p, GEWONNEN_OFFERTE, W.aanvaardOp[tekst]);
      opDeAchtergrond('factureren', async () => {
        await p.waitForTimeout(2500);
        await klik(p, knop(p, W.factureren[tekst]));
        await p.waitForURL(/\/verkoop\/facturen\/[0-9a-f-]{36}/, { timeout: 20000 });
        await geladen(p);
        const regels = zicht(p, W.regels[tekst]);
        await regels.scrollIntoViewIfNeeded();
        await beweegNaar(p, regels);
        await p.waitForTimeout(1500);
      });
    } },

  // 4 · De e-factuur
  { naam: 'efactuur', kop: H.efactuur, segmentfilm: T('4', 0), merk: new RegExp(PRAKTIJK.nl + '|' + PRAKTIJK.fr),   // de factuur; het venster komt ONDER de zin
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      await p.goto(`${BASIS}/verkoop/facturen`); await geladen(p);
      await openRij(p, EFACTUUR, PRAKTIJK[tekst]);
      opDeAchtergrond('efactuur', async () => {
        await p.waitForTimeout(2500);   // de fiche moet interactief zijn: een klik tijdens het voorladen gaat verloren
        await klik(p, knop(p, W.efactuur[tekst]));
        const download = p.getByRole('link', { name: W.downloaden[tekst] }).locator('visible=true').first();
        await download.waitFor({ timeout: 20000 });
        await beweegNaar(p, download);
        await p.waitForTimeout(2500);
        await klik(p, knop(p, W.sluiten[tekst]));
        await download.waitFor({ state: 'hidden', timeout: 10000 });
      });
    } },

  // 5 · De bank
  { naam: 'bank', kop: H.bank, segmentfilm: T('5', 0), merk: /verbouwing praktijk|transformation cabinet/,
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      await p.goto(`${BASIS}/financieel/bank`); await geladen(p);
      await zicht(p, PRAKTIJK_MEDEDELING[tekst]).waitFor({ timeout: 15000 });
      opDeAchtergrond('bank', async () => {
        for (const wat of [PRAKTIJK_MEDEDELING[tekst], FAMILIE[tekst]]) { await beweegNaar(p, zicht(p, wat)); await p.waitForTimeout(1100); }
      });
    } },

  // 6 · Afpunten
  { naam: 'afpunten', kop: H.afpunten, segmentfilm: T('6', 0), merk: /Zeker|Certain/,   // de voorstellen; de boeking komt ONDER de zin
    // LIVE, BEWAARD: de betaling van de familie wordt geboekt; de factuur gaat naar Betaald.
    doe: async (p, _f, { tekst }) => {
      await klaarAchter();
      await p.goto(`${BASIS}/financieel/afpunten`); await geladen(p);
      const zeker = zicht(p, W.zeker[tekst]);
      await zeker.waitFor({ timeout: 15000 });
      opDeAchtergrond('afpunten', async () => {
        await p.waitForTimeout(1200);
        await beweegNaar(p, zeker);
        await p.waitForTimeout(1500);
        await beweegNaar(p, zicht(p, /Gestructureerde mededeling\.|Communication structurée\./));
        await p.waitForTimeout(1500);
        await klik(p, knop(p, W.boeken[tekst]));   // het eerste voorstel is het zekerste (AfpuntService.VoorstellenAsync)
        await zicht(p, W.zeker[tekst]).waitFor({ state: 'hidden', timeout: 15000 });
        await p.goto(`${BASIS}/verkoop/facturen`); await geladen(p);
        const r = rij(p, FAMILIE_FACTUUR);
        await r.waitFor({ timeout: 15000 });
        if (!W.betaald[tekst].test(await r.innerText())) throw new Error(`afpunten: ${FAMILIE_FACTUUR} staat niet op betaald`);
        await beweegNaar(p, r);
        await p.waitForTimeout(1200);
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
      + (MET_FRANS ? `, de Franse tekst ${ALINEAS_FR[kop]?.length ?? 0}` : '') + '. Pas draaiboek-aannemer.mjs of het scenario aan (een scène per alinea).');
if (MET_FRANS && Object.keys(ALINEAS_FR).join() !== Object.keys(ALINEAS).join())
  throw new Error(`scenario: de kopjes van het Frans (${Object.keys(ALINEAS_FR)}) zijn niet die van het Nederlands (${Object.keys(ALINEAS)})`);

const ENKEL = process.argv.includes('--meet') && process.env.FILM_SCENES ? process.env.FILM_SCENES.split(',') : null;

export const AANNEMERSFILM = ['aannemer', {
  pagina: null,                      // geen handleidingspagina: een segmentfilm (de website: /voor-wie, vak Aannemers, via content-hub)
  titel: { nl: 'Van de aanvraag op uw website tot de betaalde factuur',
           fr: 'De la demande sur votre site à la facture payée' },
  omschrijving: {
    nl: 'Nimble voor aannemers en vakbedrijven: een aanvraag uit het formulier op uw website, met één klik een offerte, factureren vanuit '
      + 'de aanvaarde offerte, de e-factuur bij elke factuur, en de betalingen van de bank afpunten tegen de openstaande facturen',
    fr: 'Nimble pour les entrepreneurs et les artisans : une demande via le formulaire de votre site, un devis en un clic, la facturation '
      + 'depuis le devis accepté, la facture électronique pour chaque facture, et le lettrage des paiements bancaires avec les factures ouvertes',
  },
  uitvoeringen: {
    // Eén taal per ronde, elk op haar eigen tenant (FILMTENANT; de opening weigert een verkeerde). Het Frans pas met een Franse tekst.
    segmentfilm: { stem: true, talen: [{ ui: 'nl-BE', tekst: 'nl' }, ...(MET_FRANS ? [{ ui: 'fr-BE', tekst: 'fr' }] : [])],
                   ...(ENKEL ? { scenes: ENKEL } : {}) },
  },
  scenes: SCENES,
}];
