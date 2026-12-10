// Toetst dat de gesproken tekst van de film `rondleiding` (draaiboek.mjs) LETTERLIJK het goedgekeurde scenario is
// (content-hub/merken/nimble/rondleiding-film.md, NL en FR goedgekeurd door Dominique op 09/12/2026; EN sinds 10/12/2026).
// De scènes verdelen een scenarioalinea over meerdere stukken; samengevoegd moeten ze het scenario opnieuw geven, per taal.
//
//   node tools/rondleiding-tekst-toets.mjs        → exitcode 0 enkel als alle drie de talen woord voor woord gelijk zijn
//
// Draai hem na elke wijziging aan een rondleidingsscène, en vóór elke opname: een zin die hier afwijkt, spreekt de stem uit.
import { readFileSync } from 'node:fs';
import { FILMS } from './draaiboek.mjs';

const SCENARIO = '/Users/dominique/projects/content-hub/merken/nimble/rondleiding-film.md';
const md = readFileSync(SCENARIO, 'utf8').split('\n');

// De citaatregels (> …) van één hoofdstuk (## …), in volgorde. Geen citaat gevonden is een fout, geen lege gelijkheid.
function citaten(kop) {
  const start = md.findIndex(r => r.startsWith('## ') && kop.test(r));
  if (start < 0) throw new Error(`hoofdstuk ${kop} niet gevonden in ${SCENARIO}`);
  const eind = md.findIndex((r, i) => i > start && r.startsWith('## '));
  const blok = md.slice(start + 1, eind < 0 ? undefined : eind).filter(r => r.startsWith('>')).map(r => r.slice(1).trim());
  if (!blok.length) throw new Error(`geen gesproken tekst onder ${kop}`);
  return blok.join(' ');
}
const gelijk = t => t.replace(/\s+/g, ' ').trim();

const film = FILMS.find(([n]) => n === 'rondleiding')?.[1];
if (!film) throw new Error('film "rondleiding" niet gevonden in draaiboek.mjs');

let fout = 0;
for (const [taal, kop] of [['nl', /^## Het scenario \(NL\)/], ['fr', /^## Le scénario \(FR\)/], ['en', /^## The script \(EN\)/]]) {
  const verwacht = gelijk(citaten(kop));
  const zinnen = film.scenes.map(sc => {
    const t = sc.rondleiding?.[taal];
    if (!t) throw new Error(`scène "${sc.naam}" heeft geen rondleidingstekst in ${taal}`);
    return t;
  });
  const echt = gelijk(zinnen.join(' '));
  if (echt === verwacht) { console.log(`✅ ${taal}: ${film.scenes.length} scènes, ${echt.length} tekens, gelijk aan het scenario`); continue; }
  fout++;
  let i = 0; while (i < echt.length && echt[i] === verwacht[i]) i++;
  console.log(`❌ ${taal}: wijkt af vanaf teken ${i}`);
  console.log(`   scenario: …${verwacht.slice(Math.max(0, i - 40), i + 60)}…`);
  console.log(`   film:     …${echt.slice(Math.max(0, i - 40), i + 60)}…`);
}
process.exit(fout ? 1 : 0);
