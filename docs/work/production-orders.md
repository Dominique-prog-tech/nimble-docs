# Productieopdrachten

Met een **productieopdracht** bestelt u bij uw eigen atelier wat het voor een project op maat moet maken: een badmeubel,
een trap, een kast. U zegt wat het atelier maakt, hoeveel stuks en tegen wanneer het klaar moet zijn. Nimble maakt er
meteen een werkorder voor de ploeg van het atelier van. Het atelier schrijft zijn uren en materiaal op gewone
werkbonnen, en op de opdracht ziet u wat ze kostte en wat ze opbracht.

!!! info "Een functie"
    Productieopdrachten staan pas in de zijbalk als de functie **Productieopdrachten** aan staat op
    [Functies](../administration/features.md). Ze staat standaard uit.

## Het scherm openen

Klik in de zijbalk onder **Werk** op **Productieopdrachten**.

![De lijst Productieopdrachten met drie opdrachten voor hetzelfde project: één in productie, één aangevraagd en één klaar, met het vinkje Ook klaar en geannuleerd aangezet](../images/productieopdrachten-lijst.png)

## De lijst

| Kolom | Wat ze toont |
|---|---|
| **Nummer** | Het nummer van de opdracht |
| **Status** | Waar de opdracht staat (zie hieronder) |
| **Wat maakt het atelier** | Wat er gemaakt wordt |
| **Aantal** | Hoeveel stuks |
| **Project** | Voor welk project |
| **Klaar tegen** | Tegen wanneer het klaar moet zijn. In het rood als die datum voorbij is en de opdracht nog open staat |
| **Ploeg** | De ploeg van de werkorder |
| **Werkorder** | De werkorder van de opdracht. Klik erop om ze te openen |

Wie het recht **Marges en kostprijzen bekijken** heeft, krijgt er nog vijf kolommen bij: **Uren**, **Kost**, **Waarde**, **Marge** en
**Marge %**. **Kost** blijft leeg zolang er niets op de werkbonnen staat.

Bovenaan staat het open werk, met de vroegste datum **Klaar tegen** eerst. Opdrachten die klaar of geannuleerd zijn,
ziet u met het vinkje **Ook klaar en geannuleerd in** een jaar. Met de pijltjes kiest u het jaar.

### De samenvatting van het jaar

Met datzelfde recht toont het info-icoon naast de titel wat het atelier dat jaar afsloot: hoeveel opdrachten, hoeveel
uren, de kost, de waarde en de marge. Een opdracht zonder offerteregel, zonder kost of die geannuleerd is, telt niet mee
voor de waarde en de marge. De zin zegt dan voor hoeveel opdrachten die cijfers gelden.

### De statussen

| Status | Wanneer |
|---|---|
| **Aangevraagd** | De opdracht is gemaakt, maar de werkorder staat nog niet op de planning |
| **Ingepland** | De werkorder heeft een dag op het planbord |
| **In productie** | Er staat een werkbon op de werkorder, of de werkorder staat op **Bezig** |
| **Klaar** | Iemand heeft de opdracht klaar gemeld |
| **Geannuleerd** | Iemand heeft de opdracht geannuleerd |

De eerste drie volgen de werkorder vanzelf. **Klaar** en **Geannuleerd** zet u zelf, met een knop op de fiche.

## Een nieuwe productieopdracht

Er zijn twee wegen.

### Vanuit de lijst

Klik op **Nieuwe productieopdracht**. In het venster vult u in:

| Veld | Wat u invult |
|---|---|
| **Project** | Voor welk project het atelier werkt. Verplicht |
| **Wat maakt het atelier** | Een korte omschrijving, bv. *Badmeubel eik 120 cm*. Verplicht |
| **Aantal** | Hoeveel stuks. Verplicht |
| **Klaar tegen** | Tegen wanneer het klaar moet zijn |
| **Ploeg** | De ploeg die het maakt. **Later kiezen** laat het open |

Nimble stelt de ploeg en de datum voor:

- de **ploeg** is de ploeg van het atelier op de [bedrijfsfiche](../settings/company-profile.md#productieopdrachten);
- **Klaar tegen** ligt een aantal werkdagen vóór de eerste geplande werfdag van het project. Onder het veld staat
  hoeveel werkdagen en welke werfstart. Heeft het project nog geen werfstart, dan vult u zelf een datum in.

Klik op **Nieuwe productieopdracht** onderaan het venster. De fiche van de opdracht opent, en de werkorder staat op het
planbord bij **Nog in te plannen**.

### Vanuit een aanvaarde offerte

Op een aanvaarde offerte met een project staat achter elke gewone regel een sleutel: **Bestellen bij het atelier**.
Klik erop, en het venster opent met het project, de omschrijving en het aantal van de regel al ingevuld.

Heeft het artikel van die regel een samenstelling, dan neemt de opdracht die mee als gepland materiaal: per stuk, maal
het aantal. Wijzigt u het aantal in het venster, dan volgt het geplande materiaal. Op de fiche past u het daarna aan.

Op de offerte staat daarna het nummer van de opdracht bij de regel. Klik erop om de opdracht te openen. Zolang die
opdracht niet geannuleerd is, staat er bij die regel geen sleutel meer.

Hoe de offerte zelf werkt, leest u bij [Offertes](../sales/quotes.md#bestellen-bij-het-atelier).

## De fiche

![De fiche van een klare productieopdracht voor een badmeubel, met de kaarten Opdracht, Gepland en verbruikt, Kost en marge en Werkorder](../images/productieopdracht-fiche.png)

Bovenaan staan het nummer, wat het atelier maakt en de status. Is de datum **Klaar tegen** voorbij terwijl de opdracht
nog open staat, dan staat er ook **Te laat**.

### Opdracht

Hier staan het project en, als de opdracht van een offerte komt, de offerte en de regel. Staat die regel intussen niet
meer op de offerte of is hij een optie geworden, dan zegt de fiche het erbij.

Daaronder past u aan wat het atelier maakt, de **Specificatie** (maten, afwerking, wat er op de tekening niet staat),
het **Aantal**, **Klaar tegen** en de **Verantwoordelijke**. **Aangevraagd op** is de dag waarop de opdracht gemaakt is.

### Gepland en verbruikt

Wat het atelier nodig heeft, naast wat de werkbonnen van de werkorder al verbruikten:

| Kolom | Wat ze toont |
|---|---|
| **Artikel** | Het materiaal of de dienst |
| **Gepland** | Hoeveel er nodig is. Dit getal past u aan |
| **Eenheid** | De eenheid van het artikel |
| **Verbruikt** | Hoeveel er op de werkbonnen staat |

Met **Artikel toevoegen** zet u er een artikel bij. Wat op een werkbon staat maar niet gepland was, krijgt **niet
gepland** achter zijn naam. Onder de tabel staat hoeveel uren er op de werkbonnen gewerkt zijn.

### Kost en marge

Deze kaart ziet enkel wie het recht **Marges en kostprijzen bekijken** heeft.

- **Totale kost**: de uren en het materiaal van de werkbonnen, met de uurkost van de medewerker en de aankoopprijs
  van vandaag, zonder btw.
- **Verkoopwaarde**: de waarde van de offerteregel.
- **Marge**: de verkoopwaarde min de kost. Ze verschijnt pas wanneer de opdracht klaar is. Tot dan staat er maar een
  deel van de kost tegenover de volle waarde.

Onder de cijfers staat een melding als er iets ontbreekt:

- geen offerteregel: geen verkoopwaarde, dus ook geen marge;
- nog niets op de werkbonnen: nog geen kost;
- uren zonder uurkost, stuks zonder aankoopprijs of uren op een werkbon zonder medewerker: de kost staat te laag. Vul
  de uurkost in op de fiche van de medewerker, of de aankoopprijs op de artikelfiche.

### Werkorder

De werkorder van de opdracht, met haar status, de ploeg, de geplande dag (of *nog in te plannen*) en het aantal
werkbonnen. Klik op het nummer om ze te openen.

Het atelier plant de werkorder op het [planbord](planning.md) en schrijft uren en materiaal op
[werkbonnen](work-sheets.md), zoals bij elke andere werkorder. Die kost komt op het project. Op de werkorder staat voor
welke productieopdracht ze gemaakt is. Het project van zo'n werkorder ligt vast.

## Klaar melden

Is het stuk gemaakt, klik dan bovenaan op **Klaar melden**. De opdracht krijgt de status **Klaar** met de datum, en de
werkorder gaat op **Afgewerkt**.

## Een opdracht annuleren

Klik op **Opdracht annuleren** en vul een **Reden** in.

- Wat al op werkbonnen staat, blijft kost op het project: het is gemaakt. Er staat geen opbrengst tegenover.
- Een werkorder zonder werkbon gaat naar de prullenbak, zodat ze niet meer op het planbord staat.

Een geannuleerde opdracht laat de sleutel op de offerteregel terugkomen: u kunt dezelfde regel opnieuw bij het atelier
bestellen.

## Heropenen

Een opdracht die klaar of geannuleerd is, past u niet meer aan. Klik op **Heropenen** om ze weer open te zetten. De
werkorder gaat mee terug: met werkbonnen op **Bezig**, anders op **Nog te starten**. Een werkorder die bij het annuleren naar de
prullenbak ging, komt terug.

!!! note "Eerst bewaren"
    **Klaar melden**, **Opdracht annuleren** en **Heropenen** werken pas als uw wijzigingen bewaard zijn.

## Een opdracht verwijderen

Zolang er geen werkbon op de werkorder staat, kunt u een opdracht met **Verwijderen** naar de prullenbak sturen. Staat er
al werk op, annuleer de opdracht dan.

## Op andere schermen

- **Project, tabblad Materiaal**: hoeveel productieopdrachten het project heeft en hoeveel er klaar zijn.
- **Project, blok Nacalculatie** en het **projectdossier**: welk deel van de kost uit eigen productie komt, en hoeveel uren.
- **[Factureren in regie](projects.md#factureren-in-regie)**: de uren op de werkorder van een productieopdracht staan er met
  **Eigen productie** bij en zijn niet aangevinkt. Het stuk heeft meestal al een prijs op de offerte.
- **[Planbord](planning.md)**: start de werf binnenkort terwijl een opdracht nog open staat, dan krijgt ze het
  signaal **Materiaal: niet alles binnen**: het stuk staat nog in het atelier. Het werk van het atelier telt niet als de start van de werf.

## Veelgemaakte fouten

!!! warning "Geen datum Klaar tegen"
    Een opdracht zonder **Klaar tegen** wordt nooit **Te laat**, en staat in de lijst onder de opdrachten met een datum.
    Geef het project een werfstart, dan stelt Nimble de datum zelf voor.

!!! warning "De kost staat te laag"
    De kost komt uit de werkbonnen. Ontbreekt de uurkost van een medewerker of de aankoopprijs van een artikel, dan telt
    dat stuk voor nul. De kaart **Kost en marge** zegt wat er ontbreekt.

## Zie ook

- [Werkorders](work-orders.md): de werkorder van het atelier
- [Werkbonnen](work-sheets.md): uren en materiaal schrijven
- [Planning](planning.md): de werkorder inplannen
- [Offertes](../sales/quotes.md#bestellen-bij-het-atelier): bestellen vanaf een offerteregel
- [Bedrijfsgegevens](../settings/company-profile.md#productieopdrachten): de ploeg van het atelier en de werkdagen
- [Functies](../administration/features.md): de functie aanzetten
