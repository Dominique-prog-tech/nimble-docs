# Projecten

Een project is de werf waar alles aan hangt: offertes, werkorders, werkbonnen en facturen verwijzen
ernaar. Op het scherm **Projecten** houdt u de lijst bij. Op de projectfiche legt u de gegevens van één
werf vast, ziet u hoe de werf financieel en in uitvoering loopt, en volgt u de oplevering op.

## Het scherm openen

Klik in de zijbalk op **Werk → Projecten**.

## De lijst

![De projectenlijst met de kolommen Nummer, Naam, Klant, Status, Verantwoordelijke, Startdatum, Einde en Productiestatus met een gekleurd blokje; rechts de dichtgeklapte lade Journaal.](../images/projecten-lijst.png)

Standaard toont de lijst acht kolommen, zodat ze op een gewoon scherm past. **Projecttype**, **Verkoopfase**,
**Budget (excl. btw)**, **Besteld** en **Aangemaakt** zet u aan met **Kolommen kiezen** boven de lijst; Nimble onthoudt
uw keuze.

| Kolom | Wat het is |
|---|---|
| **Nummer** | Het projectnummer |
| **Naam** | Waar het project over gaat |
| **Klant** | De relatie waarvoor u werkt |
| **Status** | **Actief**, **In wacht** of **Afgewerkt**. Met de functie **Projecten financieel afsluiten** staat bij een afgesloten project het label **Afgesloten** |
| **Verantwoordelijke** | Wie het project opvolgt. Filter op uw eigen naam om uw projecten te zien |
| **Startdatum** / **Einde** | Wanneer het werk loopt |
| **Projecttype** | Wat voor werk het is, bijvoorbeeld Nieuwbouw |
| **Productiestatus** | Waar het werk op de werf staat. Het gekleurde blokje ervoor is de kleur die uw bedrijf aan die status gaf |
| **Verkoopfase** | Waar de zaak commercieel staat |
| **Budget (excl. btw)** | Het budget van het project, zonder btw. Leeg wanneer er geen budget is ingevuld |
| **Besteld** | Het vinkje **Besteld** van de fiche. Filter erop om te zien welke projecten nog niet besteld zijn |
| **Aangemaakt** | De dag waarop het project is aangemaakt. Sorteer erop om de jongste projecten bovenaan te zetten |

**Projecttype**, **Productiestatus** en **Verkoopfase** verschijnen alleen wanneer uw bedrijf waarden in die
keuzelijst heeft. Die lijsten
beheert u onder **Platformbeheer**.

- **Nieuw project** opent een lege fiche.
- **Inlezen** leest een lijst projecten in uit Excel of CSV. U ziet de knop als de functie
  [Gegevens inlezen](../administration/data-import.md) aan staat en u projecten mag wijzigen.
- Met **Lijst**, **Bord** en **Tijdlijn** naast de titel wisselt u tussen deze lijst, het [bord](#het-bord) en de [tijdlijn](#de-tijdlijn).
- Met **Zoeken** filtert u op alles wat in de lijst staat.
- De drie knoppen naast Zoeken zijn de filter, de kolomkiezer en **Exporteren**.
- Onderaan kiest u hoeveel rijen u per pagina wil zien.
- Met de functie **Projecten financieel afsluiten** toont de keuzelijst naast de titel ook **Af te sluiten**: de afgewerkte
  projecten die nog niet afgesloten zijn. Zie [Meerdere projecten samen afsluiten](#meerdere-projecten-samen-afsluiten).

Rechts zit de lade **Journaal**. Die hoort bij het project waarop uw cursor staat: klik een rij aan en klap
de lade uit met de pijl. U vindt er de taken, notities, bijlagen en het logboek van dat project, zonder de
fiche te openen.

!!! tip "Een project zonder einddatum"
    De kolom **Einde** mag leeg blijven. Dat komt voor bij een project dat op **In wacht** staat: er is
    een startdatum afgesproken, maar nog geen einde. Zodra de planning vastligt, vult u de datum aan.

## Het bord

Met **Bord** naast de titel ziet u dezelfde projecten als kaarten, met een kolom per status. Uw keuze tussen
**Lijst**, **Bord** en **Tijdlijn** blijft bewaard.

![Het projectbord: een kolom per productiestatus met het aantal projecten in de kop, en per project een kaart met de werfnaam, het projectnummer en de klant; bij een project met een open mijlpaal ook de volgende mijlpaal met haar datum, in het rood als ze te laat is; in een fase met een termijn toont de kaart hoe lang het project al in die fase staat, in het groen, oranje of rood.](../images/projecten-bord.png)

- De kolommen zijn de **productiestatussen** van uw bedrijf, in hun volgorde. Gebruikt uw bedrijf geen
  productiestatus, dan toont het bord de **verkoopfase**. Projecten zonder status staan in de laatste kolom,
  **Zonder status**.
- Een kaart toont bovenaan de werfnaam (of, als die leeg is, de projectnaam), daaronder het projectnummer en de
  klant. Klik een kaart om het project te openen.
- Mag u de planning bekijken, dan staat op de kaart ook de volgende [mijlpaal](#mijlpalen) die nog niet bereikt is, met
  een vlaggetje en de datum. Is ze te laat, dan staat ze in het rood.
- Heeft de productiestatus een **termijn** (zie [Productiestatussen](../administration/production-statuses.md)), dan toont de
  kaart hoe lang het project al in die status staat, bijvoorbeeld *6 d van 10*: groen, oranje vanaf de helft van de termijn
  en rood wanneer ze voorbij is. Gaat een project over zijn termijn, dan krijgt de verantwoordelijke de volgende ochtend een
  taak *Fase over tijd*, één keer per keer dat het project in die status komt.
- **Sleep** een kaart naar een andere kolom om de status van het project te wijzigen. De termijn begint dan opnieuw te lopen.
  Met de functie **Startklaar vóór de start** vraagt Nimble een reden wanneer u een project dat niet startklaar is naar de
  status van de start sleept. Zie [Toch starten](#toch-starten). Met de functie **Checklist per projectfase** doet ze dat ook bij een
  fase waarvoor nog verplichte punten open staan. Zie [Punten voor een latere fase](#punten-voor-een-latere-fase).
- Met de dubbele pijl rechts in de kolomkop klapt u een kolom **in**: ze wordt een smalle strook met haar naam en het
  aantal kaarten. Klik de pijl opnieuw om ze uit te klappen. Welke kolommen ingeklapt zijn, onthoudt Nimble per gebruiker.
- Met **Zoek project…** vindt u een project op nummer, naam, werfnaam, klant of gemeente. Een kolom toont
  hoogstens 50 kaarten; voor de rest gebruikt u het zoekvak of de lijst.

## De tijdlijn

Met **Tijdlijn** naast de titel ziet u de projecten op een tijdas: elk project met een ingepland blok of een
[mijlpaal](#mijlpalen) in de gekozen periode krijgt een rij.

![De tijdlijn van de projecten in een kwartaal met 6 projecten: per project een rij met een balk in de kleur van zijn productiestatus, onder meer P2026-001 en P2026-004, de mijlpalen als ruitjes, een verticale lijn op vandaag en de weekends licht getint.](../images/projecten-tijdlijn.png)

- De **balk** loopt van het eerste tot het laatste ingeplande blok van het project, in de kleur van zijn productiestatus. Op de
  balk staan het projectnummer en de klant; beweeg de muis erover voor de volledige naam en de datums.
- De **mijlpalen** staan als ruitjes: blauw als ze nog open zijn, rood als ze te laat zijn, grijs als ze bereikt zijn.
- Een verticale lijn markeert **vandaag**. In de periode **Kwartaal** zijn weekends en feestdagen licht getint.
- Met **Kwartaal**, **Halfjaar** en **Jaar** kiest u hoe lang de periode is. Met de pijlen links en rechts
  van **Vandaag** verschuift u ze. Nimble onthoudt uw keuze.
- Klik op een project om het te openen. Een blok verschuift u op het [planbord](planning.md); de tijdlijn toont wat daar staat.
- Met **Zoek project…** beperkt u de tijdlijn tot de projecten die u zoekt.

Een blok dat nog geen dag heeft (klaargezet), staat niet op de tijdlijn.

## De projectfiche

U opent een fiche door te dubbelklikken op een rij.

Bovenaan staan links de tabbladen **Algemeen**, **Overdracht**, **Voorbereiding**, **Planning**, **Onderhoud**, **Materiaal**
en **Oplevering**, en **Vorderingsstaten** bij een project met een aanvaarde offerte. Rechts staat **Journaal**, met
**Taken**, **Afspraken**, **Notities**, **Bijlagen**, **Documenten**, **Mails** en **Logboek**. Zie
[Werken met een fiche](../fiches.md#tabbladen).
Staat de functie **Prijsaanvragen** aan, dan staat na **Afspraken** ook **Prijsaanvragen**: de
[prijsaanvragen](../purchasing/price-requests.md) van dit project met hun stand. Klik een aanvraag om ze te openen.
Staat de functie **Materieel** aan, dan staat er ook **Materieel**: wat er nu op het project staat en wat er kwam en ging. Zie
[Materieel op een project of bij een medewerker](equipment.md#materieel-op-een-project-of-bij-een-medewerker).

Onderaan staat de knoppenbalk: **Bewaren**, **Projectdossier**, **Werfmap**, **Factureren in regie**, **Annuleren** en, apart rechts,
**Verwijderen**. De balk blijft staan terwijl u door de fiche scrolt.

- **Projectdossier** ziet u alleen wanneer u de financiële cijfers mag bekijken.
- **Werfmap** staat op elk bewaard project. Er staan geen bedragen in. Zie [De werfmap](#de-werfmap).
- **Factureren in regie** ziet u wanneer u mag factureren en het project een klant heeft. Zie [Factureren in regie](#factureren-in-regie).
- Mag u het project niet wijzigen, dan ziet u geen **Bewaren**, **Annuleren** en **Verwijderen**. U gaat
  terug met **Naar de lijst** bovenaan.
- **Verwijderen** vraagt eerst een bevestiging. Het project gaat naar de prullenbak.

Naast het nummer en de naam bovenaan staat het **materiaalsignaal** wanneer de werf binnenkort start en er nog
materiaal ontbreekt:

- **Materiaal: niet alles besteld** (rood): er staan materiaalregels op *te bestellen*, of projectartikelen die niet
  besteld zijn en niet uit de voorraad komen.
- **Materiaal: niet alles binnen** (oranje): alles is besteld, maar nog niet alles is geleverd.

De start is de eerste geplande dag op het [planbord](planning.md), anders de startdatum van het project. Hoeveel weken
vooraf het signaal verschijnt, stelt u in op [Opvolging](../administration/lead-follow-up.md) (standaard 2). Wat er
ontbreekt, ziet u op het tabblad [Materiaal](#tabblad-materiaal).

Staat de functie **Inkoopopvolging** aan, dan krijgt de verantwoordelijke van het project bij *niet alles besteld* ook een taak
**Materiaal bestellen**. Ze vinkt vanzelf af wanneer alles besteld is (zie [Opvolging](../administration/lead-follow-up.md#inkoop)).

### Tabblad Algemeen

![De projectfiche P2026-001 op het tabblad Algemeen: bovenaan de balk Belangrijke klantafspraken met de afspraak dat er niet gewerkt wordt vóór 8u30; de kaart Algemeen met links nummer, naam, klant, verantwoordelijke, verkoper met de uitleg eronder en de datums, rechts status, productiestatus, projecttype, verkoopfase, budget en het vinkje Besteld, en de omschrijving over de volle breedte; naast de titel het rode materiaalsignaal Materiaal: niet alles besteld, en onderaan de knoppenbalk met onder meer Werfmap.](../images/project-fiche.png)

De velden staan in twee kaarten: **Algemeen** en **Werf**.

| Veld | Opmerking |
|---|---|
| **Nummer** | Verplicht. Het projectnummer waarmee offertes en facturen naar deze werf verwijzen. Heeft uw bedrijf een [projectnummering](../settings/company-profile.md#projectnummering), dan staat er bij een nieuw project al een voorstel dat u mag overschrijven |
| **Naam** | Verplicht. Waar het project over gaat, in één zin |
| **Klant** | De relatie waarvoor u werkt. Kies uit de lijst; met het kruisje maakt u het veld weer leeg. Met **Naar de klantfiche** eronder opent u de fiche van die klant |
| **Verantwoordelijke** | Wie het project opvolgt. Kies uit de gebruikers van uw bedrijf. Dit is ook wie het dossier bij de overdracht overneemt |
| **Verkoper** | Op wiens naam de omzet en de marge van dit project in de [statistieken](../sales/statistics.md#marges) staan. Een project uit een aanvaarde offerte neemt de verkoper van die offerte over |
| **Omschrijving** | Ruimte voor wat er precies afgesproken is |
| **Status** | Waar het project staat: **Actief**, **In wacht** of **Afgewerkt**. Met de functie **Projecten annuleren** aan ook **Geannuleerd** (zie [Een project annuleren](#een-project-annuleren)) |
| **Productiestatus** | Waar het werk staat op de werf, bijvoorbeeld **In uitvoering**. Dit staat los van de status. Heeft de productiestatus een termijn, dan staat eronder hoe lang het project al in die status staat, in dezelfde kleuren als op [het bord](#het-bord). Kiest u een andere status, dan ziet u de nieuwe termijn pas na het bewaren |
| **Projecttype** | Wat voor werk het is, bijvoorbeeld **Nieuwbouw** |
| **Verkoopfase** | Waar de zaak commercieel staat — niet waar het werk staat |
| **Startdatum** / **Einddatum** | Wanneer het werk loopt |
| **Budget (excl. btw)** | Het budget van het project, zonder btw. Laat het leeg wanneer er geen budget is |
| **Besteld** | Vink aan wanneer het project besteld is |
| **Werf** | Naam of aanduiding van de werf, wanneer die anders heet dan het project |
| **Straat**, **Postcode**, **Gemeente** | Het adres van de werf. Typ in **Postcode** een postcode of een gemeentenaam en kies uit de lijst; **Gemeente** vult mee aan. Ligt de werf buiten België, dan typt u de postcode zelf |
| **Land** | Het land van de werf. Typ een deel van de naam en kies uit de lijst |
| **Werfcontact** | Het aanspreekpunt op de werf. Kies uit de contactpersonen van al uw relaties, dus ook van een architect of aannemer. Achter de naam staat bij welke relatie de persoon hoort |

**Productiestatus**, **Projecttype** en **Verkoopfase** staan er alleen wanneer uw bedrijf waarden in
die keuzelijst heeft.

Staat de functie **De projectfase volgt** aan, dan gaat de **Productiestatus** ook vanzelf vooruit na de gebeurtenissen die uw
bedrijf koos op [Opvolging](../administration/lead-follow-up.md#de-projectfase-volgt), bijvoorbeeld naar *Wacht op materiaal* na de
eerste bestelling of naar *Opgeleverd* na de oplevering. Onder **Journaal** › **Notities** staat dan een notitie met de reden, en de
wissel staat in het **Logboek**. Zet u de status zelf terug, dan verzet dezelfde gebeurtenis het project niet opnieuw.

Het werfadres is optioneel. Kiest u een **klant** terwijl het werfadres nog leeg is, dan neemt de fiche het adres
van de klant over, het land inbegrepen. Een werfadres dat al ingevuld is, blijft staan.

Heeft de klant extra [adressen](../relations.md#tabblad-adressen), dan staat bovenaan de kaart **Werf** de keuzelijst
**Een adres van de klant overnemen…**. Ze toont alle adressen van de klant, ook het hoofdadres. Kiest u er een, dan vult de
fiche de straat met het nummer, de postcode, de gemeente en het land in, en de werfnaam als die nog leeg is en het adres een
naam heeft. Het project is pas bewaard wanneer u op **Bewaren** klikt. Het werfadres blijft een eigen kopie op het project:
wijzigt het adres later bij de klant, dan blijft de werf zoals ze is.

Klikt u **Bewaren** terwijl **Nummer** of **Naam** leeg is, dan zegt de fiche bovenaan wat er ontbreekt.

#### De partijen van een project

Met de functie **Partijen op een project** aan staat onder de kaart **Werf** de kaart **Partijen**: wie er naast de klant bij dit project
hoort. U ziet per partij de rol, de naam, hoe u die persoon bereikt en uw opmerking. Klik op de naam om de fiche van die relatie te openen.

![De kaart Partijen op een project met een architect en een veiligheidscoördinator, elk met de naam en hoe u die persoon bereikt, en de knop Partij toevoegen.](../images/project-partijen.png)

Klik op **Partij toevoegen** en vul in:

- **Rol**: bijvoorbeeld architect of veiligheidscoördinator. De lijst beheert u op [Rollen op een project](../administration/project-party-roles.md).
- **Relatie** of **Contactpersoon**: minstens een van de twee. Zo noteert u een bureau, een persoon, of een persoon bij een bureau.
- **Opmerking**: vrij in te vullen.

Een partij is meteen bewaard. Met **Bewerken** past u ze aan of verwijdert u ze. De klant van het project blijft wie u factureert: een
partij verandert daar niets aan.

#### De blokken die Nimble invult

Onder de gegevens staan tot vier blokken die Nimble zelf invult. U kunt ze niet wijzigen. Ze verschijnen
op een bewaard project, en de laatste drie enkel wanneer er iets te tonen is.

#### Een project annuleren

Met de functie **Projecten annuleren** aan staat bij **Status** ook **Geannuleerd**, voor een project dat niet doorgaat. Zo'n project:

- telt niet meer mee in het orderboek, het onderhanden werk, de weekbezetting en de capaciteit;
- krijgt geen nieuwe werkorder of productieopdracht;
- geeft het materiaal vrij dat voor het project opzij lag.

Het project en alles wat eraan hangt blijft bewaard. Zet u de functie uit, dan blijft een geannuleerd project geannuleerd.

#### De werfstart aan de klant

Met de functie **Werfstart aan de klant** aan staat bovenaan het tabblad een band zodra de werf een start krijgt die de
klant nog niet kent, bijvoorbeeld *De werf start op dinsdag 8 december 2026. De klant kent dinsdag 15 december 2026.* Kreeg de klant nog
geen start, dan staat er *De werf is gepland vanaf …*.

![De band bovenaan het tabblad Algemeen van P2026-003: de werf start op een andere dag dan de klant kent, met de knoppen Klant verwittigen en Niet nodig.](../images/project-werfstart.png)

- **Klant verwittigen…** opent een mail aan de klant, in zijn taal, met de startdag en het werfadres: het sjabloon *Werf
  gepland* of *Werf verschoven* uit [Mailsjablonen](../settings/mail-templates.md). U past aan wat u wilt en verstuurt.
  Pas na het versturen onthoudt Nimble de start; de mail komt bij **Mails** in het journaal van het project.
- **Niet nodig** noteert dat de klant het al weet, bijvoorbeeld van een telefoontje. Er vertrekt geen mail.

De knoppen ziet wie het project mag bewerken. De start is de eerste dag op het [planbord](planning.md), of zonder ingepland
blok de **Startdatum** op de fiche. Binnen het kwartier na een nieuwe of verschoven start krijgt de **Verantwoordelijke** van
het project ook een taak *Werfstart P2026-003: klant verwittigen?*. Beide knoppen vinken die taak af. Verschuift de start
opnieuw voor er beslist is, dan komt er een nieuwe taak in de plaats.

Er komt geen band en geen taak:

- zodra de werf begonnen is: de start is voorbij, of er staat al een werkbon op het project;
- voor een project met een [onderhoudscontract](maintenance.md): dat verwittigt de klant per bezoek;
- voor een afgerond project.

Bij het aanzetten van de functie geldt de start die er dan staat als gekend: enkel wat daarna gepland of verschoven wordt,
geeft een band. In het **Logboek** ziet u wanneer de gekende start veranderde, en door wie.

!!! tip "Een afspraak met de klant op de werf"
    Plant u een werfbezoek of de laatste controle samen met de klant, maak dan een afspraak met **Klant verwittigen per
    mail**: de klant krijgt een bevestiging en een herinnering. Zie [De klant verwittigen](../crm/agenda.md#de-klant-verwittigen).

#### Het blok Financieel

![Het blok Financieel van P2026-001: Afgesproken € 5.442,04, opgebouwd uit offertes € 4.933,24 en meerwerk € 508,80 incl. btw, Gefactureerd € 0,00 oftewel 0% van het afgesproken bedrag, Nog te factureren € 5.442,04 en Openstaand € 0,00.](../images/project-financieel.png)

Alle bedragen in dit blok zijn **inclusief btw**, zodat u ze naast uw facturen en betalingen kunt leggen.

| Bedrag | Wat het is |
|---|---|
| **Afgesproken** | Het totaal van de aanvaarde offertes voor dit project, plus het goedgekeurde en gefactureerde [meerwerk](extra-work.md) met een bedrag |
| **Gefactureerd** | Wat er al gefactureerd is, met eronder het percentage van het afgesproken bedrag |
| **Nog te factureren** | Het verschil tussen die twee |
| **Openstaand** | Wat de klant nog moet betalen |

Telt er meerwerk mee, dan staat onder **Afgesproken** hoe het bedrag is opgebouwd, bijvoorbeeld *offertes
€ 4.933,24 + meerwerk € 508,80, incl. btw*. Het meerwerk telt aan het btw-tarief dat het vaakst op de aanvaarde
offertes staat, zoals op de [vorderingsstaat](../sales/progress-reports.md). In twee gevallen telt het niet mee, en
dan zegt een oranje regel waarom:

- een goedgekeurd meerwerk **zonder bedrag**;
- meerwerk op een project **zonder aanvaarde offerte**: er is dan geen afspraak om het aan toe te voegen, en geen
  btw-tarief.

Dezelfde regel geldt bij het uitreiken van een factuur (die waarschuwt wanneer het project boven het afgesproken
bedrag uitkomt) en in het [orderboek](../sales/order-book.md).

Is er meer gefactureerd dan afgesproken, dan staat **Nog te factureren** in het oranje, met *meer
gefactureerd dan afgesproken* eronder. Bij een prijsherziening of meerwerk zonder bedrag is dat gewoon, maar zo ziet u
het meteen. Is er meer
ontvangen dan gefactureerd, dan staat onder **Openstaand** *meer ontvangen dan gefactureerd*.

#### Het blok Uitvoering

Dit blok verschijnt zodra er een werkorder of gewerkte uren op het project staan, of met de functie
**Doorlooptijd** aan zodra er iets gepland of gewerkt is.

![Het blok Uitvoering met de Doorlooptijd in werkdagen, van de eerste tot de laatste werkbon en nog niet opgeleverd, met de geplande periode eronder, Gewerkte uren 56,5 u, Werkorders 1 en Goedgekeurd meerwerk 1 met € 480,00 geschat, en daaronder de regel van werkorder WO-2026-002 met datum, status Bezig en omschrijving.](../images/project-blok-uitvoering.png)

| Tegel | Wat ze toont |
|---|---|
| **Doorlooptijd** | Hoeveel werkdagen de werf duurde tegenover wat gepland was. Enkel met de functie [Doorlooptijd](../administration/features.md) aan: zie [De doorlooptijd](#de-doorlooptijd) |
| **Gewerkte uren** | De som van de uren op alle werkbonnen van dit project |
| **Werkorders** | Het aantal werkorders |
| **Werkbonnen met meerwerk** | Hoeveel meerwerken er nog beslist moeten worden. Staat er alleen als die er zijn |
| **Goedgekeurd meerwerk** | Hoeveel meerwerken goedgekeurd zijn, met het geschatte bedrag. Staat er alleen als die er zijn |

Draagt een goedgekeurd meerwerk geen bedrag, dan zegt de tegel dat het bedrag onvolledig is.

Daaronder staat elke werkorder met zijn nummer, geplande datum, status en omschrijving.

##### De doorlooptijd

Met de functie **Doorlooptijd** aan toont het blok hoeveel **werkdagen** de werf duurde, en hoeveel er gepland
waren. Werkdagen volgen de werkweek van uw [bedrijfsfiche](../settings/company-profile.md), zonder feestdagen.

| | Van | Tot |
|---|---|---|
| **Gepland** | De startdatum op de fiche | De einddatum op de fiche |
| **Werkelijk** | De eerste werkbon | De oplevering, of zonder oplevering de laatste werkbon |

Zonder start- en einddatum neemt Nimble de eerste en de laatste dag op het planbord. Een werkbon na de
oplevering, zoals een nabon of een service, telt niet mee: de werf was toen al klaar.

Ernaast staat hoeveel werkdagen de werf **langer** of **korter dan gepland** duurde. Het gaat om de duur, niet om
de datum: een werf die een week later start en twee dagen na de geplande einddatum klaar is, duurde korter.
Zolang het project niet opgeleverd of afgerond is, staat er *nog niet opgeleverd*, en een verschil enkel wanneer
de werf al langer duurt dan gepland.

!!! tip "Vul de opleverdatum in"
    Op het tabblad [Oplevering](#tabblad-oplevering). Zonder oplevering eindigt de doorlooptijd bij de laatste werkbon.

#### Het blok Nacalculatie

De nacalculatie zet de werkelijke kosten van de werf tegenover wat u gefactureerd hebt. Het blok verschijnt
zodra er kosten of facturen op het project staan. Alle bedragen zijn hier **exclusief btw**: btw is geen
opbrengst. Enkel de onkosten staan inclusief btw, zoals op het ticket.

![Het blok Nacalculatie met de tegels Loonkost, Materiaalkost, Aankopen, Onkosten, Opbrengst, Brutowinst, Nog niet gefactureerd en Marge, daaronder Geraamde kost, Werkelijke kost en Afwijking, en het oranje kader over uren zonder uurkost en materiaal zonder aankoopprijs.](../images/project-blok-nacalculatie.png)

| Tegel | Wat ze toont |
|---|---|
| **Loonkost** | De uren op de werkbonnen maal de **Uurkost** van elke medewerker, met eronder het aantal uren. Zit er reistijd bij, dan staat eronder ook hoeveel: *waarvan 6 u reistijd*. Met de functie [Uren goedkeuren](timesheet.md#uren-goedkeuren) aan staat er ook hoeveel uren nog niet goedgekeurd zijn, bijvoorbeeld *8 u op dit project nog niet goedgekeurd*; ze tellen wel mee in de loonkost |
| **Materiaalkost** | Het verbruikte materiaal, op de werkbonnen en de geleverde leverbonnen van dit project, aan de huidige aankoopprijs van het artikel. Wat er met een [retour van de werf](#retour-van-de-werf) terugkwam, gaat eraf |
| **Aankopen** | Wat er van aankoopfacturen aan dit project [toegewezen](../purchasing/purchase-invoices.md#een-factuur-aan-een-project-toewijzen) is. Enkel als er iets toegewezen is |
| **Onkosten** | Wat medewerkers voor dit project voorschoten: parking, brandstof, een maaltijd (zie [Onkosten](expenses.md)). **Inclusief btw**, zoals ze terugbetaald worden. Enkel als er onkosten zijn |
| **Opbrengst** | Wat er gefactureerd is, zonder btw |
| **Brutowinst** | Opbrengst min loonkost, materiaalkost, aankopen en onkosten |
| **Nog niet gefactureerd** | De gemaakte kosten waar nog geen factuur tegenover staat. Dit is wat het werk gekost heeft, niet wat het waard is |
| **Marge** | De brutowinst als percentage van de opbrengst. Bij een lopend project heet deze tegel **Marge tot nu**, zonder kleur: er kunnen nog kosten komen |
| **Verwachte marge** | Enkel bij een lopend project: de marge die overblijft als het werk loopt zoals geraamd |

Maakt uw eigen atelier iets voor dit project met een [productieopdracht](production-orders.md), dan zit die kost al in
de tegels. Onder de tegels staat dan hoeveel ervan uit eigen productie komt, bijvoorbeeld *Waarvan eigen productie:
€ 1.250,00, 18 u*. Dezelfde regel staat in het projectdossier.

Een paar gevallen om te kennen:

- Is er nog niets gefactureerd, dan tonen **Brutowinst** en **Marge** een streepje met *nog niets
  gefactureerd*. Een lopend project leest dan niet als verlieslatend.
- Staat er omzet maar geen enkele kost, dan tonen ze een streepje met *geen kosten geboekt*.
- Is er meer gefactureerd dan er aan kosten geboekt is, dan heet de vijfde tegel **Vooruit gefactureerd**.
- De **Verwachte marge** vergelijkt wat u afgesproken hebt, de aanvaarde offertes en het goedgekeurde meerwerk, met de geraamde kost. Is er
  al meer kost geboekt dan geraamd, dan telt de geboekte kost, en dat staat erbij.
- Elke offerteregel met een bedrag heeft daarvoor een kostprijs nodig: die op de regel, of anders de aankoopprijs van het artikel. Ontbreekt er
  een, dan toont de tegel een streepje met bijvoorbeeld *2 offerteregels zonder kostprijs*.
- De **Marge** van een afgewerkt project en de **Verwachte marge** van een lopend project kleuren groen, oranje of rood volgens de margegrenzen op de
  [Bedrijfsfiche](../settings/company-profile.md). Zonder grenzen staat er *geen margegrenzen ingesteld*, en
  kleurt ze enkel rood bij verlies.

Staat er een aanvaarde offerte op het project, dan volgen nog drie bedragen:

| Bedrag | Wat het is |
|---|---|
| **Geraamde kost** | De aankoopprijs van de regels op de aanvaarde offerte |
| **Werkelijke kost** | Loonkost plus materiaalkost plus aankopen plus onkosten |
| **Afwijking** | Het verschil, in euro en in procent. Rood wanneer de werf duurder uitvalt dan geraamd |

!!! warning "Een oranje kader betekent: de cijfers zijn onvolledig"
    Nimble telt een ontbrekende prijs niet stilzwijgend als nul. Ontbreekt er iets, dan staat er onder het
    blok een oranje kader. Het zegt welk cijfer daardoor verkeerd staat, en waarom:

    - uren op een medewerker zonder uurkost;
    - verbruikt materiaal op een artikel zonder aankoopprijs;
    - uren op een werkbon zonder medewerker;
    - geen enkele geboekte kost.

    Ook regels op de aanvaarde offerte zonder aankoopprijs worden gemeld: de geraamde kost staat dan te
    laag. Vul de ontbrekende gegevens aan op de medewerker- of artikelfiche, dan klopt de nacalculatie.

#### Nacalculatie per werksoort

Dit blok staat er enkel als de functie **Werksoorten** aan staat op de pagina [Functies](../administration/features.md),
en enkel voor wie de cijfers van het project mag zien, zoals het blok Nacalculatie. Het staat boven dat blok en zet
per werksoort de begroting naast wat er gewerkt is. De bedragen zijn exclusief btw.

| Kolom | Wat ze toont |
|---|---|
| **Werksoort** | De werksoort, met haar kleur. Werkuren zonder werksoort op de werkbon staan op een aparte regel **Zonder werksoort** |
| **Begroot** | De begrote uren: uit de aanvaarde offertes en de correcties. Zie [Uren per werksoort](#uren-per-werksoort) |
| **Begrote kost** | De begrote uren maal de kostprijs op de offerte |
| **Gepresteerd** | De werkuren op de werkbonnen met die werksoort |
| **Loonkost** | Die uren maal de **Uurkost** van elke medewerker |
| **Verschil** | Begrote kost min loonkost. In het rood als de loonkost hoger is |
| **Signaal** | Hetzelfde signaal als op het tabblad Planning: **Binnen budget**, **Dreigt** of **Overschreden** |

Onder de tabel zegt een melding wanneer een cijfer te laag staat: begrote posten zonder kostprijs op de offerte, uren van
medewerkers zonder uurkost, of correcties, die geen kostprijs hebben en dus enkel in de uren meetellen.

#### Nacalculatie per artikelgroep

Dit blok staat er enkel als de functie **Nacalculatie per artikelgroep** aan staat op de pagina
[Functies](../administration/features.md), en enkel voor wie de cijfers van het project mag zien, zoals het blok Nacalculatie.
Het staat tussen de nacalculatie per werksoort en het blok Nacalculatie, en zet per artikelgroep (de familie van het artikel,
zoals sanitair of tegels) het begrote materiaal naast wat er werkelijk verbruikt en aangekocht is. Is er niets begroot,
verbruikt of aangekocht, dan staat het blok er niet. De bedragen zijn exclusief btw.

| Kolom | Wat ze toont |
|---|---|
| **Artikelgroep** | De familie van het artikel. Wat geen artikel heeft, staat op een aparte regel **Zonder artikel**: een vrije regel op de offerte, of een regel van een aankoopfactuur waarvan de leverancierscode bij geen artikel hoort |
| **Begroot** | Het materiaal uit de aanvaarde offertes, tegen de kostprijs op de offerte. Een onderdeel van een samenstelling telt tegen zijn aankoopprijs van vandaag. Een dienst telt hier niet: die staat bij de werksoorten |
| **Verbruikt** | Het materiaal op de werkbonnen en de geleverde leverbonnen, tegen de aankoopprijs van vandaag |
| **Aangekocht** | De delen van aankoopfacturen op dit project |
| **Verschil** | Begroot min verbruikt en aangekocht. In het rood als er meer verbruikt en aangekocht is dan begroot |
| **Verschil %** | Dat verschil tegenover het begrote bedrag |
| **Signaal** | **Overschreden** als er meer verbruikt en aangekocht is dan begroot, anders **Binnen budget**. Zonder begroting geen signaal |

Verbruikt en aangekocht zijn dezelfde bedragen als in het blok Nacalculatie, alleen verdeeld per groep: onderaan telt de
regel **Totaal** ze op. Onder de tabel zegt een melding wanneer een cijfer te laag staat: begrote regels zonder kostprijs op de
offerte, of verbruikt materiaal van een artikel zonder aankoopprijs.

**De taak Materiaal overschreden.** Komt een artikelgroep op **Overschreden**, dan maakt de ochtendronde een taak voor de
verantwoordelijke van het project: *Materiaal overschreden*, met de artikelgroep, het nummer en de naam van het project. De
taak zegt hoeveel er verbruikt en aangekocht is tegenover het begrote bedrag. Ze staat in [Taken](../crm/tasks.md) en in het
journaal van het project. Per artikelgroep en project komt die taak één keer, en enkel voor een lopend project. De regel
**Zonder artikel** geeft geen taak: daar staat elke aankoopregel waarvan de code bij geen artikel hoort, ook als hij eigenlijk
bij een begrote groep past. Wat de ronde deed, staat bij [Opvolging](../administration/lead-follow-up.md#het-logboek-van-de-rondes),
ronde **Materiaal overschreden per artikelgroep**.

#### Het blok Aankopen voor dit project

Is er een deel van een aankoopfactuur aan het project toegewezen, dan staat onder de nacalculatie het blok **Aankopen voor
dit project**: per deel de datum, de leverancier, het factuurnummer, de omschrijving en het bedrag exclusief btw, met het
totaal. Een creditnota staat er met een negatief bedrag.

Klik op het factuurnummer om het document van de leverancier in een venster te openen, ook als maar een deel van die
factuur bij dit project hoort.

Draagt een toegewezen regel hetzelfde artikel als een werkbon van dit project, dan staat erbij: *Dit artikel staat ook op een
werkbon van dit project: telt het niet twee keer?* Dat is een waarschuwing, geen fout: tien buizen rechtstreeks op de werf
geleverd en twee uit het magazijn kunnen allebei kloppen.

#### Het blok Offertes en facturen

Hier staan de offertes en facturen van dit project, met nummer, datum, status en bedrag. Een creditnota
draagt een eigen label. Klik op een nummer om het document te openen.

Kwam een offerte uit een [opmeting](../crm/opmeting.md), dan staat die er ook bij, met de opgemeten maten. Het blok heet dan
**Opmetingen, offertes en facturen**.

### Tabblad Overdracht

Op dit tabblad legt u vast wanneer verkoop het dossier aan de projectleiding overdroeg. Dat is het begin
van de uitvoering, zoals het tabblad Oplevering hieronder het einde vastlegt.

**Overgedragen op** is de datum waarop de projectleiding het dossier overnam. Vanaf die datum is zij
verantwoordelijk. Blijft het veld leeg, dan geldt het dossier als nog niet overgedragen.

**Overgedragen aan** is wie het dossier overneemt. Dat is de **Verantwoordelijke** van het project: het is
hetzelfde veld als op het tabblad Algemeen. Kiest u hier iemand, dan staat die persoon daar ook.

Werd hier vroeger een naam getypt, dan ziet u die onder het veld als **Vroeger
ingevuld**. Die tekst gaat niet verloren, maar u kunt hem niet meer wijzigen. Kies de persoon uit de lijst
om het veld opnieuw in te vullen.

In **Afspraken of reden** zet u wat er bij de overdracht is afgesproken. Ging het dossier terug naar
verkoop omdat er iets ontbrak, zet dan hier waarom. Zo staat bij het dossier zelf wat er misging.

!!! warning
    **Typt u een reden zelf in het veld, dan vervangt ze wat er stond.** Het veld draagt één tekst. Wilt u een
    verloop bijhouden, zet dan de vorige reden erbij in plaats van hem te vervangen. De knop
    [Terugsturen naar verkoop](#terugsturen-naar-verkoop) doet dat vanzelf.

#### Belangrijke klantafspraken

Met de functie **Belangrijke klantafspraken** aan staat op dit tabblad het veld **Belangrijke klantafspraken**: wat de klant
uitdrukkelijk vroeg en wat op de werf niet mag misgaan, bijvoorbeeld *de hond blijft binnen* of *niet beginnen vóór 8 uur*. Is het
ingevuld, dan staat het als opvallende balk bovenaan het project, de werkorder en de werkbon, zodat wie er werkt het meteen ziet.

#### Terugsturen naar verkoop

Met de functie **Overdracht terugsturen** aan staat op een overgedragen project de knop **Terugsturen naar verkoop**. Gebruik ze
wanneer er iets ontbreekt om het werk te starten.

1. Bewaar eerst uw wijzigingen: met onbewaarde wijzigingen weigert de knop.
2. Klik **Terugsturen naar verkoop** en vul de **Reden** in. Ze is verplicht.
3. Bevestig. De datum bij **Overgedragen op** valt weg, de reden komt met de datum van vandaag bovenaan **Afspraken of reden**, en de
   verkoper van het project krijgt een taak **Overdracht teruggestuurd**.

Met deze knop gaat de vorige tekst niet verloren: hij blijft onder de nieuwe reden staan, zodat het veld leest als een geschiedenis
van boven naar onder. Heeft het project geen verkoper, dan staat de taak zonder toewijzing in de [takenlijst](../crm/tasks.md).

#### Wat er klaar moet zijn

Op een nieuw project dat nog niet bewaard is, staat hier *Bewaar het project eerst.* Daarna kijkt Nimble na wat er
ontbreekt.

Ontbreekt de **klant** of het **werfadres** (straat en gemeente), dan staat er bovenaan een melding. Zonder
die twee kan de projectleider niets plannen: er is geen opdrachtgever en geen plaats om naartoe te gaan.

De velden blijven wel invulbaar. Dat is met opzet: een dossier dat u vroeger al hebt overgedragen, kan zo
alsnog zijn datum krijgen zonder dat u eerst een adres moet verzinnen.

!!! info
    De postcode en het land tellen niet mee voor deze melding. Bij bestaande dossiers staan die velden vaak
    leeg terwijl het adres wel bruikbaar is.

### Tabblad Voorbereiding

Hier staat wat er klaar moet zijn vóór de werf start. Een nieuw project krijgt de **standaardlijst** van uw
bedrijf, die u beheert op [Werfvoorbereiding](../administration/site-preparation.md); bij een bestaand project voegt u ze toe met **Standaardlijst toevoegen**.

- Vink een punt af zodra het in orde is. Nimble noteert de datum.
- Kies per punt een **Verantwoordelijke**: wie ervoor zorgt. U kiest uit de gebruikers van uw bedrijf, zoals bij de
  verantwoordelijke van het project. Die persoon ziet het punt ook bij zijn [taken](../crm/tasks.md).
- Vul bij **Tegen** in tegen wanneer het klaar moet zijn. Dat kan op elk punt, ook achteraf: de punten uit de
  standaardlijst komen binnen zonder datum. Met het kruisje in het veld wist u de datum weer.
- Met **Punt toevoegen** zet u er een eigen punt bij, verplicht of niet. Met het rode ✕ schrapt u een punt
  dat voor dit project niet geldt.

Bovenaan staat hoever het project is, bijvoorbeeld *3 van 7 verplichte punten afgevinkt*. Het project is
**startklaar** wanneer alle verplichte punten afgevinkt zijn. Een project zonder één punt is niet startklaar:
dan is er nog niets voorbereid.

De open punten van alle projecten samen ziet u op [Openstaande punten](open-points.md).

#### Punten voor een latere fase

Niet alles moet klaar zijn vóór de start. Een keuringsattest hebt u pas nodig vóór de oplevering. Met de functie **Checklist per
projectfase** aan kiest u per punt bij **Nodig vóór fase** de productiestatus waarvoor het klaar moet zijn. Laat u het leeg, dan staat er
**Start van de werf**: het punt moet klaar zijn vóór de werf start.

- Een punt voor een fase ná de start houdt het project niet tegen om **startklaar** te zijn. Daarvoor moet Nimble weten welke status de start
  is. Dat kiest u op [Opvolging](../administration/lead-follow-up.md#startklaar-voor-de-start). Zonder die keuze telt elk punt mee.
- Gaat het project naar die fase, of naar een latere, terwijl een verplicht punt nog open staat, dan opent het venster **Checklist niet
  rond**. Het noemt de punten. Met **Annuleren** blijft het project waar het was. Met **Toch doorgaan** vult u een **Reden** in, die als
  notitie bij het project komt.
- Zet u een project terug naar een vroegere fase, dan vraagt Nimble niets.

Verzet [De projectfase volgt](../administration/lead-follow-up.md#de-projectfase-volgt) het project vanzelf, dan krijgt niemand een vraag. De
notitie van die wissel noemt dan wel de punten die nog open stonden.

#### Toch starten

Met de functie **Startklaar vóór de start** aan vraagt Nimble een reden wanneer de werf start terwijl het project niet
startklaar is. Dat gebeurt op twee momenten:

- u zet een [werkorder](work-orders.md) van het project op **Bezig**;
- u brengt het project naar de **productiestatus van de start**, op de fiche of door de kaart op het [bord](#het-bord) te
  slepen. Welke status dat is, kiest u op [Opvolging](../administration/lead-follow-up.md#startklaar-voor-de-start).

Het venster **Project niet startklaar** noemt de verplichte punten die nog open staan, of meldt dat het project geen
voorbereiding heeft. U hebt dan twee keuzes:

- **Annuleren**: er wordt niets bewaard. U werkt eerst de voorbereiding af.
- **Toch starten**: u vult bij **Reden** in waarom de werf toch begint, bijvoorbeeld *dringende herstelling, vergunning
  volgt*. Zonder reden gaat het niet. Nimble bewaart de wijziging, en de reden komt als notitie bij het project, onder
  **Journaal** › **Notities**, met de punten die nog open stonden.

Niets wordt geblokkeerd: de planning, de app en de werkbonnen werken zoals altijd. Zet
[De projectfase volgt](../administration/lead-follow-up.md#de-projectfase-volgt) het project vanzelf naar de start, dan vraagt
niemand iets, maar de notitie van die wissel zegt wel dat het project niet startklaar was.

### Tabblad Planning

Hier staan de blokken van dit project, dezelfde als op het [planbord](planning.md). Elke rij toont de **Dag**,
tot wanneer het blok loopt (**Tot**, in werkdagen: weekend en feestdagen tellen niet mee), de **Duur**, de
**Ploeg**, de **Omschrijving** en de **Werkorder**. Klik op een datum om die week op het planbord te openen.
Helemaal bovenaan staat het blok [Mijlpalen](#mijlpalen).

![Het tabblad Planning van een project: bovenaan Uren per werksoort, met per werksoort de uren uit de offertes, de correcties, begroot, gepland, open en gepresteerd; daaronder de mijlpalen, de geplande periode en het aantal ploegdagen, en de lijst met een blok met dag, ploeg en werkorder, en een klaargezet blok zonder dag.](../images/project-planning.png)

- Met **Blok toevoegen** zet u een blok voor dit project klaar. Laat de **Dag** leeg als u nog niet weet
  wanneer: het blok staat dan op het planbord bij **Nog in te plannen**, met zijn duur, tot u het op een dag zet.
- Dubbelklik op een rij om het blok bij te stellen of te verwijderen, in hetzelfde venster als op het planbord.
  Het project ligt hier vast.
- Met **Tijdlijn** rechts boven de blokken ziet u dezelfde blokken als balken over de weken: een rij per ploeg, met bovenaan een rij
  **Mijlpalen**. Klik op een balk om het blok te openen. **Lijst** brengt u terug; Nimble onthoudt uw keuze.

![Het tabblad Planning van P2026-001 als tijdlijn: bovenaan de drie mijlpalen Ruwbouw klaar, Keuring en Oplevering, daaronder de geplande periode met Ploegdagen 3 en de tijdlijn met een rij Mijlpalen met drie ruitjes en een rij Ploeg sanitair met drie blokken.](../images/project-planning-tijdlijn.png)

Boven de blokken staat van wanneer tot wanneer het project gepland is, hoeveel ploegdagen het samen telt en hoeveel
blokken nog klaargezet staan. De **Startdatum** en **Einddatum** op het tabblad Algemeen passen zich daar niet
vanzelf aan: die vult u zelf in.

Het tabblad ziet u enkel wanneer u de planning mag bekijken; blokken toevoegen of wijzigen vraagt het recht
om de planning te bewerken.

#### Uren per werksoort

Dit blok staat er enkel als de functie **Werksoorten** aan staat op de pagina [Functies](../administration/features.md).
Het staat helemaal bovenaan het tabblad, boven de mijlpalen, en zet per werksoort de uren van het project naast elkaar.

| Kolom | Wat ze toont |
|---|---|
| **Werksoort** | De werksoort, met haar kleur |
| **Uit de offertes** | De uren uit de aanvaarde offertes van dit project. Een dienst met een werksoort telt voor zijn aantal maal de **Uren per eenheid** van de [dienst](../inventory/articles.md#werksoort-en-uren-per-eenheid); een offerteartikel telt de diensten uit zijn samenstelling. Een optie telt enkel als ze gekozen is |
| **Correcties** | Wat er met de hand bij kwam of af ging |
| **Begroot** | Uit de offertes plus de correcties |
| **Gepland** | De uren van de planningsblokken met die werksoort, ook de klaargezette. Eronder staat hoeveel daarvan klaargezet is, bijvoorbeeld *waarvan 8 u klaargezet* |
| **Open** | Begroot min gepland. In het rood als er meer gepland is dan begroot |
| **Gepresteerd** | De werkuren op de werkbonnen van dit project met die werksoort |
| **Signaal** | Of de werksoort binnen de begroting blijft, zie hieronder. Zonder begroting staat er geen signaal |

Het signaal:

- **Binnen budget** (groen): wat gepresteerd is plus wat er vanaf vandaag nog gepland staat, blijft binnen de begroting.
- **Dreigt** (oranje): wat gepresteerd is blijft binnen de begroting, maar met wat er nog gepland staat erbij komt het
  erboven.
- **Overschreden** (rood): er is meer gepresteerd dan begroot.

Onder de tabel staat, als dat voorkomt, hoeveel uren er op de werkbonnen zonder werksoort staan, en welke diensten op de
offertes geen werksoort hebben: die tellen niet mee. Staat er nog geen begroting, dan leest u *Nog geen begrote uren: geen
aanvaarde offerte met diensten met een werksoort, en geen correcties.*

- **Inplannen** staat bij elke werksoort met open uren. Het opent het venster van het [planbord](planning.md) met de
  werksoort en de open uren al ingevuld; zodra u een ploeg kiest, stelt Nimble een duur voor. Daarvoor hebt u het recht
  nodig om de planning te bewerken.
- **Correctie** voegt uren toe aan de begroting of trekt ze af, bijvoorbeeld voor extra werk dat na het plaatsbezoek
  afgesproken is. Vul de **Werksoort**, de **Uren** (meer dan 0 telt erbij, minder dan 0 trekt af) en een **Toelichting**
  in; alle drie zijn verplicht. Daarvoor hebt u het recht nodig om projecten te bewerken.

De correcties staan onder de tabel, bij **Correcties**, met de datum, wie ze maakte, de werksoort, de uren en de
toelichting. Met **Verwijderen** gaat een correctie naar de [prullenbak](../administration/recycle-bin.md).

**De taak Uren overschreden.** Komt een werksoort op **Overschreden**, dan maakt de ochtendronde een taak voor de
verantwoordelijke van het project: *Uren overschreden*, met de werksoort, het nummer en de naam van het project. De taak zegt
hoeveel uren er gepresteerd zijn tegenover hoeveel er begroot zijn, en vraagt de begroting of het vervolg van de werf na
te kijken. Ze staat in [Taken](../crm/tasks.md) en in het journaal van het project. Per werksoort en project komt die taak
één keer. Wat de ronde deed, staat bij [Opvolging](../administration/lead-follow-up.md#het-logboek-van-de-rondes), ronde
**Uren overschreden per werksoort**.

#### Mijlpalen

Een mijlpaal is een moment dat telt in het project: een keuring, de oplevering, een plaatsing. De mijlpalen staan bovenaan
het tabblad **Planning**, boven de planningsblokken.

![Het blok Mijlpalen bovenaan het tabblad Planning van project P2026-001: Ruwbouw klaar met de groene badge Bereikt op en de datum, Keuring met de rode badge Te laat en de opmerking Keurder belt de dag voordien, en Oplevering die nog open staat, elk met de knop Bewerken, en daaronder Mijlpaal toevoegen.](../images/project-mijlpalen.png)

Per mijlpaal staan de datum, de naam en de opmerking. Een badge zegt hoe ze ervoor staat:

- **Bereikt op** met de datum, in het groen: de mijlpaal is bereikt.
- **Te laat**, in het rood: de datum is voorbij en de mijlpaal is nog niet bereikt.

Klik op **Mijlpaal toevoegen** voor een nieuwe mijlpaal, of op **Bewerken** naast een mijlpaal. Mag u de planning niet
bewerken, dan staat er **Bekijken** en leest u de mijlpaal zonder ze te kunnen aanpassen.

| Veld | Uitleg |
|---|---|
| **Naam** | Verplicht, bijvoorbeeld *Keuring* of *Oplevering* |
| **Datum** | Verplicht. Wanneer de mijlpaal gepland is |
| **Bereikt op** | De dag waarop de mijlpaal bereikt is. Leeg zolang dat niet zo is |
| **Opmerking** | Een opmerking voor uw eigen team |

Onder de velden staat wat de klant ervan ziet: staat de planning in het klantenportaal aan, dan ziet hij de naam en de
datum, nooit de opmerking. Zie [Portaal voor uw klanten](../crm/portaal-voor-klanten.md#een-project).

**Bewaren** in het venster bewaart de mijlpaal meteen. **Verwijderen** zet ze na bevestiging in de **Prullenbak**, waar u
ze kunt herstellen. Wie de planning mag bewerken, mag ook de mijlpalen bewerken.

Een mijlpaal staat ook op het [planbord](planning.md#het-bord), in de kop van haar dag, en op het [projectbord](#het-bord)
staat per project de volgende mijlpaal die nog niet bereikt is.

### Tabblad Onderhoud

Hier legt u een onderhoudscontract vast: het **contract** met zijn looptijd en prijs, de **installaties** van het project en
de **onderhoudsbezoeken** die terugkomen. Nimble zet elk bezoek op tijd klaar als werkorder. Alles daarover staat op
[Onderhoud](maintenance.md#het-tabblad-onderhoud-van-het-project).

### Tabblad Materiaal

Hier staat het materiaal voor dit project, in twee lijsten die elk de helft van het tabblad krijgen en elk
apart scrollen.

Heeft het project [productieopdrachten](production-orders.md), dan staat erboven een regel **Eigen productie:** met hoeveel
opdrachten het zijn en hoeveel er klaar zijn, bijvoorbeeld *2 opdrachten, 1 klaar*, en het nummer van elke opdracht. Klik op
een nummer om de opdracht te openen. Geannuleerde opdrachten tellen niet mee.

Met de functie **Retour van de werf** aan staat er ook een regel **Retour van de werf:** met hoeveel retouren er op dit project
geboekt zijn. Zie [Retour van de werf](#retour-van-de-werf).

![Het tabblad Materiaal van P2026-001: bovenaan de Materiaallijst met titels, regels en hun status, onderaan de Projectartikelen met hun leverancier.](../images/project-materiaal.png)

#### Materiaallijst

Een regel is wat er nodig is: een omschrijving, een aantal en een eenheid, met eventueel een uitgebreide
omschrijving eronder. Met **Titel toevoegen** zet u er een kop tussen, bijvoorbeeld *Afbraakwerken*.

Elke regel heeft een **status**: waar het materiaal op dit moment is.

| Status | Betekenis |
|---|---|
| **Te bestellen** | Nog niets besteld |
| **In bestelling** | Besteld, nog niet binnen |
| **In magazijn** | Binnen, ligt klaar in het magazijn |
| **Op de werf** | Geleverd op de werf |

- **Nieuwe regel** voegt een regel toe; dubbelklik op een regel om ze te wijzigen of te verwijderen.
- Vink regels aan om hun status in één keer te wijzigen: kies de status en klik **Status zetten**.
- Sleep een regel aan het handvat links om de volgorde te wijzigen.
- **Overnemen uit offerte** haalt het materiaal uit de aanvaarde offertes van dit project — zie
  [Overnemen uit offerte](#overnemen-uit-offerte).
- **Prijsaanvraag** vraagt prijzen aan meerdere leveranciers of onderaannemers, uit een aanvaarde offerte van dit project of
  met eigen posten. Zie [Prijsaanvragen](../purchasing/price-requests.md#op-een-project). U ziet de knop wanneer de functie
  **Prijsaanvragen** aan staat en u het project en de inkoop mag bewerken.

#### Projectartikelen

Onderaan staan de artikelen uit uw catalogus die voor dit project nodig zijn. Klik **Artikel toevoegen**, zoek
het artikel op code of omschrijving en kies het. Daarna vult u het aantal in, de **Leverancier**, en of het
**Besteld** is en een **Voorraadartikel**.

Staat een deel van een projectartikel op een [bestelling](../purchasing/purchase-orders.md) voor dit project, dan staat er
bijvoorbeeld *3 van 5 besteld*; de rest staat op [Te bestellen](../purchasing/to-order.md). Is alles besteld, dan krijgt het
artikel bij het bewaren van de bestelling het vinkje **Besteld**.

Op deze lijst staat materiaal, en diensten die u bestelt — een container, een onderaannemer. Een
[offerteartikel](../inventory/articles.md#de-soort-van-een-artikel) staat er niet op: het zoekvenster biedt
het niet aan, en [Overnemen uit offerte](#overnemen-uit-offerte) zet er de onderdelen uit zijn samenstelling
voor in de plaats. Een offerteartikel dat er van vroeger op staat, blijft staan en kunt u nog bewerken.

De kolom **Herkomst** zegt waar een regel vandaan komt: **Offerte** voor een regel die *Overnemen uit offerte*
zette, leeg voor een regel die u met de hand toevoegde.

Met **Leverbon maken** boven de projectartikelen maakt u een [leverbon](../inventory/delivery-notes.md#een-leverbon-vanuit-een-project)
met de klant, het project en de projectartikelen al ingevuld. De aantallen past u op de leverbon aan. U ziet de knop wanneer
er projectartikelen zijn en u de voorraad mag bewerken.

#### Retour van de werf

Dit deel geldt enkel als de functie **Retour van de werf** aan staat op de pagina [Functies](../administration/features.md).

Komt er materiaal ongebruikt van de werf terug, dan boekt u het hier opnieuw in de voorraad. Het verbruik van het project zakt
mee: de **Materiaalkost** in de [nacalculatie](#het-blok-nacalculatie), de [nacalculatie per artikelgroep](#nacalculatie-per-artikelgroep)
en het dashboard rekenen enkel wat echt op de werf bleef.

1. Klik bovenaan het tabblad op **Retour van de werf**. Er opent een venster met de retouren van dit project.
2. Zoek onder **Nieuwe retour** het artikel op code of omschrijving en klik erop. U ziet hoeveel dit project ervan verbruikte,
   op de werkbonnen en met de geleverde leverbonnen, en hoeveel er al terugkwam.
3. Vul het **Aantal** in en eventueel de **Datum** (standaard vandaag) en een **Reden**, bijvoorbeeld *te veel besteld*.
4. Staat de functie [Voorraadlocaties](../inventory/stock-locations.md) aan, kies dan bij **Terug in** waar het materiaal
   terechtkomt. Leeg is het hoofdmagazijn. Zonder die functie gaat het altijd naar het magazijn.
5. Klik op **Terugboeken**.

Nimble boekt het aantal bij als **Correctie** op het tabblad **Voorraad** van het artikel, met de notitie *Retour van de werf*,
het projectnummer en de reden.

Komt er meer terug dan dit project verbruikte, dan krijgt u een waarschuwing. U kunt toch bewaren: het materiaal kan ook
zonder werkbon of leverbon op de werf geraakt zijn.

!!! info "Een fout herstellen"
    Een retour kunt u niet bewerken. Klik in de lijst op het **kruisje** en bevestig: Nimble boekt het materiaal weer af van
    dezelfde plaats, en het telt opnieuw als verbruik van het project. Boek daarna de juiste retour.

Een retour boeken en verwijderen mag wie het project mag bewerken. Zet u de functie uit, dan verdwijnen de regel en het venster;
de geboekte retouren blijven in de voorraad en blijven het verbruik van het project verlagen.

De medewerkers in een ploeg op het project boeken een retour ook zelf in de app, naar hun bestelwagen of een magazijn: zie
[Materiaal terug](../app/project.md#materiaal-terug). Zo'n retour staat hier in dezelfde lijst.

#### Overnemen uit offerte

Met **Overnemen uit offerte** bovenaan de materiaallijst haalt Nimble het materiaal uit de aanvaarde offertes van
dit project. Er opent eerst een **voorbeeld**: er wordt niets gewijzigd tot u op **Overnemen** klikt.

![Het voorbeeld van Overnemen uit offerte op P2026-001, uit OFF-2026-0001: onder Naar de projectartikelen zeven sanitairartikelen met Nodig, Besteld, Nu open en Wordt, bij SAN-1001, SAN-1010 en SAN-1011 de zin dat er daarnaast met de hand iets op de lijst staat; onder Niet overgenomen drie diensten met hun aantal; onderaan de knoppen Overnemen en Annuleren.](../images/project-overnemen-uit-offerte.png)

Wat een regel van de offerte oplevert:

| Op de offerte | Wat het wordt |
|---|---|
| **Materiaal** | Dat artikel, bij de projectartikelen |
| Een **offerteartikel met een samenstelling** | De onderdelen uit zijn [samenstelling](../inventory/articles.md#de-samenstelling-van-een-offerteartikel), bij de projectartikelen: het aantal op de offerte maal wat er per eenheid nodig is, met het verlies erbij |
| Een **dienst** — als regel of als onderdeel | Niets. Hij staat in het voorbeeld onder **Niet overgenomen** |
| Een **offerteartikel zonder samenstelling**, of een regel zonder artikel | Een tekstregel op de materiaallijst |
| Een optie of een witregel | Niets |

Alles wordt **opgeteld per artikel**, over alle aanvaarde offertes van het project. Een titel van de offerte komt
enkel mee als er een tekstregel onder staat.

In het voorbeeld staat per artikel:

| Kolom | Wat het is |
|---|---|
| **Nodig** | Wat de aanvaarde offertes samen vragen. Onder de naam staat uit welke offerteregels het komt |
| **Besteld** | Wat er van de regels uit de offerte al besteld is |
| **Nu open** | Wat er vandaag, vóór het overnemen, nog te bestellen op de lijst staat |
| **Wordt** | Wat er na het overnemen nog te bestellen staat |

Een artikel waarvoor niets wijzigt, staat gedempt; wat het overnemen verandert, valt op.

Zo gaat Nimble om met wat er al op de lijst staat:

- **Wat besteld is, blijft staan.** Vragen de offertes later meer, bijvoorbeeld door meerwerk, dan komt het
  verschil als een nieuwe regel die nog te bestellen is. Vragen ze minder, dan valt enkel weg wat nog niet besteld
  was; het voorbeeld zegt hoeveel er te veel besteld is.
- **Een regel uit de offerte die nog niet besteld is, volgt de offerte.** Paste u het aantal van zo'n regel met de
  hand aan, dan zet een volgende overname het terug op wat de offertes vragen — het voorbeeld toont het vooraf.
  Een naam of leverancier die u wijzigde, blijft.
- **Wat u met de hand toevoegde, blijft staan en telt niet mee**, ook niet bij hetzelfde artikel. Het voorbeeld
  zegt het erbij (*Daarnaast met de hand op de lijst: 2*), zodat u niet dubbel bestelt zonder het te zien.
- **Een nieuwe regel krijgt de voorkeursleverancier** van het artikel.

U kunt **Overnemen uit offerte** gerust opnieuw doen, bijvoorbeeld nadat er een offerte bij kwam: wat al klopt,
blijft zoals het is, en een tekstregel die er al staat, komt er niet nog eens bij.

!!! info "Diensten bestelt u met de hand"
    Nimble maakt geen onderscheid tussen een werkuur en een container of een onderaannemer: het zijn allemaal
    diensten, en ze komen niet op de lijst. Bestelt u een dienst, zet hem dan met **Artikel toevoegen** bij de
    projectartikelen.

#### Materiaal reserveren

Dit deel geldt enkel als de functie **Voorraadreservatie** aan staat op de pagina
[Functies](../administration/features.md). Met een reservatie houdt u materiaal uit het magazijn opzij voor dit project.
Gereserveerd is wat het project nog uit het magazijn moet halen: wat de werkbonnen en de geleverde leverbonnen van dit
project verbruiken, gaat er vanzelf af. Een project dat **Afgewerkt** is, houdt niets meer opzij; een project **In wacht**
houdt zijn reservatie.

Reserveren, splitsen en opheffen mag wie het project mag bewerken.

**Eén regel reserveren.** Dubbelklik een projectartikel van materiaal. Vink **Voorraadartikel** aan en daarna
**Reserveren**: reserveren kan enkel voor een voorraadartikel. Onder het vinkje staat **Vrij in het magazijn**: wat er na
alle bewaarde reservaties vrij ligt. Klik op **Bewaren**.

**Te weinig vrij.** Ligt er minder vrij dan de regel vraagt, dan vraagt Nimble bij het bewaren **Niet genoeg vrij in het
magazijn**, bijvoorbeeld *Er ligt niet genoeg vrij. 4 reserveren en 2 als nieuwe regel om te bestellen?* Met **Splitsen**
wordt het vrije deel gereserveerd en komt de rest op een nieuwe regel om te bestellen. Ligt er niets vrij, dan vraagt
Nimble of de hele regel te bestellen wordt, zonder reservatie, met de knop **Te bestellen**. Met **Annuleren** wordt er
niets bewaard.

**Reserveren wat vrij ligt.** Met deze knop boven de projectartikelen reserveert u in één keer voor alle regels van
materiaal die nog niet besteld of gereserveerd zijn. Er opent eerst een voorbeeld, met per artikel het **Aantal**, wat er
**Vrij** ligt, wat er gereserveerd wordt (**Reserveren**) en wat **Te bestellen** blijft. Een regel waarvoor niets vrij
ligt, staat grijs met *niets vrij* en verandert niet. Pas met **Bevestigen** wordt er iets bewaard. Ligt er voor geen enkele
regel iets vrij, dan opent er geen voorbeeld en zegt een melding *Er ligt niets vrij voor de open regels van materiaal.*
Na [Overnemen uit offerte](#overnemen-uit-offerte) opent hetzelfde voorbeeld vanzelf, als er iets vrij ligt.

**Opheffen.** De reservatie van één regel heft u op door **Reserveren** uit te vinken in het venster van de regel. Met
**Reservaties opheffen** boven de projectartikelen heft u na bevestiging alle reservaties van dit project op. De regels
blijven voorraadartikel; wat opzij lag, is weer vrij voor andere projecten.

**Wat u in de lijst ziet.** Een gereserveerde regel draagt in de kolom **Besteld** het merkteken **Gereserveerd**, naast
**Voorraadartikel**. De kolom **Gereserveerd** toont wat er voor die regel nog opzij ligt van wat gereserveerd is,
bijvoorbeeld *4 van 6*: er werden er al 2 verbruikt. Bracht een
[bestelling voor dit project materiaal in het magazijn](../purchasing/purchase-orders.md#voor-een-project-in-het-magazijn),
dan staat bij de bestelde regel van dat artikel bijvoorbeeld *2 in het magazijn*: die liggen opzij voor dit project.

Neemt een werkbon of een leverbon van een ander project wat hier opzij ligt, dan krijgt die een waarschuwing. Zie
[Werkbonnen](work-sheets.md#materiaal-dat-opzij-ligt-voor-een-ander-project) en
[Leveringsbonnen](../inventory/delivery-notes.md#materiaal-dat-opzij-ligt-voor-een-ander-project). Op het tabblad **Voorraad** van een
[artikel](../inventory/articles.md#gereserveerd-en-vrij) ziet u welke projecten het reserveren.

### Tabblad Oplevering

Op dit tabblad legt u vast wanneer de werf opgeleverd is, en wat er nog moet gebeuren.

![Het tabblad Oplevering van project P2026-004: bovenaan de opleverdatum, daaronder vier tellers en de lijst met opleverpunten, waarvan twee een vervallen datum in het rood tonen.](../images/project-oplevering.png)

**Opgeleverd op** is de datum waarop u de werf hebt overgedragen. Vanaf die datum loopt de
garantietermijn. Blijft het veld leeg, dan geldt de werf als nog niet opgeleverd.

**Opgeleverd door** noteert wie de oplevering deed, of namens wie. In **Wat er afgesproken is** zet u de
opmerkingen van de klant en de afspraken over de resterende punten.

#### Opleverpunten

Een opleverpunt is iets dat nog moet gebeuren vóór de werf helemaal af is. Boven de lijst staan vier
tellers:

| Teller | Wat ze telt |
|---|---|
| **Nog open** | Punten die nog niet afgevinkt zijn |
| **Vervallen** | Punten waarvan de datum bij **Tegen** voorbij is |
| **Zonder eigenaar** | Punten waar niemand aan toegewezen is |
| **Zonder datum** | Punten zonder datum bij **Tegen** |

!!! warning "Een punt zonder eigenaar of datum blijft liggen"
    De laatste twee tellers staan er met reden. Een punt waarvan niemand weet wie het doet of wanneer het
    klaar moet zijn, wordt in de praktijk niet afgewerkt. Zet er dus altijd een naam en een datum bij.

Onder de lijst voegt u een punt toe: vul **Wat** in, kies een **Eigenaar**, zet een datum bij **Tegen** en
klik **Punt toevoegen**. Als eigenaar kiest u uit de actieve medewerkers. Bij **Vastgesteld op** staat de dag van
vandaag; stelde u het punt op een andere dag vast op de werf, zet dan die datum.

In de lijst zet u een punt klaar met **Afvinken**; in de kolom **Klaar** staat dan de datum. Bij een open punt staan
nog twee knoppen:

- **Als taak opvolgen** maakt een taak voor de verantwoordelijke van het project, met de datum bij **Tegen** als
  einddatum. U vindt ze bij de **Taken** in het journaal van het project.
- **Serviceverzoek maken** maakt een [serviceverzoek](service-requests.md) voor de klant van het project, op
  het werfadres. Het project moet daarvoor een klant hebben. Daarna staat het nummer van het verzoek in de plaats van de
  knop: klik erop om het te openen. Zo komt er per punt één serviceverzoek.

Met het potlood
past u een punt aan: wat er moet gebeuren, de eigenaar, **Vastgesteld op** en **Tegen**. Met het kruisje
verwijdert u een punt. Afgevinkte punten staan onderaan, in het grijs.

In de kolom **Foto's** staat bij een punt met foto's het camera-icoon met hun aantal. Een klik toont de foto's van dat
punt. Wie het project mag bewerken, kan er daar ook een toevoegen of weggooien; het icoon staat dan bij elk punt. De
ploeg neemt die foto's meestal in de app, bij het punt zelf (zie [Het project in de app](../app/project.md)). Ze staan
enkel bij het punt, niet tussen de documenten van het project.

Een vervallen datum staat in het rood. In het beeld hierboven is dat het geval bij twee punten.

De open punten van alle projecten samen ziet u op [Openstaande punten](open-points.md).

**Afdrukken voor de ploeg.** Werkt een ploeg (nog) niet met de app, klik dan rechts boven de lijst op **Afdrukken voor
de ploeg**. Eerst kiest u welke punten op het blad komen: alle open punten staan aangevinkt, en wat de ploeg nu nog niet
kan afwerken (bijvoorbeeld omdat het op derden wacht) vinkt u uit. Klik dan **Afdrukvoorbeeld**. U krijgt een werfblad
met de gekozen punten, in dezelfde volgorde als hier: per punt wat er moet gebeuren, wie het doet, wanneer het
vastgesteld is, tegen wanneer, de foto's (tot vier per punt) en een vakje **Opgelost** met ruimte voor een opmerking.
Bovenaan staat de dag van het afdrukken, zodat u twee werfbladen van hetzelfde project uit elkaar houdt. Er staat geen
enkel bedrag op, dus u kunt het gerust meegeven. Afgevinkte punten staan er niet op.

#### Opleverdocument

Het opleverdocument is de oplevering op papier: de opleverdatum, de open opleverpunten, wat er afgesproken is en de
handtekening van de klant. Er staan geen bedragen op. Het staat in de taal van de klant.

- **Afdrukvoorbeeld** toont het document. Van daaruit kunt u het afdrukken, als PDF bewaren of met **Doorsturen per
  mail** naar de klant sturen. Het verzendvenster neemt het adres van de klant en het sjabloon **Opleverdocument (aan de klant)** (zie
  [Mailsjablonen](../settings/mail-templates.md)).
- **Laten tekenen** opent een tekenvak. Vul de **Naam van wie tekent** in en laat de klant tekenen met de vinger, een
  pen of de muis. Na **Bewaren** staat boven de knoppen *Getekend door … op …*, en staat de handtekening op het document.
- **Handtekening intrekken** maakt het tekenvak op het document weer leeg, bijvoorbeeld wanneer er nog iets veranderde.
  De afbeelding van de handtekening blijft bij de bijlagen.

**Laten tekenen** en **Handtekening intrekken** ziet u enkel wanneer u het project mag wijzigen.

#### Facturatievrijgave

Onderaan het tabblad staat of het project vrij is om te factureren. Is het nog niet volledig afgehandeld,
dan leest u waarom: de werf is nog niet opgeleverd, of er staan nog opleverpunten open.

Dat blok belet u **niet** om te factureren: een vorderingsstaat hoort net vóór de oplevering. Het staat er als
advies, in het blauw, en is geen grendel. Op een nieuw project dat nog niet bewaard is, staat er *Bewaar het
project eerst.*

Wilt u het project toch uitdrukkelijk vrijgeven, vink dan **Toch vrijgeven om te factureren** aan en vul bij
**Waarom** de reden in. Die reden komt in het logboek van het project. Zonder reden telt de vrijgave niet.

### Tabblad Afsluiten

Met de functie **Projecten financieel afsluiten** aan legt u hier de nacalculatie vast en sluit u een afgewerkt project af.
U ziet het tabblad als u de cijfers van projecten mag zien; de knoppen ziet wie het project mag bewerken.

![Het tabblad Afsluiten van project P2026-004: het label Afgesloten met de dag en wie het afsloot, de reden over de borg, twee voorwaarden met een groen vinkje (opgeleverd, nacalculatie vastgelegd met de kosten, de opbrengst en de marge) en één met een rood kruisje (nog onbetaald, ingehouden borg inbegrepen), en de knop Heropenen.](../images/project-afsluiten.png)

#### De nacalculatie vastleggen

Het [blok Nacalculatie](#het-blok-nacalculatie) rekent altijd met de prijzen van vandaag. Wijzigt een aankoopprijs, dan
verschuift de marge van een werf die al lang af is. Met **Nacalculatie vastleggen** bewaart Nimble de cijfers van nu:
de loonkost, de materiaalkost, de aankopen, de onkosten, de opbrengst, de marge en de uren. Die cijfers verschuiven daarna
niet meer.

- In het venster vult u eventueel een **Toelichting** in.
- Met de functie [Oorzaak van een margeverschil](../administration/margin-causes.md) aan kiest u ook de **Oorzaak van het verschil**, zoals
  *Meer uren dan voorzien*. Dat is niet verplicht. Het overzicht staat bij [Statistieken](../sales/statistics.md#oorzaken).
- Is de nacalculatie onvolledig, omdat er een uurkost, een aankoopprijs of een kost ontbreekt, dan zegt het venster dat.
  U kunt toch vastleggen.
- Met **Opnieuw vastleggen** legt u de cijfers later opnieuw vast, zolang het project niet afgesloten is. De vorige stand
  blijft bewaard.

Bij de voorwaarde staat wat er vastgelegd is, bijvoorbeeld *Kosten € 1.955,51, opbrengst € 3.890,80, marge 49,7%*, en
door wie.

#### De voorwaarden

Het tabblad toont per voorwaarde of ze voldaan is:

| Voorwaarde | Voldaan wanneer |
|---|---|
| **Opgeleverd** | De datum bij **Opgeleverd op** op het tabblad [Oplevering](#tabblad-oplevering) is ingevuld |
| **Nacalculatie vastgelegd** | Er is een vastgelegde nacalculatie |
| **Volledig gefactureerd** | Het gefactureerde bereikt het afgesproken bedrag. Een project zonder afgesproken bedrag krijgt deze voorwaarde niet |
| **Volledig betaald** | Alles wat gefactureerd is, is ook betaald. Een ingehouden borg telt als onbetaald |

#### Een project afsluiten

**Project afsluiten** staat er enkel bij een project met de status **Afgewerkt**. Afgesloten is geen nieuwe status:
het project blijft **Afgewerkt**, met het label **Afgesloten**, de dag en wie het afsloot.

- Is elke voorwaarde voldaan, dan is een reden niet nodig.
- Is een voorwaarde niet voldaan, dan kunt u het project toch afsluiten, met een **Reden**. Bijvoorbeeld *De borg van 5 %
  komt pas vrij na de definitieve oplevering*. De reden staat daarna bovenaan het tabblad.

Wordt er na de vastlegging nog iets geboekt, zoals uren, materiaal, een aankoop, een onkost of een factuur, dan staat
dat bovenaan in een kader, met het verschil in kosten en opbrengst. Op een afgesloten project is dat kader rood: heropen
het project om de nacalculatie opnieuw vast te leggen. Een gewijzigde aankoopprijs alleen telt niet als boeking.

#### Een project heropenen

Met **Heropenen** is het project niet meer afgesloten. Een reden is altijd nodig. De vastgelegde nacalculaties blijven
bewaard. Afsluiten en heropenen staan in het **Logboek** van het project.

#### Meerdere projecten samen afsluiten

Kies in de [lijst](#de-lijst) bij de keuzelijst naast de titel **Af te sluiten**. U ziet dan de afgewerkte projecten die nog
niet afgesloten zijn.

1. Vink rechts de projecten aan die u wilt afsluiten.
2. Klik op **Afsluiten** in de werkbalk.
3. Vul in het venster **Projecten afsluiten** een **Reden** in en klik op **Projecten afsluiten**.

Het venster zegt hoeveel van de gekozen projecten afgewerkt en nog open zijn; de andere slaat Nimble over. De voorwaarden
per project staan niet in dit venster, en daarom is een reden hier altijd nodig.

!!! tip "Eerst vastleggen"
    Leg de nacalculatie vast vóór u afsluit. Zo bewaart Nimble de marge zoals ze was op het moment dat de werf rond was.

### Tabblad Documenten

Hier staan de bijlagen van dit project, in mappen. U vindt het onder **Journaal**, naast **Bijlagen**.

![Het tabblad Documenten onder Journaal van P2026-001: links de mappen, met Foto's tijdens gekozen; rechts de bijlagen in die map.](../images/project-documenten.png)

Links staat de mappenboom. **Alle bijlagen** toont alles, **Zonder map** wat nog in geen map zit; achter elke
map staat hoeveel bijlagen erin zitten. Kies een map, dan ziet u rechts enkel haar bijlagen. Wat u oplaadt
terwijl een map gekozen is, komt in die map.

- **Nieuwe map** maakt een map op het hoogste niveau, **Submap** een map onder de gekozen map. Met
  **Hernoemen** wijzigt u de naam. Deze knoppen werken op de gekozen map: staat **Alle bijlagen** of **Zonder map**
  gekozen, dan vraagt Nimble eerst een map te kiezen.
- **Verwijderen** kan enkel bij een lege map: zonder submappen en zonder bijlagen.
- Een bijlage in een andere map zetten doet u via het menu achteraan de regel.
- Een nieuw project krijgt de [standaardmappen](../administration/default-folders.md) van uw bedrijf. Op een
  bestaand project vult **Standaardmappen invoegen** aan wat ontbreekt.
- In de kolom **Portaal** vinkt u aan welke documenten de klant ziet in het
  [portaal voor uw klanten](../crm/portaal-voor-klanten.md#documenten-delen). Een vinkje werkt meteen, zonder **Bewaren**.
  Een document dat in een map met de standaard *zichtbaar in het portaal* komt, staat al aangevinkt.

De mappen bestaan enkel op de projectfiche. In het journaal rechts, bij **Bijlagen**, staan dezelfde bijlagen in
één lijst, zonder mappen.

### Tabblad Vorderingsstaten

Bij een project met een aanvaarde offerte factureert u hier naar gelang van de uitvoering. Het tabblad toont de
staten van dit project, nieuwste eerst; **Nieuwe vorderingsstaat** maakt de volgende. Hoe u een staat invult,
laat goedkeuren en factureert, leest u in [Vorderingsstaten](../sales/progress-reports.md).

### Mails in het journaal

Rechts bij **Mails** staan de mails van dit project uit het archief: de offertes en facturen die gemaild
zijn, en de antwoorden. Een offerte, aanmaning of getekende werkbon die u vanuit Nimble mailt, staat bij
**Mails** op die offerte, factuur of werkbon zelf. Klik een mail om ze te lezen. Van mails uit het vorige programma kan het zijn dat enkel wie,
wanneer en het onderwerp bewaard zijn; dat zegt het venster dan.

## Factureren in regie

Werk dat niet in een offerte zat, factureert u volgens de gewerkte uren. Klik op **Factureren in regie**. Het
venster toont de uren van de werkbonnen van dit project die nog op geen enkele factuur staan: **één regel per
werkbon en per uurartikel**, met de datum en de werkorder erin, bijvoorbeeld *24/09/2026 — WO-2026-0001 —
Werkuur installateur*, het aantal uren, de prijs en het totaal.

- De prijs komt uit het **uurartikel** van de medewerker (zie [Medewerkers](staff.md)), en anders uit het
  standaard-uurartikel in de [bedrijfsgegevens](../settings/company-profile.md).
- Heeft iemand geen van beide, of heeft het uurartikel geen verkoopprijs, dan zegt het venster wie of wat, en
  maakt Nimble nog geen factuur. Vul het aan en probeer opnieuw.
- **Reistijd** (de urenregels met *Verplaatsing* op de werkbon) krijgt een eigen regel tegen het **artikel voor
  reistijd** uit de [bedrijfsgegevens](../settings/company-profile.md), nooit tegen het uurartikel van het werk.
  Is er geen artikel voor reistijd ingesteld, dan komt reistijd niet op de factuur en zegt het venster hoeveel
  uren dat zijn. Dat houdt de factuur niet tegen.
- Heeft het project een [onderhoudscontract](maintenance.md#het-contract) met een vaste prijs, dan zitten de uren van de
  onderhoudsbezoeken in die prijs: het venster toont ze niet. Een herstelling op hetzelfde project staat er wel.
- Staat de functie [Uren goedkeuren](timesheet.md#uren-goedkeuren) aan, dan gaan enkel goedgekeurde uren naar het voorstel. De andere
  staan bovenaan in een geel kader: *8 u wacht op goedkeuring en staat hieronder niet. Keur ze goed op de urenstaat.*, met per werkbon
  de dag, de werkorder, de medewerker en de uren, en de link **Naar de urenstaat**. Uren van vóór **Uren goedkeuren vanaf** op de
  [bedrijfsfiche](../settings/company-profile.md#uren-goedkeuren) gaan mee zonder goedkeuring.
- Vink de regels aan die u wilt factureren en klik op **Klad-factuur maken**. U komt op een klad-factuur die u
  nog kunt nakijken; de btw staat op het tarief van de aanvaarde offerte van het project.

- Uren op de werkorder van een [productieopdracht](production-orders.md) krijgen het label **Eigen productie** en staan
  niet aangevinkt: het stuk heeft meestal al een prijs op de offerte. Vink ze aan als u ze toch wilt aanrekenen.

Uren die op een factuur staan, komen niet meer terug in het venster. Verwijdert u de regel of de klad-factuur,
dan staan die uren weer open.

## Het projectdossier

Met de knop **Projectdossier** opent u een afdrukvoorbeeld van het project, dat u als PDF kunt bewaren. Het
dossier bevat de gegevens en het werfadres, de financiële stand, de nacalculatie en de werkorders. Met de functie
**Doorlooptijd** aan staat ook de doorlooptijd erop. Met de functie **Werksoorten** aan staat ook de
[nacalculatie per werksoort](#nacalculatie-per-werksoort) erop, met dezelfde kolommen en meldingen als op de fiche.

## De werfmap

Met de knop **Werfmap** maakt u één PDF voor de ploeg op de werf. Eerst kiest u wat erin komt:

- **Wat er uit te voeren is volgens de aanvaarde offerte (zonder prijzen)**;
- **De bestellingen met hun leverdatum**;
- de **Pdf's uit de mappen** van het project: elke map met PDF's staat in de lijst, met hun aantal. Vink de mappen aan
  die mee moeten.

Klik dan **Werfmap maken**. U krijgt een afdrukvoorbeeld: vooraan een voorblad met de werf, de werkorders en de
aandachtspunten, daarachter de gekozen PDF's. Er staat geen enkel bedrag in, dus iedereen die het project mag zien, kan
een werfmap maken.

## Zie ook

- [Werken met een fiche](../fiches.md) — hoe de tabbladen en knoppen op elke fiche werken
- [Lijsten filteren](../lijsten-filteren.md) — zoeken, filteren en kolommen kiezen
- [Relaties](../relations.md) — de klanten waarvoor u projecten aanmaakt
- [Werkorders](work-orders.md) — het werk op een project
- [Medewerkers](staff.md) — de uurkost waarmee de nacalculatie rekent
