# Leads

Op het scherm **Leads** volgt u elke aanvraag op, van het eerste contact tot de omzetting naar klant.
Een lead doorloopt een vaste reeks statussen (de pijplijn); u kiest zelf of u die als bord of als lijst
bekijkt.

## Het scherm openen

Klik in de zijbalk op **CRM → Leads**.

## Bord- of lijstweergave

Bovenaan schakelt u tussen **Bord** en **Lijst** — beide tonen dezelfde leads, enkel de vorm verschilt.

### Bord

Elke kolom is een fase uit uw pijplijn (Nieuw, Gekwalificeerd, Offerte, Verloren …). Welke fases dat zijn,
stelt u zelf in — zie [Leadfases](../administration/lead-status.md). De naam van elke
kolom is hertaalbaar via **Platformbeheer → Leadfases**; een status die daar op "Verborgen" staat, mist
u hier als kolom — tenzij er nog een lead in die status staat.

![Het leadbord met de pijplijnkolommen; twee kaarten tonen een verkoper, en kaarten met een verlopen volgende actie zijn gemarkeerd.](../images/leads-bord.png)

- Elke kaart toont: naam, gemeente, verantwoordelijke en budget. Ontbreekt de gemeente, dan blijft die
  regel leeg. Is er op de lead een **verkoper** ingevuld, dan staat **Verkoper:** met zijn naam op een eigen regel.
- Werd de lead gebeld, dan staat onderaan **Laatste contact** met de datum, en hoeveel pogingen er sindsdien zonder gesprek waren
  (bijvoorbeeld **Laatste contact 03/12 · 1× geen gesprek**). Zie [Belpogingen noteren](#belpogingen-noteren).
- **Sleep** een kaart naar een andere kolom om de status te wijzigen. Klik een kaart om de volledige
  fiche te openen.
- Met de dubbele pijl rechts in de kolomkop klapt u een kolom **in**: ze wordt een smalle strook met haar naam en het
  aantal kaarten. Klik de pijl opnieuw om ze uit te klappen. Welke kolommen ingeklapt zijn, onthoudt Nimble per gebruiker.
- Onder de kolomtitel staat de som van de budgetten die ingevuld zijn. Dragen niet alle leads in die
  kolom een budget, dan staat erbij hoeveel er geen hebben — bijvoorbeeld **€ 18.500,00 · 1 zonder
  budget**. Draagt niemand in de kolom een budget, dan staat er **budget onbekend** in plaats van een
  bedrag.
- Een kaart met een gele waarschuwing heeft aandacht nodig: de volgende actie is verlopen, of de
  heractivatiedatum (In de wacht) is voorbij. Dit is puur visueel — er wordt niets extra opgeslagen.
- Klik op het info-icoon naast de titel voor een korte herinnering aan hoe het bord werkt.

!!! warning "Verloren en In de wacht vragen een extra stap"
    Een kaart naar **Verloren** slepen vraagt eerst een **verliesreden**; een kaart naar **In de wacht**
    slepen vraagt een **heractivatiedatum**. Zonder die gegevens in te vullen, gaat de verplaatsing niet
    door — de kaart blijft in de kolom waar ze stond.

### Lijst

De klassieke tabelweergave, met kolommen **Nummer**, **Naam**, **Status**, **Leadbron**,
**Verantwoordelijke** en **Volgende actie**. Dubbelklik op een rij om de fiche te openen, of gebruik
**Nieuwe lead** om er een aan te maken. Deze weergave leent zich beter voor filteren, sorteren en
exporteren dan het bord.

Naast de lijst staat rechts de rail **Journaal**. Selecteer een lead en klik op de rail: u ziet de
**Taken**, **Notities**, **Bijlagen** en het **Logboek** van die lead zonder de fiche te openen. Op het bord
is er geen rail.

![De leadlijst met de kolommen.](../images/leads-lijst.png)

## De leadfiche

Een klik op een kaart op het bord en een dubbelklik op een rij in de lijst openen dezelfde fiche — een
eigen pagina met een eigen adres, die u kunt doorsturen. Links staat het tabblad **Algemeen**, rechts staan
**Taken**, **Notities**, **Bijlagen** en **Logboek**. De knoppen onderaan horen bij de fiche; op een
journaal-tabblad ziet u ze niet. Zie [Werken met een fiche](../fiches.md).

Het tabblad **Algemeen** is opgebouwd in vier blokken, in de volgorde waarin u de informatie doorgaans aan de
telefoon te horen krijgt.

### Blok Contact

| Veld | Opmerking |
|---|---|
| **Bedrijf** | Optioneel. Vult u het in, dan wordt **dat** de klant bij het omzetten en wordt de persoon zijn contactpersoon. Laat het leeg voor een particulier |
| **Naam** | Verplicht — de persoon die contact opnam |
| **Telefoon** | Optioneel, maar moet een geldig telefoonnummer zijn als u iets invult |
| **E-mail** | Optioneel, maar moet geldig zijn als u iets invult — u krijgt meteen een melding bij een ongeldig adres |
| **Categorie** | Optionele klantcategorie |
| **Btw-nummer** | Optioneel, zie hieronder. Nimble controleert het nummer zoals op een relatie: klopt het niet, dan staat er een melding onder het veld en wordt de lead niet bewaard |

![Het blok Contact van een leadfiche.](../images/lead-blok-contact.png)

**Gegevens ophalen uit de KBO:** vul het btw-nummer in en klik op **Ophalen**. Nimble vult naam en adres
automatisch aan vanuit de Kruispuntbank van Ondernemingen (KBO/BCE), in de taal van uw scherm. Wordt er
niets gevonden, dan verschijnt een melding en blijven de velden zoals u ze zelf invulde.

Onder de knop staat daarna waar de gegevens vandaan komen: de bron, de datum van de gegevens en of het adres de maatschappelijke zetel of een vestiging is. Gaat het om een natuurlijk persoon, dan staat er ook dat u de gegevens niet voor direct marketing mag gebruiken. Is de KBO even niet bereikbaar, dan meldt het scherm **De KBO is nu niet bereikbaar. Probeer het later opnieuw.** en blijft alles zoals het was.

### Blok Adres

Het adres van de lead staat in een eigen kaart: **Straat** en **Nr** links, **Postcode**, **Gemeente** en **Land** rechts. Typ in
**Postcode** een postcode of een gemeentenaam en kies uit de lijst; de gemeente vult automatisch aan.

Bij een nieuwe lead staat bij **Land** het land van uw eigen bedrijf. Kiest u een ander land dan België, dan typt u de
postcode gewoon zelf in.

### Blok De aanvraag

| Veld | Opmerking |
|---|---|
| **Type aanvraag** | Wat de lead precies vraagt (dakwerk, sauna, leiding …) — beheerd via **Platformbeheer → Types aanvraag** |
| **Omvangvraag** | Verschijnt enkel als het gekozen type er een heeft (bv. m², aantal personen, lopende meter); het bijschrift en de eenheid volgen het type |
| **Leadbron** | Waar de lead vandaan komt — beheerd via **Platformbeheer → Leadbronnen** |
| **Timing** | Vrije tekst, bv. "voorjaar 2027" |
| **Budget** | Geschat bedrag |
| **Urgentie** | Laag / Normaal / Hoog — staat standaard op **Normaal** bij een nieuwe lead |

![Het blok De aanvraag, met het type aanvraag en de omvangvraag die daarbij hoort.](../images/lead-blok-aanvraag.png)

### Blok Opvolging

| Veld | Opmerking |
|---|---|
| **Status** | De pijplijnstatus; verborgen statussen zonder leads verschijnen niet in de lijst |
| **Verantwoordelijke** | De gebruiker die de lead opvolgt |
| **Verkoper** | Wie de lead verkoopt, als dat iemand anders is dan de verantwoordelijke. Leeg betekent: de verantwoordelijke. Een offerte uit deze lead krijgt de verkoper als voorstel |
| **Leadnummer** | Laat u het leeg, dan krijgt de lead bij het bewaren het volgende nummer uit de reeks. Vult u zelf een nummer in, dan blijft dat staan |
| **Volgende actie** / **Volgende actie tegen** | Wat de volgende stap is en tegen wanneer |
| **Belpoging noteren** | Drie knoppen: **Gesprek**, **Voicemail** en **Niet bereikbaar**, met daarnaast het laatste contact. Zie [Belpogingen noteren](#belpogingen-noteren) |
| **Verliesreden** | Verschijnt zodra de status **Verloren** is: een reden uit de keuzelijst [Verliesredenen](../administration/loss-reasons.md), **verplicht**. Heeft uw bedrijf geen verliesredenen, dan is de **Toelichting bij het verlies** verplicht |
| **Toelichting bij het verlies** | Een vrije uitleg bij de verliesreden |
| **Heractivatiedatum** | Verschijnt en is **verplicht** zodra de fase *gepauzeerd* betekent (standaard: **In de wacht**) |

![Het blok Opvolging van een verloren lead: de status staat op Verloren, met de Verantwoordelijke en een lege Verkoper (dan geldt de verantwoordelijke); rechts het verplichte veld Verliesreden op Andere leverancier gekozen, en de Toelichting bij het verlies; onderaan Belpoging noteren met Gesprek, Voicemail en Niet bereikbaar.](../images/lead-blok-opvolging.png)

### Belpogingen noteren

Belt u een lead, dan noteert u de uitkomst met één klik onder **Belpoging noteren**:

- **Gesprek**: u had de lead aan de lijn.
- **Voicemail**: u sprak een bericht in.
- **Niet bereikbaar**: niemand nam op.

Nimble zet de poging als oproep bij de **Notities** van de lead, met wie belde en wanneer. Naast de knoppen staat daarna het
**Laatste contact** en hoeveel pogingen er sindsdien zonder gesprek waren. Ook de kaart op het bord toont het laatste contact. Een
**Gesprek** zet de teller weer op nul. De fase van de lead verandert niet.

U ziet de knoppen op een bewaarde lead, als u de lead mag bewerken. De regel met het laatste contact ziet iedereen.

### Tabblad Opmeting

Staat **Opmeting** aan bij [Functies](../administration/features.md), dan heeft een bewaarde lead een tabblad **Opmeting** met de maten die u ter
plaatse noteerde. Zie [Opmeting](opmeting.md).

### De journaal-tabbladen

Rechts bovenaan de fiche staan vier tabbladen met alles wat er rond deze lead gebeurt:

![De leadfiche met het tabblad Taken open.](../images/lead-tab-taken.png)

- **Taken** — wat er nog moet gebeuren. Opvolgtaken die Nimble zelf aanmaakt (zie hieronder) staan hier
  ook tussen.
- **Notities** — wat u zelf noteert over deze lead. Kwam de lead via uw website, dan staat hier ook de
  volledige tekst van zijn aanvraag.
- **Bijlagen** — documenten en foto's bij deze lead: een plan dat de klant meestuurde, een foto van de
  bestaande situatie. Zie [Bijlagen](../bijlagen.md).
- **Logboek** — wie welk veld van deze lead wijzigde, en wanneer. Alleen om te lezen.

Die tabbladen verschijnen pas bij een **bestaande** lead — een nieuwe lead heeft nog geen nummer om taken of
notities aan te hangen. Bewaar ze eerst.

## De fase volgt de afspraak en de offerte

Op **Platformbeheer → Opvolging** kan uw bedrijf instellen dat een lead vanzelf naar een volgende fase gaat na een afspraak of een
verstuurde offerte (zie [Opvolging](../administration/lead-follow-up.md)). Met de functie **De lead volgt de offerte** aan ook na een
nieuwe offerte, en gaat hij op Verloren wanneer al zijn offertes geweigerd zijn. Een lead gaat enkel vooruit: staat hij al verder, of is hij
gewonnen, verloren of gepauzeerd, dan blijft hij staan. Lukt de wissel niet omdat de nieuwe fase een veld vraagt dat nog leeg is, dan
staat er een notitie op de lead met de reden.

## Automatische opvolging

Nimble kijkt elke ochtend zelf na welke leads blijven liggen en maakt daar een taak van. U vindt die
taken in het **Journaal** van de lead en in het scherm **Taken**.

| Wanneer | Wat u krijgt |
|---|---|
| De **volgende actie** stond op een datum die voorbij is en de lead beweegt niet | Taak *"Volgende actie verlopen"* |
| Een lead op **In de wacht** heeft zijn **heractivatiedatum** bereikt | Taak *"Lead weer oppakken"* |
| Er staat **geen volgende actie** gepland en er gebeurde al een tijd niets | Taak *"Lead ligt stil"* |

De fase beslist, niet het omzetten: ook een lead die u al naar klant omzette, volgt Nimble op zolang zijn fase
**Lopend** of **Gepauzeerd** betekent. Pas in een fase die **Gewonnen** of **Verloren** betekent, stopt de opvolging. De taak blijft aan de
lead hangen, niet aan de klant.

!!! info "U krijgt nooit twee keer dezelfde herinnering"
    Staat de taak er al open, dan maakt Nimble er geen tweede bij. Werkt u de taak af en blijft de lead
    daarna opnieuw liggen, dan volgt er wél een nieuwe.

## Leads via uw website

Vult iemand het contactformulier op uw website in, dan komt die aanvraag rechtstreeks in Nimble terecht —
u hoeft niets over te typen.

![Het tabblad Notities van een lead die via de website binnenkwam: de notitie Offerteaanvraag badkamer met de volledige formuliertekst.](../images/lead-tab-notities.png)

- Er wordt een lead aangemaakt in status **Nieuw**. De **leadbron** is de naam van de websitesleutel
  waarmee het formulier postte — zo ziet u van welk formulier de lead kwam. Zie
  [Leads vanaf uw website](leads-webformulier.md).
- De **volledige inhoud van het formulier** komt als notitie onder **Journaal** › **Notities** van die lead te
  staan, ook de velden die enkel op uw eigen formulier voorkomen. Zo gaat er niets verloren.
- Er komt een **taak** bij, en er vertrekt een **e-mail** naar het adres dat u instelde bij
  [Bedrijfsfiche → Website-leads naar](../settings/company-profile.md).

!!! info "Een tweede aanvraag van hetzelfde adres wordt geen tweede lead"
    Vraagt iemand met hetzelfde e-mailadres nog iets, en loopt zijn vorige lead nog, dan komt de nieuwe
    aanvraag als **notitie bij die bestaande lead** — met een taak erbij. Zo staat er geen tweede
    kaart van dezelfde persoon in uw pijplijn.

    Was zijn vorige lead al **gewonnen, verloren of omgezet naar klant**, dan is het wél een nieuwe lead.
    Wie na een afgesloten dossier opnieuw aanklopt, is een nieuwe kans.

    Vulde iemand **geen e-mailadres** in, dan kan Nimble niet vergelijken en wordt het altijd een nieuwe
    lead. Een dubbel in de lijst kost u een minuut; een gemiste aanvraag kost u een klant.

### Onderaan de fiche

De knoppen staan onderaan rechts, in deze volgorde:

- **Bewaren** — bewaart de lead; u blijft op de fiche. Ontbreekt er nog iets — het leadnummer, de
  naam, de verliesreden bij een verloren fase, de heractivatiedatum bij een gepauzeerde fase — of is het
  e-mailadres of telefoonnummer ongeldig, dan zegt een melding bovenaan de fiche welk veld.
- **Offerte maken** — maakt een offerte voor deze lead. Zie [hieronder](#een-offerte-maken-voor-een-lead).
- **Omzetten naar klant** — enkel zichtbaar bij een bestaande, nog niet omgezette lead. Zie
  [hieronder](#een-lead-omzetten-naar-klant).
- **Annuleren** — gaat terug naar de lijst zonder te bewaren.
- **Verwijderen** — apart, helemaal rechts, en enkel bij een bestaande lead. Archiveert de lead naar de
  prullenbak, waar u hem kunt herstellen.

Zonder bewerkrecht ziet u geen **Bewaren**, **Omzetten naar klant**, **Annuleren** of **Verwijderen**; u gaat
terug met **Naar de lijst** bovenaan. **Offerte maken** ziet u wanneer u offertes mag maken; is de lead nog niet omgezet, dan moet u
ook leads mogen bewerken.

## Een offerte maken voor een lead

Een offerte hoort bij een klant. Klik op **Offerte maken**:

- **Is de lead nog geen klant**, dan zet Nimble hem eerst om — met dezelfde vraag als bij
  [omzetten](#een-lead-omzetten-naar-klant) als die klant misschien al bestaat. Daarna opent een nieuwe offerte.
- **Is de lead al klant**, dan opent meteen een nieuwe offerte.

Heeft de lead een [opmeting](opmeting.md), dan kiest u eerst een offertesjabloon dat de maten overneemt, of **Lege offerte**.

De klant staat al ingevuld, en onder **Lead** ziet u uit welke lead de offerte komt. Bewaar de offerte om
er blokken en regels aan toe te voegen; annuleert u, dan wordt er geen offerte gemaakt.

**De fase van de lead verandert niet.** Wordt de offerte aanvaard — door u op de fiche of op het bord, of door de klant
online — dan gaat de lead vanzelf naar **Gewonnen**. Een nieuwe versie van de offerte onthoudt de lead ook. Wordt de
offerte geweigerd, dan blijft de lead staan: of hij verloren is, beslist u zelf.

## Een lead omzetten naar klant

Klik op **Omzetten naar klant**. Wat er gebeurt, hangt af van het veld **Bedrijf**.

| | De klant wordt | De contactpersoon |
|---|---|---|
| **Bedrijf ingevuld** | het bedrijf | de persoon uit het veld **Naam**, met zijn e-mail en telefoon. Het eerste woord wordt de voornaam, de rest de achternaam |
| **Bedrijf leeg** | de persoon zelf | geen — die zou een kopie van de klant zijn |

Contactgegevens, adres met het land, btw-nummer, categorie, **leadbron** en **verantwoordelijke** gaan mee. De
aanvraaggegevens (type aanvraag, omvang, budget, timing, urgentie, volgende actie) blijven op de lead staan,
maar zijn op de klantenfiche leesbaar in het blok **Afkomstig van een lead** — zie
[Relaties](../relations.md). Daar staan ook de **documenten** die aan de lead hingen.

**Openstaande taken** van de lead verhuizen mee naar de klant. Afgewerkte taken blijven bij de lead: die zijn
geschiedenis van de aanvraag.

Na het omzetten opent Nimble meteen de **fiche van de nieuwe klant**, zodat u verder kunt met een offerte.
Koppelt u de lead aan een bestaande klant (zie hieronder), dan opent de fiche van die klant.

De **fase** van de lead blijft bij het omzetten staan: een klant is nog geen gewonnen opdracht. Gewonnen wordt de
lead wanneer een offerte uit deze lead aanvaard wordt — zie [Een offerte maken](#een-offerte-maken-voor-een-lead).

### Bestaat die klant al?

Voor Nimble een nieuwe klant aanmaakt, kijkt het na of er al een klant is die op deze lead lijkt — op
**btw-nummer**, op **e-mailadres**, op **telefoonnummer**, of op **naam en postcode** samen. Is er een treffer, dan krijgt u de vraag:

![Het venster dat vraagt of deze klant al bestaat, met een treffer op het btw-nummer.](../images/lead-ontdubbelen.png)

- **Koppelen** — de lead wordt aan die bestaande klant gehangen. Er komt geen tweede klant bij; wel een
  nieuwe contactpersoon als de lead een bedrijf droeg.
- **Toch een nieuwe klant maken** — u weet dat het een andere is.
- **Annuleren** — er gebeurt niets.

!!! tip "Waarom u dit gevraagd wordt en niet belet"
    Twee klanten met dezelfde naam bestaan echt: twee vestigingen, of vader en zoon. Nimble weet dat niet en
    beslist het dus niet voor u. Het btw-nummer wordt daarbij genormaliseerd — *BE 0123.456.749* en
    *BE0123456749* gelden als hetzelfde nummer.

Dezelfde controle gebeurt al bij het bewaren van een **nieuwe** lead. Lijkt die op een bestaande relatie, dan
opent het venster **Deze lead is mogelijk al een klant**. **Toch bewaren** bewaart de lead; bij het omzetten
koppelt u hem dan aan die relatie. **Annuleren** bewaart niets.

## Veelgemaakte fouten

!!! warning
    - **Geen verliesreden of heractivatiedatum bij het slepen** — de verplaatsing op het bord gaat dan
      niet door; vul het gevraagde veld in het popupvenster in.
    - **Ongeldig e-mailadres of telefoonnummer** — de lead wordt dan niet bewaard. De melding bovenaan de
      fiche noemt het veld; verbeter het en klik opnieuw op **Bewaren**.
    - **Leadnummer verwijderen zonder vervanging** — het veld is verplicht; laat het lege veld niet staan
      na het overschrijven.
    - **Het bedrijf in het naamveld zetten.** Dan heet uw klant straks naar de persoon die belde. Zet het
      bedrijf in het veld **Bedrijf**; de naam is voor de mens.
    - **Twee keer proberen om te zetten** — is een lead al omgezet, dan is de knop **Omzetten naar klant**
      niet meer zichtbaar; gebruik de klantenfiche zelf voor verdere aanpassingen.

## Zie ook

- [Bedrijfsfiche](../settings/company-profile.md) — instellen wie website-leads krijgt
- [Leadbronnen](../administration/lead-sources.md)
- [Types aanvraag](../administration/lead-request-types.md)
- [Leadfases](../administration/lead-status.md)
- [Relaties](../relations.md)
- [Lijsten filteren](../lijsten-filteren.md) — de trechterknop, de filterbouwer en de filterbalk
- [Werken met een fiche](../fiches.md) — eigen adres, tabbladen, bewaren en archiveren
