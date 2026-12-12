// Vult de tenant demo-installateur (of demo-installateur-fr, de Franse film) met de voorbeeldset van een proefversie, via de knop op /beheer/conversie (de installateursfilm,
// zie draaiboek-installateur.mjs). Drie rondes: de tweede maakt er nog een paar, de derde hoort er GEEN te maken; anders stopt dit luid.
//
//   FILM_BASIS=http://localhost:5197 FILM_TENANT=demo-installateur node tools/installateur-vul.mjs
//   FILM_BASIS=http://localhost:5197 FILM_TENANT=demo-installateur-fr node tools/installateur-vul.mjs
//
// ⚠️ Enkel op de twee filmtenants: de generator aanvaardt ook demo, demo-fr en een proef, en die horen hier niet.
// Playwright via films-instellingen.mjs, de enige plek met het pad naar de bouwuitvoer (CI van adm-nimble, 12/12/2026).
import { chromium, meldAan, gebruiker, wachtwoord, BASIS } from './films-instellingen.mjs';

const FILMTENANTS = ['demo-installateur', 'demo-installateur-fr'];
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
