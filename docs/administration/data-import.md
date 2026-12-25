# Gegevens inlezen

Met **Gegevens inlezen** brengt u uw relaties, contactpersonen, artikelen en projecten in één keer over naar Nimble, uit Excel of
uit een CSV-bestand. Dat is handig bij de overstap van een ander pakket, of wanneer uw klantenlijst of artikellijst al in Excel staat.
U ziet eerst wat er zal gebeuren. Pas wanneer u op **Inlezen** klikt, bewaart Nimble iets, en dan alles in één keer of niets. Een
beurt die verkeerd liep, draait u nadien terug.

!!! info "Een functie die u aanzet"
    Dit scherm staat er enkel als de functie **Gegevens inlezen** aan staat op de pagina [Functies](features.md), in de groep
    **Algemeen**.

## Het scherm openen

1. Klik onderaan in de zijbalk op **Platformbeheer**.
2. Klik in de groep **Bedrijf** op de tegel **Gegevens inlezen**.

U komt er ook rechtstreeks vanuit de lijsten:

| Lijst | Knop |
|---|---|
| [Relaties](../relations.md) | **Inlezen** |
| [Contactpersonen](../crm/contactpersonen.md) | **Inlezen** |
| [Artikelen](../inventory/articles.md) | in het menu **Inlezen**: **Artikellijst inlezen** |
| [Projecten](../work/projects.md) | **Inlezen** |

Wat u mag inlezen, hangt af van uw rechten:

- **Relaties** en **Contactpersonen**: wie de relaties mag bewerken.
- **Artikelen**: wie de voorraad mag bewerken én de financiële gegevens mag zien, want een artikellijst draagt prijzen.
- **Projecten**: wie de projecten mag bewerken.

Bij een soort die u niet mag inlezen, staat op de pagina *U hebt niet het recht om … in te lezen.*

## De pagina Gegevens inlezen

Bovenaan staan vier kaarten, in deze volgorde: **Relaties**, **Contactpersonen**, **Artikelen** en **Projecten**. Houd die
volgorde aan: een contactpersoon en een project zoeken hun relatie, en een artikel zoekt zijn leverancier. Staat die relatie er nog
niet, dan wordt een contactpersoon of een project geweigerd, en blijft bij een artikel de leverancier leeg.

![De pagina Gegevens inlezen met vier kaarten naast elkaar: Relaties, Contactpersonen, Artikelen en Projecten, elk met een korte uitleg en de knoppen Inlezen en Sjabloon. Daaronder de kaart Andere inleesschermen met Prijslijst inlezen, Samenstellingen inlezen, Installaties inlezen en Materieel inlezen, en onderaan de lijst Vorige keren, nog leeg.](../images/gegevens-inlezen.png)

Op elke kaart:

- **Inlezen** opent het inleesscherm van die soort.
- **Sjabloon** geeft een leeg Excel-bestand met de kolommen die Nimble kent. Vult u dat in, dan herkent Nimble elke kolom meteen. Uw
  eigen bestand mag ook: u koppelt de kolommen dan zelf in stap 2.

Onder de kaarten staat **Andere inleesschermen**. Voor de prijslijst van een leverancier, samenstellingen, installaties en materieel
blijven de eigen schermen bestaan, en hier vindt u ze terug. Materieel staat er enkel als de functie **Materieel** aan staat.

Onderaan staat **Vorige keren**: elke beurt met de datum en het uur, de soort, het bestand, wie ze deed, en hoeveel regels **Nieuw**,
**Bestond al** en **Geweigerd** waren. **Stand** zegt of de beurt **Ingelezen** is, **Teruggedraaid** werd, of **niet voltooid** is
(dan is er niets bewaard). Klik op de bestandsnaam om het bestand opnieuw te downloaden, zie [Het bestand](#het-bestand).

## Een bestand inlezen

Het inleesscherm heeft vier stappen. Tot u op **Inlezen** klikt, is er niets bewaard: u kunt het scherm gerust verlaten.

### 1. Bestand

Sleep het bestand in het vak, of klik erop om het te kiezen.

- Een Excel-bestand (**.xlsx**) of een **CSV**-bestand, van hoogstens 5 MB. Bij Excel leest Nimble enkel het eerste blad.
- De eerste regel is de kopregel. Lege regels slaat Nimble over.
- Eén soort gegevens per bestand: relaties en hun contactpersonen lezen dus in twee beurten in.

Bij een CSV-bestand toont Nimble wat het herkende, bijvoorbeeld *klanten.csv: CSV, 120 regels*, met het **Scheidingsteken**
(puntkomma, komma of tab) en de **Tekenset** (UTF-8, of Windows (West-Europees) zoals Excel in België een CSV bewaart). Staan er
vreemde tekens in plaats van é of ë, kies dan de andere tekenset.

### 2. Kolommen

Per veld kiest u welke kolom van uw bestand het draagt. Nimble stelt een kolom voor op basis van de kopregel, in het Nederlands, het
Frans of het Engels: *Postcode*, *Code postal* en *Zip* worden alle drie herkend. Pas aan waar nodig.

![Stap 2 Kolommen bij het inlezen van relaties: per veld een keuzelijst met de kolom uit het bestand. Naam, Soort, Btw-nummer, Straat, Postcode, Gemeente, Land, E-mail, Telefoon en Taal zijn herkend, Huisnummer ook uit een kolom die Nr heet, en de andere velden staan op geen. Naam draagt een sterretje: dat veld is verplicht.](../images/gegevens-inlezen-kolommen.png)

- Een veld met een sterretje is verplicht.
- Een veld zonder kolom blijft leeg.
- Staat dezelfde kolom bij twee velden, dan meldt Nimble dat.

Nimble onthoudt uw keuzes per soort. De volgende keer staat bovenaan *De keuzes van de vorige keer (datum) zijn toegepast*. Vindt
Nimble een kolom van toen niet meer terug, dan zegt het welke, en stelt het opnieuw een kolom voor.

De velden per soort (verplicht in het vet):

| Soort | Velden |
|---|---|
| **Relaties** | Klantnummer, **Naam**, Soort (klant, leverancier of beide), Btw-nummer, Rechtsvorm, Straat, Huisnummer, Postcode, Gemeente, Land, E-mail, Telefoon, Gsm, Website, Taal, Betaaltermijn, IBAN, BIC, Bron, Verantwoordelijke |
| **Contactpersonen** | **Relatie**, Voornaam, **Naam**, Aanspreking, Functie, E-mail, Telefoon, Gsm, Taal |
| **Artikelen** | **Artikelnummer**, **Omschrijving**, Lange omschrijving, **Familie**, **Eenheid**, Soort, Verkoopprijs, Aankoopprijs, Voorraad, Minimumvoorraad, Maximumvoorraad, Fabrikant, EAN, Leverancier, Artikelnummer bij de leverancier |
| **Projecten** | Projectnummer, **Naam**, **Klant**, Status, Type, Verantwoordelijke, Werfnaam, Werfadres, Werfpostcode, Werfgemeente, Werfland, Startdatum, Einddatum, Omschrijving, Budget |

De **Relatie** van een contactpersoon, de **Klant** van een project en de **Leverancier** van een artikel zoekt Nimble op het
klantnummer, het btw-nummer of de naam.

### 3. Waarden

Voor een veld met een keuzelijst, zoals land, taal, familie, eenheid of projecttype, toont Nimble de verschillende waarden uit uw
bestand, met hoe vaak ze voorkomen. Per waarde kiest u de waarde in Nimble. Nimble stelt de waarde met dezelfde naam voor; vindt het
er geen, dan stelt het **Nieuw** voor bij een lijst die uw bedrijf zelf beheert, en anders **leeg laten**.

![Stap 3 Waarden bij het inlezen van relaties. Bij Soort staan Klant (6) en Leverancier (2) uit het bestand naast Klant en Leverancier in Nimble, bij Land België (7) en Nederland (1) met België als de cel leeg is, en bij Taal Nederlands (7) en Frans (1). Daaronder de velden zonder kolom in het bestand, Rechtsvorm, Bron en Verantwoordelijke, op leeg laten.](../images/gegevens-inlezen-waarden.png)

- **Nieuw: …** maakt de waarde aan in uw keuzelijst. Dat kan enkel bij de lijsten die uw bedrijf zelf beheert, zoals families,
  eenheden, bronnen, aansprekingen, functies en projecttypes. Een land, een taal, een status of een gebruiker maakt Nimble nooit aan.
  De projectstatus **Geannuleerd** staat er enkel als de functie **Projecten annuleren** aan staat.
- **leeg laten** laat het veld leeg voor die regels.
- **Als de cel leeg is** kiest de waarde voor de regels waar die cel leeg is.

Heeft een veld met een keuzelijst geen kolom in uw bestand, dan kiest u één waarde voor elke regel, of laat u het leeg.

Ook deze keuzes onthoudt Nimble voor de volgende keer.

### 4. Proefloop

De proefloop toont wat er zal gebeuren, regel per regel, zonder iets te bewaren:

- bovenaan de telling, bijvoorbeeld *118 nieuw · 2 bestaan al · 3 geweigerd · 1 met een waarschuwing*;
- per regel **Nieuw**, **Bestaat al** of **Geweigerd**, met de reden;
- met **Wat gebeurt er** boven de lijst toont u enkel de regels die nieuw zijn, al bestaan of geweigerd worden.

![Stap 4 Proefloop met bovenaan de telling 6 nieuw · 1 bestaat al · 1 geweigerd · 1 met een waarschuwing, en de filter Wat gebeurt er. Per regel de relatie en wat er gebeurt: Aannemingen Wouters BV is Nieuw, Vandersteen Bouwprojecten BV Bestaat al als K0001, Studiebureau Maes is Nieuw met de toelichting dat het e-mailadres ongeldig is en dat veld leeg blijft, en regel 7 is Geweigerd omdat de naam leeg is.](../images/gegevens-inlezen-proefloop.png)

Klik onderaan op **Inlezen in** met de naam van uw bedrijf. Nimble vraagt een bevestiging met het bedrijf en het aantal, en bewaart dan alle
nieuwe regels in één keer. Lukt dat niet, dan is er niets bewaard.

Na het inlezen ziet u wat er gebeurde: hoeveel er nieuw is, wat al aanwezig was, welke waarden er nieuw in een keuzelijst kwamen,
en welke regels ingelezen werden met een veld leeg gelaten.

## Wanneer bestaat iets al?

| Soort | Bestaat al als |
|---|---|
| **Relatie** | hetzelfde klantnummer bestaat; anders hetzelfde btw-nummer; anders dezelfde naam met dezelfde postcode |
| **Contactpersoon** | bij dezelfde relatie hetzelfde e-mailadres, of dezelfde voornaam en naam |
| **Artikel** | hetzelfde artikelnummer |
| **Project** | hetzelfde projectnummer |

Wat al bestaat, laat Nimble ongemoeid: het wordt niet opnieuw ingelezen en niet bijgewerkt. Daardoor voegt hetzelfde bestand twee
keer inlezen niets dubbel toe, en leest een verbeterd bestand enkel in wat de vorige keer niet binnenkwam.

## Geweigerd of leeg gelaten

- **Een verplicht veld leeg of ongeldig**: de regel wordt geweigerd.
- **Een ongeldige waarde in een veld dat niet verplicht is**, zoals een btw-nummer, e-mailadres, website, IBAN, BIC, datum of getal:
  Nimble leest de regel in, laat dat veld leeg en toont een waarschuwing bij de regel.
- **Een leeg klantnummer of projectnummer**: Nimble geeft het volgende nummer uit de reeks, zoals op het scherm. Een artikel zonder
  artikelnummer wordt geweigerd.
- **Een nummer dat al in gebruik is door een record met een andere naam**: de regel wordt geweigerd, met de naam van dat record. Staat
  het nummer in de [prullenbak](recycle-bin.md), dan zet u het daar terug.
- **Twee regels met dezelfde sleutel in het bestand**: de tweede wordt geweigerd, met het nummer van de eerste regel.
- **Een relatie die niet gevonden wordt**: een contactpersoon of een project wordt geweigerd. Bij een artikel blijft de leverancier
  leeg, met een waarschuwing. Een leverancier moet op zijn relatiefiche **Leverancier** aangevinkt hebben. Staat de naam wel bij uw
  relaties, maar niet als leverancier, dan zegt de melding dat.
- **Getallen in een CSV-bestand**: Nimble bepaalt per kolom of de komma of het punt het decimaalteken is. Is dat niet uit te maken,
  bijvoorbeeld bij *1.250*, dan blijft dat veld leeg, met een waarschuwing. Schrijf het getal dan zonder scheiding van de
  duizendtallen.
- **Datums**: *31/12/2026*, *31-12-2026* of *2026-12-31*. Een datumcel in Excel leest Nimble zoals ze is.

## Artikelen: leverancier en voorraad

- **Leverancier**: het artikel krijgt die leverancier als voorkeursleverancier, met de aankoopprijs.
- **Artikelnummer bij de leverancier**: het nummer dat de leverancier zelf gebruikt. Daaraan herkent Nimble het artikel wanneer u
  later zijn [prijslijst inleest](../inventory/articles.md#een-prijslijst-inlezen). Zonder leverancier op de regel leest Nimble het
  nummer niet in en toont het een waarschuwing.
- **Voorraad**: per nieuw artikel boekt Nimble de voorraad van vandaag als één boeking met de notitie *Beginvoorraad (ingelezen)*. Bij
  een artikel zonder voorraad, zoals een dienst, leest Nimble de voorraad niet in en toont het een waarschuwing.

!!! warning "Vanaf de beginvoorraad houdt Nimble de voorraad bij"
    Lees de voorraad enkel in als Nimble vanaf dan de voorraad van uw bedrijf bijhoudt. Boekt een ander programma de voorraad nog,
    laat de kolom **Voorraad** dan leeg: twee programma's die dezelfde voorraad bijhouden, lopen gegarandeerd uit elkaar. Een boeking
    blijft altijd staan, ook als u de beurt terugdraait.

## Een beurt terugdraaien

Liep er iets mis, bijvoorbeeld omdat de kolommen postcode en gemeente omgewisseld waren, klik dan bij die beurt onder **Vorige keren**
op **Terugdraaien**. U hebt daarvoor hetzelfde recht nodig als om die soort in te lezen.

Nimble toont eerst wat er gebeurt, en vraagt een bevestiging met de naam van uw bedrijf:

- Wat de beurt aanmaakte, gaat naar de [prullenbak](recycle-bin.md). Daar haalt u het terug als dat nodig is.
- Wat intussen gebruikt werd, blijft staan, en Nimble noemt het bij naam. Gebruikt betekent: er hangt een offerte, factuur,
  bestelling, project, taak, bijlage, mail of voorraadboeking aan (de beginvoorraad van de beurt zelf niet meegerekend).
- Een voorraadboeking blijft altijd staan.

Draai bij relaties eerst de contactpersonen terug. Een contactpersoon telt niet als gebruik: een relatie met contactpersonen gaat
dus naar de prullenbak, en haar contactpersonen blijven staan, gekoppeld aan een relatie in de prullenbak.

Daarna staat bij de beurt **Teruggedraaid op** met de datum, en hoeveel er bleef staan.

## Het bestand

Nimble bewaart het bestand bij de beurt, zodat u achteraf kunt nakijken wat er toen ingelezen werd: klik onder **Vorige keren** op
de bestandsnaam. Na 90 dagen wist Nimble het bestand vanzelf, want het bevat persoonsgegevens. De beurt zelf blijft staan.

## Veelgemaakte fouten

!!! warning
    - **Contactpersonen of projecten vóór de relaties inlezen.** Elke regel wordt dan geweigerd, want de relatie bestaat nog niet.
      Lees eerst de relaties in, en daarna hetzelfde bestand opnieuw: wat al binnen is, komt er niet dubbel bij.
    - **Relaties en contactpersonen in één beurt.** Staan bedrijf en contactpersoon op één regel, lees het bestand dan twee keer in:
      eerst als relaties, dan als contactpersonen, met de bedrijfsnaam of het klantnummer als kolom **Relatie**.
    - **De voorraad inlezen terwijl een ander programma ze nog bijhoudt.** Zie [Artikelen: leverancier en
      voorraad](#artikelen-leverancier-en-voorraad).

## Zie ook

- [Functies](features.md)
- [Relaties](../relations.md)
- [Contactpersonen](../crm/contactpersonen.md)
- [Artikelen](../inventory/articles.md)
- [Projecten](../work/projects.md)
- [Prullenbak](recycle-bin.md)
