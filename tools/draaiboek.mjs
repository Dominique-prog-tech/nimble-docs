// ── HET DRAAIBOEK VAN NIMBLE (proeffilm, 16/10/2026) ─────────────────────────────────────────────────────
//
// Eén film, van begin tot eind, om de pijplijn op Nimble te proberen: "Van aanvraag tot offerte" — de keten
// lead → klant → offerte, met een prijsafspraak. Stem: macOS `say` (plaatshouder), op vraag van Dominique.
//
// ⚠️ Elk merkteken bewijst DATA, niet enkel het scherm (schrijfregels §4b): een lead- of klantnaam uit de demo,
// een offertenummer, de naam van de prijsafspraak. Een paginatitel staat ook boven een lege lijst.
//
// ⚠️ ER WORDT ÉÉN OFFERTE BEWAARD PER TAAL. Scène 'nieuw' bewaart een nieuwe offerte voor Residentie Parkzicht VME — de
// balk met de prijsafspraak verschijnt pas boven de regels, en die zijn er pas na het eerste bewaren. Het inladen
// daarna wordt NIET bewaard. Na de opname opruimen: de offertes, hun blok, record_history, de auditregels in
// nimble_control en de teller in crm.number_series (een nieuwe offerte openen verbruikt al een nummer).

import { readFileSync } from 'node:fs';
import { BASIS } from './aansturing.mjs';
import { beweegNaar, klik, tabblad } from '/Users/dominique/projects/adm-appkit/tools/schermmachinerie/browser.mjs';

// ── Hulp voor de rondleiding (film `rondleiding`, 09/12/2026) ─────────────────────────────────────────────────────────────
// De schermtaal uit de cultuurcookie (HttpOnly, maar de browsercontext geeft ze). Geen terugval: een onbekende waarde laat
// de scène vallen in plaats van stil de Nederlandse kaart of namen te tonen. Naar het model van de rondleiding van CreditSoft.
async function taalUitCookie(p) {
  const k = (await p.context().cookies()).find(c => c.name === '.AspNetCore.Culture');
  const w = decodeURIComponent(k?.value ?? '');
  if (/fr-BE/.test(w)) return 'fr';
  if (/nl-BE/.test(w)) return 'nl';
  throw new Error(`taal van de opname onbekend (cultuurcookie: "${w}")`);
}

// De Franse rondleiding draait in demo-fr (FILM_TENANT=demo-fr, beslist door Dominique op 09/12/2026). Daar heten de records
// anders: het woordenboek van de demogenerator (TestData/demo-fr.json) is de bron, zoals in de beeldronde. Eén bron, zodat de
// naam die de generator schrijft en de naam die de film zoekt dezelfde zijn. Een tekst die er niet in staat, is een fout.
const DEMO_FR = JSON.parse(readFileSync('/Users/dominique/projects/adm-nimble/src/Host/Nimble.Host.Web/TestData/demo-fr.json', 'utf8'));
const naamIn = (taal, nl) => {
  if (taal === 'nl') return nl;
  const v = DEMO_FR[nl];
  if (!v) throw new Error(`"${nl}" staat niet in demo-fr.json: zoek op een volledige naam zoals de demogenerator ze schrijft`);
  return v;
};

// De link op de slotkaart: het gesprek van twintig minuten. Zonder https:// en zonder slash op het einde: leesbaar en over te
// tikken. ⚠️ Op 09/12/2026 gaven beide adressen nog 404: content-hub zet ze op nimble-website, en dat moet vóór de film uitgaat.
const RONDLEIDING_LINK = { nl: 'www.nimble-erp.eu/gesprek', fr: 'www.nimble-erp.eu/fr/entretien', en: 'www.nimble-erp.eu/en/call' };

// De TEKSTtaal van de kaarten. Meestal die van het scherm; de Engelse rondleiding draait over het Nederlandse scherm en zet
// FILM_TEKST=en (10/12/2026). De motor geeft een scène de teksttaal niet mee, dus die komt hier uit de omgeving, en enkel de
// rondleiding kent ze. Een andere waarde, of Engels over een Frans scherm, is een fout en geen terugval.
const TEKST = process.env.FILM_TEKST ?? null;
if (TEKST && TEKST !== 'en') throw new Error(`FILM_TEKST="${TEKST}" kent het draaiboek niet (wel: en)`);
async function kaartTaal(p) {
  const ui = await taalUitCookie(p);
  if (!TEKST) return ui;
  if (ui !== 'nl') throw new Error(`FILM_TEKST=en hoort bij het Nederlandse scherm (tenant demo), niet bij ${ui}`);
  return 'en';
}
const KAARTEN = new URL('./filmkaarten/', import.meta.url).pathname;
async function toonKaart(p, soort, scherm) {
  const taal = await kaartTaal(p);
  const extra = soort === 'slot' ? `&link=${encodeURIComponent(RONDLEIDING_LINK[taal])}` : soort === 'app' ? `&scherm=${scherm}` : '';
  await p.goto(`file://${KAARTEN}kaart.html?soort=${soort}&taal=${taal}${extra}`);
  await p.locator('.kaart[data-klaar="ja"]').waitFor({ timeout: 5000 });
  if (soort === 'app') await p.locator(`.kaart[data-scherm="${scherm}"]`).waitFor({ timeout: 5000 });
  await p.mouse.move(1900, 1060);                          // de cursor uit het midden van de kaart
  await p.waitForTimeout(900);                             // de kaart schuift in (0,9 s)
}
// Een ander scherm van de app op dezelfde kaart (geen nieuwe pagina: het telefoonkader blijft staan en vloeit over).
async function toonScherm(p, scherm) {
  const ok = await p.evaluate(s => window.toonScherm?.(s) === true, scherm);
  if (!ok) throw new Error(`de app-kaart kent het scherm "${scherm}" niet (of staat niet open)`);
  await p.locator(`.kaart[data-scherm="${scherm}"]`).waitFor({ timeout: 5000 });
  await p.waitForTimeout(600);                             // de overvloeiing (0,5 s)
}
// Wisselt het scherm TERWIJL de stem spreekt: de motor begint pas te spreken als `doe` klaar is, en één zin toont hier twee
// schermen ("de klok …, en het materiaal …"). Een timer IN de pagina, zodat er niets van Node meeloopt na `doe`. De tijd is
// afgestemd op de huisstem; is een scherm te vroeg of te laat, pas dan enkel dit getal aan.
const wisselStraks = (p, scherm, ms) => p.evaluate(([s, t]) => { setTimeout(() => window.toonScherm(s), t); }, [scherm, ms]);

// De weergave Bord of Lijst kiezen bovenaan een lijst met twee weergaven (Leads, Offertes).
const weergave = async (p, patroon) => {
  const knop = p.getByText(patroon).first();
  await knop.waitFor({ state: 'visible', timeout: 15000 });
  await klik(p, knop);
  await p.waitForTimeout(1200);
};

// Een rij in een lijst openen op een tekst die erin staat (dubbelklik, zoals een gebruiker).
const openRij = async (p, tekst) => {
  const rij = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: tekst }).first();
  await rij.waitFor({ state: 'visible', timeout: 15000 });
  await beweegNaar(p, rij);
  await rij.dblclick();
  await p.waitForSelector('.adm-fiche', { timeout: 15000 });
  await p.waitForTimeout(1200);
};

// Zoeken in de lijst, letter per letter — de kijker ziet de lijst krimpen.
const zoek = async (p, tekst) => {
  const z = p.locator('input[type="search"]:visible, input[placeholder*="oek" i]:visible, input[placeholder*="echerch" i]:visible').first();
  await klik(p, z);
  await z.fill('');
  await z.type(tekst, { delay: 90 });
  await p.waitForTimeout(1500);
};

export const FILMS = [
  // ── AAN DE SLAG (16/10/2026, op vraag van Dominique) ─────────────────────────────────────────────────────
  // De eerste rondleiding: wat iedereen ziet die Nimble voor het eerst opent. Er wordt NIETS bewaard — scène 'bewaren' wijzigt
  // een veld enkel om de vraag "Toch weggaan?" te tonen; de film eindigt op die fiche zonder te bewaren.
  ['aan-de-slag', {
    pagina: 'getting-started/dashboard',
    titel: {
      nl: 'Aan de slag met Nimble — het scherm, de lijsten, de fiches en de hulp',
      fr: 'Premiers pas avec Nimble — l’écran, les listes, les fiches et l’aide',
      en: 'Getting started with Nimble — the screen, lists, records and help',
    },
    omschrijving: {
      nl: 'De eerste rondleiding: het dashboard met uw kerncijfers en wat aandacht vraagt, het menu, werken in een lijst '
        + '(zoeken, filteren, exporteren), een fiche met haar journaal, wat er gebeurt met niet-bewaarde wijzigingen, de hulp '
        + 'bij elk scherm, de assistent en uw eigen voorkeuren.',
      fr: 'La première visite guidée : le tableau de bord avec vos chiffres clés et ce qui demande attention, le menu, le travail '
        + 'dans une liste (rechercher, filtrer, exporter), une fiche et son journal, ce qui se passe avec des modifications non '
        + 'enregistrées, l’aide sur chaque écran, l’assistant et vos préférences.',
      en: 'A first tour of Nimble: the dashboard with your key figures and what needs attention, the menu, working in a '
        + 'list (search, filter, export), a record with its journal, help on every screen and your own preferences.',
    },
    uitvoeringen: {
      handleiding: { stem: true },
      // Websiteversie voor de startpagina van nimble-website (content-hub, 19/10/2026). Zonder stem: de site speelt gedempt in een lus, de zin staat in beeld.
      // Het Engels toont het NEDERLANDSE scherm (de app spreekt geen Engels) met Engelse tekst in beeld.
      // Eigen omschrijving (content-hub, 20/11/2026): die van de film beloofde wat deze selectie NIET toont (filteren en exporteren,
      // bewaren, de hulp, de assistent, de voorkeuren). Ze komt via website-films.json in het VideoObject van de startpagina.
      // Eigen titel (Dominique, 20/11/2026): die van de film eindigt op "en de hulp", en de hulp zit niet in deze selectie.
      website: { stem: false, scenes: ['dashboard', 'aandacht', 'menu', 'lijst', 'fiche', 'journaal'],
        talen: [{ ui: 'nl-BE', tekst: 'nl' }, { ui: 'fr-BE', tekst: 'fr' }, { ui: 'nl-BE', tekst: 'en' }],
        titel: {
          nl: 'Aan de slag met Nimble: het dashboard, de lijsten en de fiches',
          fr: 'Premiers pas avec Nimble : le tableau de bord, les listes et les fiches',
          en: 'Getting started with Nimble: the dashboard, lists and records',
        },
        omschrijving: {
          nl: 'Een korte rondleiding door Nimble: het dashboard met uw kerncijfers en wat vandaag aandacht vraagt, het menu met CRM, '
            + 'verkoop, werk, inkoop en voorraad, een lijst die filtert terwijl u typt, en een klantenfiche met haar journaal van '
            + 'taken, notities, mails en historiek.',
          fr: 'Une courte visite de Nimble : le tableau de bord avec vos chiffres clés et ce qui demande votre attention aujourd’hui, '
            + 'le menu avec CRM, ventes, travail, achats et stock, une liste qui se filtre au fur et à mesure que vous tapez, et une '
            + 'fiche client avec son journal de tâches, notes, e-mails et historique.',
          en: 'A short tour of Nimble: the dashboard with your key figures and what needs attention today, the menu with CRM, '
            + 'sales, work, purchasing and stock, a list that filters as you type, and a customer record with its journal of '
            + 'tasks, notes, emails and history.',
        } },
    },
    scenes: [
      { naam: 'dashboard', kop: { nl: 'Het dashboard', fr: 'Le tableau de bord', en: 'The dashboard' },
        website: { nl: 'Uw kerncijfers zodra u Nimble opent.', fr: 'Vos chiffres clés dès l’ouverture de Nimble.', en: 'Your key figures the moment you open Nimble.' },
        doe: async (p) => { await p.goto(`${BASIS}/dashboard`); await p.waitForLoadState('networkidle'); },
        merk: /WO-2026-004/,
        nl: 'Na het aanmelden opent Nimble op het dashboard. Bovenaan staan uw kerncijfers: het orderboek, het onderhanden werk, en wat er bij klanten openstaat.',
        fr: "Après la connexion, Nimble s'ouvre sur le tableau de bord. En haut figurent vos chiffres clés : le carnet de commandes, les travaux en cours, et l'encours clients." },

      { naam: 'aandacht', kop: { nl: 'Wat aandacht vraagt', fr: 'Ce qui demande attention', en: 'What needs attention' },
        website: { nl: 'Wat vandaag aandacht vraagt, staat er meteen onder.', fr: 'Ce qui demande votre attention aujourd’hui, juste en dessous.', en: 'What needs attention today, right below.' },
        doe: async (p) => { await beweegNaar(p, p.getByText('F-2026-0011').first()); },
        merk: /F-2026-0011/,
        nl: 'Daaronder ziet u wat vandaag aandacht vraagt: werven die nog niet startklaar zijn, vervallen facturen, en artikelen onder hun minimumvoorraad.',
        fr: "En dessous, vous voyez ce qui demande attention aujourd'hui : les chantiers pas encore prêts, les factures échues, et les articles sous leur stock minimum." },

      { naam: 'menu', kop: { nl: 'Het menu', fr: 'Le menu', en: 'The menu' },
        website: { nl: 'CRM, verkoop, werk, inkoop en voorraad in één pakket.', fr: 'CRM, ventes, travail, achats et stock dans un seul logiciel.', en: 'CRM, sales, work, purchasing and stock in one package.' },
        doe: async (p) => { // "VERKOOP" staat in hoofdletters door de opmaak; in de pagina staat "Verkoop".
          await beweegNaar(p, p.locator('.sidebar').getByText(/^(Verkoop|Ventes)$/i).first());
          await p.waitForTimeout(900);
          // Op het dashboard zijn alle groepen dicht: CRM openklappen, zodat de volgende scène Relaties kan kiezen.
          await klik(p, p.locator('.sidebar').getByText(/^CRM$/i).first());
          await p.locator('.sidebar').getByRole('link', { name: /^(Relaties|Relations)$/ }).first().waitFor({ state: 'visible', timeout: 10000 }); },
        merk: /F-2026-0012/,
        nl: 'Links staat het menu, gegroepeerd zoals u werkt: CRM, verkoop, werk, inkoop en voorraad. Een getal naast een groep zegt wat er op u wacht.',
        fr: "À gauche se trouve le menu, regroupé comme vous travaillez : CRM, ventes, travail, achats et stock. Un chiffre à côté d'un groupe indique ce qui vous attend." },

      { naam: 'lijst', kop: { nl: 'Zoeken in een lijst', fr: 'Rechercher dans une liste', en: 'Searching a list' },
        website: { nl: 'Typ, en elke lijst filtert terwijl u typt.', fr: 'Tapez, et chaque liste se filtre au fur et à mesure.', en: 'Type, and every list filters as you go.' },
        doe: async (p) => {
          await klik(p, p.locator('.sidebar').getByRole('link', { name: /^(Relaties|Relations)$/ }).first());
          await p.locator('.dxbl-grid-table tbody tr:visible').first().waitFor({ state: 'visible', timeout: 15000 });
          await p.waitForTimeout(800);
          // De cursor staat al in het zoekveld (EW-43): typen zonder eerst te klikken — precies wat de zin belooft.
          await p.keyboard.type('Vandersteen', { delay: 110 });
          await p.waitForTimeout(1500);
        },
        merk: /Vandersteen Bouwprojecten/,
        nl: 'Elke lijst werkt hetzelfde. De cursor staat meteen in het zoekveld: u typt, en de lijst krimpt terwijl u typt.',
        fr: 'Toutes les listes fonctionnent de la même façon. Le curseur est déjà dans le champ de recherche : vous tapez, et la liste se réduit au fur et à mesure.' },

      { naam: 'werkbalk', kop: { nl: 'Filteren en exporteren', fr: 'Filtrer et exporter' },
        doe: async (p) => {
          await beweegNaar(p, p.getByTitle(/Uitgebreid filteren|Filtres avancés/).first());
          await p.waitForTimeout(900);
          await beweegNaar(p, p.getByTitle(/Kolommen kiezen|Choisir les colonnes/).first());
          await p.waitForTimeout(900);
          await beweegNaar(p, p.getByText(/^(Exporteren|Exporter)$/).first());
        },
        merk: /Vandersteen Bouwprojecten/,
        nl: 'Bovenaan de lijst filtert u op elke kolom, kiest u welke kolommen u ziet, en neemt u de lijst mee naar Excel.',
        fr: 'En haut de la liste, vous filtrez sur chaque colonne, choisissez les colonnes affichées, et emportez la liste dans Excel.' },

      { naam: 'fiche', kop: { nl: 'Een fiche', fr: 'Une fiche', en: 'A record' },
        website: { nl: 'Alles over een klant op één fiche.', fr: 'Tout sur un client dans une seule fiche.', en: 'Everything about a customer on one record.' },
        doe: async (p) => {
          const rij = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: 'Vandersteen Bouwprojecten' }).first();
          await beweegNaar(p, rij); await rij.dblclick();
          await p.waitForSelector('.adm-fiche', { timeout: 15000 });
          await p.waitForTimeout(1200);
        },
        merk: /Identificatie|Identification/,
        nl: 'Een dubbelklik opent de fiche, als een volledige pagina. Links staan de gegevens in tabbladen, rechts het journaal van deze klant.',
        fr: 'Un double-clic ouvre la fiche, en pleine page. À gauche, les données en onglets ; à droite, le journal de ce client.' },

      { naam: 'journaal', kop: { nl: 'Het journaal', fr: 'Le journal', en: 'The journal' },
        website: { nl: 'Taken, notities, mails en historiek: iedereen weet hetzelfde.', fr: 'Tâches, notes, e-mails et historique : chacun en sait autant.', en: 'Tasks, notes, emails and history: everyone stays informed.' },
        doe: async (p) => { await klik(p, tabblad(p, /^(Notities|Notes)/)); await p.waitForTimeout(1500); },
        merk: /Offerte besproken/,
        nl: 'In het journaal staan de taken, de notities, de bijlagen, de mails en de historiek van wie wat wijzigde. Zo weet iedereen hetzelfde over de klant.',
        fr: "Le journal regroupe les tâches, les notes, les pièces jointes, les e-mails et l'historique de qui a modifié quoi. Ainsi, chacun en sait autant sur le client." },

      { naam: 'bewaren', kop: { nl: 'Bewaren', fr: 'Enregistrer' },
        doe: async (p) => {
          await klik(p, p.getByRole('tab', { name: 'Fiche', exact: true }).first());
          await p.waitForTimeout(800);
          // Een wijziging zonder te bewaren — enkel om de vraag te tonen. Er wordt NIETS bewaard.
          const naam = p.locator('.adm-fiche input:visible').first();
          await klik(p, naam); await p.keyboard.press('End'); await p.keyboard.type(' ', { delay: 100 });
          await p.waitForTimeout(600);
          await klik(p, p.getByText(/^(Naar de lijst|Vers la liste)$/).first());   // een link, geen knop
        },
        merk: /Toch weggaan|quand même/i,
        nl: 'Onderaan bewaart u. Gaat u weg met wijzigingen die nog niet bewaard zijn, dan vraagt Nimble het eerst. Er gaat niets ongemerkt verloren.',
        fr: "En bas, vous enregistrez. Si vous quittez avec des modifications non enregistrées, Nimble vous le demande d'abord. Rien ne se perd sans que vous le sachiez." },

      { naam: 'hulp', kop: { nl: 'Hulp bij elk scherm', fr: 'De l’aide sur chaque écran' },
        doe: async (p) => {
          await klik(p, p.getByRole('button', { name: /^(Blijven|Rester)$/ }).first());
          await p.waitForTimeout(700);
          await klik(p, p.getByTitle(/Hulp bij dit scherm|Aide pour cet écran/).first());
          await p.locator('.help-panel').first().waitFor({ state: 'visible', timeout: 10000 });
        },
        merk: /Al uw klanten en leveranciers|Tous vos clients/,
        nl: 'Rechtsboven staat het vraagteken. Het opent de uitleg bij precies dit scherm, met een link naar de volledige handleiding.',
        fr: "En haut à droite, le point d'interrogation ouvre l'explication de cet écran précis, avec un lien vers le manuel complet." },

      { naam: 'assistent', kop: { nl: 'Vraag het de handleiding', fr: 'Demander au manuel' },
        doe: async (p) => {
          await klik(p, p.locator('.help-panel button').first());   // de hulp sluiten
          await p.waitForTimeout(600);
          await klik(p, p.getByTitle(/Vraag het de handleiding|Demander au manuel/).first());
          await p.waitForTimeout(1200);
        },
        merk: /op basis van de handleiding|du manuel/i,
        nl: 'Met het sterretje ernaast stelt u een vraag in uw eigen woorden. De assistent antwoordt op basis van de handleiding.',
        fr: "Avec l'étoile à côté, vous posez une question avec vos propres mots. L'assistant répond sur la base du manuel." },

      { naam: 'voorkeuren', kop: { nl: 'Uw voorkeuren', fr: 'Vos préférences' },
        doe: async (p) => {
          await klik(p, p.locator('.help-panel button').first());   // de assistent sluiten
          await p.waitForTimeout(600);
          await klik(p, p.getByTitle(/Voorkeuren & account|Préférences et compte/).first());
          await p.waitForTimeout(1200);
        },
        merk: /Tweestapsverificatie|Vérification en deux étapes/,
        nl: 'Onder uw initialen kiest u uw eigen voorkeuren: een accentkleur, de grootte van het scherm, en uw taal. Daar stelt u ook de tweestapsverificatie in.',
        fr: "Sous vos initiales, vous choisissez vos préférences : une couleur d'accent, la taille de l'écran, et votre langue. C'est aussi là que vous activez la vérification en deux étapes." },

      { naam: 'meldingen', kop: { nl: 'Meldingen', fr: 'Notifications' },
        doe: async (p) => {
          // Het voorkeurenpaneel sluit niet met Escape: met zijn kruisje.
          await klik(p, p.getByRole('button', { name: /^(Sluiten|Fermer)$/ }).locator('visible=true').first());
          await p.waitForTimeout(500);
          await beweegNaar(p, p.getByTitle(/^(Meldingen|Notifications)$/).first());
          await p.waitForTimeout(1000);
          await beweegNaar(p, p.getByTitle(/Een melding sturen|Signaler quelque chose/).first());
        },
        merk: /Vandersteen Bouwprojecten/,
        nl: 'Het belletje toont wat er voor u binnenkwam. Met de ballon ernaast stuurt u ons een vraag of een probleem. Zo vindt u uw weg in Nimble.',
        fr: "La cloche affiche ce qui est arrivé pour vous. Avec la bulle à côté, vous nous envoyez une question ou un problème. Voilà comment trouver votre chemin dans Nimble." },
    ],
  }],
  // ── UW BEDRIJF INSTELLEN (19/10/2026, op vraag van Dominique: "Akkoord") ─────────────────────────────────────────────
  // Wat een nieuwe klant de eerste dag instelt. Er wordt NIETS bewaard. Bewust NIET (beslist door Dominique 19/10, "Zonder
  // die twee"): het overzicht Platformbeheer en Rollen — de film neemt op als ADM-operator, en die ziet daar iets anders
  // dan een klant (de groep ADM-beheer, de tegel App-toegang, een tenantkeuze bij Rollen). De demogebruikers hebben geen
  // wachtwoord. Ook niet: Mailafzenders — leeg in demo. Elke scène navigeert met een adres, niet via de tegels.
  // ⚠️ Merktekens: op instelschermen staat de data in invulvelden, die het merkteken niet leest. Daarom vaste teksten die
  //    enkel op DIT scherm staan (de intro van de bedrijfsfiche, de variabelen van de mailsjablonen) of de rijen van een lijst.
  ['uw-bedrijf-instellen', {
    pagina: 'settings/company-profile',
    titel: {
      nl: 'Uw bedrijf instellen — bedrijfsfiche, sjablonen en keuzelijsten in Nimble',
      fr: 'Paramétrer votre entreprise — fiche d’entreprise, modèles et listes de choix dans Nimble',
    },
    omschrijving: {
      nl: 'Wat u de eerste dag instelt: de gegevens van uw bedrijf, uw financiële instellingen en margegrenzen, de '
        + 'nummering van uw projecten en uw logo, het briefhoofd en de voorwaarden op uw documenten, uw mailsjablonen in '
        + 'twee talen, en de keuzelijsten die u zelf benoemt.',
      fr: 'Ce que vous paramétrez le premier jour : les données de votre entreprise, vos paramètres financiers et seuils '
        + 'de marge, la numérotation de vos projets et votre logo, l’en-tête et les conditions de vos documents, vos '
        + 'modèles de mail en deux langues, et les listes de choix que vous nommez vous-même.',
    },
    uitvoeringen: { handleiding: { stem: true } },
    scenes: [
      { naam: 'bedrijfsfiche', kop: { nl: 'De bedrijfsfiche', fr: 'La fiche d’entreprise' },
        doe: async (p) => {
          await p.goto(`${BASIS}/administration/company-profile`); await p.waitForLoadState('networkidle');
          await p.waitForTimeout(1200);
          await beweegNaar(p, p.getByRole('button', { name: /^(Ophalen|Récupérer)$/ }).first());
        },
        merk: /De naam en het adres komen op uw offertes|Le nom et l'adresse figurent sur vos devis/,
        nl: 'Onder Platformbeheer staat de bedrijfsfiche. Naam, adres en btw-nummer komen op uw offertes en facturen. Met Ophalen haalt Nimble ze uit de KBO.',
        fr: 'Sous Administration se trouve la fiche d’entreprise. Le nom, l’adresse et le numéro de TVA figurent sur vos devis et factures. Avec Récupérer, Nimble les reprend de la BCE.' },

      { naam: 'financieel', kop: { nl: 'Financiële instellingen', fr: 'Les paramètres financiers' },
        doe: async (p) => { await beweegNaar(p, p.getByText(/^(Financiële instellingen|Paramètres financiers)$/i).first()); },
        merk: /Marge groen vanaf|Marge verte à partir de/,
        nl: 'Bij de financiële instellingen kiest u uw betalingstermijn, wanneer een aanmaning volgt, en vanaf welke marge een project groen of oranje kleurt.',
        fr: 'Dans les paramètres financiers, vous choisissez votre délai de paiement, quand un rappel suit, et à partir de quelle marge un projet s’affiche en vert ou en orange.' },

      { naam: 'nummering', kop: { nl: 'Nummering en logo', fr: 'Numérotation et logo' },
        doe: async (p) => {
          await beweegNaar(p, p.getByText(/^(Projectnummering|Numérotation des projets)$/i).first());
          await p.waitForTimeout(1500);
          await beweegNaar(p, p.getByText(/^(Documenten & huisstijl|Documents et charte graphique)$/i).first());
        },
        merk: /Projectnummering|Numérotation des projets/i,
        // In demo hangt er geen logo aan de bedrijfsfiche: het vak is leeg, dus de zin toont WAAR het logo komt.
        nl: 'U kiest hoe uw projecten genummerd worden. En in dit vak zet u uw logo, dat dan op uw documenten komt.',
        fr: 'Vous choisissez comment vos projets sont numérotés. Et dans cette zone, vous placez votre logo, qui figure ensuite sur vos documents.' },

      { naam: 'documentsjablonen', kop: { nl: 'Documentsjablonen', fr: 'Les modèles de documents' },
        doe: async (p) => {
          await p.goto(`${BASIS}/administration/document-sjablonen`); await p.waitForLoadState('networkidle');
          await p.waitForTimeout(1200);
          await beweegNaar(p, p.getByText(/^(Briefhoofd en klantgegevens|En-tête et coordonnées du client)$/).first());
        },
        merk: /\{\{afzender_btw\}\}/,
        nl: 'Bij Documentsjablonen past u het briefhoofd, de aanhef en de voorwaarden van uw offertes aan. Laat u een vak leeg, dan gebruikt Nimble de standaardopmaak.',
        fr: 'Dans Modèles de documents, vous adaptez l’en-tête, l’introduction et les conditions de vos devis. Si vous laissez une zone vide, Nimble utilise la mise en page standard.' },

      { naam: 'mailsjablonen', kop: { nl: 'Mailsjablonen', fr: 'Les modèles de mail' },
        doe: async (p) => {
          await p.goto(`${BASIS}/administration/mail-sjablonen`); await p.waitForLoadState('networkidle');
          await p.waitForTimeout(1200);
          await beweegNaar(p, p.getByText(/^(Variabelen|Variables)$/).first());
        },
        merk: /\{\{online_link\}\}/,
        nl: 'Bij Mailsjablonen bepaalt u het onderwerp en de tekst van elke mail die Nimble voor u verstuurt, in het Nederlands en het Frans. De taal van de klant bepaalt welke versie vertrekt.',
        fr: 'Dans Modèles de mail, vous définissez l’objet et le texte de chaque e-mail que Nimble envoie pour vous, en néerlandais et en français. La langue du client détermine la version envoyée.' },

      { naam: 'keuzelijsten', kop: { nl: 'Uw eigen keuzelijsten', fr: 'Vos propres listes de choix' },
        doe: async (p) => {
          await p.goto(`${BASIS}/administration/status-labels/offertestatus`); await p.waitForLoadState('networkidle');
          const rij = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: 'Aanvaard' }).first();
          await rij.waitFor({ state: 'visible', timeout: 15000 });
          await beweegNaar(p, rij);
        },
        // De lijst toont beide namen, in elke taal: de rijen zijn data.
        merk: /Remplacé/,
        nl: 'En de keuzelijsten zijn van u. Hoe uw offertestatussen, leadfases of projecttypes heten, past u hier zelf aan, in beide talen.',
        fr: 'Et les listes de choix vous appartiennent. Le nom de vos statuts de devis, phases de lead ou types de projet, vous l’adaptez vous-même ici, dans les deux langues.' },
    ],
  }],
  // ── INKOOP EN VOORRAAD (19/10/2026, op vraag van Dominique: "Akkoord, schrijf het draaiboek voor Inkoop en voorraad") ──
  // Bestelling → ontvangst → aankoopfactuur goedkeuren → voorraadstand → stockbewegingen van één artikel. Er wordt
  // NIETS bewaard: Receptioneren en Deellevering boeken worden enkel aangewezen (Receptioneren boekt alles in één keer),
  // en Goedkeuren ook. De bestelling is B2026-0011 (de enige die nog Besteld is), het artikel DIV-8001 (het enige onder
  // zijn minimum). Bewust NIET: Binnengekomen documenten — die lijst is leeg in demo.
  ['inkoop-en-voorraad', {
    pagina: 'purchasing/purchase-orders',
    titel: {
      nl: 'Inkoop en voorraad — bestellen, ontvangen, aankoopfacturen en stock in Nimble',
      fr: 'Achats et stock — commander, réceptionner, factures d’achat et stock dans Nimble',
    },
    omschrijving: {
      nl: 'Van bestelling tot voorraad: een bestelling bij een leverancier, wat er binnen is en wat nog moet komen, een '
        + 'levering ontvangen, aankoopfacturen die u goedkeurt vóór ze betaald worden, de voorraadstand met wat u moet '
        + 'bijbestellen, en elke stockbeweging van een artikel, tot het verbruik op de werf.',
      fr: 'De la commande au stock : une commande chez un fournisseur, ce qui est reçu et ce qui reste attendu, la '
        + 'réception d’une livraison, les factures d’achat que vous approuvez avant leur paiement, l’état du stock avec '
        + 'ce qu’il faut recommander, et chaque mouvement de stock d’un article, jusqu’à la consommation sur chantier.',
    },
    uitvoeringen: { handleiding: { stem: true } },
    scenes: [
      { naam: 'bestellingen', kop: { nl: 'Bestellingen', fr: 'Les commandes' },
        doe: async (p) => {
          await p.goto(`${BASIS}/inkoop/bestellingen`); await p.waitForLoadState('networkidle');
          const rij = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: 'B2026-0011' }).first();
          await rij.waitFor({ state: 'visible', timeout: 15000 });
          await beweegNaar(p, rij);
        },
        merk: /B2026-0011/,
        nl: 'Bij Inkoop bestelt u bij uw leveranciers. De lijst toont per bestelling wat ze kost en hoe ver ze staat.',
        fr: 'Dans Achats, vous commandez chez vos fournisseurs. La liste montre pour chaque commande son montant et où elle en est.' },

      { naam: 'bestelling', kop: { nl: 'Een bestelling', fr: 'Une commande' },
        doe: async (p) => {
          await openRij(p, 'B2026-0011');
          await beweegNaar(p, p.getByText(/^(Nog te komen|Encore attendu)$/).first());
        },
        merk: /VEN-3003/,
        nl: 'Op de bestelling ziet u per artikel wat er besteld is, wat al binnen is, en wat er nog moet komen.',
        fr: 'Sur la commande, vous voyez pour chaque article ce qui est commandé, ce qui est déjà reçu, et ce qui reste attendu.' },

      { naam: 'ontvangen', kop: { nl: 'Een levering ontvangen', fr: 'Réceptionner une livraison' },
        doe: async (p) => {
          // Enkel aanwijzen: Receptioneren boekt meteen alles wat openstaat.
          await beweegNaar(p, p.getByRole('button', { name: /^(Receptioneren|Réceptionner)$/ }).first());
          await p.waitForTimeout(1500);
          await beweegNaar(p, p.getByRole('button', { name: /^(Deellevering boeken|Livraison partielle)$/ }).first());
        },
        merk: /Deellevering boeken|Livraison partielle/,
        nl: 'Komt de levering binnen, dan receptioneert u ze. Komt er maar een deel, dan boekt u een deellevering. Wat binnenkomt, gaat meteen in de voorraad.',
        fr: 'Quand la livraison arrive, vous la réceptionnez. Si seule une partie arrive, vous enregistrez une livraison partielle. Ce qui arrive entre aussitôt en stock.' },

      { naam: 'aankoopfacturen', kop: { nl: 'Aankoopfacturen', fr: 'Les factures d’achat' },
        doe: async (p) => {
          await p.goto(`${BASIS}/inkoop/aankoopfacturen`); await p.waitForLoadState('networkidle');
          const rij = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: 'INV-2026-0912' }).first();
          await rij.waitFor({ state: 'visible', timeout: 15000 });
          // Enkel aanwijzen: Goedkeuren wijzigt de status.
          await beweegNaar(p, rij.getByRole('button').first());
        },
        merk: /INV-2026-0912/,
        nl: 'De facturen van uw leveranciers komen bij Aankoopfacturen. Een factuur wordt pas betaald als iemand ze goedkeurt.',
        fr: 'Les factures de vos fournisseurs arrivent dans Factures d’achat. Une facture n’est payée qu’après avoir été approuvée.' },

      { naam: 'voorraadstand', kop: { nl: 'De voorraadstand', fr: 'L’état du stock' },
        doe: async (p) => {
          await p.goto(`${BASIS}/voorraad/stand`); await p.waitForLoadState('networkidle');
          const rij = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: 'DIV-8001' }).first();
          await rij.waitFor({ state: 'visible', timeout: 15000 });
          await beweegNaar(p, rij);
        },
        merk: /DIV-8001/,
        nl: 'De voorraadstand toont wat er op stock ligt. Zakt een artikel onder zijn minimum, dan zegt Nimble hoeveel u moet bijbestellen. Wat al onderweg is, telt mee.',
        fr: 'L’état du stock montre ce qui est en stock. Quand un article passe sous son minimum, Nimble indique combien recommander. Ce qui est déjà en route est pris en compte.' },

      { naam: 'stock', kop: { nl: 'Elke stockbeweging', fr: 'Chaque mouvement de stock' },
        doe: async (p) => {
          // Vanuit de voorraadstand van de vorige scène: een dubbelklik opent het artikel (OnRowOpen). Via Artikelen +
          // zoeken stond de film 10 s stil vóór de zin (opname 19/10/2026).
          await openRij(p, 'DIV-8001');
          await klik(p, tabblad(p, /^\s*Stock/));
          await p.waitForTimeout(1200);
          await beweegNaar(p, p.getByText(/^(Verbruik|Consommation)$/).first());
        },
        // De tijd van de jongste beweging staat er als tekst; de notitie eronder is data in de taal van wie ze schreef.
        merk: /11\/09\/2026 14:41/,
        nl: 'Op het tabblad Stock van een artikel staat elke beweging: wat er binnenkwam van een leverancier, en wat er op een werf verbruikt werd.',
        fr: 'Dans l’onglet Stock d’un article figure chaque mouvement : ce qui est arrivé d’un fournisseur, et ce qui a été consommé sur un chantier.' },
    ],
  }],
  // ── VAN WERF TOT BETALING (19/10/2026, op vraag van Dominique: "Akkoord, schrijf het draaiboek") ──────────────────
  // Het slot van de keten: vorderingsstaat, factureren, de facturenlijst, een vervallen factuur, versturen, aanmaningen,
  // de bank en het afpunten. Er wordt NIETS bewaard of verstuurd — knoppen worden enkel aangewezen. De rode draad is
  // F-2026-0011 van De Wilde Interieur: vervallen, klaar voor een aanmaning, en de betaling ervan staat op de bank met
  // de juiste gestructureerde mededeling (000000001717), zodat het afpunten een zeker voorstel toont.
  // Bewust NIET: de PDF (lokaal anders dan op productie), en het financiële blok van een project — in demo hangt er
  // geen aanvaarde offerte aan de gefactureerde projecten, dus het blok toont "meer gefactureerd dan afgesproken".
  ['van-werf-tot-betaling', {
    pagina: 'sales/invoices',
    titel: {
      nl: 'Van werf tot betaling — vorderingsstaat, factuur, aanmaning en afpunten in Nimble',
      fr: 'Du chantier au paiement — état d’avancement, facture, rappel et lettrage dans Nimble',
    },
    omschrijving: {
      nl: 'Hoe het werk geld wordt: een vorderingsstaat per post, de factuur die eruit komt, wat er openstaat en vervallen '
        + 'is, versturen per mail of via Peppol, aanmaningen die u zelf verstuurt, de bankverrichtingen, en het afpunten '
        + 'van een betaling tegen haar factuur.',
      fr: 'Comment le travail devient de l’argent : un état d’avancement par poste, la facture qui en découle, ce qui reste '
        + 'dû et ce qui est échu, l’envoi par e-mail ou via Peppol, les rappels que vous envoyez vous-même, les opérations '
        + 'bancaires, et le lettrage d’un paiement avec sa facture.',
    },
    uitvoeringen: { handleiding: { stem: true } },
    scenes: [
      { naam: 'staat', kop: { nl: 'Een vorderingsstaat', fr: 'Un état d’avancement' },
        doe: async (p) => {
          await p.goto(`${BASIS}/verkoop/vorderingsstaten`); await p.waitForLoadState('networkidle');
          await openRij(p, '26/09/2026');   // de lijst toont geen omschrijving; de datum is uniek
          await beweegNaar(p, p.getByText(/^(Deze staat|Cet état)$/).first());
        },
        merk: /Wastafel keramiek 60 cm/,
        nl: 'Bij een groot project factureert u per vorderingsstaat. Per post vult u in hoever het werk staat, en Nimble rekent uit wat er sinds de vorige staat bijkwam.',
        fr: 'Pour un grand projet, vous facturez par état d’avancement. Pour chaque poste, vous indiquez où en est le travail, et Nimble calcule ce qui s’est ajouté depuis l’état précédent.' },

      { naam: 'factureren', kop: { nl: 'Een staat factureren', fr: 'Facturer un état' },
        doe: async (p) => {
          await p.goto(`${BASIS}/verkoop/vorderingsstaten`); await p.waitForLoadState('networkidle');
          await openRij(p, '25/08/2026');
          // Enkel aanwijzen: een klik maakt een kladfactuur.
          await beweegNaar(p, p.getByRole('button', { name: /^(Factureren|Facturer)$/ }).first());
        },
        // De datum van een goedgekeurde staat staat er als tekst (geen invulveld meer).
        merk: /25\/08\/2026/,
        nl: 'Keurt de klant de staat goed, dan ligt ze vast. Met Factureren maakt u er de factuur van.',
        fr: 'Quand le client approuve l’état, celui-ci est figé. Avec Facturer, vous en faites la facture.' },

      { naam: 'facturen', kop: { nl: 'Wat er openstaat', fr: 'Ce qui reste dû' },
        doe: async (p) => {
          await p.goto(`${BASIS}/verkoop/facturen`); await p.waitForLoadState('networkidle');
          const rij = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: 'F-2026-0012' }).first();
          await rij.waitFor({ state: 'visible', timeout: 15000 });
          await beweegNaar(p, rij);
        },
        merk: /F-2026-0012/,
        nl: 'In de lijst van uw facturen ziet u per factuur wat er nog openstaat. Een vervallen factuur valt meteen op.',
        fr: 'Dans la liste de vos factures, vous voyez pour chacune ce qui reste dû. Une facture échue saute aux yeux.' },

      { naam: 'factuur', kop: { nl: 'Een factuur', fr: 'Une facture' },
        doe: async (p) => {
          await openRij(p, 'F-2026-0011');
          await beweegNaar(p, p.locator('.adm-card', { hasText: /^(Betaling en verzending|Paiement et envoi)/ }).first());
        },
        merk: /01717/,
        nl: 'Op de factuur staat wat er al betaald is, wat er nog openstaat, en de gestructureerde mededeling waarmee de klant betaalt.',
        fr: 'Sur la facture figurent ce qui est déjà payé, ce qui reste dû, et la communication structurée avec laquelle le client paie.' },

      { naam: 'versturen', kop: { nl: 'Versturen', fr: 'Envoyer' },
        // Enkel aanwijzen: er wordt niets verstuurd.
        doe: async (p) => { await beweegNaar(p, p.getByRole('button', { name: /Peppol/ }).first()); },
        merk: /Peppol/,
        nl: 'U verstuurt een factuur per mail, of als e-factuur via Peppol, rechtstreeks vanuit Nimble.',
        fr: 'Vous envoyez une facture par e-mail, ou comme facture électronique via Peppol, directement depuis Nimble.' },

      { naam: 'aanmaningen', kop: { nl: 'Aanmaningen', fr: 'Les rappels' },
        doe: async (p) => {
          await p.goto(`${BASIS}/verkoop/rappels`); await p.waitForLoadState('networkidle');
          await p.waitForTimeout(1200);
          await beweegNaar(p, p.getByRole('link', { name: 'F-2026-0011' }).first());
        },
        merk: /F-2026-0011/,
        nl: 'Is een factuur vervallen, dan zet Nimble een aanmaning klaar. Er vertrekt niets vanzelf: u kijkt ze na en verstuurt ze zelf.',
        fr: 'Quand une facture est échue, Nimble prépare un rappel. Rien ne part tout seul : vous le vérifiez et l’envoyez vous-même.' },

      { naam: 'bank', kop: { nl: 'De bank', fr: 'La banque' },
        doe: async (p) => {
          await p.goto(`${BASIS}/financieel/bank`); await p.waitForLoadState('networkidle');
          await p.waitForTimeout(1200);
          await beweegNaar(p, p.getByText('000000001717').first());
        },
        merk: /000000001717/,
        nl: 'Uw bankverrichtingen komen rechtstreeks binnen in Nimble: wat er binnenkwam en wat er buitenging.',
        fr: 'Vos opérations bancaires arrivent directement dans Nimble : ce qui est entré et ce qui est sorti.' },

      { naam: 'afpunten', kop: { nl: 'Afpunten', fr: 'Le lettrage' },
        doe: async (p) => {
          await p.goto(`${BASIS}/financieel/afpunten`); await p.waitForLoadState('networkidle');
          await p.waitForTimeout(1200);
          // Enkel aanwijzen: Boeken registreert de betaling.
          await beweegNaar(p, p.getByRole('link', { name: 'F-2026-0011' }).first());
        },
        merk: /F-2026-0011/,
        nl: 'Bij het afpunten stelt Nimble voor bij welke factuur een betaling hoort, hier dankzij de gestructureerde mededeling. Er wordt niets geboekt zonder uw bevestiging.',
        fr: 'Au lettrage, Nimble propose la facture à laquelle correspond un paiement, ici grâce à la communication structurée. Rien n’est enregistré sans votre confirmation.' },
    ],
  }],
  // ── VAN OFFERTE TOT WERF (19/10/2026, op vraag van Dominique: "Akkoord, schrijf het draaiboek") ─────────────────
  // Het vervolg op "Van aanvraag tot offerte": een aanvaarde offerte, het project, de overdracht en de voorbereiding,
  // de werkorder, het planbord, een werkbon met meerwerk, en de lijst Meerwerken. Er wordt NIETS bewaard — de hele film
  // loopt over bestaande demogegevens rond P2026-001 (Vandersteen, 12 appartementen). Zo hoeft er na de opname niets
  // opgeruimd te worden. De knop "Project maken" staat enkel op een aanvaarde offerte ZONDER project; in demo heeft de
  // enige aanvaarde offerte er al een, dus de film toont de knop niet en de tekst belooft hem niet.
  // Het projectdossier (een PDF) zit er bewust niet in: de PDF-weergave verschilt lokaal en op productie.
  // ⚠️ Het planbord opent op de week van VANDAAG. Scène 'planbord' meet de waarschuwing "niet startklaar", niet de blokken.
  ['van-offerte-tot-werf', {
    pagina: 'work/projects',
    titel: {
      nl: 'Van offerte tot werf — project, werkorder, planning en werkbon in Nimble',
      fr: 'Du devis au chantier — projet, ordre de travail, planning et bon de travail dans Nimble',
    },
    omschrijving: {
      nl: 'Wat er gebeurt na een aanvaarde offerte: het project met zijn financiële stand, de overdracht aan de '
        + 'projectleiding, de werfvoorbereiding tot het project startklaar is, de werkorder, het planbord per ploeg, '
        + 'een werkbon met uren en meerwerk, en het overzicht van alle meerwerk dat nog beslist moet worden.',
      fr: "Ce qui se passe après un devis accepté : le projet et sa situation financière, la transmission à la direction "
        + 'de projet, la préparation du chantier jusqu’à ce que le projet soit prêt à démarrer, l’ordre de travail, le '
        + 'planning par équipe, un bon de travail avec les heures et les travaux supplémentaires, et l’aperçu de tous '
        + 'les travaux supplémentaires encore à décider.',
    },
    uitvoeringen: { handleiding: { stem: true } },
    scenes: [
      { naam: 'offerte', kop: { nl: 'Een aanvaarde offerte', fr: 'Un devis accepté' },
        doe: async (p) => {
          await p.goto(`${BASIS}/verkoop/offertes`); await p.waitForLoadState('networkidle');
          await weergave(p, /^(Lijst|Liste)$/);
          await openRij(p, 'OFF-2026-0001');
          // Het label, niet de waarde: de projectnaam staat in een invulveld, en daar vindt getByText niets.
          await beweegNaar(p, p.getByText(/^(Project|Projet)$/).first());
        },
        merk: /Vandersteen Bouwprojecten/,
        nl: 'Is een offerte aanvaard, dan begint het werk. Deze offerte van Vandersteen hangt aan haar project: de nieuwbouw van twaalf appartementen.',
        fr: 'Quand un devis est accepté, le travail commence. Ce devis de Vandersteen est rattaché à son projet : la construction de douze appartements.' },

      { naam: 'project', kop: { nl: 'Het project', fr: 'Le projet' },
        doe: async (p) => {
          await p.goto(`${BASIS}/werk/projecten`); await p.waitForLoadState('networkidle');
          await weergave(p, /^(Lijst|Liste)$/);
          await openRij(p, 'P2026-001');
          await beweegNaar(p, p.getByText(/^(Werf|Chantier)$/).first());
        },
        // ⚠️ Niet het werfadres: dat staat in een INVULVELD, en het merkteken leest enkel tekst. De werkorder onderaan wél.
        merk: /Sanitaire leidingen appartementen/,
        nl: 'Op de projectfiche staat alles over de werf: de klant, wie het opvolgt, de periode, het budget en het werfadres.',
        fr: 'La fiche du projet rassemble tout sur le chantier : le client, qui le suit, la période, le budget et l’adresse du chantier.' },

      { naam: 'financieel', kop: { nl: 'Wat er afgesproken en gefactureerd is', fr: 'Ce qui est convenu et facturé' },
        doe: async (p) => {
          const blok = p.locator('.adm-card', { hasText: /^(Financieel|Financier)/ }).first();
          await blok.waitFor({ state: 'visible', timeout: 15000 });
          await beweegNaar(p, blok);
        },
        merk: /4\.933,24|4 933,24|4 933,24/,
        nl: 'Daaronder rekent Nimble mee: wat er in aanvaarde offertes afgesproken is, wat er al gefactureerd is, en wat er nog te factureren valt.',
        fr: 'En dessous, Nimble fait les comptes : ce qui est convenu dans les devis acceptés, ce qui est déjà facturé, et ce qui reste à facturer.' },

      { naam: 'overdracht', kop: { nl: 'De overdracht', fr: 'La transmission' },
        // ⚠️ Zonder $: een tabblad van de projectfiche draagt zijn naam TWEE keer ("Overdracht\n Overdracht", DevExpress).
        doe: async (p) => {
          await klik(p, tabblad(p, /^\s*(Overdracht|Transmission)/)); await p.waitForTimeout(1200);
          await beweegNaar(p, p.getByRole('button', { name: /^(Overdragen aan de projectleiding|Transmettre à la direction de projet)$/ }).first());
        },
        // De projectleider staat in een invulveld; de knop van dit tabblad is tekst en staat nergens anders.
        merk: /Overdragen aan de projectleiding|Transmettre à la direction de projet/,
        nl: 'Op het tabblad Overdracht geeft verkoop het dossier door aan de projectleiding. Vanaf die datum is de projectleider verantwoordelijk.',
        fr: 'Dans l’onglet Transmission, les ventes transmettent le dossier à la direction de projet. À partir de cette date, le chef de projet en est responsable.' },

      { naam: 'voorbereiding', kop: { nl: 'De werfvoorbereiding', fr: 'La préparation du chantier' },
        doe: async (p) => { await klik(p, tabblad(p, /^\s*(Voorbereiding|Préparation)/)); await p.waitForTimeout(1200); },
        merk: /24\/09\/2026/,
        nl: 'Bij Voorbereiding staat wat klaar moet zijn vóór de werf start, en wie ervoor zorgt. Pas als alle verplichte punten afgevinkt zijn, is het project startklaar.',
        fr: 'Dans Préparation figure ce qui doit être prêt avant le début du chantier, et qui s’en charge. Le projet n’est prêt à démarrer que lorsque tous les points obligatoires sont cochés.' },

      { naam: 'werkorder', kop: { nl: 'De werkorder', fr: 'L’ordre de travail' },
        doe: async (p) => {
          await p.goto(`${BASIS}/werk/werkorders`); await p.waitForLoadState('networkidle');
          await openRij(p, 'WO-2026-002');
          await beweegNaar(p, p.locator('.adm-card', { hasText: /^(Uitvoering|Exécution)/ }).first());
        },
        merk: /56,5/,
        nl: 'Het werk zelf staat in werkorders: wat er moet gebeuren, door welke ploeg, en wanneer. Onder Uitvoering telt Nimble de gewerkte uren, de werkbonnen en het meerwerk.',
        fr: 'Le travail lui-même figure dans les ordres de travail : ce qu’il faut faire, par quelle équipe, et quand. Sous Exécution, Nimble compte les heures travaillées, les bons de travail et les travaux supplémentaires.' },

      { naam: 'planbord', kop: { nl: 'Het planbord', fr: 'La planification' },
        doe: async (p) => {
          await p.goto(`${BASIS}/werk/planning`); await p.waitForLoadState('networkidle');
          await p.waitForTimeout(1500);
          await beweegNaar(p, p.getByRole('link', { name: /^WO-2026-00\d$/ }).first());
        },
        merk: /WO-2026-00[34]/,
        nl: 'Op het planbord ziet u per ploeg wie wanneer waar staat. U sleept een werf naar een dag. Bovenaan waarschuwt Nimble voor werven die binnenkort starten maar nog niet startklaar zijn.',
        fr: 'La planification montre, par équipe, qui est où et quand. Vous glissez un chantier vers un jour. En haut, Nimble signale les chantiers qui démarrent bientôt mais ne sont pas encore prêts.' },

      { naam: 'werkbon', kop: { nl: 'Een werkbon', fr: 'Un bon de travail' },
        doe: async (p) => {
          await p.goto(`${BASIS}/werk/werkbonnen`); await p.waitForLoadState('networkidle');
          const rij = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: '28/09/2026' })
            .filter({ hasText: 'WO-2026-002' }).first();
          await rij.waitFor({ state: 'visible', timeout: 15000 });
          await beweegNaar(p, rij); await rij.dblclick();
          await p.waitForSelector('.adm-fiche', { timeout: 15000 });
          await p.waitForTimeout(1200);
          await beweegNaar(p, p.locator('.adm-card', { hasText: /^(Voortgang en meerwerk|Avancement et travaux)/ }).first());
        },
        // De vervolgactie staat in een invulveld; de kop van de werkbon is tekst.
        merk: /WO-2026-002 — 28\/09\/2026/,
        nl: 'Elke werkdag krijgt een werkbon: de uren per medewerker, een dagrapport, en hoe de dag eindigde. Stelt de ploeg werk vast dat niet in de offerte stond, dan noteert ze het als meerwerk.',
        fr: 'Chaque journée de travail a son bon de travail : les heures par collaborateur, un rapport journalier, et la fin de journée. Si l’équipe constate un travail absent du devis, elle le note comme travail supplémentaire.' },

      { naam: 'meerwerken', kop: { nl: 'Meerwerk opvolgen', fr: 'Suivre les travaux supplémentaires' },
        doe: async (p) => {
          await p.goto(`${BASIS}/werk/meerwerken`); await p.waitForLoadState('networkidle');
          await p.locator('.dxbl-grid-table tbody tr:visible').first().waitFor({ state: 'visible', timeout: 15000 });
          await p.waitForTimeout(800);
          await beweegNaar(p, p.locator('.dxbl-grid-table tbody tr:visible', { hasText: 'Kernboring' }).first());
        },
        merk: /Kernboring door de dragende balk/,
        nl: 'Onder Meerwerken komt al het meerwerk samen, met wat nog beslist moet worden, wat goedgekeurd is en wat al gefactureerd is. Zo blijft er geen meerwerk liggen dat u vergeet aan te rekenen.',
        fr: 'Sous Travaux supplémentaires, tout est réuni : ce qui reste à décider, ce qui est approuvé et ce qui est déjà facturé. Ainsi, aucun travail supplémentaire n’est oublié à la facturation.' },
    ],
  }],
  ['van-aanvraag-tot-offerte', {
    pagina: 'sales/quotes',
    titel: {
      nl: 'Van aanvraag tot offerte — lead, klant en offerte in Nimble',
      fr: 'De la demande au devis — lead, client et devis dans Nimble',
      en: 'From request to quote — leads, customers and quotes in Nimble',
    },
    omschrijving: {
      nl: 'De keten van een aanvraag tot een offerte: het leadbord, een gewonnen lead die klant wordt, het '
        + 'offertebord, een offerte met haar blokken en regels, en een prijsafspraak met een klant die u in één '
        + 'klik op een nieuwe offerte zet.',
      fr: "La chaîne de la demande au devis : le tableau des leads, un lead gagné qui devient client, le tableau "
        + "des devis, un devis avec ses blocs et ses lignes, et un accord de prix avec un client que vous placez en "
        + 'un clic dans un nouveau devis.',
      en: 'The chain from a request to a quote: the lead board, a won lead that becomes a customer, the quote board, a '
        + 'quote with its sections and lines, and a price agreement with a customer that you load onto a new quote in one click.',
    },
    uitvoeringen: {
      handleiding: { stem: true },
      // Websiteversie voor de functiepagina /offertes/ van nimble-website (content-hub, 19/10/2026). Zonder 'nieuw' en 'inladen': die bewaren een offerte.
      // Zonder 'klant': die opname duurde 60 s (richtduur 30–45); zoeken + fiche openen kostte 12 s, en die scène is CRM, niet offertes. Zonder stem: de site speelt gedempt in een lus, de zin staat in beeld.
      // Het Engels toont het NEDERLANDSE scherm (de app spreekt geen Engels) met Engelse tekst in beeld.
      // Eigen omschrijving (content-hub, 20/11/2026): die van de film beloofde de lead die klant wordt en de prijsafspraak die u in
      // één klik op een nieuwe offerte zet, en net die scènes laat deze selectie weg. Ze komt in het VideoObject van /offertes/.
      website: { stem: false, scenes: ['leadbord', 'offertebord', 'offerte', 'afspraken', 'afspraak'],
        talen: [{ ui: 'nl-BE', tekst: 'nl' }, { ui: 'fr-BE', tekst: 'fr' }, { ui: 'nl-BE', tekst: 'en' }],
        omschrijving: {
          nl: 'Van aanvraag tot offerte in Nimble: het leadbord met elke aanvraag van eerste contact tot gewonnen, het offertebord '
            + 'met uw offertes per status, een offerte in blokken en regels waarvan Nimble de totalen rekent, en de vaste prijzen '
            + 'die u met een klant voor een periode afspreekt, met de afgesproken prijs, de kostprijs en de marge naast elkaar.',
          fr: 'De la demande au devis dans Nimble : le tableau des leads avec chaque demande, du premier contact à l’affaire conclue, '
            + 'le tableau des devis avec vos devis par statut, un devis en blocs et en lignes dont Nimble calcule les totaux, et les '
            + 'prix fixes convenus avec un client pour une période, avec le prix convenu, le prix de revient et la marge côte à côte.',
          en: 'From request to quote in Nimble: the lead board with every request from first contact to won, the quote board with '
            + 'your quotes by status, a quote in sections and lines with the totals calculated for you, and the fixed prices you '
            + 'agree with a customer for a set period, with the agreed price, cost price and margin side by side.',
        } },
    },
    scenes: [
      { naam: 'leadbord', kop: { nl: 'Het leadbord', fr: 'Le tableau des leads', en: 'The lead board' },
        website: { nl: 'Elke aanvraag op één bord, van eerste contact tot gewonnen.', fr: 'Chaque demande sur un seul tableau, du premier contact à l’affaire conclue.', en: 'Every request on one board, from first contact to won.' },
        doe: async (p) => {
          await p.goto(`${BASIS}/crm/leads`); await p.waitForLoadState('networkidle');
          await weergave(p, /^(Bord|Tableau)$/);
        },
        merk: /Nathalie Provoost|Bert Van Craen/i,
        nl: 'Elke offerte begint bij een aanvraag. Op het leadbord staat elke lead in de fase waarin hij zit, van het eerste contact tot gewonnen of verloren.',
        fr: "Chaque devis commence par une demande. Sur le tableau des leads, chaque lead figure dans la phase où il se trouve, du premier contact jusqu'à gagné ou perdu." },

      { naam: 'klant', kop: { nl: 'Van lead naar klant', fr: 'Du lead au client', en: 'From lead to customer' },
        website: { nl: 'Een gewonnen lead wordt een klant, met zijn voorgeschiedenis.', fr: 'Un lead gagné devient client, avec son historique.', en: 'A won lead becomes a customer, history included.' },
        doe: async (p) => {
          await p.goto(`${BASIS}/relaties`); await p.waitForLoadState('networkidle');
          await zoek(p, 'Warande');
          await openRij(p, 'Warande');
          const blok = p.locator('.adm-card', { hasText: /Afkomstig van een lead|Issu d'un lead/ }).first();
          await beweegNaar(p, blok);
        },
        merk: /Afkomstig van een lead|Issu d'un lead/i,
        nl: 'Is een lead gewonnen, dan zet u hem om naar een klant. De klantenfiche onthoudt waar hij vandaan kwam: onderaan staan de gegevens van de aanvraag.',
        fr: "Quand un lead est gagné, vous le convertissez en client. La fiche client garde la trace de son origine : les données de la demande figurent en bas." },

      { naam: 'offertebord', kop: { nl: 'Het offertebord', fr: 'Le tableau des devis', en: 'The quote board' },
        website: { nl: 'Al uw offertes in één oogopslag: klad, verstuurd, aanvaard.', fr: 'Tous vos devis d’un coup d’œil : brouillon, envoyé, accepté.', en: 'All your quotes at a glance: draft, sent, accepted.' },
        doe: async (p) => {
          await p.goto(`${BASIS}/verkoop/offertes`); await p.waitForLoadState('networkidle');
          await weergave(p, /^(Bord|Tableau)$/);
        },
        merk: /Hotel Zeezicht|Van Hoof Metaal/i,
        nl: 'Op het offertebord staat elke offerte in een van vier kolommen: klad, verstuurd, aanvaard of geweigerd. Een kaart naar een andere kolom slepen, wijzigt de status.',
        // ⚠️ ElevenLabs verhaspelde "offertebord" (Dominique, 16/10/2026: "spreekt Offerteoverzicht verkeerd uit of zo").
        //    Enkel de STEM krijgt het streepje; de ondertitels schrijven het woord zoals het hoort.
        uitspraak: { nl: 'Op het offerte-bord staat elke offerte in een van vier kolommen: klad, verstuurd, aanvaard of geweigerd. Een kaart naar een andere kolom slepen, wijzigt de status.' },
        fr: "Sur le tableau des devis, chaque devis figure dans l'une des quatre colonnes : brouillon, envoyé, accepté ou refusé. Glisser une carte vers une autre colonne change son statut." },

      { naam: 'offerte', kop: { nl: 'Een offerte', fr: 'Un devis', en: 'A quote' },
        website: { nl: 'Offertes in blokken en regels; Nimble rekent de totalen.', fr: 'Des devis en blocs et lignes ; Nimble calcule les totaux.', en: 'Quotes in sections and lines; Nimble does the totals.' },
        doe: async (p) => {
          await weergave(p, /^(Lijst|Liste)$/);
          const rij = p.locator('.dxbl-grid-table tbody tr:visible')
            .filter({ has: p.getByText('OFF-2026-0003', { exact: true }) }).first();
          await rij.waitFor({ state: 'visible', timeout: 15000 });
          await beweegNaar(p, rij); await rij.dblclick();
          await p.waitForSelector('table.offerte-regels', { timeout: 20000 });
          await p.waitForTimeout(1200);
          await beweegNaar(p, p.locator('table.offerte-regels').first());
        },
        merk: /De Wilde Interieur/i,
        nl: 'Een offerte bestaat uit blokken met een kop, en daaronder de regels: werken, materialen en uren. Onderaan rekent Nimble de totalen uit.',
        fr: 'Un devis se compose de blocs avec un titre, et en dessous les lignes : travaux, matériaux et heures. En bas, Nimble calcule les totaux.' },

      { naam: 'afspraken', kop: { nl: 'Prijsafspraken met een klant', fr: 'Les accords de prix avec un client', en: 'Price agreements with a customer' },
        website: { nl: 'Vaste prijzen per klant, voor een periode.', fr: 'Des prix fixes par client, pour une période.', en: 'Fixed prices per customer, for a set period.' },
        doe: async (p) => {
          await p.goto(`${BASIS}/relaties`); await p.waitForLoadState('networkidle');
          await zoek(p, 'Parkzicht');
          await openRij(p, 'Residentie Parkzicht VME');
          await klik(p, tabblad(p, /^(Prijsafspraken|Accords de prix)/));
          await p.locator('.dxbl-grid-table tbody tr:visible', { hasText: /Onderhoud gemeenschappelijke delen/ }).first()
            .waitFor({ state: 'visible', timeout: 15000 });
        },
        merk: /Onderhoud gemeenschappelijke delen/i,
        nl: 'Spreekt u met een klant vaste prijzen af, dan legt u ze vast op zijn fiche, onder Prijsafspraken: voor een reeks artikelen en voor een periode.',
        fr: "Si vous convenez de prix fixes avec un client, vous les enregistrez sur sa fiche, sous Accords de prix : pour une série d'articles et pour une période." },

      { naam: 'afspraak', kop: { nl: 'Eén prijsafspraak', fr: 'Un accord de prix', en: 'One price agreement' },
        website: { nl: 'Afgesproken prijs, kostprijs en marge naast elkaar.', fr: 'Prix convenu, prix de revient et marge côte à côte.', en: 'Agreed price, cost price and margin side by side.' },
        doe: async (p) => {
          const rij = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: /Onderhoud gemeenschappelijke delen/ }).first();
          await beweegNaar(p, rij); await rij.dblclick();
          await p.waitForFunction(() => [...document.querySelectorAll('[data-kolom="marge"]')].some(m => /%/.test(m.textContent)),
            null, { timeout: 15000 });
          await beweegNaar(p, p.locator('[data-tab="prijsafspraak-regels"]').first());
        },
        merk: /DIE-9001/,
        nl: 'Per artikel staat de afgesproken prijs naast de standaardprijs. Wie de financiële cijfers mag zien, ziet ook de kostprijs en de marge. Een lange prijslijst leest u in uit Excel.',
        fr: "Pour chaque article, le prix convenu figure à côté du prix standard. Qui peut consulter les chiffres financiers voit aussi le prix de revient et la marge. Une longue liste de prix s'importe depuis Excel." },

      { naam: 'nieuw', kop: { nl: 'Een nieuwe offerte', fr: 'Un nouveau devis' },
        aanloop: 1.3,
        doe: async (p) => {
          await p.goto(`${BASIS}/verkoop/offertes/new`); await p.waitForLoadState('networkidle');
          await p.waitForTimeout(1500);
          // De klant kiezen in AdmLookup: typen en de eerste treffer nemen.
          // Op de plaatshouder van het klantveld: het eerste combobox van de pagina is niet per se de klant.
          const veld = p.getByPlaceholder(/kies een klant|choisissez un client/i).first();
          await klik(p, veld);
          await veld.type('Parkzicht', { delay: 90 });
          const treffer = p.locator('[role="option"]:visible', { hasText: 'Residentie Parkzicht VME' }).first();
          await treffer.waitFor({ state: 'visible', timeout: 10000 });
          await klik(p, treffer);
          await p.waitForTimeout(800);
          // ⚠️ Een nieuwe offerte toont enkel de kop tot ze bewaard is ("Bewaar eerst de offerte; daarna kunt u blokken en
          //    regels toevoegen") — de balk staat boven de regels. Dus bewaren, zoals een gebruiker. Dit MAAKT een offerte in
          //    demo: na de opname opruimen (offerte, blok, historiek, auditregel, teller).
          await klik(p, p.getByRole('button', { name: /^(Bewaren|Enregistrer)$/ }).first());
          await p.locator('[data-prijsafspraak="balk"]').first().waitFor({ state: 'visible', timeout: 15000 });
          await beweegNaar(p, p.locator('[data-prijsafspraak="balk"]').first());
        },
        merk: /geldt op de offertedatum een prijsafspraak|s'applique à ce client à la date du devis/i,
        nl: 'Maakt u een offerte voor die klant en bewaart u ze, dan biedt Nimble de afspraak aan die op de offertedatum geldt.',
        uitspraak: { nl: 'Maakt u een offerte voor die klant en bewaart u ze, dan biedt Nimble de afspraak aan die op de offerte-datum geldt.' },
        fr: "Quand vous créez un devis pour ce client et l'enregistrez, Nimble propose l'accord qui s'applique à la date du devis." },

      { naam: 'inladen', kop: { nl: 'De afspraak inladen', fr: "Charger l'accord" },
        doe: async (p) => {
          const knop = p.locator('[data-prijsafspraak="balk"] button').first();
          await klik(p, knop);
          await p.waitForTimeout(1500);
          await beweegNaar(p, p.locator('table.offerte-regels').first());
        },
        merk: /ingeladen|chargé/i,
        nl: 'Inladen zet alle posten op de offerte, met de afgesproken prijs en hoeveelheid nul. U vult enkel nog de hoeveelheden in, en verwijdert wat niet van toepassing is.',
        fr: "Charger place tous les postes dans le devis, au prix convenu et avec la quantité zéro. Il ne vous reste qu'à compléter les quantités et à supprimer ce qui ne s'applique pas." },
    ],
  }],

  // ── DE RONDLEIDING (09/12/2026) ───────────────────────────────────────────────────────────────────────────────────
  // Voor een prospect die ja zei op een eerste contact, meegestuurd in een persoonlijk bericht. Eén werf van de eerste aanvraag
  // tot de factuur. Scenario: content-hub/merken/nimble/rondleiding-film.md, NL en FR goedgekeurd door Dominique op 09/12/2026.
  // ⚠️ DE ZINNEN STAAN ER LETTERLIJK; wijzig ze daar, niet hier. Een scenarioalinea is over scènes verdeeld, altijd op een
  // zinsgrens: de stem begint pas als de handeling van de scène klaar is. Toets: tools/rondleiding-tekst-toets.mjs.
  //
  // Opnemen:  node tools/films.mjs rondleiding --uitvoering=rondleiding --taal=nl
  //           FILM_TENANT=demo-fr node tools/films.mjs rondleiding --uitvoering=rondleiding --taal=fr
  // Proef zonder kosten en zonder video:  … --meet --droog --stem=say   (doorloopt elke scène in de browser)
  //
  // Beslist door Dominique op 09/12/2026: de app staat in een telefoonkader op een filmkaart (filmkaarten/app/*.png, uit een
  // widgettest van app 2.11.0); bij Peppol worden enkel de knoppen getoond (de demo stuurt niets uit); de Franse film draait in
  // demo-fr. Eén werf voor alle stappen bestaat niet in de demo: zoals bij CreditSoft een werf per scène.
  // ⚠️ ER WORDT NIETS BEWAARD. Slepen op de planning bewaart een planning en Factureren maakt een factuur: beide worden
  //    enkel AANGEWEZEN. Het menu Meer… wordt geopend en niets erin gekozen.
  ['rondleiding', {
    pagina: null,                                  // hoort op nimble-erp.eu/rondleiding/, niet in de handleiding
    titel: {
      nl: 'Rondleiding door Nimble: een werf van de eerste aanvraag tot de factuur',
      fr: 'Visite guidée de Nimble : un chantier, de la première demande jusqu’à la facture',
      en: 'A tour of Nimble: one job, from the first request to the invoice',
    },
    omschrijving: {
      nl: 'Een rondleiding door Nimble: een aanvraag als lead, de offerte, het project, de planning, de app op de werf, '
        + 'meerwerk, factureren naar de vordering, de nacalculatie en het dashboard',
      fr: 'Une visite de Nimble : une demande comme lead, le devis, le projet, le planning, l’app sur le chantier, les travaux '
        + 'supplémentaires, la facturation à l’avancement, le post-calcul et le tableau de bord',
      en: 'A tour of Nimble: a request as a lead, the quote, the project, the planning, the app on site, extra work, invoicing as '
        + 'the work progresses, the post-calculation and the dashboard',
    },
    uitvoeringen: {
      // Engels over het Nederlandse scherm (Dominique, 10/12/2026: "Engelse versie maken"; de app spreekt geen Engels). Die film
      // bestaat ENKEL met FILM_TEKST=en: `--taal=nl` filtert in de motor op teksttaal OF schermtaal, en zou anders ook de Engelse
      // film opnemen, met kaarten die niet weten dat ze Engels moeten zijn (zie kaartTaal bovenaan).
      rondleiding: { stem: true, talen: TEKST === 'en'
        ? [{ ui: 'nl-BE', tekst: 'en' }]
        : [{ ui: 'nl-BE', tekst: 'nl' }, { ui: 'fr-BE', tekst: 'fr' }] },
    },
    scenes: [
      // 0 · Opening
      { naam: 'opening', kop: { nl: 'Opening', fr: 'Ouverture', en: "Opening" },
        doe: async (p) => { await toonKaart(p, 'opening-merk'); },
        merk: /Nimble/,
        rondleiding: {
          nl: 'Nimble is software voor kleine vakbedrijven: dakdekkers, installateurs, schrijnwerkers, van een eenmanszaak tot een team van twintig. In een paar minuten ziet u hoe een werf erin loopt: van de eerste aanvraag tot de factuur.',
          fr: "Nimble est un logiciel pour les petites entreprises artisanales : couvreurs, installateurs, menuisiers, de l'indépendant à une équipe de vingt personnes. En quelques minutes, vous allez voir comment un chantier y avance : de la première demande jusqu'à la facture.",
          en: "Nimble is software for small trade businesses: roofers, installers, joiners, from a one-person business to a team of twenty. In a few minutes, you'll see how a job runs through it: from the first request to the invoice.",
        } },

      // 1 · Een aanvraag komt binnen: de lead uit het webformulier, met de taak die erbij hoort
      { naam: 'aanvraag', kop: { nl: 'Een aanvraag komt binnen', fr: 'Une demande arrive', en: "A request comes in" },
        doe: async (p) => {
          const taal = await taalUitCookie(p);
          await p.goto(`${BASIS}/crm/leads`); await p.waitForLoadState('networkidle');
          await weergave(p, /^(Bord|Tableau)$/);
          // De grendel op taal en tenant: de lead uit het webformulier heet in demo en demo-fr anders. Staat de naam van de ANDERE
          // tenant op het bord, dan is FILM_TENANT verkeerd gezet. Zeg dat, in plaats van later op een merkteken te vallen.
          const ander = taal === 'nl' ? DEMO_FR['Lotte Verbeke'] : 'Lotte Verbeke';
          if (await p.getByText(ander, { exact: true }).count())
            throw new Error(`verkeerde tenant voor ${taal}: "${ander}" staat op het bord. NL in demo, FR met FILM_TENANT=demo-fr`);
          const kaart = p.getByText(naamIn(taal, 'Lotte Verbeke'), { exact: true }).first();
          await kaart.waitFor({ state: 'visible', timeout: 15000 });
          await klik(p, kaart);                              // één klik opent de lead (de uitleg boven het bord zegt het zo)
          await p.waitForURL(/\/crm\/leads\/[0-9a-f-]{36}/, { timeout: 15000 });
          await p.waitForTimeout(1000);
          // Het tabblad Journaal toont de taak die het webformulier aanmaakte (de subtabbladen verschijnen pas daarna).
          await klik(p, tabblad(p, /Journaal|Journal/));
          await p.waitForTimeout(1200);
          await beweegNaar(p, p.getByText(/^(Nieuwe website-lead|Nouveau lead du site web)/).first());
        },
        merk: /Nieuwe website-lead|Nouveau lead du site web/,
        rondleiding: {
          nl: 'Alles begint met een aanvraag. Is het contactformulier van uw website gekoppeld, dan staat ze meteen als lead in Nimble.',
          fr: 'Tout commence par une demande. Si le formulaire de contact de votre site est relié, elle arrive directement dans Nimble, comme lead.',
          en: "It all starts with a request. If the contact form on your website is connected, it arrives in Nimble straight away, as a lead.",
        } },
      { naam: 'leadbord', kop: { nl: 'Een aanvraag komt binnen', fr: 'Une demande arrive', en: "A request comes in" },
        doe: async (p) => {
          const taal = await taalUitCookie(p);
          await p.goto(`${BASIS}/crm/leads`); await p.waitForLoadState('networkidle');
          await weergave(p, /^(Bord|Tableau)$/);
          await beweegNaar(p, p.getByText(naamIn(taal, 'Bert Van Craen'), { exact: true }).first());
        },
        merk: /Bert Van Craen|Bernard Lecomte/,
        rondleiding: {
          nl: 'Op het bord volgt u elke lead op, van het eerste contact tot de offerte.',
          fr: "Sur le tableau, vous suivez chaque lead, du premier contact jusqu'au devis.",
          en: "On the board, you follow every lead, from the first contact to the quote.",
        } },

      // 2 · De offerte: een ontwerp met blokken (OFF-2026-0003), het menu Meer…, en een aanvaarde offerte met haar project
      { naam: 'offerte', kop: { nl: 'De offerte', fr: 'Le devis', en: "The quote" },
        doe: async (p) => {
          await p.goto(`${BASIS}/verkoop/offertes`); await p.waitForLoadState('networkidle');
          await weergave(p, /^(Lijst|Liste)$/);
          const rij = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: 'OFF-2026-0003' }).first();
          await rij.waitFor({ state: 'visible', timeout: 15000 });
          await beweegNaar(p, rij); await rij.dblclick();
          await p.waitForSelector('table.offerte-regels', { timeout: 20000 });
          await p.waitForTimeout(1200);
          await beweegNaar(p, p.locator('table.offerte-regels').first());
        },
        merk: /De Wilde Interieur BV|Dewez Intérieur SRL/,
        rondleiding: {
          nl: 'De offerte bouwt u op uit blokken, met werken, materialen en uren.',
          fr: 'Vous composez le devis à partir de blocs : travaux, matériaux et heures.',
          en: "You build the quote from sections, with work items, materials and hours.",
        } },
      { naam: 'online', kop: { nl: 'De offerte', fr: 'Le devis', en: "The quote" },
        // Het menu openen en het item aanwijzen; NIET kiezen (dat zet de offerte online). De volgende scène navigeert weg.
        doe: async (p) => {
          await klik(p, p.getByRole('button', { name: /^(Meer…|Plus…)$/ }).first());
          const item = p.getByRole('menuitem', { name: /^(Online voorleggen|Proposer en ligne)$/ }).first();
          await item.waitFor({ state: 'visible', timeout: 10000 });
          await beweegNaar(p, item);
        },
        merk: /Online voorleggen|Proposer en ligne/,
        rondleiding: {
          nl: 'Legt u ze online voor, dan aanvaardt of weigert de klant ze zelf.',
          fr: "Proposé en ligne, le client l'accepte ou le refuse lui-même.",
          en: "Put it online, and the customer accepts or declines it themselves.",
        } },
      { naam: 'aanvaard', kop: { nl: 'De offerte', fr: 'Le devis', en: "The quote" },
        doe: async (p) => {
          await p.keyboard.press('Escape');
          await p.goto(`${BASIS}/verkoop/offertes`); await p.waitForLoadState('networkidle');
          await weergave(p, /^(Lijst|Liste)$/);
          await openRij(p, 'OFF-2026-0001');
          // Het project staat in een keuzeveld (de waarde van een input, geen tekst): zoek het veld op zijn waarde.
          const velden = p.locator('main input');
          const i = await velden.evaluateAll(els => els.findIndex(e => e.value.startsWith('P2026-001')));
          if (i < 0) throw new Error('het project P2026-001 staat niet op de aanvaarde offerte OFF-2026-0001');
          await beweegNaar(p, velden.nth(i));
        },
        merk: /Vandersteen Bouwprojecten BV|Lambert Construction SRL/,
        rondleiding: {
          nl: 'Aanvaardt hij, dan maakt Nimble er een project van.',
          fr: "S'il l'accepte, Nimble en fait un projet.",
          en: "If they accept, Nimble turns it into a project.",
        } },

      // 3 · Het project: tabblad Algemeen, de blokken Offertes en facturen en Werkorders
      { naam: 'project', kop: { nl: 'Het project', fr: 'Le projet', en: "The project" },
        doe: async (p) => {
          await p.goto(`${BASIS}/werk/projecten`); await p.waitForLoadState('networkidle');
          await weergave(p, /^(Lijst|Liste)$/);
          await openRij(p, 'P2026-001');
          await beweegNaar(p, p.locator('.adm-card', { hasText: /^(Offertes en facturen|Devis et factures)/ }).first());
        },
        merk: /OFF-2026-0001/,
        rondleiding: {
          nl: 'Het project is de werf waar alles aan hangt: offertes, werkorders, werkbonnen en facturen. Per werf één dossier.',
          fr: "Le projet, c'est le chantier auquel tout se rattache : les devis, les ordres de travail, les bons de travail et les factures. Un dossier par chantier.",
          en: "The project is the job everything hangs on: quotes, work orders, work sheets and invoices. One file per job.",
        } },

      // 4 · De planning: een werf in Te plannen AANWIJZEN, niet slepen (slepen bewaart een planning in de demo)
      { naam: 'planning', kop: { nl: 'De planning', fr: 'Le planning', en: "The planning" },
        doe: async (p) => {
          const taal = await taalUitCookie(p);
          await p.goto(`${BASIS}/werk/planning`); await p.waitForLoadState('networkidle');
          await p.waitForTimeout(1500);
          const werf = taal === 'nl' ? 'Ventilatie sporthal en kleedkamers' : 'Ventilation de la salle de sport et des vestiaires';
          await beweegNaar(p, p.getByText(werf).first());
        },
        merk: /Ventilatie sporthal en kleedkamers|Ventilation de la salle de sport et des vestiaires/,
        rondleiding: {
          nl: 'Op de planning ziet u wie wanneer waar staat, per ploeg en per dag. U plant een werf door ze naar een dag te slepen.',
          fr: 'Le planning montre qui est où, et quand, par équipe et par jour. Vous planifiez un chantier en le faisant glisser vers un jour.',
          en: "The planning shows who is where, and when, by crew and by day. You schedule a job by dragging it to a day.",
        } },
      { naam: 'tellers', kop: { nl: 'De planning', fr: 'Le planning', en: "The planning" },
        doe: async (p) => { await beweegNaar(p, p.getByText(/^(Niet startklaar|Pas prêt à démarrer)/).first()); },
        merk: /Past niet|Ne tient pas/,
        rondleiding: {
          nl: 'Is een werf niet startklaar, of past ze niet, dan ziet u dat bovenaan.',
          fr: "S'il n'est pas prêt à démarrer, ou s'il ne tient pas, vous le voyez tout en haut.",
          en: "If a job isn't ready to start, or doesn't fit, you see it at the top.",
        } },

      // 5 · Op de werf: de app in een telefoonkader (filmkaarten/app/*.png), dan Meerwerken op kantoor
      { naam: 'werf', kop: { nl: 'Op de werf', fr: 'Sur le chantier', en: "On site" },
        doe: async (p) => {
          await toonKaart(p, 'app', 'vandaag');
          await p.waitForTimeout(1200);
          await toonScherm(p, 'klok');
          await wisselStraks(p, 'materiaal', 4000);            // bij "en noteert ze het verbruikte materiaal"
        },
        merk: /Nimble/,
        rondleiding: {
          nl: 'Op de werf houdt de ploeg de uren bij met de klok in de app, en noteert ze het verbruikte materiaal op de werkbon.',
          fr: "Sur le chantier, l'équipe enregistre ses heures avec le chronomètre de l'app, et note le matériel consommé sur le bon de travail.",
          en: "On site, the crew tracks its hours with the timer in the app, and notes the materials used on the work sheet.",
        } },
      { naam: 'meerwerk', kop: { nl: 'Op de werf', fr: 'Sur le chantier', en: "On site" },
        doe: async (p) => { await toonScherm(p, 'meerwerk'); },
        merk: /Nimble/,
        rondleiding: {
          nl: 'Blijkt er werk nodig dat niet in de offerte stond, dan meldt ze dat als meerwerk.',
          fr: "Un travail qui ne figurait pas dans le devis s'avère nécessaire ? Elle le signale comme travail supplémentaire.",
          en: "If work turns out to be needed that wasn't in the quote, they report it as extra work.",
        } },
      { naam: 'tekenen', kop: { nl: 'Op de werf', fr: 'Sur le chantier', en: "On site" },
        doe: async (p) => {
          await toonScherm(p, 'overzicht');
          await wisselStraks(p, 'handtekening', 3600);         // bij "en tekent hij op de telefoon"
        },
        merk: /Nimble/,
        rondleiding: {
          nl: 'Aan het einde van de dag kijkt de klant de werkbon na en tekent hij op de telefoon.',
          fr: 'En fin de journée, le client vérifie le bon de travail et le signe sur le téléphone.',
          en: "At the end of the day, the customer checks the work sheet and signs on the phone.",
        } },
      { naam: 'kantoor', kop: { nl: 'Op de werf', fr: 'Sur le chantier', en: "On site" },
        doe: async (p) => {
          await p.goto(`${BASIS}/werk/meerwerken`); await p.waitForLoadState('networkidle');
          const rij = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: /Kernboring|Carottage/ }).first();
          await rij.waitFor({ state: 'visible', timeout: 15000 });
          await p.waitForTimeout(800);
          await beweegNaar(p, rij);
        },
        merk: /Kernboring door de dragende balk|Carottage à travers la poutre portante/,
        rondleiding: {
          nl: 'Op kantoor ziet u elk gemeld meerwerk, over alle werven heen. Want meerwerk dat blijft liggen, wordt uitgevoerd zonder dat het aangerekend wordt.',
          fr: 'Au bureau, vous voyez chaque travail supplémentaire signalé, sur tous les chantiers. Car un travail supplémentaire qui traîne est exécuté sans être facturé.',
          en: "At the office, you see every piece of extra work reported, across all your jobs. Because extra work that is left waiting gets done without ever being invoiced.",
        } },

      // 6 · Factureren: de vorderingsstaten van P2026-001, Factureren AANWIJZEN (een klik maakt een factuur), dan een factuur
      { naam: 'vordering', kop: { nl: 'Factureren', fr: 'La facturation', en: "Invoicing" },
        doe: async (p) => {
          await p.goto(`${BASIS}/werk/projecten`); await p.waitForLoadState('networkidle');
          await weergave(p, /^(Lijst|Liste)$/);
          await openRij(p, 'P2026-001');
          await klik(p, tabblad(p, /Vorderingsstaten|États d'avancement/));
          await p.waitForTimeout(1200);
          await beweegNaar(p, p.locator('.dxbl-grid-table tbody tr:visible', { hasText: /Goedgekeurd|Approuvé/ }).first());
        },
        merk: /Ruwbouw leidingen, appartementen 1 tot 4|Gros œuvre conduites, appartements 1 à 4/,
        rondleiding: {
          nl: 'Een grote werf factureert u naar de vordering.',
          fr: "Un grand chantier se facture à l'avancement.",
          en: "A large job is invoiced as the work progresses.",
        } },
      { naam: 'factureren', kop: { nl: 'Factureren', fr: 'La facturation', en: "Invoicing" },
        doe: async (p) => {
          const rij = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: /Goedgekeurd|Approuvé/ }).first();
          await rij.dblclick();
          const knop = p.getByRole('button', { name: /^(Factureren|Facturer)$/ }).first();
          await knop.waitFor({ state: 'visible', timeout: 15000 });
          await p.waitForTimeout(1000);
          await beweegNaar(p, knop);
        },
        merk: /Vandersteen Bouwprojecten BV|Lambert Construction SRL/,
        rondleiding: {
          nl: 'Op een goedgekeurde vorderingsstaat maakt Factureren de factuur.',
          fr: "Sur un état d'avancement approuvé, Facturer crée la facture.",
          en: "On an approved progress statement, one click creates the invoice.",
        } },
      { naam: 'peppol', kop: { nl: 'Factureren', fr: 'La facturation', en: "Invoicing" },
        // De twee knoppen staan naast elkaar; de cursor wijst Peppol aan, Mailen staat ernaast in beeld. Niets aanklikken.
        doe: async (p) => {
          await p.goto(`${BASIS}/verkoop/facturen`); await p.waitForLoadState('networkidle');
          await openRij(p, 'F-2026-0001');
          await p.getByRole('button', { name: /^(Mailen naar de klant|Envoyer au client)$/ }).first().waitFor({ state: 'visible', timeout: 10000 });
          await beweegNaar(p, p.getByRole('button', { name: /^(E-factuur \(Peppol\)|Facture électronique \(Peppol\))$/ }).first());
        },
        merk: /Mailen naar de klant|Envoyer au client/,
        rondleiding: {
          nl: 'Via Peppol vertrekt ze rechtstreeks naar een Belgische onderneming; een particulier krijgt ze als pdf per mail.',
          fr: 'Via Peppol, elle part directement vers une entreprise belge ; un particulier la reçoit en pdf par e-mail.',
          en: "Through Peppol, it goes straight to a Belgian business; a private customer gets it as a PDF by email.",
        } },
      { naam: 'openstaand', kop: { nl: 'Factureren', fr: 'La facturation', en: "Invoicing" },
        doe: async (p) => {
          await p.goto(`${BASIS}/verkoop/facturen`); await p.waitForLoadState('networkidle');
          await p.locator('.dxbl-grid-table tbody tr:visible').first().waitFor({ state: 'visible', timeout: 15000 });
          await p.waitForTimeout(800);
          await beweegNaar(p, p.getByText(/^(Openstaand|Solde ouvert)$/).first());
        },
        merk: /F-2026-0001/,
        rondleiding: {
          nl: 'Nimble houdt bij wat er nog openstaat.',
          fr: 'Nimble suit ce qui reste à payer.',
          en: "Nimble keeps track of what is still outstanding.",
        } },

      // 7 · Na de werf: een afgewerkt project met een sluitende nacalculatie (P2026-004, gemeten 09/12: marge 56 %, geen melding
      //     "de kosten hierboven zijn onvolledig"). Dat kan sinds adm-nimble 5dda6b62: de leverbon op P2026-004 droeg het bewuste
      //     gat DIV-8001 (zonder aankoopprijs), dat op P2026-001 hoort. In de lokale demo en demo-fr is die ene leverbonregel met
      //     de voorraadbeweging erbij aangepast; bij een heropbouw maakt de generator ze zo. Niet P2026-001 (nog geen opbrengst,
      //     en het bewuste gat) en niet P2026-002 (81 % marge oogt onecht).
      { naam: 'nacalculatie', kop: { nl: 'Na de werf', fr: 'Après le chantier', en: "After the job" },
        doe: async (p) => {
          await p.goto(`${BASIS}/werk/projecten`); await p.waitForLoadState('networkidle');
          await weergave(p, /^(Lijst|Liste)$/);
          await openRij(p, 'P2026-004');
          await beweegNaar(p, p.locator('.adm-card', { hasText: /^(Nacalculatie|Post-calcul) · / }).first());
        },
        merk: /Brutowinst|Marge brute/,
        rondleiding: {
          nl: 'Na de werf zet de nacalculatie de werkelijke kosten tegenover wat u gefactureerd hebt: de loonkost, het materiaal, de aankopen, en wat er overblijft als marge.',
          fr: "Une fois le chantier terminé, le post-calcul confronte les coûts réels à ce que vous avez facturé : la main-d'œuvre, le matériel, les achats, et ce qui reste comme marge.",
          en: "After the job, the post-calculation compares the actual costs with what you invoiced: labour, materials, purchases, and what is left as margin.",
        } },

      // 8 · Elke ochtend
      { naam: 'dashboard', kop: { nl: 'Elke ochtend', fr: 'Chaque matin', en: "Every morning" },
        doe: async (p) => {
          await p.goto(`${BASIS}/dashboard`); await p.waitForLoadState('networkidle');
          await p.waitForTimeout(1500);
          await beweegNaar(p, p.getByText(/^(Vraagt aandacht|Demande attention)/).first());
        },
        merk: /Vraagt aandacht|Demande attention/,
        rondleiding: {
          nl: 'En elke ochtend toont het dashboard wat er vandaag ligt en hoe het gaat: vier kerncijfers, en de werven die aandacht vragen.',
          fr: "Et chaque matin, le tableau de bord montre ce qui attend aujourd'hui et comment cela évolue : quatre chiffres clés, et les chantiers qui demandent votre attention.",
          en: "And every morning, the dashboard shows what's on today and how things are going: four key figures, and the jobs that need your attention.",
        } },

      // 9 · Slot
      { naam: 'slot', kop: { nl: 'Slot', fr: 'Fin', en: "Closing" },
        doe: async (p) => { await toonKaart(p, 'slot'); },
        merk: /nimble-erp\.eu/,
        rondleiding: {
          nl: 'Eén simpel platform voor uw hele zaak. Wilt u zien hoe dit voor uw bedrijf werkt? Plan een gesprek van twintig minuten.',
          fr: 'Une plateforme simple pour toute votre activité. Vous voulez voir comment cela fonctionnerait pour votre entreprise ? Prenons vingt minutes pour en parler.',
          en: "One simple platform for your whole business. Want to see how this works for your company? Book a twenty-minute call.",
        } },
    ],
  }],
];
