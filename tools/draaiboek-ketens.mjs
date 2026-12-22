// ── DRIE NIEUWE HANDLEIDINGFILMS (voorstel van 22/12/2026, nacht) ─────────────────────────────────────────────────────────────
//
// Service en onderhoud · uren en afwezigheden · uw verkoop opvolgen. Ze zijn een VOORSTEL: opgenomen met de Mac-stem als
// voorproef, nog niet ingesproken met de huisstem en nog niet gepubliceerd. Dat beslist Dominique per film.
// Bij publicatie: de rij in docs/videos.md en de pagina, en de bodem --min-paginas in deploy.yml met 2 omhoog per film.
//
// Er wordt NIETS bewaard: elke scène opent, wijst aan of wisselt van tabblad.
// ⚠️ Merktekens zonder datum: demo wordt bij elke opbouw opnieuw gedateerd, nummers en namen blijven.
// ⚠️ Wat een functie nodig heeft die standaard UIT staat, zegt de zin zelf ("Zet u … aan").

import { BASIS } from './aansturing.mjs';
import { beweegNaar, klik, tabblad } from '/Users/dominique/projects/adm-appkit/tools/schermmachinerie/browser.mjs';
import { openRij } from './filmhulp.mjs';

const open = async (p, pad) => { await p.goto(`${BASIS}${pad}`); await p.waitForLoadState('networkidle'); };
const rijMet = async (p, tekst) => {
  const rij = p.locator('.dxbl-grid-table tbody tr:visible', { hasText: tekst }).first();
  await rij.waitFor({ state: 'visible', timeout: 15000 });
  await beweegNaar(p, rij);
};
const knop = (p, patroon) => p.locator('main').getByRole('button', { name: patroon }).locator('visible=true').first();
// Een blok in beeld schuiven, zoals een gebruiker scrolt, en er dan naar wijzen.
const toonBlok = async (p, plek) => {
  await plek.waitFor({ state: 'attached', timeout: 15000 });
  await plek.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'smooth' }));
  await p.waitForTimeout(1300);
  await beweegNaar(p, plek);
};

export const KETENFILMS = [
  ['service-en-onderhoud', {
    pagina: 'work/service-requests',
    titel: {
      nl: 'Service en onderhoud — van een storing tot het volgende bezoek in Nimble',
      fr: 'Service et entretien — de la panne à la prochaine visite dans Nimble',
    },
    omschrijving: {
      nl: 'Een klant meldt een storing: u noteert het serviceverzoek, ziet meteen of het toestel onder garantie is, en maakt er een '
        + 'werkorder van. De installatie bewaart haar geschiedenis en krijgt een QR-sticker. En bij een onderhoudscontract zet '
        + 'Nimble elk bezoek op tijd klaar.',
      fr: 'Un client signale une panne : vous notez la demande d’intervention, voyez aussitôt si l’appareil est sous garantie, et en '
        + 'faites un ordre de travail. L’installation garde son historique et reçoit un autocollant QR. Et avec un contrat '
        + 'd’entretien, Nimble prépare chaque visite à temps.',
    },
    uitvoeringen: { handleiding: { stem: true } },
    scenes: [
      { naam: 'verzoeken', kop: { nl: 'Alle serviceverzoeken', fr: 'Toutes les demandes' },
        doe: async (p) => { await open(p, '/werk/serviceverzoeken'); await rijMet(p, 'SV-2026-0001'); },
        merk: /SV-2026-0001/,
        nl: 'Belt een klant met een storing, dan noteert u een serviceverzoek. De lijst toont wat nog openstaat, met de dringende verzoeken bovenaan.',
        fr: "Un client appelle pour une panne ? Vous notez une demande d'intervention. La liste montre ce qui est encore ouvert, les demandes urgentes en haut." },

      { naam: 'verzoek', kop: { nl: 'Een serviceverzoek', fr: 'Une demande d’intervention' },
        doe: async (p) => {
          await openRij(p, 'SV-2026-0001');
          await beweegNaar(p, p.getByText(/onder garantie|sous garantie/).first());
        },
        merk: /P2026-006 — Onderhoudscontract/,
        nl: 'Op de fiche staat wat de klant meldt, en over welk toestel het gaat. Bovenaan ziet u meteen of het nog onder garantie is, en of er een onderhoudscontract loopt.',
        fr: "La fiche indique ce que le client signale, et de quel appareil il s'agit. En haut, vous voyez aussitôt s'il est encore sous garantie, et si un contrat d'entretien est en cours." },

      { naam: 'werkorder', kop: { nl: 'Naar een werkorder', fr: 'Vers un ordre de travail' },
        doe: async (p) => { await beweegNaar(p, knop(p, /^(Werkorder maken|Créer un ordre de travail)$/)); },
        merk: /SV-2026-0001/,
        nl: 'Moet er iemand langsgaan, dan maakt u er een werkorder van. Is er geen bezoek nodig, dan sluit u het verzoek af met de reden. Zo blijft geen enkele melding liggen.',
        fr: "Si quelqu'un doit passer, vous en faites un ordre de travail. Si aucune visite n'est nécessaire, vous clôturez la demande avec le motif. Ainsi, aucun signalement ne reste en plan." },

      { naam: 'installatie', kop: { nl: 'De installatie', fr: 'L’installation' },
        doe: async (p) => {
          await klik(p, p.getByText(/^(Installatie openen|Ouvrir l'installation)$/).first());
          await p.getByText(/DK-300511/).first().waitFor({ state: 'visible', timeout: 15000 });
          await p.waitForTimeout(900);
        },
        merk: /DK-300511/,
        nl: 'Elk toestel dat bij een klant staat, heeft een eigen fiche: het merk, het model, het serienummer, waar het staat, en tot wanneer de garantie loopt.',
        fr: "Chaque appareil installé chez un client a sa propre fiche : la marque, le modèle, le numéro de série, l'emplacement, et la date de fin de garantie." },

      { naam: 'geschiedenis', kop: { nl: 'De geschiedenis van een toestel', fr: 'L’historique d’un appareil' },
        doe: async (p) => { await klik(p, tabblad(p, /^\s*(Geschiedenis|Historique)/)); await p.waitForTimeout(1200);
          await beweegNaar(p, p.locator('main').getByText('SV-2026-0001').first()); },
        merk: /SV-2026-0001/,
        nl: 'Onder Geschiedenis komt alles samen wat er met dat toestel gebeurde: de controles, de lopende verzoeken, de bezoeken en de herstellingen.',
        fr: "Sous Historique se retrouve tout ce qui concerne cet appareil : les contrôles, les demandes en cours, les visites et les réparations." },

      { naam: 'sticker', kop: { nl: 'Een QR-sticker op het toestel', fr: 'Un autocollant QR sur l’appareil' },
        doe: async (p) => { await beweegNaar(p, knop(p, /^(Etiket afdrukken|Imprimer l'étiquette)$/)); },
        merk: /DK-300511/,
        nl: 'Met Etiket afdrukken krijgt het toestel een QR-sticker. Uw technieker scant hem met de app van Nimble, en staat meteen op de juiste fiche.',
        fr: "Avec Imprimer l'étiquette, l'appareil reçoit un autocollant QR. Votre technicien le scanne avec l'application Nimble et arrive directement sur la bonne fiche." },

      { naam: 'onderhoud', kop: { nl: 'Het onderhoud dat eraan komt', fr: 'Les entretiens à venir' },
        doe: async (p) => { await open(p, '/werk/onderhoud'); await rijMet(p, 'Jaarlijks onderhoud gastoestellen'); },
        merk: /Jaarlijks onderhoud gastoestellen/,
        nl: 'Bij Onderhoud staan de bezoeken van al uw onderhoudscontracten, het vroegste bovenaan. Nimble zet elk bezoek op tijd klaar als werkorder. U hoeft het enkel nog in te plannen.',
        fr: "Sous Entretien figurent les visites de tous vos contrats, la plus proche en haut. Nimble prépare chaque visite à temps sous la forme d'un ordre de travail. Il ne vous reste qu'à la planifier." },

      { naam: 'contract', kop: { nl: 'Het contract en de bezoeken', fr: 'Le contrat et les visites' },
        doe: async (p) => {
          await openRij(p, 'Controle warmtepomp bibliotheek');
          await klik(p, tabblad(p, /^\s*(Onderhoud|Entretien)/));
          await p.waitForTimeout(1500);
          await rijMet(p, 'Controle warmtepomp bibliotheek');
        },
        merk: /Controle warmtepomp bibliotheek/,
        nl: 'Het contract zelf staat op het project: de looptijd, de prijs, de toestellen, en hoe vaak u langsgaat. Zo mist u geen onderhoud meer, en uw klant ook niet.',
        fr: "Le contrat lui-même figure sur le projet : la durée, le prix, les appareils, et la fréquence des visites. Ainsi, plus aucun entretien ne vous échappe, ni à votre client." },
    ],
  }],

  ['uren-en-afwezigheden', {
    pagina: 'work/timesheet',
    titel: {
      nl: 'Uren, afwezigheden en onkosten — uw medewerkers opvolgen in Nimble',
      fr: 'Heures, absences et dépenses — suivre vos collaborateurs dans Nimble',
    },
    omschrijving: {
      nl: 'De urenstaat telt de uren van alle werkbonnen per medewerker, en een verantwoordelijke keurt ze goed. Afwezigheden staan op '
        + 'één plek en verschijnen op het planbord. En onkosten van medewerkers volgt u op tot ze terugbetaald zijn.',
      fr: 'Le relevé des heures additionne les heures de tous les bons de travail par collaborateur, et un responsable les approuve. '
        + 'Les absences sont réunies au même endroit et apparaissent sur le planning. Et vous suivez les dépenses des '
        + 'collaborateurs jusqu’à leur remboursement.',
    },
    uitvoeringen: { handleiding: { stem: true } },
    scenes: [
      { naam: 'urenstaat', kop: { nl: 'De urenstaat', fr: 'Le relevé des heures' },
        doe: async (p) => { await open(p, '/werk/urenstaat'); await beweegNaar(p, p.locator('main').getByText('Dieter Cools').first()); },
        merk: /Dieter Cools/,
        nl: 'De urenstaat telt de uren van al uw werkbonnen samen, per medewerker, voor de periode die u kiest. Niemand hoeft zijn uren twee keer in te vullen.',
        fr: "Le relevé des heures additionne les heures de tous vos bons de travail, par collaborateur, pour la période que vous choisissez. Personne ne doit encoder ses heures deux fois." },

      { naam: 'lijst', kop: { nl: 'Elke regel apart', fr: 'Chaque ligne en détail' },
        doe: async (p) => {
          await rijMet(p, 'WO-2026-002');
          await p.waitForTimeout(700);
          await beweegNaar(p, p.getByText(/^(Exporteren|Exporter)$/).first());
        },
        merk: /WO-2026-002/,
        nl: 'Daaronder staat elke regel apart: de dag, de werkorder, het project en het aantal uren. Met Exporteren neemt u de lijst mee naar Excel, bijvoorbeeld voor de loonverwerking.',
        fr: "En dessous figure chaque ligne : le jour, l'ordre de travail, le projet et le nombre d'heures. Avec Exporter, vous emportez la liste dans Excel, par exemple pour la paie." },

      { naam: 'goedkeuren', kop: { nl: 'Uren goedkeuren', fr: 'Approuver les heures' },
        doe: async (p) => { await beweegNaar(p, knop(p, /^(Goedkeuren|Approuver)$/)); },
        merk: /Dieter Cools/,
        nl: 'Zet u de functie Uren goedkeuren aan, dan keurt een verantwoordelijke de uren eerst goed. Goedgekeurde uren liggen vast, tot iemand de goedkeuring intrekt.',
        fr: "Si vous activez la fonction Approbation des heures, un responsable approuve d'abord les heures. Les heures approuvées sont figées, jusqu'à ce que quelqu'un retire l'approbation." },

      { naam: 'afwezigheden', kop: { nl: 'Afwezigheden', fr: 'Les absences' },
        doe: async (p) => { await open(p, '/werk/afwezigheden'); await rijMet(p, 'Yves Maertens'); },
        merk: /Yves Maertens/,
        nl: 'Bij Afwezigheden noteert u wie er wanneer niet is: verlof, ziekte, opleiding of recuperatie. Nimble telt enkel de werkdagen, zonder weekends en feestdagen.',
        fr: "Sous Absences, vous notez qui n'est pas là, et quand : congé, maladie, formation ou récupération. Nimble ne compte que les jours ouvrables, sans les week-ends ni les jours fériés." },

      { naam: 'jaaroverzicht', kop: { nl: 'Het jaaroverzicht', fr: 'L’aperçu annuel' },
        doe: async (p) => { await klik(p, p.locator('main').getByText(/^(Jaaroverzicht|Aperçu annuel)$/).first()); await p.waitForTimeout(1200); await rijMet(p, 'Yves Maertens'); },
        merk: /Yves Maertens/,
        nl: 'Het jaaroverzicht toont per medewerker hoeveel dagen hij al opnam, per soort. Handig als iemand vraagt of hij nog verlof kan nemen.',
        fr: "L'aperçu annuel montre, par collaborateur, combien de jours il a déjà pris, par type. Pratique quand quelqu'un demande s'il peut encore prendre congé." },

      { naam: 'planbord', kop: { nl: 'Op het planbord', fr: 'Sur le planning' },
        doe: async (p) => { await open(p, '/werk/planning'); await beweegNaar(p, p.locator('main').getByText(/Sam Rombouts · /).first()); },
        merk: /Sam Rombouts · /,
        nl: 'Wie afwezig is, staat ook op het planbord, bij zijn ploeg. Zo plant u geen werk in met iemand die er die dag niet is.',
        fr: "Un collaborateur absent apparaît aussi sur le planning, dans son équipe. Vous ne planifiez donc pas de travail avec quelqu'un qui n'est pas là ce jour-là." },

      { naam: 'onkosten', kop: { nl: 'Onkosten', fr: 'Les dépenses' },
        doe: async (p) => { await open(p, '/werk/onkosten'); await rijMet(p, 'Kris Van Damme'); },
        merk: /Kris Van Damme/,
        nl: 'En schiet een medewerker iets voor, zoals parking of brandstof, dan staat dat bij Onkosten. U ziet wat nog openstaat en wat al terugbetaald is. Hoort een onkost bij een project, dan telt ze mee in de kosten van dat project.',
        fr: "Et quand un collaborateur avance un montant, comme un parking ou du carburant, il figure sous Dépenses. Vous voyez ce qui est encore ouvert et ce qui est déjà remboursé. Une dépense liée à un projet compte dans les coûts de ce projet." },
    ],
  }],

  ['uw-verkoop-opvolgen', {
    pagina: 'sales/statistics',
    titel: {
      nl: 'Uw verkoop opvolgen — orderboek, verkopers en slaagpercentage in Nimble',
      fr: 'Suivre vos ventes — carnet de commandes, vendeurs et taux de réussite dans Nimble',
    },
    omschrijving: {
      nl: 'Hoeveel werk hebt u nog in portefeuille, wat verkoopt elke verkoper, waar komen uw goede leads vandaan, en welke offertes '
        + 'worden de komende maanden beslist? Een rondgang door het orderboek en de statistieken.',
      fr: 'Combien de travail vous reste-t-il en portefeuille, que vend chaque vendeur, d’où viennent vos bons leads, et quels devis '
        + 'seront décidés dans les mois à venir ? Un tour du carnet de commandes et des statistiques.',
    },
    uitvoeringen: { handleiding: { stem: true } },
    scenes: [
      { naam: 'orderboek', kop: { nl: 'Het orderboek', fr: 'Le carnet de commandes' },
        doe: async (p) => { await open(p, '/verkoop/orderboek'); await rijMet(p, 'P2026-011'); },
        merk: /P2026-011/,
        nl: 'Het orderboek is het werk dat uw klanten aanvaard hebben en dat u nog moet factureren. U ziet het bedrag van vandaag, hoe het evolueert, en welke projecten erin zitten.',
        fr: "Le carnet de commandes est le travail accepté par vos clients qu'il vous reste à facturer. Vous voyez le montant du jour, son évolution, et les projets qui le composent." },

      { naam: 'verkopers', kop: { nl: 'Per verkoper', fr: 'Par vendeur' },
        doe: async (p) => { await open(p, '/verkoop/statistieken'); await klik(p, knop(p, /^(Verkopers|Vendeurs)$/)); await p.waitForTimeout(1200); await rijMet(p, 'Sofie Maes'); },
        merk: /Sofie Maes/,
        nl: 'Bij Statistieken toont Verkopers per verkoper hoeveel offertes hij maakte, hoeveel er aanvaard zijn, en welke marge het werk echt opleverde.',
        fr: "Dans les statistiques, Vendeurs montre par vendeur combien de devis il a faits, combien ont été acceptés, et quelle marge le travail a réellement rapportée." },

      { naam: 'conversie', kop: { nl: 'Waar uw klanten vandaan komen', fr: 'D’où viennent vos clients' },
        doe: async (p) => { await klik(p, knop(p, /^(Conversie|Conversion)$/)); await p.waitForTimeout(1200); await rijMet(p, /Via architect/); },
        merk: /Via architect/,
        nl: 'Conversie vergelijkt uw leadbronnen: wat brengt uw website op, en wat komt via een architect? Rechts staat waarom u leads en offertes verliest.',
        fr: "Conversion compare vos sources de leads : que rapporte votre site web, et qu'est-ce qui vient par un architecte ? À droite figurent les raisons pour lesquelles vous perdez des leads et des devis." },

      { naam: 'verkoopoverzicht', kop: { nl: 'Het verkoopoverzicht', fr: 'L’aperçu des ventes' },
        doe: async (p) => { await klik(p, knop(p, /^(Verkoopoverzicht|Aperçu des ventes)$/)); await p.waitForTimeout(1500);
          await beweegNaar(p, p.locator('main').getByText(/^(Slaagpercentage|Taux de réussite)/).first()); },
        merk: /3 (van|sur) 5/,
        nl: 'Met de functie Verkoopoverzicht per verkoper ziet u in één oogopslag wat er verkocht is, welk deel van de besliste offertes u binnenhaalde, en wat er nog loopt. Voor iedereen samen, of voor één verkoper.',
        fr: "Avec la fonction Aperçu des ventes par vendeur, vous voyez d'un coup d'œil ce qui est vendu, quelle part des devis décidés vous avez remportée, et ce qui est encore en cours. Pour toute l'équipe, ou pour un seul vendeur." },

      { naam: 'per-maand', kop: { nl: 'Maand per maand', fr: 'Mois par mois' },
        doe: async (p) => { await toonBlok(p, p.locator('.dxbl-grid-table tbody tr', { hasText: /33,3\s?%/ }).first()); },
        merk: /33,3\s?%/,
        nl: 'De tabel per maand zet de verkoop en het slaagpercentage naast elkaar. Rechts staat hoeveel offertes de klanten in die maand zouden beslissen, ook voor de komende maanden.',
        fr: "Le tableau par mois met côte à côte les ventes et le taux de réussite. À droite figure le nombre de devis que les clients devraient décider ce mois-là, y compris pour les mois à venir." },

      { naam: 'beslissingen', kop: { nl: 'Verwachte beslissingen', fr: 'Les décisions attendues' },
        doe: async (p) => { await toonBlok(p, p.locator('main').getByText(/^(Voorbij|Dépassée)$/).first()); },
        merk: /Voorbij|Dépassée/,
        nl: 'Is een verwachte beslissing al voorbij, dan staat ze in het rood bovenaan. Dat is het moment om die klant te bellen. Zo stuurt u uw verkoop bij, in plaats van achteraf vast te stellen.',
        fr: "Si une décision attendue est déjà dépassée, elle figure en rouge, tout en haut. C'est le moment d'appeler ce client. Vous pilotez ainsi vos ventes, au lieu de constater après coup." },
    ],
  }],
];
