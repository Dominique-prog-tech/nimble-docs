# Taken

Op het scherm **Taken** staat alles wat nog moet gebeuren, uit het hele pakket samen: taken bij een lead,
bij een klant, bij een project, bij een werkorder, en losse taken. Het is de plek om 's morgens te beginnen.

## Het scherm openen

Klik in de zijbalk op **CRM → Taken**.

![Het takenscherm met de filterbalk, de afvinkkolom en de kolom Hangt aan.](../images/taken-scherm.png)

## De lijst

| Kolom | Betekenis |
|---|---|
| **Afvinken** | Het vinkje om de taak af te werken — zie hieronder |
| **Titel** | Wat er moet gebeuren |
| **Hangt aan** | Waar de taak bij hoort, met het soort ervoor: *Lead — …*, *Relatie — …*, *Werkorder — …*. Een taak die nergens aan hangt, toont *Losse taak* |
| **Start** | Wanneer u eraan begint |
| **Vervaldag** | Wanneer het klaar moet zijn. Is die dag voorbij en staat de taak nog open, dan staat de datum in het rood |
| **Status** | Open, Bezig, Afgewerkt of Geannuleerd |
| **Prioriteit** | Laag, Normaal, Hoog of Dringend |
| **Verantwoordelijke** | Wie de taak opvolgt |

De lijst staat op vervaldag: wat over tijd is bovenaan, wat geen vervaldag heeft onderaan. De punten van de
werfvoorbereiding staan daar tussen, op hun eigen datum.

## De lijst filteren

Bovenaan staan twee filters en een teller.

![Het statusfilter van het takenscherm opengeklapt, met de drie keuzes Alle statussen, Enkel openstaand en Ook afgewerkt; ernaast het filter Iedereen en de teller.](../images/taken-filter-status.png)

- **Enkel openstaand** — de standaard. Afgewerkte taken blijven buiten beeld.
    - **Ook afgewerkt** toont ze er weer bij.
    - **Alle statussen** laat het onderscheid helemaal los.
- **Iedereen** — of één verantwoordelijke. Zo ziet u enkel wat bij u ligt.
- De **teller** ernaast zegt hoeveel taken u ziet. Zijn er meer dan duizend, dan leest u
  bijvoorbeeld *"1.000 van 2.912"* — u ziet dan de eerste duizend.

!!! info "Ziet u minder dan verwacht?"
    Kijk naar de twee filters. Een taak zonder verantwoordelijke valt weg zodra u op één persoon filtert,
    en een afgewerkte taak valt weg onder **Enkel openstaand**.

## Een taak afwerken

Klik het vinkje in de eerste kolom, **Afvinken**. De taak is meteen afgewerkt. Het vinkje is enkel aanklikbaar
als u taken mag wijzigen.

Staat de lijst op **Enkel openstaand**, dan verdwijnt ze uit beeld. Was u te snel, zet het filter dan op
**Ook afgewerkt** en klik het vinkje opnieuw — de taak staat weer open.

## Een taak openen of aanmaken

**Dubbelklik** op een taak om ze te openen. Er opent een venster **Taak bewerken** met deze velden:

![Het venster Taak bewerken voor de taak Plan opvragen bij de architect: Titel, Omschrijving, Start, Vervaldag, Status Open, Prioriteit Hoog, Verantwoordelijke Pieter Janssens, en Hangt aan Relatie — Vandersteen Bouwprojecten BV; onderaan Bewaren, Annuleren en rechts Verwijderen.](../images/taak-bewerken.png)

| Veld | Opmerking |
|---|---|
| **Titel** | Wat er moet gebeuren. Verplicht |
| **Omschrijving** | Vrije tekst met de details |
| **Start** en **Vervaldag** | Wanneer u eraan begint en wanneer het klaar moet zijn |
| **Status** | Open, Bezig, Afgewerkt of Geannuleerd |
| **Prioriteit** | Laag, Normaal, Hoog of Dringend |
| **Verantwoordelijke** | Wie de taak opvolgt. Kies **Niemand** om ze vrij te laten |

Onder de velden ziet u **Hangt aan**: waar de taak bij hoort. Dat is alleen ter informatie — waar een taak
aan hangt, wijzigt u hier niet.

Onderaan staan **Bewaren** en **Annuleren**, en helemaal rechts **Verwijderen**. Verwijderen vraagt eerst
*Deze taak verwijderen?* — de taak verdwijnt dan uit dit overzicht én van de fiche waar ze aan hangt.

Met **Nieuwe taak** maakt u er een aan die aan niets hangt: een losse taak.

Taken aanmaken, afvinken, bewaren en verwijderen kan enkel als u taken mag wijzigen. Zonder dat recht ziet u
de lijst zonder knop **Nieuwe taak**, en opent een dubbelklik het venster **Taak** om te lezen, met enkel **Sluiten**.

!!! tip "Hangt de taak bij een dossier? Maak ze daar aan"
    Een taak die u vanuit het **Journaal** van een lead, klant of project aanmaakt, hangt meteen aan het
    juiste dossier. Ze verschijnt daarna gewoon in dit overzicht, met de verwijzing in de kolom
    **Hangt aan**.

!!! info "Het venster op de fiche gebruikt andere woorden"
    Maakt u een taak aan onder **Journaal** › **Taken** van een fiche, dan heten de velden **Onderwerp**,
    **Toegewezen aan**, **Vanaf**, **Tot** en **Tekst**, en is er ook een **Herinnering**. Zie
    [Werken met een fiche](../fiches.md#het-tabblad-taken).

## Taken die vanzelf verschijnen

Sommige taken maakt Nimble zelf aan.

| Waar het vandaan komt | Wanneer |
|---|---|
| Een lead met een verlopen **volgende actie** | Elke ochtend, zolang de lead niet beweegt |
| Een lead op **In de wacht** waarvan de heractivatiedatum bereikt is | De ochtend na die datum |
| Een lead waar **al een tijd niets** mee gebeurde | Elke ochtend |
| Een aanvraag via uw **website** | Zodra ze binnenkomt |

Zie [Leads](leads.md) voor de details.

## Punten van de werfvoorbereiding

Bent u op een project de **Verantwoordelijke** van een punt op het tabblad
[Voorbereiding](../work/projects.md#tabblad-voorbereiding), dan staat dat punt ook in deze lijst. Bij **Hangt aan**
leest u *Voorbereiding* met het project, de datum **Tegen** staat bij **Vervaldag**, en bij **Prioriteit** staat
*Verplicht* als het punt nodig is voor een startklare werf.

- Met het vinkje vinkt u het punt af, zoals op het project zelf.
- Dubbelklik op het punt om het project te openen op het tabblad **Voorbereiding**.
- Een punt zonder verantwoordelijke staat hier niet. Alle open punten samen ziet u op
  [Openstaande punten](../work/open-points.md).

!!! info "Nooit twee keer dezelfde herinnering"
    Staat zo'n taak al open, dan komt er geen tweede bij. Werkt u ze af en blijft de lead daarna opnieuw
    liggen, dan volgt er wél een nieuwe.

## Het getal bij Taken in de zijbalk

Bij **Taken** in de zijbalk staat een getal: zoveel van uw open taken vervallen vandaag of zijn al vervallen, of
hebben vandaag of eerder een herinnering. Ook uw open punten van de werfvoorbereiding met een datum **Tegen**
vandaag of eerder tellen mee. Enkel wat aan u toegewezen is, telt mee. Werkt u een taak of een punt af, dan zakt het
getal meteen.

## Het belletje bovenaan

Staat er een **herinnering** op een taak en is dat moment voorbij, dan verschijnt er een teller bij het
belletje rechtsboven. Klikken brengt u naar dit scherm.

!!! info "De herinnering zet u op de fiche, niet hier"
    Het veld **Herinnering** staat onder **Journaal** › **Taken** — op de fiche van de lead,
    de klant of het project. Op dit overzicht kunt u het niet instellen. Een bestaande herinnering blijft
    wel gewoon staan als u de taak hier bewerkt.


## Een mail bij een nieuwe taak

Staat het aan op de [Bedrijfsfiche](../settings/company-profile.md#mail-bij-het-toewijzen-van-een-taak), dan krijgt wie een
taak toegewezen krijgt een mail met een link naar dit scherm — ook bij een taak die Nimble zelf aanmaakt. Een taak die u
zichzelf geeft, stuurt geen mail. Standaard staat het uit.

## De lijst meenemen

Rechtsboven staat **Exporteren**: de lijst gaat naar Excel of CSV, met de filters die op dat moment
aanstaan. Daarnaast staat een **zoekvak** dat over alle kolommen zoekt.

## Veelgemaakte fouten

!!! warning
    - **Denken dat er geen taken zijn** terwijl er op één verantwoordelijke gefilterd staat. Zet het filter
      op **Iedereen**, zeker in een dossier dat pas is overgezet — daar heeft nog niemand een taak toegewezen.
    - **Een afgewerkte taak kwijt zijn** — zet het statusfilter op **Ook afgewerkt**.
    - **Eén keer klikken en denken dat de taak opent.** Een taak opent met een **dubbelklik**; één klik
      selecteert enkel de rij.

## Zie ook

- [Leads](leads.md) — waar de automatische opvolgtaken vandaan komen
- [Relaties](../relations.md) — taken op een klantenfiche
- [Notities](../notities.md) — wat u zelf noteert bij een record
- [Wanneer uw account beperkt is](../getting-started/account-restricted.md) — wanneer een taak bewaren niet kan
