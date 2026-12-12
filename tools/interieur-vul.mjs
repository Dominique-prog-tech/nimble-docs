// Vult de tenant demo-interieur met de interieurset (de interieurfilm, zie docs/scenario-interieurfilm.md in adm-nimble), via de knop op /beheer/conversie.
// Drie rondes: de tweede maakt er nog een paar, de derde hoort er GEEN te maken; anders stopt dit luid.
//
//   FILM_BASIS=http://localhost:5197 FILM_TENANT=demo-interieur node tools/interieur-vul.mjs
//
// ⚠️ Enkel op demo-interieur en demo-interieur-fr (de Franse film, met de gegevens in het Frans): de interieurgenerator weigert zelf elke andere
//    tenant, en dit script ook.
//   FILM_BASIS=http://localhost:5197 FILM_TENANT=demo-interieur-fr node tools/interieur-vul.mjs
// Playwright via films-instellingen.mjs, de enige plek met het pad naar de bouwuitvoer (CI van adm-nimble, 12/12/2026).
import { chromium, meldAan, gebruiker, wachtwoord, BASIS } from './films-instellingen.mjs';

const FILMTENANTS = ['demo-interieur', 'demo-interieur-fr'];
if (!FILMTENANTS.includes(process.env.FILM_TENANT)) { console.error(`⛔ enkel met FILM_TENANT=${FILMTENANTS.join(' of ')}`); process.exit(1); }
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1600, height: 1000 } })).newPage();
let laatste = null;
try {
  await meldAan(p, gebruiker, wachtwoord, true);
  for (const ronde of [1, 2, 3]) {
    await p.goto(BASIS + '/beheer/conversie'); await p.waitForLoadState('networkidle'); await p.waitForTimeout(1200);
    await p.getByRole('button', { name: /^Genereer demo-gegevens$/ }).click();
    const klaar = p.getByText(/\d+ aangemaakt, \d+ stonden er al\./);
    await Promise.race([klaar.waitFor({ timeout: 600000 }), p.locator('.alert-danger').first().waitFor({ timeout: 600000 })]);
    const fout = await p.locator('.alert-danger').allInnerTexts();
    if (fout.length) throw new Error(`ronde ${ronde}: ${fout.join(' ')}`);
    const tekst = await klaar.innerText();
    laatste = Number(tekst.match(/^(\d+)/)[1]);
    console.log(`ronde ${ronde}: ${tekst}`);
  }
  if (laatste !== 0) throw new Error(`de derde ronde maakte nog ${laatste} aan: de set komt niet tot rust`);
  console.log(`✅ ${process.env.FILM_TENANT} gevuld`);
} finally { await b.close(); }
