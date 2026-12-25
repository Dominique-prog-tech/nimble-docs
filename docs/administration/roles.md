# Rollen

Een rol is een bundel rechten. U kent een rol toe aan een gebruiker in plaats van elk recht apart te geven — zo hoeft u bij een nieuwe collega maar één keuze te maken.

## Het scherm openen

1. Klik onderaan in de zijbalk op **Platformbeheer**.
2. Klik in de groep **Gegevens en toegang** op de tegel **Rollen**.

Het scherm heet **Rollen & rechten**. Het is in drie kolommen verdeeld: **Rollen**, **Rechten** en
**Gebruikers met deze rol**.

!!! info "Voor ADM-operators: eerst een tenant kiezen"
    Een operator ziet bovenaan de keuzelijst **Tenant**. Zolang er **— kies een tenant —** staat, verschijnen
    de kolommen niet. Als beheerder van uw eigen bedrijf ziet u die keuzelijst niet; u werkt meteen in uw
    eigen omgeving.

## Een rol aanmaken

Typ de naam in het veld **Nieuwe rol** onder de lijst **Rollen** en klik op **Toevoegen**. De nieuwe rol
verschijnt in de lijst.

## De systeemrol

Eén rol draagt een slotje (🔒): de systeemrol voor het beheer van uw omgeving. Die rol heeft **automatisch
alle rechten** die u kunt toekennen. U kunt haar rechten niet aanpassen en de rol niet verwijderen; nieuwe
rechten komen er vanzelf bij.

De laatste gebruiker met de systeemrol kan die rol niet bij zichzelf weghalen: het scherm weigert, zegt waarom en
laat het vinkje staan. Let op: het scherm telt wie de rol draagt, niet wie nog actief is. Is de enige andere
beheerder gedeactiveerd, geef de rol dan eerst aan iemand anders.

Wilt u iemand slechts een deel van het beheer geven, maak dan een aparte rol aan.

## Rechten toekennen

Klik op een rol in de lijst. In het midden verschijnt **Rechten — {naam van de rol}**: vinkjes, gegroepeerd per
onderdeel van Nimble. Vink aan wat deze rol mag en klik op **Rechten bewaren**. Bij een geslaagde bewaring
verschijnt **✓ bewaard**.

## Wat een recht doet

Een recht dat u **uitvinkt**, verbergt het scherm én blokkeert het. De menu-ingang verdwijnt, en wie het adres rechtstreeks intypt komt er evenmin binnen. U hoeft dus niet apart na te denken over "zichtbaar" en "toegankelijk" — dat is één en dezelfde instelling.

## Bekijken of bewerken

Elk gebied van Nimble heeft **twee** rechten, en het verschil telt:

| Recht | Wat het geeft |
|---|---|
| **Bekijken** | Het scherm opent en alles is leesbaar. Er staan geen knoppen om iets toe te voegen, te bewaren of te verwijderen |
| **Bewerken** | Daarbovenop: nieuwe records aanmaken, wijzigingen bewaren, records verwijderen |

In de groep **Inkoop** gelden de twee rechten voor bestellingen, aankoopfacturen en uitgaande betalingen samen. Wie **Inkoop bewerken** heeft, keurt dus ook aankoopfacturen goed en punt uitgaande betalingen af.

**Bewerken vervangt bekijken niet — het komt erbovenop.** Wie mag bewerken, heeft ook het kijkrecht nodig; anders opent het scherm niet.

Zo stelt u de rollen samen die u voor ogen hebt: een verkoper die offertes maakt maar de planning enkel bekijkt, een ploegbaas die werkbonnen invult maar niet aan de facturatie komt, een boekhouder die overal meeleest.

Eén recht in de groep **Werk** hoort bij een handeling en niet bij een gebied: **Uren goedkeuren**. Het geeft de knoppen om uren goed te
keuren en een goedkeuring in te trekken, op de [urenstaat](../work/timesheet.md#uren-goedkeuren) en op de werkbon. Het komt bovenop
**Werkorders en werkbonnen bekijken**, en telt enkel met de functie **Uren goedkeuren** aan op de pagina [Functies](features.md).

Ook **Soort en opmerking van afwezigheden zien** hoort bij geen gebied: het bepaalt of iemand ziet dat een collega ziek is, of enkel
dat hij afwezig is. De ingebouwde rol **Gebruiker** heeft het niet; wie medewerkers mag bewerken, ziet de soort altijd. Meer uitleg
bij [Afwezigheden](../work/absences.md#wie-de-soort-en-de-opmerking-ziet).

!!! tip "Ziet iemand geen knoppen meer?"
    Dan draagt zijn rol wel het kijkrecht maar niet het bewerkrecht voor dat gebied. Vink het aan bij **Rechten** en laat de persoon zich opnieuw aanmelden.

## Versturen en goedkeuren

Met de functie **Rechten per handeling** aan op de pagina [Functies](features.md) vragen twee handelingen een eigen recht, in de groep
**Algemeen**. Zo maakt een medewerker een offerte of een factuur op, en verstuurt of keurt een collega met het recht ze.

| Recht | Wat het vraagt |
|---|---|
| **Documenten versturen** | Een offerte, bestelbon, leverbon, factuur, vorderingsstaat of prijsaanvraag mailen, een offerte ter ondertekening versturen, een factuur via Peppol versturen, een aanmaning versturen of optekenen, een stuk als verstuurd markeren, een vorderingsstaat indienen, een bestelling op **Besteld** zetten, en de klant de werfstart of het opleverdocument mailen |
| **Goedkeuren en definitief maken** | Een offerte aanvaarden, weigeren of heropenen, een factuur of creditnota definitief maken, terug naar klad zetten of annuleren, een vorderingsstaat goedkeuren of de goedkeuring intrekken, meerwerk op de werkbon goedkeuren of weigeren, een aankoopfactuur goedkeuren om te betalen, en een betaalbestand maken of intrekken |

Beide komen **bovenop** het bewerkrecht van het gebied: wie de facturen niet mag bewerken, verstuurt geen factuur, ook niet met
**Documenten versturen**. Wie het recht niet heeft, ziet de knoppen van die handeling niet. Hetzelfde geldt in de mobiele app: een
aankoopfactuur goedkeuren en een meerwerk beslissen vragen daar ook **Goedkeuren en definitief maken**.

**Uren goedkeuren** houdt zijn eigen recht, en verwijderen vraagt geen apart recht: dat blijft bij het bewerkrecht.

Zet u de functie **voor het eerst** aan, dan krijgt elke rol die op dat moment kan versturen of goedkeuren, het recht erbij. Voor uw
gebruikers verandert er dus niets: daarna vinkt u bij de rollen uit wat niet mag. Zet u de functie later uit en weer aan, dan blijven uw
keuzes staan. Met de functie uit tellen de twee rechten niet, en volstaat het bewerkrecht van het gebied.

!!! info "Offertes met een te lage marge"
    Met de functie **Goedkeuring onder de minimummarge** aan telt het recht **Offertes onder de minimummarge goedkeuren**, in de groep
    **Verkoop**. Standaard heeft enkel de beheerder het. Zie
    [Goedkeuring onder de minimummarge](../sales/quotes.md#goedkeuring-onder-de-minimummarge).

## Enkel de eigen verkoop

Met de functie **Een verkoper ziet enkel zijn eigen verkoop** aan op de pagina [Functies](features.md) ziet een gebruiker zonder het
recht **Alle verkoop zien (leads, offertes, projecten van iedereen)**, in de groep **Verkoop**, enkel:

- de leads waarop hij de verkoper is, en de leads zonder verkoper;
- de offertes waarop hij de verkoper is. Een offerte met versies of varianten blijft één geheel;
- de projecten waarop hij de verkoper is, ook in de planning, de werkorders en de werkbonnen;
- wat bij die offertes en projecten hoort: documenten, foto's, mails, prijsaanvragen, meerwerk en onderhoud. Van de taken
  ziet hij zijn eigen taken, de taken die hij zelf maakte, en de taken op een dossier dat hij mag zien.

Maakt hij een offerte of een project zonder verkoper, dan komt het op zijn naam.

Het zoekveld vindt enkel die. Ook in de mobiele app en in [Outlook](../getting-started/outlook.md) ziet hij enkel die. Opent hij via een link toch een fiche van een collega, dan staat er *Geen toegang: dit staat op naam van
een andere verkoper.* Op **Statistieken** blijft enkel het tabblad **Verkoopoverzicht**, met zijn eigen cijfers, en op het dashboard
verdwijnen de cijfers van het hele bedrijf.

Wie leads, offertes en projecten niet mag bekijken, zoals een veldmedewerker of een bouwheer, merkt er niets van.

Zet u de functie voor het eerst aan, dan krijgt elke eigen rol die leads, offertes of projecten mag bekijken het recht **Alle verkoop
zien** erbij. Zo verandert er niets tot u het recht bij een rol weghaalt. Geef een nieuwe verkoper dus een rol zonder dat recht.

## Gebruikers toewijzen

Rechts, onder **Gebruikers met deze rol**, staan alle gebruikers van uw omgeving met een vinkje ervoor. Achter
elke naam staan als label de rollen die die persoon nu draagt.

Vink een gebruiker aan om hem deze rol te geven, of vink hem uit om de rol af te nemen. Staat er **Er zijn nog
geen gebruikers.**, dan zijn er in deze omgeving nog geen gebruikers.

## Een rol verwijderen

Selecteer de rol en klik onder de lijst op **Rol verwijderen**. Die knop staat niet bij de systeemrol. Geef de
gebruikers die de rol dragen eerst een andere rol.

## Veelgemaakte fouten

!!! warning
    **Neem niet uw eigen laatste beheerrecht weg.** Draagt u een zelfgemaakte rol met het recht om rollen te beheren, en vinkt u dat recht uit, dan kunt u het zelf niet meer terugzetten. Laat dat dan doen door iemand met de systeemrol.

!!! info
    **Wanneer een wijziging geldt, hangt af van wát u wijzigt.**

    - **Vinkt u een recht aan of uit bij een rol**, dan geldt dat meteen. Wie op dat moment werkt, ziet het na een verversing van zijn scherm — afmelden hoeft niet.
    - **Geeft u iemand een andere rol**, dan geldt dat pas bij zijn volgende aanmelding. Vraag de persoon zich af te melden en opnieuw aan te melden wanneer het dringend is.

## Zie ook

- [Gebruikers](users.md) — gebruikers aanmaken (voor ADM-operators)
- [Platformbeheer](platform-management.md)
