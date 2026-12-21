# Werkbonnen

Een werkbon is **één werkdag op één werkorder**: wie er stond, hoeveel uur, wat er verbruikt is en hoe de
dag geëindigd is. Alles wat later gebeurt — nacalculatie, meerwerk factureren, productiviteit — leest van
dit blad.

## Het scherm openen

Klik in de zijbalk op **Werk → Werkbonnen**. U komt er ook via de knop **Werkbon toevoegen** op een
werkorder; de bon hangt dan meteen aan die werkorder.

Staat er nog geen enkele werkorder, dan vraagt het scherm u eerst een werkorder te maken: een werkbon hoort
altijd bij een werkorder.

## De lijst

![De lijst Werkbonnen met de kolommen Datum, Werkorder, Project, Klant, Medewerkers, Uren, Einde van de dag, Meerwerk en Omschrijving; rechts de dichtgeklapte lade Journaal.](../images/werkbonnen-lijst.png)

| Kolom | Wat het is |
|---|---|
| **Datum** | De werkdag |
| **Werkorder** | De opdracht waar deze dag onder valt |
| **Project** | Het project van die werkorder, met nummer en naam |
| **Klant** | De klant van het project |
| **Medewerkers** | Wie er die dag uren schreef, alfabetisch. Staan er geen uren op de werkbon, dan de monteur die hem liet tekenen |
| **Uren** | Het totaal van alle medewerkers op die dag |
| **Einde van de dag** | Op schema · Achterstand · Onderbroken · Afgewerkt |
| **Meerwerk** | Toont **ja** wanneer de ploeg extra werk vastgesteld heeft |
| **Omschrijving** | Het dagrapport in het kort |

- **Nieuwe werkbon** opent een lege fiche.
- De drie knoppen naast Zoeken zijn de filter, de kolomkiezer en **Exporteren**.

Rechts zit de lade **Journaal**, bij de werkbon waarop uw cursor staat: taken, notities, bijlagen, mails
en logboek zonder de fiche te openen.

### Lopende klokken

Start een ploeg in de mobiele app de klok, dan staat er boven de lijst een kaart **Lopende klokken**. Loopt
er geen klok, dan is de kaart er niet.

Per klok ziet u:

- de werf en de werkorder;
- **Werk** of **Verplaatsing**, sinds wanneer en hoelang al, bijvoorbeeld *Werk sinds 08:30 (2 u 10 min)*;
- wie de klok startte, voor hoeveel personen, en hun namen.

Een klok die sinds een vorige dag loopt of langer dan 16 uur, draagt **Vergeten?** en staat bovenaan. Die
klok blokkeert het tekenen van de werkbon van die dag. Mag u werkbonnen bewerken, dan sluit u ze af met
**Afsluiten…**: zie [Een vergeten klok afsluiten](#een-vergeten-klok-afsluiten).

## De fiche

U opent een fiche door te dubbelklikken op een rij.

![De fiche van een werkbon: bovenaan de balk Belangrijke klantafspraken van het project, daaronder het werkordernummer met de datum en een link naar het project, daaronder de blokken De werkdag, Uren per medewerker, Onkosten, Voortgang en meerwerk en Verbruikt materiaal.](../images/werkbon-fiche.png)

Bovenaan staat het werkordernummer met de datum, en daaronder een link naar het **project** waar die
werkorder onder valt. Links staan de tabbladen **De werkdag** en **Installaties**, rechts **Taken**, **Notities**, **Bijlagen**,
**Mails** en **Logboek**.

Onderaan staat de knoppenbalk: **Bewaren**, **Afdrukvoorbeeld**, **Annuleren** en, apart rechts,
**Verwijderen**. Mag u de werkbon niet wijzigen, dan staat er onderaan geen knop: u gaat terug met **Naar de
lijst** bovenaan.

### De klok van de ploeg

Loopt er een klok op deze werkorder voor deze dag, dan staat er bovenaan de fiche een band: werk of
verplaatsing sinds wanneer, wie de klok startte en voor wie. Stopt de ploeg de klok, dan komen de uren —
afgerond op het kwartier — op deze werkbon. Tekenen kan pas na stop.

#### Een vergeten klok afsluiten

Een klok die sinds een vorige dag loopt of langer dan 16 uur, draagt **Vergeten?**. U sluit ze af op de band
of in de kaart **Lopende klokken** van de lijst:

1. Klik **Afsluiten…**.
2. Vul het **Einduur** in: wanneer de ploeg werkelijk stopte.
3. Klik **Afsluiten**.

De uren komen afgerond op het kwartier op de werkbon van die dag, per persoon. De melding zegt hoeveel, voor
wie en tot wanneer, bijvoorbeeld *8,5 u werk op de werkbon gezet voor 2 personen (tot 15:49)*. Minder dan
een kwartier telt niet mee.

Het venster weigert een einduur vóór het begin van de klok, een einduur dat later ligt dan nu, en een einduur
meer dan 16 uur na het begin. Een langere dag past u daarna aan op de werkbon zelf.

!!! warning "Eerst bewaren"
    Staan er op de werkbon nog onbewaarde wijzigingen, dan kan **Afsluiten…** niet: afsluiten zet uren op
    deze werkbon. Bewaar of annuleer eerst.

### De handtekening van de klant

Laat de ploeg de klant tekenen in de mobiele app, dan staat bovenaan de fiche het blok **Ondertekend door de
klant**: wie tekende en wanneer, wie de werkbon voorlegde, de opmerking van de klant en de handtekening
zelf. De link **Getekende werkbon (PDF)** opent het blad zoals de klant het tekende.

Een getekende werkbon ligt vast: de klant tekende voor wat er staat. Enkel de opvolging van het meerwerk —
de stand, wanneer en door wie beslist — kan nog wijzigen.

Klopt er toch iets niet, dan klikt u **Handtekening intrekken**. De werkbon is daarna weer te bewerken en de
klant moet opnieuw tekenen. De getekende PDF blijft bij de bijlagen.

In de app kan de ploeg de getekende werkbon ook naar de klant mailen, met **Mail naar de klant**. Die mail
vertrekt met de tekst en de afzender van het [mailsjabloon](../settings/mail-templates.md) *Getekende werkbon*,
in de taal van de klant, en staat daarna bij **Mails** op de werkbon.

### De werkdag

| Veld | Opmerking |
|---|---|
| **Werkorder** | Verplicht. Waar deze dag onder valt |
| **Datum** | Verplicht |
| **Totaal uren** | De som van de urenregels. U vult het niet zelf in: uren staan altijd op een medewerker. Een oudere werkbon zonder urenregels toont het totaal dat er toen getypt werd, met **ingevuld zonder urenregels** eronder |
| **Dagrapport** | Wat er die dag gebeurd is, in gewone taal |

Klikt u **Bewaren** terwijl een verplicht veld leeg is, dan zegt de fiche bovenaan wat er ontbreekt.

### Uren per medewerker

![Het blok Uren per medewerker met drie regels, elk met een werksoort: Kris Van Damme van 08:00 tot 12:00 en van 12:30 tot 16:30, telkens 4 uur, en Yves Maertens van 07:30 tot 13:30, 6 uur, met het Totaal 14. Elke regel draagt het label Goedgekeurd en de link Goedkeuring intrekken, en heeft geen kruisje. Daaronder de velden Medewerker, Van, Tot, Uren en Notitie met de knop Toevoegen.](../images/werkbon-blok-uren.png)

Onder de lijst voegt u een regel toe: kies een **Medewerker**, vul de **Uren** in (hoogstens 24), of
**Van** en **Tot** als de werkbon ze vraagt (zie hieronder), en eventueel een **Notitie**, en klik **Toevoegen**. U kiest uit de actieve medewerkers. Met het kruisje
verwijdert u een regel.

Het **Totaal** onderaan is de som, en dat is meteen het totaal van de werkbon.

Hoe de werkbon de uren vraagt, kiest de beheerder op de [Bedrijfsfiche](../settings/company-profile.md#financiele-instellingen), bij
**Uren op de werkbon**:

- **Aantal uren**: per regel het aantal uren, zoals hierboven.
- **Begin- en einduur**: per regel **Van** en **Tot**, bijvoorbeeld 07:30 en 12:00. Nimble rekent het aantal uit en toont het bij
  **Uren**. Een middagpauze zijn twee regels: een voor de voormiddag en een voor de namiddag. Twee regels van dezelfde persoon mogen
  niet overlappen. Over middernacht werken kan: van 22:00 tot 02:00 is vier uur.
- **Allebei**: vult u een begin- en einduur in, dan rekent Nimble; laat u ze leeg, dan vult u het aantal uren zelf in.

De lijst toont de kolom **Van–tot** zodra minstens één regel een begin- en einduur heeft. Staan er enkel aantallen, dan valt de kolom weg.

Deze uren zijn de bron van de nacalculatie op het project: ze worden vermenigvuldigd met de **Uurkost**
van de medewerker.

Staat **Reistijd registreren** aan op de [Bedrijfsfiche](../settings/company-profile.md), dan staat er bij
het toevoegen ook een vinkje **Verplaatsing**: de uren zijn dan reistijd en geen werk op de werf. Zo'n
regel draagt het label *Verplaatsing*. Reistijd telt mee als kost voor het project, staat apart in de
nacalculatie en gaat bij facturatie in regie naar het artikel voor reistijd.

#### Werksoort per urenregel

Staat de functie **Werksoorten** aan op de pagina [Functies](../administration/features.md), dan staat in de lijst de
kolom **Werksoort**. Ze bepaalt bij welke werksoort de uren als gepresteerd tellen op het project (zie
[Uren per werksoort](projects.md#uren-per-werksoort)).

- Bij een nieuwe regel stelt Nimble een werksoort voor: die van de planningsblokken van de ploeg op dit project die dag,
  als dat er precies één is; anders de hoofdwerksoort van de [medewerker](staff.md#werksoorten).
- U wijzigt de werksoort in de keuzelijst van de regel, of laat ze leeg. Uren zonder werksoort tellen op het project als
  *zonder werksoort*.
- Een regel **Verplaatsing** krijgt geen werksoort: daar staat een streepje.
- Ook op een getekende werkbon kunt u de werksoort nog kiezen: ze staat niet op het blad dat de klant tekende.

Staat de functie uit, dan staat de kolom er niet; een werksoort die al op een regel stond, blijft bewaard.

#### Goedgekeurde uren

Staat de functie **Uren goedkeuren** aan op de pagina [Functies](../administration/features.md), dan keurt een verantwoordelijke de uren
goed op de [urenstaat](timesheet.md#uren-goedkeuren). Op de werkbon draagt een goedgekeurde regel dan het label *Goedgekeurd*. Wijst u
het label aan, dan ziet u wie de uren goedkeurde en wanneer.

- Zo'n regel heeft geen kruisje: u kunt ze niet verwijderen.
- Een nieuwe regel voor dezelfde medewerker en soort weigert de werkbon met *Deze uren zijn goedgekeurd door … op …. Trek de
  goedkeuring eerst in.*
- De datum of de werkorder van de werkbon wijzigen, of de werkbon verwijderen, kan ook pas na het intrekken.
- De werksoort kunt u wel nog aanpassen: ze raakt de uren niet.

Met het recht **Uren goedkeuren** staat naast het label **Goedkeuring intrekken**. Daarna staan de uren weer op *Te keuren* en kunt u
ze aanpassen. Dezelfde regels gelden in de mobiele app.

### Onkosten

Hier zet u wat de ploeg die dag voorschoot: een parking aan de werf, brandstof, een maaltijd, klein materiaal.

![Het blok Onkosten op een werkbon met twee regels, Dieter Cools Parking € 4,80 en Nico Baeten Maaltijd € 18,40, beide Open, met hun opmerking, het Totaal € 23,20 en daaronder Onkost toevoegen.](../images/werkbon-blok-onkosten.png)

Klik **Onkost toevoegen**: het venster vraagt de **Medewerker**, het **Bedrag incl. btw**, de **Soort** en eventueel een
**Opmerking**. De datum is die van de werkbon, en het project is dat van de werkbon. Na het bewaren voegt u in hetzelfde venster de
foto of pdf van het ticket toe. Een regel aanklikken opent de onkost opnieuw.

Onkosten toevoegen kan pas wanneer de werkbon bewaard is. Elke onkost wordt meteen apart bewaard: **Bewaren** onderaan de werkbon
hoeft er niet voor. Alle onkosten samen ziet u in [Onkosten](expenses.md), en op het project tellen ze als kost in de
[nacalculatie](projects.md#het-blok-nacalculatie).

### Voortgang en meerwerk

**Einde van de dag** zegt hoe het werk ervoor staat. Onder de keuze staat telkens wat de waarde betekent:

| Waarde | Wat het betekent |
|---|---|
| **Op schema** | Het werk vordert zoals gepland |
| **Achterstand** | Er is gewerkt, maar er zijn meer dagen nodig dan voorzien |
| **Onderbroken** | De werf ligt stil — weer, materiaal, toegang of een beslissing van de klant |
| **Afgewerkt** | Alles is af; de werf kan opgeleverd worden |

**Verwachte vervolgactie** is wat er morgen moet gebeuren. Vul dat in bij achterstand of onderbreking —
het is wat de volgende ploeg als eerste leest.

**Er is meerwerk vastgesteld** is een aparte vlag, geen zin in het dagrapport. Meerwerk moet nog
goedgekeurd en gefactureerd worden, en niemand vindt dat terug in een lap tekst.

#### Het meerwerk beschrijven en beslissen

Vinkt u **Er is meerwerk vastgesteld** aan, dan verschijnen deze velden:

![Het blok Voortgang en meerwerk met Einde van de dag op Achterstand, een Verwachte vervolgactie, het vinkje Er is meerwerk vastgesteld, Wat houdt het meerwerk in, Stand Goedgekeurd, Geschat bedrag € 480,00, Beslist op en Beslist door.](../images/werkbon-blok-meerwerk.png)

| Veld | Opmerking |
|---|---|
| **Wat houdt het meerwerk in** | Verplicht. Beschrijf het zo dat het goedgekeurd en gefactureerd kan worden |
| **Stand** | **Gemeld**, **Goedgekeurd**, **Geweigerd** of **Gefactureerd** |
| **Geschat bedrag** | Een schatting van de werf, zonder btw. Leeg laten mag. Wat u werkelijk aanrekent, staat op de factuur |
| **Beslist op** | De datum van de beslissing. Staat er alleen wanneer de stand niet op Gemeld staat |
| **Beslist door** | Wie akkoord gaf of weigerde. Staat er alleen wanneer de stand niet op Gemeld staat |

Hier beslist u over een meerwerk: zet de **Stand** op **Goedgekeurd** of **Geweigerd** en vul in wanneer en
door wie. Staat de stand op **Gemeld**, dan waarschuwt de fiche dat het werk mogelijk wél uitgevoerd en niet
aangerekend wordt.

Alle meerwerken over alle projecten heen ziet u op het scherm [Meerwerken](extra-work.md).

### Verbruikt materiaal

![Het blok Verbruikt materiaal op een bewaarde werkbon met de functie Werkbonmateriaal corrigeren aan: bovenaan de zin dat u een regel met het potlood corrigeert, bij Materiaal uit dat het materiaal uit deze locatie is afgeboekt, twee regels met artikel, aantal, wat er nu in voorraad is en een potlood, en onderaan een artikel, een aantal en Toevoegen, met de zin dat wat u toevoegt meteen van de voorraad afgeboekt wordt.](../images/werkbon-blok-materiaal.png)

Materiaal voegt u toe bij het **aanmaken** van de werkbon: kies een **Artikel**, vul het **Aantal** in en
klik **Toevoegen**. Bij het bewaren wordt dat materiaal van de voorraad afgeboekt. De keuzelijst toont enkel
materiaal; een dienst of een [offerteartikel](../inventory/articles.md#de-soort-van-een-artikel) staat er niet
in. Werkuren boekt u als uren, niet als materiaal.

Op een bewaarde werkbon kunt u het materiaal daarom niet meer wijzigen. De fiche zegt dat ook. Met de functie
**Werkbonmateriaal corrigeren** aan kan dat wel: zie [Materiaal corrigeren](#materiaal-corrigeren).

Naast elke regel staat **Nu in voorraad**: wat er op dit moment van dat artikel ligt, niet wat er lag toen de werkbon
gemaakt werd. Kiest u een artikel om toe te voegen, dan staat de voorraad ook onder de keuzelijst. Op een nieuwe werkbon
staat **te weinig** bij een regel als de regels van dat artikel samen meer vragen dan er ligt; op een bewaarde werkbon,
waar het materiaal al afgeboekt is, als de voorraad onder nul staat. Bewaren kan in beide gevallen.

#### Materiaal dat opzij ligt voor een ander project

Dit deel geldt enkel als de functie **Voorraadreservatie** aan staat op de pagina
[Functies](../administration/features.md). Neemt een nieuwe werkbon materiaal dat voor een ander project opzij ligt, dan
staat bij **Nu in voorraad** een waarschuwing, bijvoorbeeld *2 van de 4 liggen opzij voor P2026-002*: van de 4 die deze
werkbon vraagt, liggen er 2 opzij voor project P2026-002. Wat voor het project van deze werkbon zelf gereserveerd is, telt
als beschikbaar.

Nimble waarschuwt, maar weigert niet: u kunt de werkbon gewoon bewaren. De waarschuwing staat er enkel vóór het bewaren,
en enkel als er een werkorder gekozen is. Hoe een project materiaal reserveert, leest u bij
[Materiaal reserveren](projects.md#materiaal-reserveren).

#### Materiaal corrigeren

Dit deel geldt enkel als de functie **Werkbonmateriaal corrigeren** aan staat op de pagina
[Functies](../administration/features.md). Was de registratie fout, zoals een tikfout, een verkeerd aantal of een
vergeten artikel, dan corrigeert u het materiaal op de bewaarde werkbon zelf. De voorraad beweegt mee, dus werkbon en
voorraad blijven gelijk.

- Klik het potlood naast een regel. Het venster **Materiaal corrigeren** toont wat er **Nu op de werkbon** staat en
  vraagt het **Juist aantal**. Eronder staat wat er met de voorraad gebeurt, bijvoorbeeld *3 gaat terug naar de
  voorraad*. Een **Reden** is niet verplicht.
- **Corrigeren** boekt het verschil: wat er minder is, gaat terug naar de voorraad, wat er meer is, wordt bijkomend
  afgeboekt. Met 0 verdwijnt de regel en gaat alles terug.
- Materiaal dat u onderaan toevoegt, wordt meteen afgeboekt. Daarvoor hoeft u de werkbon niet te bewaren.
- Onder de regels staat **Correcties**: wie wat corrigeerde, wanneer en waarom.

Kwam er materiaal ongebruikt terug van de werf, dan was de registratie niet fout. Boek dan een
[retour van de werf](projects.md#retour-van-de-werf) op het project.

Een correctie kan niet op een werkbon die de klant tekende: trek eerst de
[handtekening](#de-handtekening-van-de-klant) in. Ook op een werkbon van een financieel afgesloten project weigert
Nimble; [heropen](projects.md#een-project-heropenen) dan eerst het project.

!!! warning "Zonder de functie wijzigt het materiaal niet meer op de bon"
    De voorraad is al bewogen. Staat de functie **Werkbonmateriaal corrigeren** uit, corrigeer dan met een aparte
    voorraadcorrectie. De werkbon blijft dan tonen wat er oorspronkelijk geboekt werd.

### Installaties

Op het tabblad **Installaties** vinkt u per installatie van de werkorder af wat er nagekeken werd. Elke installatie heeft een eigen kaart.

![Het tabblad Installaties van een werkbon met de kaart van de ventilatie-unit van De Wilde Interieur BV: de punten Debietmeting, Filters en Condensafvoer met hun resultaat en opmerking, het besluit Opvolging nodig met een opmerking, en de knop Controle bewaren.](../images/werkbon-toestellen.png)

- Zolang er voor een installatie geen controle bewaard is, stelt Nimble de **punten** voor: die uit het veld **Na te kijken** van
  het [onderhoudsbezoek](maintenance.md#de-onderhoudsbezoeken) als het bezoek er heeft, anders de vaste
  [controlepunten](../administration/installation-types.md#controlepunten) van de soort van de installatie. Er staat dan
  *Voorgestelde punten, nog niet bewaard*. Met **Punt toevoegen** zet u er een punt bij, met het kruisje haalt u er een weg. De
  mobiele app stelt dezelfde punten voor.
- Een controle die al bewaard is, verandert niet als de controlepunten van de soort later wijzigen.
- Per punt kiest u een **Resultaat**: *Nog niet nagekeken*, *In orde*, *Niet in orde* of *N.v.t.*, met een **Opmerking**.
- Het **Besluit** over de installatie is *In orde* of *Opvolging nodig*. Staat het besluit nog open, dan stelt de kaart er een voor
  op basis van de punten.
- **Controle bewaren** bewaart enkel die kaart. Wat u op een andere kaart invulde, blijft staan tot u ook die bewaart.

Is de werkbon getekend door de klant, dan liggen de controles vast. Elke bewaarde controle staat ook op het tabblad
[Geschiedenis](installations.md#geschiedenis) van de installatie.

Hangen er geen installaties aan de werkorder, dan zegt het tabblad dat. Kies ze op de [werkorder](work-orders.md#installaties) of bij
het onderhoudsbezoek.

## Het blad laten aftekenen

**Afdrukvoorbeeld** geeft u de werkbon als document: het blad dat de ploeg op de werf laat aftekenen. De
bestandsnaam draagt het werkordernummer en de datum. Reistijd staat er per persoon bij als *verplaatsing*:
de klant tekent ook voor die uren.

![De afgedrukte werkbon op WO-2026-002: bovenaan de werf, daaronder de datum, de werkorder, het project en het totaal aan uren, de blokken Uren per medewerker, Dagrapport, Verbruikt materiaal en Einde van de dag, een kader Meerwerk vastgesteld, en onderaan de plaatsen om te tekenen voor de uitvoerder en voor akkoord door de klant.](../images/werkbon-afdruk.png)

Is de werkbon getekend, dan staat de handtekening van de klant op het blad.

Staat er een bewaarde controle op het tabblad **Installaties**, dan krijgt het blad per installatie een **onderhoudsverslag**: de
punten met hun resultaat en opmerking, en het besluit.

Dat werkt alleen op een **bewaarde** bon.

## Een werkbon verwijderen

**Verwijderen** vraagt eerst een bevestiging. De werkbon gaat naar de prullenbak, en het verbruikte
materiaal wordt terug op de voorraad geboekt.

Een getekende werkbon heeft geen knop **Verwijderen**: trek eerst de handtekening in.

Is de werkbon al eens verwijderd en hersteld, dan weigert Nimble een tweede keer: het verbruik kan niet
nog eens teruggeboekt worden. U krijgt dan een melding, en zet de voorraad zelf recht met een correctie.

!!! info "Rechten per handeling"
    Met de functie **Rechten per handeling** aan vraagt versturen het recht **Documenten versturen** en goedkeuren het recht **Goedkeuren
    en definitief maken**, bovenop het bewerkrecht. Zonder dat recht ziet u de knop niet. Zie
    [Versturen en goedkeuren](../administration/roles.md#versturen-en-goedkeuren).

## Zie ook

- [Werkorders](work-orders.md) — de opdracht waar een werkbon onder valt
- [Meerwerken](extra-work.md) — alle gemelde meerwerken in één overzicht
- [Medewerkers](staff.md) — de uurkost waarmee de uren gerekend worden
- [Onkosten](expenses.md) — alle onkosten van de medewerkers, met hun ticket
