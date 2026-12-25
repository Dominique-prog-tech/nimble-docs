# Relaties

Op het scherm **Relaties** beheert u de klanten en leveranciers van uw bedrijf. Eén relatie kan **klant**, **leverancier**, of beide tegelijk zijn.

## Het scherm openen

Klik in de zijbalk op **CRM → Relaties**.

![De journaalrail open naast de relatielijst, met de contactpersonen van de gekozen klant.](images/relatielijst-rail.png)

## De lijst

| Kolom | Betekenis |
|---|---|
| **Naam** | Bedrijfsnaam of weergavenaam |
| **Btw-nummer** | Ondernemingsnummer |
| **Gemeente** | Postcode en gemeente samen |
| **Taal** | De documenttaal van deze relatie |
| **Type** | Badges Klant / Leverancier |
| **Telefoon** | Het vaste nummer van de relatie |
| **E-mail** | Het algemene e-mailadres. Zet deze kolom aan met **Kolommen kiezen** boven de lijst |
| **Aangemaakt** | Wanneer de fiche is aangemaakt |

![De relatielijst met de kolommen Naam, Btw-nummer, Gemeente, Telefoon, Taal, Type en Aangemaakt.](images/relaties-lijst.png)

- **Zoeken** — typ in de zoekbalk. Nimble zoekt op naam, klantnummer, btw-nummer, gemeente, taal, type, telefoon, gsm en e-mail; typt u meer woorden, dan
  moet elk woord ergens in de rij staan (*gent bv* vindt de bv's in Gent). Een btw-nummer vindt u ook in een andere schrijfwijze:
  *8745.519.010* vindt *BE8745519010*. Het zoeken gebeurt in de databank, dus het blijft even snel met duizenden relaties.
- **Sorteren** — klik op de titel van een kolom.
- **Filteren** — per kolom, zoals in de andere lijsten. Zie [Lijsten filteren](lijsten-filteren.md). Nimble filtert over alle relaties, niet
  enkel over de rijen die u ziet.
- **Exporteren** — exporteer de lijst naar Excel of CSV, met de zoekterm, de filters en de sortering die u koos. Eén export bevat
  hoogstens 5.000 relaties; zijn het er meer, dan zegt Nimble dat het bestand niet alles bevat. Verfijn dan uw zoekterm.
- **Nieuw** — klik op **Nieuwe relatie**.
- **Inlezen** leest een lijst relaties in uit Excel of CSV. U ziet de knop als de functie [Gegevens inlezen](administration/data-import.md)
  aan staat en u relaties mag wijzigen.
- **Bewerken** — **dubbelklik** een rij om de fiche te openen.
- **Journaal** — klik rechts op de rail **Journaal** voor de zijkant van de geselecteerde relatie. Die heeft zeven tabbladen:
    - **Contacten** — wie u bij deze klant moet hebben. E-mailadressen en nummers zijn aanklikbaar, zodat u kunt bellen of mailen zonder de fiche te openen. Klik een kaartje om de contactfiche te openen. Mag u relaties wijzigen, dan maakt **Nieuwe contactpersoon** er meteen een aan die aan deze klant gekoppeld is.
    - **Taken** — wat er nog moet gebeuren.
    - **Afspraken** — de afspraken met deze klant in de agenda. Zie [Agenda](crm/agenda.md).
    - **Notities** — wat u zelf noteert over deze klant. Zie [Notities](notities.md).
    - **Bijlagen** — documenten en foto's bij deze klant. Zie [Bijlagen](bijlagen.md).
    - **Mails** — wat er naar deze klant gemaild is, zoals aanmaningen. Klik een mail om ze te lezen.
    - **Logboek** — wie welk veld van deze klant wijzigde, en wanneer. Alleen om te lezen.

## De relatiefiche

Links staan de tabbladen **Algemeen** en **Contactpersonen**, bij een bewaarde relatie ook **Adressen**, en bij een klant ook **Prijsafspraken**, **Portaal** en **Installaties**. Rechts staat het tabblad **Journaal** met wat aan deze klant hangt: **Taken**, **Afspraken**, **Notities**, **Bijlagen**, **Mails** en **Logboek**. Zie [Werken met een fiche](fiches.md#tabbladen).

Maakte een ander programma de klant aan via de koppeling met Nimble (de API), dan staat naast de naam **Aangemaakt via** met de naam van dat programma. Zolang niemand die relaties mag bewerken de fiche opende, meldt het belletje rechtsboven *1 nieuwe klant aangemaakt via de API*. Zo'n programma kan geen tweede klant maken met hetzelfde btw-nummer of e-mailadres. De klant wijzigen kan het ook niet: dat doet u in Nimble.

De knoppen **Bewaren**, **Annuleren** en **Verwijderen** staan onderaan en gelden voor **Algemeen** en **Contactpersonen** samen — u kunt dus bewaren vanaf welk van die twee tabbladen u ook staat. Op een journaal-tabblad ziet u ze niet.

Het tabblad **Algemeen** is verdeeld in blokken.

### Cijfers bovenaan de klantfiche

Deze tegels staan er bij een klant, als uw bedrijf de functie **Cijfers op de klantfiche** aanzet. Zie
[Functies](administration/features.md).

| Tegel | Wat ze telt | Een klik opent |
|---|---|---|
| **Offertes** | De offertes van deze klant. Van een offerte met meerdere versies telt enkel de nieuwste. | De offertes van deze klant |
| **Projecten** | Alle projecten van deze klant, ook de afgewerkte. | De projecten van deze klant |
| **Facturen** | Alle facturen van deze klant, ook een klad. Creditnota's tellen niet mee. | De facturen van deze klant |
| **Openstaand** | Wat de klant nog moet betalen, incl. btw. Is daarvan iets vervallen, dan staat dat bedrag erbij. | De openstaande facturen van deze klant |

![De vier tegels bovenaan een klantfiche: Offertes, Projecten, Facturen en Openstaand.](images/relatie-cijfers.png)

Boven de lijst staat dan **Gefilterd op klant** met de naam. Met **Filter wissen** ziet u weer de lijst van alle klanten.

U ziet enkel de tegels waar u recht op hebt: wie geen facturen mag bekijken, ziet **Facturen** en **Openstaand** niet.

### Blok Identificatie

| Veld | Uitleg |
|---|---|
| **Naam** | Verplicht. Bedrijfsnaam of weergavenaam. |
| **Relatienummer** | Wordt automatisch toegekend (`K0001`, `K0002`, …) wanneer u het leeg laat. Vult u zelf iets in, dan blijft dat staan — bestaande nummers uit uw vorige pakket worden niet overschreven. |
| **Rechtsvorm** | Keuzelijst (BV, NV, VZW …). Zoek door te typen. |
| **Btw-nummer** | Ondernemingsnummer, met de knop **Ophalen** ernaast. Nimble controleert het nummer: een Belgisch nummer heeft 10 cijfers met een kloppend controlegetal, een buitenlands begint met de landcode (bv. NL). Klopt het niet, dan staat er een melding onder het veld en wordt de fiche niet bewaard. Een particulier laat het veld leeg. |

![Het blok Identificatie van een relatiefiche, met naam, rechtsvorm, relatienummer en btw-nummer.](images/relatie-blok-identificatie.png)

#### Gegevens ophalen uit de KBO

Vul het btw-nummer in en klik op **Ophalen**. Naam, straat, nummer, postcode, gemeente en land worden ingevuld met de gegevens uit de Kruispuntbank van Ondernemingen. Bestaat het nummer niet, dan verschijnt een melding en blijft de fiche ongewijzigd.

Onder de knop staat daarna waar de gegevens vandaan komen: de bron, de datum van de gegevens en of het adres de maatschappelijke zetel of een vestiging is. Gaat het om een natuurlijk persoon, dan staat er ook dat u de gegevens niet voor direct marketing mag gebruiken. Is de KBO even niet bereikbaar, dan meldt het scherm **De KBO is nu niet bereikbaar. Probeer het later opnieuw.** en blijft alles zoals het was.

#### Bestaat deze relatie al?

Bij het bewaren van een **nieuwe** relatie kijkt Nimble na of er al een relatie is met hetzelfde **btw-nummer**,
**e-mailadres** of **telefoonnummer**, of met dezelfde **naam en postcode**. Het btw-nummer en het telefoonnummer
gelden ook in een andere schrijfwijze als hetzelfde: *BE 0123.456.749* en *0123456749*, of *0471 12 34 56* en
*+32 471 12 34 56*. Is er een treffer, dan opent het venster **Deze relatie bestaat mogelijk al**, met elke
gevonden relatie en de reden erbij. De naam opent de fiche van die relatie in een nieuw tabblad.

- **Annuleren** — er wordt niets bewaard.
- **Toch bewaren** — u weet dat het een andere is, bijvoorbeeld een tweede vestiging.

#### Een ander btw-nummer

Wijzigt u het btw-nummer van een relatie die al uitgereikte facturen of creditnota's heeft, dan vraagt Nimble bij
het bewaren eerst om bevestiging. Een ander btw-nummer is meestal een andere onderneming, en die maakt u beter aan
als nieuwe relatie: zo blijven de facturen van de vorige onderneming op haar naam, en gaat een creditnota erop naar
haar. Een andere schrijfwijze van hetzelfde nummer telt niet als ander nummer, en een eerste nummer invullen ook niet.

- **Niet bewaren** — er wordt niets bewaard.
- **Toch bewaren** — het nummer klopt, bijvoorbeeld omdat het vorige fout was.

### Blok Adres

| Veld | Uitleg |
|---|---|
| **Straat** en **Nr** | Vrije tekst. |
| **Postcode** | Zoeklijst — typ een postcode of een gemeentenaam. De gemeente wordt mee ingevuld. Staat bij **Land** een ander land dan België, dan typt u de postcode gewoon zelf in. |
| **Gemeente** | Volgt uit de postcode. U kunt ze daarna nog aanpassen, bijvoorbeeld naar een deelgemeente. |
| **Land** | Zoeklijst met de landenlijst. Bij een nieuwe relatie staat het land van uw bedrijfsfiche al ingevuld (meestal België); pas het aan voor een buitenlandse relatie. Zonder land vertrekt er geen e-factuur via Peppol. |

![Het blok Adres met straat, nummer, postcode, gemeente en land.](images/relatie-blok-adres.png)

!!! tip "Zoek in het veld Postcode, ook op naam"
    Kent u de postcode niet, typ dan de gemeentenaam in het veld **Postcode** — bijvoorbeeld *Roesel* — en kies *8800 Roeselare*. De gemeente staat dan meteen juist.

### Blok Contact

| Veld | Uitleg |
|---|---|
| **E-mail** | Optioneel, maar ingevuld moet het een geldig adres zijn — u ziet de melding tijdens het typen. Wilt u meerdere adressen, scheid ze dan met `;` of `,`. |
| **Website** | Optioneel. Vrije tekst, bijvoorbeeld `www.bedrijf.be`. |
| **Telefoon** | Optioneel, maar ingevuld moet het een geldig telefoonnummer zijn. |
| **Gsm** | Een tweede nummer. Optioneel, met dezelfde regel als **Telefoon**. |

!!! note "Opmerkingen bij een relatie"
    Onder **Journaal** › **Notities** kan een notitie *Opmerkingen* staan: de vrije opmerkingen die bij deze relatie
    bekend zijn.

#### Het e-mailadres voor facturen

Staat de functie **E-mailadres voor facturen per klant** aan op de pagina [Functies](administration/features.md), dan
staat bij een klant onder **E-mail** het veld **E-mailadres voor facturen**. Vul er bijvoorbeeld het adres van zijn
boekhouding in. Ingevuld moet het een geldig adres zijn; meerdere adressen scheidt u met `;` of `,`.

Ook een factuuradres op het tabblad **Adressen** kan een eigen e-mailadres voor facturen krijgen. Mailt u een factuur,
een creditnota of een aanmaning, dan stelt Nimble bij **Aan** het eerste adres voor dat ingevuld is:

1. het e-mailadres van het factuuradres op het stuk;
2. het e-mailadres voor facturen van de fiche;
3. het gewone **E-mail** van de fiche.

Een offerte gaat altijd naar het gewone **E-mail**. Bij **Aan** past u het adres nog aan voor die ene mail.

### Blok Classificatie

| Veld | Uitleg |
|---|---|
| **Categorie** | Klantcategorie uit **Platformbeheer**. Zoek door te typen. |
| **Bron** | Hoe deze relatie u leerde kennen. Dezelfde lijst als de **leadbron**, zodat een omgezette lead zijn herkomst behoudt. |
| **Verantwoordelijke** | Het vaste aanspreekpunt binnen uw team. |
| **Documenttaal** | Verplicht. Stuurt de taal van offertes, facturen en mails voor deze klant, los van de taal waarin u zelf werkt. |
| **Betalingstermijn (dagen)** | Het aantal dagen dat deze klant krijgt om te betalen. Het bepaalt de vervaldag die een nieuwe factuur voorstelt. Leeg = de standaard van uw bedrijf, in te stellen op de bedrijfsfiche. **0 betekent contant** — dat is iets anders dan leeg. |
| **Korting voor contante betaling (%)** | Het gebruikelijke percentage korting dat deze klant inhoudt als hij snel betaalt. Houdt hij korting én borg in, dan verdeelt Nimble het verschil bij de betaling (zie [Korting én borg op één betaling](sales/invoices.md#korting-en-borg-op-een-betaling)). Leeg = de standaard van uw bedrijf. **0 betekent geen korting voor deze klant**, ook als de bedrijfsfiche er een kent. Komt niet op de factuur. |
| **Geen automatische aanmaningen** | Enkel bij een klant, en enkel met de functie **Aanmaningen automatisch versturen** aan. Zie hieronder. |
| **Klant** / **Leverancier** | Vink aan wat van toepassing is — beide mag. |
| **Actief** | Uitvinken verbergt de relatie niet automatisch uit alle lijsten; gebruik dit als statusmarkering. |

![Het blok Classificatie met categorie, bron, verantwoordelijke, documenttaal, Betalingstermijn (dagen) en Korting voor contante betaling (%) allebei leeg met de tip bedrijfsstandaard, het vinkje Geen automatische aanmaningen met zijn uitleg, en de vinkjes Klant, Leverancier en Actief.](images/relatie-blok-classificatie.png)

#### Geen automatische aanmaningen

Staat de functie **Aanmaningen automatisch versturen** aan op de pagina [Functies](administration/features.md), dan staat bij een
klant het vinkje **Geen automatische aanmaningen**. Aangevinkt krijgt deze klant nooit een automatische aanmaning; u verstuurt ze
zelf op [Aanmaningen](sales/reminders.md#automatisch-versturen). Handig voor een overheid, een syndicus met een vaste betaalcyclus
of een grote vaste klant. Het vinkje omzetten vraagt naast het recht om relaties te bewerken ook het recht om facturen te bewerken.

### Blok Betalen

Dit blok staat enkel bij een leverancier, en enkel als de functie **Betaalbestand (SEPA)** aan staat op de pagina
[Functies](administration/features.md).

| Veld | Uitleg |
|---|---|
| **IBAN** | De rekening waarop u deze leverancier betaalt, in een [betaalbestand](purchasing/payments.md). |
| **BIC** | Enkel nodig voor een rekening buiten de Europese Economische Ruimte. |

![Het blok Betalen van Sanitair Depot België BV met de IBAN BE24 3630 4123 4538, een lege BIC en de uitleg dat een Peppol-factuur de rekening invult als ze leeg is, en dat een factuur die een andere rekening vraagt, ze nooit verandert.](images/relatie-blok-betalen.png)

- Komt er een factuur via Peppol binnen met een rekening, en is de IBAN nog leeg, dan vult Nimble ze in.
- Vraagt een factuur een andere rekening, dan verandert de IBAN niet vanzelf. De factuur en de pagina Betalen tonen dan een
  waarschuwing. Kijk een nieuw nummer na bij de leverancier voor u het hier aanpast: een ander rekeningnummer op een factuur is de
  bekendste vorm van factuurfraude.
- Een ongeldige IBAN of BIC houdt het bewaren tegen. De melding zegt wat er niet klopt.
- Elke wijziging van de rekening staat in het [actielogboek](administration/audit-log.md), met de oude en de nieuwe rekening.

Het blok **Rekeningnummers van deze leverancier** hieronder is iets anders: daar staan de rekeningen die Nimble leerde bij het
afpunten, om een betaling te herkennen. Naar de rekening in het blok **Betalen** gaat het geld.

### Blok Btw op offertes en facturen

Dit blok staat er bij een klant, als uw bedrijf de functie **Btw per klant** aanzet. Zie
[Functies](administration/features.md).

| Veld | Uitleg |
|---|---|
| **Btw-code van deze klant** | De btw-code waarmee elke nieuwe offerte en factuur voor deze klant begint. Leeg (*Geen vaste code*): de eerste code uit uw lijst met btw-codes. |

![Het blok Btw op offertes en facturen van De Wilde Interieur BV met als btw-code MC, Btw verlegd, medecontractant, 0 %, en de uitleg dat elke nieuwe offerte en factuur met deze code begint.](images/relatie-blok-btw.png)

Op de offerte of de factuur kunt u de code per regel nog wijzigen. Een offerte of factuur die al bestaat, verandert niet.
Elke wijziging staat in het **Logboek** van de relatie.

**Bij een nieuw Belgisch btw-nummer** vraagt Nimble tijdens het bewaren of u de code voor verlegde btw (medecontractant) voor
deze klant wilt instellen. Met **Nee, geen vaste code** bewaart u de fiche zonder code.

!!! warning "Een btw-nummer alleen volstaat niet"
    Medecontractant geldt voor werk aan een gebouw, bij een klant die zelf btw-aangiften indient. Een school, een vereniging of
    een syndicus heeft soms wel een nummer, maar dient geen aangifte in. Twijfelt u, vraag het dan aan uw boekhouder.

#### De btw-code van bestaande klanten aanvullen

1. Klik in de lijst **Relaties** op **Btw per klant aanvullen**.
2. U ziet elke klant met een btw-nummer en zonder btw-code. **Op facturen tot nu toe** toont welke btw hij al kreeg.
3. Kies bovenaan de btw-code, en vink de klanten aan die ze moeten krijgen. Klanten met een Belgisch nummer die al facturen
   kregen, en altijd zonder btw, staan al aangevinkt.
4. Klik **Toepassen**.

Een klant die al een btw-code heeft, staat niet in de lijst en verandert niet.

### Blok Aankoopfacturen

Dit blok staat enkel bij een leverancier, en enkel als de functie **Regels op aankoopfacturen** aan staat op de pagina
[Functies](administration/features.md).

| Veld | Uitleg |
|---|---|
| **Btw op de regels** | De btw die elke nieuwe regel op een aankoopfactuur van deze leverancier krijgt, ook een regel die de AI voorstelt. Leeg (*Zoals op de factuur*): de btw van de factuur zelf. |

Kies bijvoorbeeld **Verlegd** voor een buitenlandse onderaannemer die op zijn factuur *vrijgesteld* schrijft omdat hij in zijn
eigen land vrijgesteld is. Leest de AI een factuur met een andere btw, dan noemt de melding wat het document vermeldde. Een
regel die er al staat, verandert niet. Elke wijziging staat in het **Logboek** van de relatie. Zie
[De regels ingeven](purchasing/purchase-invoices.md#de-regels-ingeven).

### Blok Rekeningnummers van deze klant

Dit blok verschijnt alleen bij een klant van wie Nimble al een rekeningnummer kent. Nimble leert die nummers bij het
[afpunten](finance/reconciliation.md): wie een betaling boekt op facturen van één klant, leert Nimble het rekeningnummer
waarvan het geld kwam. Een volgende betaling van die rekening herkent Nimble dan als van deze klant, ook als de bank de
naam anders schrijft.

Hoort een rekening niet bij deze klant, bijvoorbeeld omdat een boekhoudkantoor één keer voor hem betaalde, klik dan
**Verwijderen**. Nimble gebruikt die rekening dan niet meer om de klant te herkennen, en leert ze ook niet opnieuw.

Bij een leverancier heet het blok **Rekeningnummers van deze leverancier**. Nimble leert die nummers bij het afpunten van
[betalingen aan leveranciers](finance/reconciliation.md#betalingen-aan-leveranciers): het rekeningnummer waarnaar het geld ging.

### Blok Afkomstig van een lead

Dit blok verschijnt alleen bij een relatie die uit een **lead** is ontstaan, en alleen als u leads mag inkijken. Het toont, leesbaar en niet wijzigbaar: leadnummer, status, type aanvraag, omvang, budget, timing, urgentie, volgende actie met datum, en wanneer de lead is aangemaakt. Velden die de lead niet had, blijven weg.

Hingen er documenten aan de lead, dan staan ze onderaan het blok onder **Documenten uit de aanvraag**. Klik op een naam om het bestand te openen. De documenten blijven bij de lead bewaard.

Het leadnummer is een link: klik erop om de lead zelf te openen. Kwam de klant later terug met een nieuwe aanvraag, dan staan die leads onderaan onder **Latere aanvragen van deze klant**, de nieuwste eerst, elk met nummer, soort aanvraag, status en datum. Het blok zelf toont altijd de eerste lead: daar komt de klant vandaan.

![Een klant die uit een lead is ontstaan, met het volledige blok Afkomstig van een lead.](images/relatie-herkomst-lead.png)

!!! note "Waarom niet gewoon velden op de klant?"
    Budget, timing en urgentie beschrijven één aanvraag, geen klant — na de eerste offerte kloppen ze niet meer. Ze blijven daarom bij de lead staan, maar u vindt ze hier terug zonder naar het leadscherm te moeten.

### Blok Betrokken bij projecten

Met de functie **Partijen op een project** aan toont dit blok op welke projecten deze relatie een rol heeft, bijvoorbeeld de projecten van een
architect. Klik op het projectnummer om het project te openen. Het blok staat er enkel als er zo'n project is en u projecten mag bekijken.
Een partij voegt u toe [op het project zelf](work/projects.md#de-partijen-van-een-project).

### Tabblad Contactpersonen

Hier beheert u wie er bij deze klant aan de lijn komt. Het aantal staat in de titel van het tabblad, zodat u niet hoeft te openen om te weten of er iemand aan hangt.

Bij een nieuwe relatie staat hier: *Bewaar de relatie eerst; daarna kunt u er contactpersonen aan koppelen.*

![Het tabblad Contactpersonen met twee gekoppelde personen, hun rol en e-mailadres.](images/relatie-contactpersonen.png)

| Kolom | Uitleg |
|---|---|
| **Persoon** | De naam. Klik erop om de fiche van de persoon te openen: daar bewerkt u de persoon zelf (zie [Contactpersonen](crm/contactpersonen.md)). |
| **Rol** | Wat deze persoon bij **dit** bedrijf doet. Dezelfde persoon kan elders een andere rol hebben. |
| **E-mail** | Een adres dat afwijkt van dat van de persoon. Laat het leeg om het persoonlijke adres te gebruiken — dat staat als grijze suggestie in het veld. |
| **Gsm** | Van de persoon zelf, ter info. U wijzigt hem op de fiche van de persoon. |

- **Koppelen** — kies onderaan een persoon in de zoeklijst en klik op **Koppelen**.
- **Loskoppelen** — haalt de koppeling weg. De persoon zelf blijft bestaan; hij kan bij een ander bedrijf werken.

!!! note "Alles gaat pas mee bij Bewaren"
    Ook koppelingen, rollen en e-mailadressen worden pas weggeschreven wanneer u op **Bewaren** klikt. **Annuleren** laat alles zoals het was.

### Tabblad Adressen

Het hoofdadres van de relatie staat in het blok **Adres** op het tabblad **Algemeen**. Op het tabblad **Adressen** staan de
adressen die daarnaast gelden: een apart factuuradres, een magazijn waar u levert, een vestiging. Het tabblad verschijnt
zodra de relatie bewaard is, bij een klant en bij een leverancier. Het aantal adressen staat in de titel, bijvoorbeeld
**Adressen (3)**.

![Het tabblad Adressen van De Wilde Interieur BV met drie adressen: het factuuradres Boekhouding, het leveradres Magazijn Gent en de vestiging Showroom Brugge, elk met zijn adres en de knop Bewerken, en onderaan Adres toevoegen.](images/relatie-adressen.png)

Elk adres staat er met zijn soort, zijn naam en het adres zelf. Het standaardadres van een soort draagt het label
**Standaard**.

| Soort | Waarvoor |
|---|---|
| **Factuuradres** | Het standaard factuuradres komt op een nieuwe factuur en creditnota |
| **Leveradres** | Het standaard leveradres komt op een [leverbon](inventory/delivery-notes.md) |
| **Vestiging** | Een andere vestiging van de klant. Op een project neemt u ze over als [werfadres](work/projects.md#tabblad-algemeen) |
| **Ander adres** | Een adres dat in geen van de andere soorten past |

#### Een adres toevoegen of wijzigen

Klik op **Adres toevoegen**, of op **Bewerken** naast een adres. Mag u de relatie niet wijzigen, dan staat er
**Bekijken** en leest u het adres zonder het te kunnen aanpassen.

![Het venster van het leveradres Magazijn Gent van De Wilde Interieur BV: Soort Leveradres, de naam, straat en nummer, postcode, gemeente en land, het aangevinkte vakje Standaard leveradres en het veld Opmerking, met onderaan Bewaren, Annuleren en Verwijderen.](images/relatie-adres-venster.png)

| Veld | Uitleg |
|---|---|
| **Soort** | Verplicht. Een nieuw adres staat op **Leveradres** |
| **Naam** | Hoe u het adres herkent, bijvoorbeeld *Magazijn Gent* |
| **Straat** en **Nr.** | De straat is verplicht |
| **Postcode** en **Gemeente** | Verplicht. Zoeklijsten zoals in het blok **Adres**: postcode en gemeente vullen elkaar aan |
| **Land** | Verplicht. Bij een nieuw adres staat het land van het hoofdadres al ingevuld |
| **Standaard leveradres** | Het vinkje draagt de naam van de soort: **Standaard factuuradres**, **Standaard leveradres** of **Standaardadres van deze soort**. Elke soort heeft één standaardadres: vinkt u het aan bij een ander adres van dezelfde soort, dan gaat het bij het vorige uit |
| **Opmerking** | Vrije tekst bij het adres |
| **E-mailadres voor facturen** | Enkel bij een factuuradres, met de functie **E-mailadres voor facturen per klant** aan. Facturen voor dit adres gaan naar dit e-mailadres. Leeg: het e-mailadres voor facturen van de fiche (zie [Het e-mailadres voor facturen](#het-e-mailadres-voor-facturen)) |

**Bewaren** in het venster bewaart het adres meteen; daarvoor klikt u niet op **Bewaren** onderaan de fiche.
**Verwijderen** vraagt eerst een bevestiging en zet het adres in de **Prullenbak**, waar u het kunt herstellen.

#### Welk adres er op een stuk komt

| Stuk | Standaard |
|---|---|
| **Offerte** | Het hoofdadres |
| **Factuur** en **creditnota** | Het standaard factuuradres; is er geen, dan het hoofdadres |
| **Leverbon** | Het standaard leveradres; is er geen, dan het hoofdadres |

Heeft de klant minstens één adres op dit tabblad, dan staat op de offerte, de factuur en de leverbon het veld **Adres**. Laat
u het leeg, dan geldt de standaard: de grijze tekst in het veld zegt welk adres dat is, na *Standaard:*. Wilt u een ander
adres van de klant, kies het dan in de lijst; daar staat ook het hoofdadres.

Het adres ligt vast op het stuk:

- een offerte zodra ze verstuurd is, en ook als ze aanvaard of geweigerd is;
- een factuur of creditnota wanneer u ze definitief maakt;
- een leverbon wanneer u levert.

Daarna staat het adres als tekst op het stuk, met *bewaard op het stuk* erachter. Een herdruk toont dat adres, ook als de
klant intussen verhuisde. Gaat het stuk terug naar klad, dan volgt het weer de relatiefiche. Verwijdert u een adres, dan
houdt een stuk dat het al droeg zijn eigen kopie. Wijst een stuk in klad naar een adres dat u verwijderde, dan staat onder
het veld *Het gekozen adres bestaat niet meer; de standaard wordt gebruikt.*

### Tabblad Prijsafspraken

Bij een **klant** staan hier de prijzen die u met hem afsprak, elk voor een periode. Een offerte voor deze klant laadt
ze in met de afgesproken prijs. Het tabblad verschijnt zodra de relatie bewaard is met **Klant** aangevinkt. Zie
[Prijsafspraken](sales/price-agreements.md).

### Tabblad Portaal

Bij een **klant** geeft u hier de klant zelf of een van zijn contactpersonen toegang tot het
[portaal voor uw klanten](crm/portaal-voor-klanten.md): daar volgt hij zijn projecten, de documenten die u deelt en zijn
facturen. U ziet wie toegang heeft en hoe ver die persoon staat; met **Uitnodigen**, **Opnieuw uitnodigen** en
**Toegang intrekken** beheert u de toegang. Dat gebeurt meteen: daarvoor klikt u niet op **Bewaren**.

### Tabblad Installaties

Bij een **klant** staan hier zijn installaties: soort, serienummer, project, locatie, garantie en toestand. Dubbelklik op een rij om
de fiche van de installatie te openen; **Nieuwe installatie** opent een lege fiche met de klant al ingevuld. U ziet het tabblad
wanneer u projecten mag bekijken. Meer in [Installaties](work/installations.md).

![Het tabblad Installaties van Residentie Parkzicht VME: de twee oude ketels van project P2026-002 op Vervangen en de ventilatie-unit in de technische ruimte, met hun serienummer, project, locatie, garantie en toestand.](images/relatie-installaties.png)

### Tabblad Opmeting

Bij een **klant** staan hier de [opmetingen](crm/opmeting.md): de maten die u ter plaatse noteerde, ook die van toen de klant nog een lead was. U
ziet het tabblad wanneer **Opmeting** aan staat bij [Functies](administration/features.md).

## Onderaan de fiche

- **Bewaren** — bewaart de wijzigingen; u blijft op de fiche. Ontbreekt er nog iets — de naam, de documenttaal — of is een e-mailadres of telefoonnummer ongeldig, dan zegt een melding bovenaan de fiche wat er moet gebeuren. Staat het ongeldige adres bij een contactpersoon, dan verwijst de melding naar het tabblad **Contactpersonen**.
- **Annuleren** — gaat terug naar de lijst zonder te bewaren.
- **Verwijderen** — alleen bij een bestaande relatie, zie hieronder.
- **Nieuw serviceverzoek**: bij een bestaande relatie, wanneer u werk mag bewerken. Het venster opent met de klant al ingevuld, zie
  [Serviceverzoeken](work/service-requests.md#een-nieuw-verzoek).

## Verwijderen

Op de fiche klikt u op **Verwijderen**. U krijgt eerst de vraag *"Verwijderen?"* met de naam erbij. Bevestigt u, dan belandt de relatie in de **Prullenbak**, waar u ze kunt herstellen.

Bewaren en Verwijderen verschijnen alleen als u het **bewerkrecht** hebt; zonder dat recht kunt u de fiche lezen maar niet wijzigen, en gaat u terug met **Naar de lijst** linksboven.

## Veelgemaakte fouten

!!! warning
    - **Categorie of bron leeg laten** — beide zijn optioneel, maar zonder ingevulde waarden kunt u later niet rapporteren per klantsoort of per kanaal.
    - **Postcode en gemeente los van elkaar aanpassen** — kies de postcode uit de lijst, dan volgt de gemeente. Wie de gemeente apart overtypt, kan een combinatie maken die niet bestaat.
    - **Documenttaal verwarren met uw eigen taal** — dit veld bepaalt de taal van de documenten die de klant krijgt, niet de taal van uw scherm.
    - **Actief uitvinken om iets te verwijderen** — daarvoor dient **Verwijderen**; **Actief** is enkel een markering.

## Zie ook

- [Leads](crm/leads.md) — van eerste contact tot omzetting naar klant
- [Prijsafspraken](sales/price-agreements.md) — afgesproken prijzen per klant
- [Contactpersonen](crm/contactpersonen.md) — de mensen achter deze bedrijven
- [Lijsten filteren](lijsten-filteren.md) — de trechterknop, de filterbouwer en de filterbalk
- [Werken met een fiche](fiches.md) — eigen adres, tabbladen, bewaren en archiveren
