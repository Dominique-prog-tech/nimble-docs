# Aankoopfacturen

Wat uw leveranciers u aanrekenen, en wat ze u crediteren. Een factuur wordt pas betaalbaar nadat iemand ze goedkeurt.

## Het scherm openen

Klik in de zijbalk op **Inkoop → Aankoopfacturen**.

## De lijst

![De lijst Aankoopfacturen met naast de titel de keuzelijsten Facturen en creditnota's en Alle statussen en de knop Betalen, en de kolommen Factuurnr., Leverancier, Datum, Vervaldatum, Bedrag, Soort, Herkomst en Status. Achteraan een knop: Goedkeuren bij de twee facturen die op goedkeuring wachten, Markeren als betaald bij de vier die goedgekeurd zijn om te betalen; de twee betaalde facturen hebben er geen.](../images/aankoopfacturen-lijst.png)

| Kolom | Wat het zegt |
|---|---|
| **Factuurnr.** | Het nummer dat de leverancier op zijn factuur zette |
| **Leverancier** | Van wie de factuur komt |
| **Datum** | De factuurdatum |
| **Vervaldatum** | Wanneer ze betaald moet zijn |
| **Bedrag** | Het totaal, btw inbegrepen. Een creditnota staat er met een minteken |
| **Soort** | **Factuur** of **Creditnota** — zie hieronder |
| **Herkomst** | Waar de factuur vandaan komt — zie hieronder |
| **Status** | Waar de factuur staat in de goedkeuring |

Achteraan elke rij staat de knop **Goedkeuren** of **Markeren als betaald**: de handeling die aan de beurt is. Dubbelklik een rij om de factuur te
openen. U kunt zoeken, sorteren, filteren en exporteren zoals in de andere lijsten.

### Waar een factuur vandaan komt

| Herkomst | Wat het betekent |
|---|---|
| **Peppol** | Binnengekomen via het netwerk en verwerkt op het scherm [Binnengekomen documenten](peppol-inbox.md). Klik op het woord om het originele document zoals de leverancier het stuurde in een venster te openen; sluit het venster om terug te keren naar de lijst |
| **Ingebracht** | Met de hand ingebracht, of overgezet uit uw vorige pakket |

### Een factuur uit Peppol

Een factuur die via Peppol binnenkwam, draagt meer dan het totaal:

- Onder **Bedrag incl. btw** staan het **bedrag excl. btw** en de **btw**, zoals op het document. Wijzigt u het
  bedrag incl. btw, dan verdwijnen ze: ze horen dan niet meer bij het totaal.
- Het tabblad **Regels** toont de factuurregels en de **btw per tarief**, zoals de leverancier ze stuurde. U kunt ze
  niet wijzigen.
- Onder **Bijlagen** staan de pdf van de leverancier en het Peppol-bestand (UBL). De pdf is wat u nakijkt vóór u
  goedkeurt. De UBL is wat uw boekhouder inleest.

Draagt het document een bestelnummer dat precies één bestelling van dezelfde leverancier aanwijst, dan koppelt Nimble de
factuur vanzelf aan die bestelling en zegt het dat in een melding. Hoofdletters en spaties rond het nummer tellen niet. Een
bestelling die u zelf al koppelde, blijft staan.

Draagt het document een betaalreferentie, dan neemt Nimble die over in het veld **Betaalreferentie**. Een referentie die u
zelf al invulde, blijft staan.

Mist een Peppol-factuur die gegevens, bijvoorbeeld omdat ze verwerkt werd vóór Nimble ze overnam, kies dan op de
fiche onder **Meer…** de handeling **Gegevens uit Peppol ophalen**. Nimble haalt het document opnieuw op. Een pdf die
u zelf al koppelde, komt er geen tweede keer bij. De handeling staat er ook bij een open factuur zonder betaalreferentie;
draagt het document er geen, dan zegt de melding dat.

### Creditnota's

Crediteert een leverancier u een bedrag, dan is dat een **creditnota**. In Nimble is dat een aankoopfactuur van de
soort **Creditnota**. Haar bedrag staat in de lijst met een minteken, zodat elk totaal over uw aankopen vanzelf
klopt. Op de fiche ziet u het bedrag zoals het op het stuk staat, zonder minteken.

Een creditnota die via Peppol binnenkomt, wordt bij het verwerken vanzelf een creditnota.

Facturen en creditnota's staan samen in de lijst. Met de keuzelijst naast de titel toont u **Enkel facturen** of
**Enkel creditnota's**; kies **Facturen en creditnota's** om weer alles te zien.

### De drie statussen

| Status | Wat het betekent |
|---|---|
| **Wacht op goedkeuring** | Ze staat er, maar mag nog niet betaald worden |
| **Goedgekeurd om te betalen** | Iemand heeft ze nagekeken en vrijgegeven |
| **Betaald** | Het bedrag is voldaan |

Met **Goedkeuren** zet u een factuur vrij, in de lijst of op de fiche. In de lijst staat per factuur één knop: de
handeling die aan de beurt is. Een goedkeuring trekt u in op de fiche, onder **Meer…** met **Goedkeuring intrekken**,
zolang de factuur niet betaald is. Een betaalde factuur heeft in de lijst geen knop.

Wijzigt iemand op een goedgekeurde factuur het bedrag, de leverancier, de soort of de mededeling, dan vervalt de goedkeuring en
moet ze opnieuw goedgekeurd worden. Een melding zegt dat bij het bewaren. Mag u zelf goedkeuren, dan blijft de goedkeuring staan.

### Een betaling aanduiden

Hebt u een goedgekeurde factuur betaald, klik dan in de lijst of op de fiche op **Markeren als betaald**.
De factuur staat dan op **Betaald**, voor het volledige bedrag. Enkel een goedgekeurde factuur kan betaald worden: keur
ze eerst goed.

Was het een vergissing, open dan de fiche en kies onder **Meer…** de handeling **Betaling ongedaan maken**. Nimble vraagt
een bevestiging; de factuur blijft goedgekeurd. Wie wat deed, staat in het logboek van de fiche.

Is uw bank gekoppeld, dan duidt u een betaling niet met de hand aan: u punt ze af op [Afpunten](../finance/reconciliation.md#betalingen-aan-leveranciers),
tabblad **Betalingen**. De fiche toont die betalingen in het blok **Betalingen uit de bank**, met hun datum en bedrag. Werd
het verschil afgeboekt als korting voor contante betaling, dan staat die korting er als eigen regel bij, met **Korting contante
betaling**. Zo'n
betaling draait u niet terug met **Betaling ongedaan maken**, en zolang ze erop staat, trekt u ook de goedkeuring niet in:
Nimble verwijst dan naar het scherm [Bankverrichtingen](../finance/bank.md), waar u de afpunting ongedaan maakt.

### Betalen met een betaalbestand

Dit deel geldt enkel als de functie **Betaalbestand (SEPA)** aan staat op de pagina [Functies](../administration/features.md).

- Naast de titel van de lijst staat de knop **Betalen**. Die opent de pagina [Betalen](payments.md), waar u van de goedgekeurde
  facturen één SEPA-bestand voor uw bank maakt.
- Een factuur die in een betaalbestand zit, toont in de lijst onder haar status **In betaalbestand**, en op de fiche **In
  betaalbestand** met het nummer van het bestand. Dat blijft zo tot ze betaald is of het bestand ingetrokken wordt.
- Vraagt een factuur uit Peppol een andere rekening dan de relatiefiche van de leverancier, dan staat bovenaan de fiche **Andere
  rekening dan op de relatie**. Wijst u het aan, dan ziet u beide nummers. Betaald wordt op de rekening van de relatiefiche; kijk een
  nieuw nummer eerst na bij de leverancier (zie [Een factuur die een andere rekening vraagt](payments.md#een-factuur-die-een-andere-rekening-vraagt)).

Met de tweede keuzelijst naast de titel, **Alle statussen**, toont u enkel de aankoopfacturen die **Wacht op
goedkeuring**, **Niet betaald**, **Betaald**, **Goedgekeurd om te betalen** of **Vervallen** zijn. Wat u nog moet
nakijken, staat onder **Wacht op goedkeuring**; wat u nog moet betalen, onder **Goedgekeurd om te betalen**. Ze werkt samen met de keuzelijst voor facturen en
creditnota's: kies bijvoorbeeld **Enkel facturen** en **Vervallen** voor de facturen die al betaald hadden moeten zijn.

**Vervallen** betekent: nog niet betaald, en de vervaldatum is voorbij. Een creditnota vervalt nooit. Een factuur die
nog niet betaald is maar geen vervaldatum heeft, staat er niet bij; onder de lijst staat dan hoeveel zulke facturen er zijn.

!!! warning "Goedkeuren zegt niets over de inhoud"
    De vlag betekent alleen: *deze factuur mag betaald worden*. Ze zegt niet dat de prijzen kloppen of dat
    de levering in orde was. Dat verschil telt wanneer u achteraf een factuur betwist.

!!! warning "Uit Peppol komt nooit goedgekeurd binnen"
    Een factuur die uit de binnengekomen documenten ontstaat, staat altijd eerst op *Wacht op goedkeuring*.
    Dat is met opzet: het netwerk levert een document af, niet een beslissing.

### Het journaal naast de lijst

Klik rechts op de rail **Journaal** en kies een factuur in de lijst. Het paneel toont de tabbladen
**Taken**, **Notities**, **Bijlagen** en **Logboek** van die factuur, zonder dat u ze opent.

## Een factuur inbrengen

Krijgt u een factuur op papier of per e-mail, dan brengt u ze zelf in. Klik **Nieuwe aankoopfactuur**.

![Een aankoopfactuur die nog niet bewaard is, met de kaart Factuurgegevens ingevuld: Leverancier Thermotech Groothandel NV, Factuurnummer 2026-4471, Bedrag incl. btw, Datum, Vervaldatum en Soort Factuur, een leeg veld Nota en onderaan Bewaren en Annuleren.](../images/aankoopfactuur-nieuw-ingevuld.png)

Vul in de kaart **Factuurgegevens** in:

| Veld | Opmerking |
|---|---|
| **Leverancier** | Verplicht — kies uit uw relaties die als leverancier gemarkeerd zijn |
| **Factuurnummer** | Verplicht — het nummer van de leverancier |
| **Bedrag incl. btw** | Verplicht — groter dan nul, zoals het op het stuk staat. Ook bij een creditnota: Nimble zet er zelf het minteken voor |
| **Datum** | Verplicht — staat standaard op vandaag |
| **Vervaldatum** | Neem ze over van de factuur |
| **Betaalreferentie** | De gestructureerde mededeling die de leverancier vraagt, zoals op zijn factuur. Bij een factuur uit Peppol vult Nimble ze vanzelf in. Ze laat het [afpunten](../finance/reconciliation.md#betalingen-aan-leveranciers) uw betaling met zekerheid aan deze factuur koppelen |
| **Soort** | **Factuur** of **Creditnota**. Staat standaard op Factuur |
| **Bestelling** | Optioneel. De [bestelling](purchase-orders.md) waar de factuur bij hoort; de keuzelijst toont de bestellingen van de gekozen leverancier. Met **Naar de bestelling** opent u ze |
| **Nota** | Vrije tekst |

Klik **Bewaren**. Ontbreekt er een verplicht veld, dan noemt de melding bovenaan het veld bij naam. Na het
bewaren blijft de fiche open, zodat u meteen de scan kunt toevoegen.

Een nieuwe factuur staat op *Wacht op goedkeuring* en heeft als herkomst *Ingebracht*.

### De regels ingeven

Dit deel geldt enkel als de functie **Regels op aankoopfacturen** aan staat op de pagina
[Functies](../administration/features.md).

Een factuur die niet uit Peppol komt, krijgt dan het tabblad **Regels**. Daar geeft u de regels in zoals ze op de factuur
staan. Klik **Regel toevoegen**, vul de rij in en klik het schijfje achteraan de rij om ze op te slaan.
Klikt u meteen op **Bewaren** onderaan de fiche, dan neemt Nimble de rij die nog open staat mee. Een nieuwe rij waar u niets in wijzigde, valt weg.

| Kolom | Opmerking |
|---|---|
| **Omschrijving** | Verplicht. Wat er geleverd of gepresteerd werd |
| **Aantal** en **Eenheid** | Zoals op de factuur |
| **Eenheidsprijs** | Exclusief btw |
| **Btw** | 21 %, 12 %, 6 %, 0 %, **Verlegd**, **Intracommunautair** of **Vrijgesteld**. Een nieuwe regel krijgt de btw die u voor de leverancier instelde, anders 21 % |
| **Bedrag excl. btw** | Rekent Nimble: het aantal maal de eenheidsprijs |

Onder de regels staan het bedrag exclusief btw, de btw en het totaal van de regels. Klik daarna **Bewaren** onderaan de fiche.

- De regels moeten samen optellen tot het **Bedrag incl. btw** op het tabblad Algemeen. Doen ze dat niet, dan staat het
  verschil onder de regels en bewaart Nimble niets: pas de regels of het bedrag aan. Een halve cent per tarief, door
  afronding, mag.
- Bij het bewaren rekent Nimble de btw per tarief, het bedrag exclusief btw en de btw uit de regels.
- Is een regel al over projecten verdeeld op het tabblad Projecten, dan wijzigt u de regels pas nadat u die verdeling gewist
  hebt. De melding zegt om welke regel het gaat.
- Een factuur uit Peppol krijgt haar regels uit het document. Die wijzigt u niet.

Boekt u de facturen van een leverancier altijd met dezelfde btw, bijvoorbeeld **Verlegd** voor een buitenlandse
onderaannemer, stel die dan in op zijn relatiefiche, in het [blok Aankoopfacturen](../relations.md#blok-aankoopfacturen).

!!! info "Welke btw kiest u?"
    Kies de btw zoals u de factuur boekt, niet noodzakelijk zoals ze op het stuk staat. Een buitenlandse onderaannemer schrijft
    bijvoorbeeld *vrijgesteld* op zijn factuur omdat hij in zijn eigen land vrijgesteld is, terwijl u het werk hier misschien
    als verlegd boekt. Twijfelt u, vraag het dan aan uw boekhouder.

### Laten lezen door de AI

Hebt u in het portaal van ADM One een eigen **AI-sleutel** ingesteld en toestemming gegeven voor documentanalyse (met
het vinkje *Scans, foto's en pdf's*), dan staat bovenaan een nieuwe aankoopfactuur de kaart **Laten lezen door de AI**.
Sleep de scan of pdf van de factuur erin, of klik om ze te kiezen (pdf, JPG, PNG of WebP).

- De AI leest de leverancier, het factuurnummer, de datum, de vervaldatum, het totaal en de btw per tarief, en vult
  de velden voor. **Niets wordt bewaard tot u op Bewaren klikt.** Kijk alles na: de AI kan zich vergissen.
- De **leverancier** zoekt Nimble op zijn btw-nummer. Vindt het er geen (of meer dan één), dan blijft het veld leeg en
  noemt de melding de gelezen naam en het btw-nummer. Nimble maakt nooit zelf een leverancier aan.
- De **btw per tarief** neemt Nimble enkel over als ze optelt tot het totaal. Ze staat daarna onder het bedrag.
- Met de functie **Regels op aankoopfacturen** aan leest de AI ook de **regels** en zet ze op het tabblad Regels, met de btw
  zoals op het stuk. Ook enkel als ze optellen tot het totaal; anders zegt de melding dat. Heeft de leverancier een eigen btw
  op zijn relatiefiche, dan krijgt elke regel die, en noemt de melding wat het document vermeldde. Een bestaande factuur die al
  regels heeft, houdt ze.
- Het document hangt na het bewaren als bijlage aan de factuur, met de omschrijving *Gelezen door de AI*.
- De kosten van de AI betaalt u **rechtstreeks aan uw AI-leverancier**, via uw eigen sleutel.

Staat iets nog niet in orde in het portaal (geen sleutel, geen toestemming, of het vinkje voor scans uit), dan zegt
de kaart wat er ontbreekt.

!!! info "Hetzelfde nummer bij dezelfde leverancier kan niet"
    Een factuurnummer is uniek **per leverancier**. Twee leveranciers mogen elk een factuur *2026-001*
    hebben; dezelfde leverancier niet. Nimble weigert het tweede met een melding — anders stond dezelfde
    schuld twee keer open. Dat geldt ook wanneer de bestaande factuur in de prullenbak staat: herstel ze
    dan daar in plaats van ze opnieuw in te brengen.

!!! info "Nog geen leveranciers?"
    Dan toont het scherm geen formulier maar de melding dat u eerst een leverancier moet toevoegen bij
    **Relaties**. Een factuur hangt altijd aan een leverancier.

## De fiche

Dubbelklik een factuur in de lijst om haar fiche te openen. Bovenaan staan het factuurnummer en de
leverancier. Komt de factuur uit Peppol, dan staat er ook het label **Peppol**; is het een creditnota, het
label **Creditnota**.

Links staat het tabblad **Algemeen**, met dezelfde velden als bij het inbrengen. Een factuur uit Peppol heeft ook het tabblad
**Regels**, met de functie **Regels op aankoopfacturen** aan ook een andere factuur (zie [De regels ingeven](#de-regels-ingeven)), en elke bewaarde factuur het tabblad **Projecten** (zie [Een factuur aan een project toewijzen](#een-factuur-aan-een-project-toewijzen)). Rechts staan **Taken**,
**Notities**, **Bijlagen** en **Logboek**. Zie [Werken met een fiche](../fiches.md).

Onderaan staan **Bewaren** en **Annuleren**, en rechts daarvan **Archiveren**.

Bovenaan de fiche staat de status. Daarnaast staat **Goedkeuren** of **Markeren als betaald**; onder **Meer…** trekt u een
goedkeuring in of maakt u een betaling ongedaan. Zie [Een betaling aanduiden](#een-betaling-aanduiden).

### De scan toevoegen

Een gescande factuur of de e-mail waarmee ze kwam, zet u onder **Journaal** › **Bijlagen**. Zie
[Bijlagen](../bijlagen.md).

Hangt er een scan of pdf aan een factuur die niet uit Peppol komt, dan kan de AI ze lezen met **Uit bijlage lezen** in de
kaart **Laten lezen door de AI** (zie [Laten lezen door de AI](#laten-lezen-door-de-ai)). Op een bestaande factuur vult de AI
enkel **lege** velden in, zoals een ontbrekende vervaldatum of de btw per tarief. Staat er op het document iets anders dan op
de fiche, dan zegt de melding dat, en blijft de fiche zoals ze was.

### Een factuur aan een project toewijzen

Op het tabblad **Projecten** zegt u welk deel van de factuur een kost is voor welk project: een onderaannemer, de huur van een
stelling, materiaal dat rechtstreeks op de werf geleverd werd. Dat deel komt dan in de [nacalculatie van het
project](../work/projects.md#het-blok-nacalculatie), onder **Aankopen**.

- **Hele factuur naar project…** wijst alles in één keer toe aan één project. Bij een factuur zonder gekende btw vult u
  het bedrag exclusief btw zelf in.
- Bij een factuur met regels, uit Peppol of zelf ingegeven, staat elke regel er apart. Met **Verdelen…** naast een regel kiest u een project, of verdeelt
  u de regel over meerdere projecten, in een bedrag of een percentage.
- Bij een factuur zonder regels (papier of scan) voegt u met **Deel toevoegen** zelf een deel toe, met een omschrijving.
- Is de factuur aan een bestelling gekoppeld waarvan regels een project dragen, dan staat er **Overnemen uit bestelling …**
  zolang er nog niets toegewezen is. Het venster dat opent, staat ingevuld met een deel per project en het bedrag van de
  bestelling: wat ontvangen is, anders wat besteld is, maal de prijs. Pas aan waar de factuur afwijkt en klik **Bewaren**.
  Heeft een projectregel geen prijs, dan zegt het venster dat en vult u dat bedrag zelf in.

Bij een factuur met regels staan delen die aan geen factuurregel hangen, zoals het voorstel uit een bestelling, onder de
regels apart, onder **Delen zonder factuurregel**.

Wat niet toegewezen is, blijft gewoon op de factuur: dat is voorraad of een algemene kost. Bovenaan staat hoeveel er
toegewezen is, en hoeveel niet. Een toewijzing wijzigt niets aan het bedrag of de status van de factuur; ze kan dus ook
op een betaalde factuur.

!!! warning "Materiaal uit het magazijn wijst u hier niet toe"
    Materiaal dat de ploeg uit het magazijn meeneemt, komt in het project via de [werkbon](../work/work-sheets.md). Wijst u de
    factuur van datzelfde materiaal ook nog aan het project toe, dan telt het twee keer. Op het project waarschuwt Nimble
    wanneer een toegewezen regel hetzelfde artikel draagt als een werkbon van dat project.

#### Een bestelling voor een project, in het magazijn

Dit deel geldt enkel als de functie **Voorraadreservatie** aan staat op de pagina
[Functies](../administration/features.md).

Levert een bestelling in het magazijn, dan gaan haar regels met een project bij ontvangst in de voorraad (zie
[Voor een project, in het magazijn](purchase-orders.md#voor-een-project-in-het-magazijn)). Hun kost komt op het project
via de werkbon. **Overnemen uit bestelling …** neemt zo'n regel daarom niet over, en het venster zegt waarom, bijvoorbeeld
*1 regel voor een project ging naar het magazijn: haar kost komt via de werkbon.* Gingen alle projectregels naar het
magazijn, dan valt er niets over te nemen en staat enkel die zin in het venster.

## Een factuur archiveren

Is een factuur verkeerd ingebracht, klik dan op de fiche op **Archiveren** en bevestig. De factuur
verdwijnt uit de lijst en komt in de [prullenbak](../administration/recycle-bin.md). Van daaruit zet u ze
met **Herstellen** terug.

Een aankoopfactuur is een boekstuk en wordt dus nooit gewist. Zo blijft zichtbaar wat er ingebracht was.

Opent u een gearchiveerde factuur via een oude link, dan zegt de fiche dat ze in de prullenbak staat.

!!! warning "Een gearchiveerde Peppol-factuur komt niet opnieuw binnen"
    Nimble onthoudt uit welk document de factuur ontstond, ook in de prullenbak. Het document verschijnt dus
    niet opnieuw bij de binnengekomen documenten. Wilt u de factuur terug, herstel ze dan uit de prullenbak.

## Wat u hier niet doet

Het geld overmaken. U duidt hier aan dat een factuur betaald is; de betaling zelf doet u in uw bank. Met de functie
**Betaalbestand (SEPA)** maakt u daarvoor op [Betalen](payments.md) een bestand dat u in uw bank oplaadt.

!!! info "Rechten per handeling"
    Met de functie **Rechten per handeling** aan vraagt versturen het recht **Documenten versturen** en goedkeuren het recht **Goedkeuren
    en definitief maken**, bovenop het bewerkrecht. Zonder dat recht ziet u de knop niet. Zie
    [Versturen en goedkeuren](../administration/roles.md#versturen-en-goedkeuren).

## Zie ook

- [Binnengekomen documenten](peppol-inbox.md)
- [Betalen](payments.md)
- [Bijlagen](../bijlagen.md)
- [Prullenbak](../administration/recycle-bin.md)
- [Lijsten filteren](../lijsten-filteren.md)
- [Werken met een fiche](../fiches.md)
