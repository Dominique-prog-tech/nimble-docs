// ── Gedeelde hulp voor de films van Nimble ──────────────────────────────────────────────────────────────────────────────────
//
// Verhuisd uit draaiboek.mjs op 10/12/2026, toen de badkamerfilm (draaiboek-badkamer.mjs) dezelfde hulp nodig had: één plek, niet
// twee kopieën. De inhoud is ongewijzigd.

import { readFileSync } from 'node:fs';
import { beweegNaar, klik } from '/Users/dominique/projects/adm-appkit/tools/schermmachinerie/browser.mjs';

// ── Hulp voor de rondleiding (film `rondleiding`, 09/12/2026) ─────────────────────────────────────────────────────────────
// De schermtaal uit de cultuurcookie (HttpOnly, maar de browsercontext geeft ze). Geen terugval: een onbekende waarde laat
// de scène vallen in plaats van stil de Nederlandse kaart of namen te tonen. Naar het model van de rondleiding van CreditSoft.
export async function taalUitCookie(p) {
  const k = (await p.context().cookies()).find(c => c.name === '.AspNetCore.Culture');
  const w = decodeURIComponent(k?.value ?? '');
  if (/fr-BE/.test(w)) return 'fr';
  if (/nl-BE/.test(w)) return 'nl';
  throw new Error(`taal van de opname onbekend (cultuurcookie: "${w}")`);
}

// De Franse rondleiding draait in demo-fr (FILM_TENANT=demo-fr, beslist door Dominique op 09/12/2026). Daar heten de records
// anders: het woordenboek van de demogenerator (TestData/demo-fr.json) is de bron, zoals in de beeldronde. Eén bron, zodat de
// naam die de generator schrijft en de naam die de film zoekt dezelfde zijn. Een tekst die er niet in staat, is een fout.
export const DEMO_FR = JSON.parse(readFileSync('/Users/dominique/projects/adm-nimble/src/Host/Nimble.Host.Web/TestData/demo-fr.json', 'utf8'));
export const naamIn = (taal, nl) => {
  if (taal === 'nl') return nl;
  const v = DEMO_FR[nl];
  if (!v) throw new Error(`"${nl}" staat niet in demo-fr.json: zoek op een volledige naam zoals de demogenerator ze schrijft`);
  return v;
};

// De link op de slotkaart: het gesprek van twintig minuten. Zonder https:// en zonder slash op het einde: leesbaar en over te
// tikken. ⚠️ Op 09/12/2026 gaven beide adressen nog 404: content-hub zet ze op nimble-website, en dat moet vóór de film uitgaat.
export const RONDLEIDING_LINK = { nl: 'www.nimble-erp.eu/gesprek', fr: 'www.nimble-erp.eu/fr/entretien', en: 'www.nimble-erp.eu/en/call' };
// De proefversie, voor de slotkaart van de segmentfilms (route.trial in nimble-website/src/i18n/ui.ts). Geen Engels: die films zijn NL en FR.
export const PROEF_LINK = { nl: 'www.nimble-erp.eu/proefversie', fr: 'www.nimble-erp.eu/fr/version-essai' };

export const KAARTEN = new URL('./filmkaarten/', import.meta.url).pathname;

// De kaarten volgen de TEKSTtaal, niet die van het scherm: de Engelse rondleiding draait over het Nederlandse scherm. De motor
// geeft die mee als derde parameter van doe (adm-appkit 4b2fb28, 10/12/2026); tot dan stond hier FILM_TEKST=en. Ontbreekt ze
// (een motor van vóór die versie), dan is dat een fout en geen terugval op de cultuurcookie: die zegt bij Engels "nl".
export async function toonKaart(p, taal, soort, scherm) {
  if (!['nl', 'fr', 'en'].includes(taal)) throw new Error(`toonKaart: teksttaal "${taal}" onbekend; de motor geeft { ui, tekst } mee sinds adm-appkit 4b2fb28`);
  const extra = soort === 'slot' ? `&link=${encodeURIComponent(RONDLEIDING_LINK[taal])}`
    : soort === 'slot-proef' ? `&link=${encodeURIComponent(PROEF_LINK[taal] ?? '')}`
    : soort === 'app' ? `&scherm=${scherm}` : '';
  await p.goto(`file://${KAARTEN}kaart.html?soort=${soort}&taal=${taal}${extra}`);
  await p.locator('.kaart[data-klaar="ja"]').waitFor({ timeout: 5000 });
  if (soort === 'app') await p.locator(`.kaart[data-scherm="${scherm}"]`).waitFor({ timeout: 5000 });
  await p.mouse.move(1900, 1060);                          // de cursor uit het midden van de kaart
  await p.waitForTimeout(900);                             // de kaart schuift in (0,9 s)
}
// Een ander scherm van de app op dezelfde kaart (geen nieuwe pagina: het telefoonkader blijft staan en vloeit over).
export async function toonScherm(p, scherm) {
  const ok = await p.evaluate(s => window.toonScherm?.(s) === true, scherm);
  if (!ok) throw new Error(`de app-kaart kent het scherm "${scherm}" niet (of staat niet open)`);
  await p.locator(`.kaart[data-scherm="${scherm}"]`).waitFor({ timeout: 5000 });
  await p.waitForTimeout(600);                             // de overvloeiing (0,5 s)
}
// Wisselt het scherm TERWIJL de stem spreekt: de motor begint pas te spreken als `doe` klaar is, en één zin toont hier twee
// schermen ("de klok …, en het materiaal …"). Een timer IN de pagina, zodat er niets van Node meeloopt na `doe`. De tijd is
// afgestemd op de huisstem; is een scherm te vroeg of te laat, pas dan enkel dit getal aan.
export const wisselStraks = (p, scherm, ms) => p.evaluate(([s, t]) => { setTimeout(() => window.toonScherm(s), t); }, [scherm, ms]);

// De weergave Bord of Lijst kiezen bovenaan een lijst met twee weergaven (Leads, Offertes).
export const weergave = async (p, patroon) => {
  const knop = p.getByText(patroon).first();
  await knop.waitFor({ state: 'visible', timeout: 15000 });
  await klik(p, knop);
  await p.waitForTimeout(1200);
};

// Een rij in een lijst openen op een tekst die erin staat (dubbelklik, zoals een gebruiker).
export const openRij = async (p, tekst) => {
  const rij = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: tekst }).first();
  await rij.waitFor({ state: 'visible', timeout: 15000 });
  await beweegNaar(p, rij);
  await rij.dblclick();
  await p.waitForSelector('.adm-fiche', { timeout: 15000 });
  await p.waitForTimeout(1200);
};

// Zoeken in de lijst, letter per letter — de kijker ziet de lijst krimpen.
export const zoek = async (p, tekst) => {
  // Binnen de pagina, niet in de kopbalk: daar staat sinds 0.5.187 ook een zoekveld, en dat kwam eerst (22/12/2026).
  const z = p.locator('main').locator('input[type="search"]:visible, input[placeholder*="oek" i]:visible, input[placeholder*="echerch" i]:visible').first();
  await klik(p, z);
  await z.fill('');
  await z.type(tekst, { delay: 90 });
  await p.waitForTimeout(1500);
};
