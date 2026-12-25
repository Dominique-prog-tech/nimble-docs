# Statistieken

De **statistieken** tonen uw omzet per klant en per artikel, uw aankopen per leverancier, uw brutowinst per maand, de omzet en marge
per verkoper, verantwoordelijke of klantcategorie, de begrote en gepresteerde uren per werksoort en wat uw leadbronnen opleveren, over een
periode die u kiest. Met de functie **Verkoopoverzicht per verkoper** aan
volgt u er ook per verkoper de verkoop, het slaagpercentage en de lopende offertes.

## Het scherm openen

Klik in de zijbalk op **Verkoop → Statistieken**. U hebt het recht nodig om facturen te bekijken. Mag u geen
facturen bekijken maar wel offertes, en staat de functie **Verkoopoverzicht per verkoper** aan, dan opent u de pagina ook: u ziet dan
enkel het tabblad **Verkoopoverzicht**. Het tabblad **Aankoop** ziet u
enkel met het recht om de inkoop te bekijken, de tabbladen **Winst** en **Marges** enkel met het recht om marges en kostprijzen te
bekijken, het tabblad **Werksoorten** enkel met de functie [Werksoorten](../administration/work-types.md) aan, het tabblad **Oorzaken** enkel met de functie
[Oorzaak van een margeverschil](../administration/margin-causes.md) aan en met het recht om marges en kostprijzen te bekijken, en het tabblad **Conversie** enkel met het recht om leads te bekijken. Het tabblad **Verkoopoverzicht** staat er enkel met de
functie [Verkoopoverzicht per verkoper](../administration/features.md) aan, en met het recht om offertes te bekijken.

![De statistieken op het tabblad Verkoop met de periode Van en Tot en met, de zin met de omzet excl. btw van de periode, en naast elkaar Omzet per klant (klant, facturen, omzet) en Omzet per artikel (artikel, aantal, omzet), elk met Exporteren.](../images/statistieken.png)

## De periode

**Van** en **Tot en met** kiezen de periode, op factuurdatum. Standaard staat dit jaar tot vandaag.

## Verkoop

Bovenaan staat de omzet excl. btw van de periode en het aantal facturen. Daaronder:

- **Omzet per klant**: de omzet excl. btw en het aantal facturen per klant, hoogste eerst.
- **Omzet per artikel**: het aantal en de omzet excl. btw per artikel, hoogste eerst. Enkel regels met een artikel tellen; een vrije
  tekstregel niet. Een regel met een negatief aantal, bijvoorbeeld teruggenomen materiaal, gaat ervan af.

Een factuur in klad en een geannuleerde factuur tellen niet. Een creditnota telt negatief. Dat is dezelfde regel als op het
[dashboard](../getting-started/dashboard.md).

## Aankoop

**Aankoop per leverancier** toont per leverancier het aantal aankoopfacturen en hun totaal **incl. btw**, hoogste eerst. Incl. btw,
omdat bij een papieren factuur de splitsing excl. btw niet altijd gekend is. Een creditnota telt negatief.

Per artikel kan hier niet: een aankoopfactuur kent haar artikelen niet.

## Winst

**Brutowinst per maand** zet per maand de omzet op projecten tegenover wat het werk die maand kostte:

- **Omzet excl. btw**: wat er die maand op projecten gefactureerd is, op factuurdatum.
- **Loonkost**: de uren op de werkbonnen van die maand, tegen het tarief van de medewerker.
- **Materiaalkost**: het materiaal op de werkbonnen van die maand en op de leverbonnen met een project die die maand geleverd zijn,
  tegen de aankoopprijs van het artikel. Wat met een retour van de werf terugkwam, gaat eraf.
- **Aankopen**: wat er van de aankoopfacturen van die maand aan een project toegewezen is.
- **Brutowinst** en **Marge**: wat overblijft, en welk deel van de omzet dat is.

![Het tabblad Winst met de periode Van en Tot en met, het totaal over de hele periode, de meldingen over uren zonder tarief en materiaal zonder aankoopprijs, en Brutowinst per maand met per maand de omzet excl. btw, loonkost, materiaalkost, aankopen, brutowinst en marge.](../images/statistieken-winst.png)

Bovenaan staat het totaal over de hele periode. Werk en factuur vallen niet altijd in dezelfde maand: een maand met veel werk en
weinig facturen kan dus verlies tonen. Over een langere periode valt dat weg. Algemene kosten tellen niet mee.

Een maand zonder omzet, zonder één geboekte kost of met enkel een creditnota krijgt geen marge: dat getal zou niets betekenen.

Ontbreekt er iets, dan staat er een melding boven de lijst: uren van een medewerker zonder tarief, materiaal zonder aankoopprijs, of
facturen zonder project. Die laatste tellen niet mee in de winst, want er staat geen kost tegenover. Zolang er een melding over uren
of materiaal staat, is de winst te hoog.

## Marges

Het tabblad **Marges** zet het aanbod naast het werk. Boven de lijst kiest u hoe u kijkt: **Per verkoper**, **Per verantwoordelijke** of
**Per klantcategorie**.

### Per verkoper

**Omzet en marge per verkoper** zet per verkoper het aanbod naast het werk. De verkoper staat op de offerte en op het project (zie
[Offertes](quotes.md) en [Projecten](../work/projects.md)).

- **Offertes**: de offertes met een offertedatum in de periode. Een aanbod met meerdere versies of varianten telt één keer.
- **Aanvaard** en **Aanvaard bedrag**: hoeveel daarvan aanvaard zijn, en voor welk bedrag excl. btw.
- **Geraamde marge**: de marge van de aanvaarde offertes op de kostprijs van hun regels, dezelfde berekening als onderaan een offerte.
- **Omzet excl. btw**, **Brutowinst** en **Werkelijke marge**: het werk op de projecten van de verkoper in de periode, met dezelfde
  regels als het tabblad **Winst**. Samen geven alle verkopers het totaal van dat tabblad.

![Het tabblad Marges met de keuze Per verkoper, Per verantwoordelijke en Per klantcategorie, de uitleg, de melding over uren zonder tarief en materiaal zonder aankoopprijs, en de lijst Omzet en marge per verkoper met per verkoper de offertes, aanvaard, aanvaard bedrag, geraamde marge, omzet, brutowinst en werkelijke marge, en een rij zonder verkoper.](../images/statistieken-verkopers.png)

Een offerte of project zonder verkoper staat op de rij **zonder verkoper**: de verantwoordelijke wordt hier nooit als verkoper
geteld. Ontbreekt een kostprijs, dan staat er een melding boven de lijst. Een aanvaarde offerteregel zonder kostprijs telt niet mee in
de geraamde marge, en voor uren en materiaal zonder prijs gelden dezelfde meldingen als op het tabblad **Winst**.

### Per verantwoordelijke

Dezelfde cijfers per verantwoordelijke van het project. Een offerte heeft zelf geen verantwoordelijke. Daarom tellen hier enkel de
**aanvaarde** offertes die aan een project gekoppeld zijn. Een project zonder verantwoordelijke staat op de rij **zonder verantwoordelijke**.

### Per klantcategorie

Dezelfde cijfers per categorie van de klant, zoals particulier, kmo of architect. De categorie staat op de fiche van de klant. U beheert ze op
[Klantcategorieën](../administration/account-categories.md).

## Werksoorten

Rekent u per vakgebied genoeg uren aan? Het tabblad **Werksoorten** vergelijkt de begrote uren met de gepresteerde uren, over de **afgewerkte**
projecten van de periode. Een lopende werf telt niet mee: daar is altijd minder gepresteerd dan begroot.

- **Projecten**: op hoeveel projecten deze werksoort begroot was.
- **Begrote uren** en **Gepresteerde uren**: de begroting tegenover de uren op de werkbonnen van diezelfde projecten.
- **Verschil (uren)** en **Afwijking**: met een plus waren er meer uren nodig dan begroot, met een min minder.
- **Uren zonder begroting**: uren op een werksoort die op dat project niet begroot was, bijvoorbeeld regiewerk. Ze staan apart, zodat ze de
  vergelijking niet scheeftrekken.

![Het tabblad Werksoorten met de uitleg, het aantal afgewerkte projecten in de periode, de meldingen, en per werksoort de projecten, begrote uren, gepresteerde uren, verschil, afwijking en uren zonder begroting.](../images/statistieken-werksoorten.png)

Een project telt op zijn opleverdatum. Is die er niet, dan telt de dag van de laatste werkbon. Een melding boven de lijst zegt hoeveel
projecten geen begrote uren hebben, en hoeveel er geen van beide datums hebben: die staan in geen enkele periode. Waar de begrote uren vandaan
komen, leest u bij [Uren per werksoort](../work/projects.md#uren-per-werksoort).

## Oorzaken

Waarom kosten uw projecten meer dan geraamd? Het tabblad **Oorzaken** telt de **afgewerkte** projecten waarvan de nacalculatie in de periode
[vastgelegd](../work/projects.md#de-nacalculatie-vastleggen) werd, volgens de oorzaak die u toen koos.

- **Projecten**: op hoeveel projecten deze oorzaak gekozen is.
- **Verschil met de raming**: de werkelijke kost min de geraamde kost van die projecten samen. Een positief bedrag betekent duurder dan geraamd.

Klik op een oorzaak om rechts haar projecten te zien, met de geraamde kost, de werkelijke kost, het verschil en de toelichting. Dubbelklik op een
project om het te openen. Projecten waarbij u geen oorzaak koos, staan onderaan bij **Zonder oorzaak**.

![Het tabblad Oorzaken met de uitleg en links per oorzaak het aantal projecten en het verschil met de raming, en rechts de projecten van de gekozen oorzaak met de geraamde kost, de werkelijke kost, het verschil en de toelichting.](../images/statistieken-oorzaken.png)

Een project zonder geraamde kost telt wel mee als project, maar niet in het bedrag. Een melding boven de lijst zegt om hoeveel projecten het gaat. De
geraamde kost komt van de regels op de aanvaarde offerte. Werd een nacalculatie opnieuw vastgelegd, dan telt enkel de laatste.

## Conversie

Het tabblad **Conversie** toont wat uw leadbronnen en klantcategorieën opleveren, en waarom u verliest.

- **Per leadbron**: de leads die in de periode binnenkwamen, per bron. Per bron het aantal **leads**, hoeveel er een offerte kregen
  (**Met offerte**), hoeveel er een aanvaarde offerte hebben (**Aanvaard**), de **Conversie** (aanvaard tegenover het aantal leads) en
  het **Aanvaard bedrag** excl. btw.
- **Per klantcategorie**: klik erop boven de lijst voor dezelfde cijfers per categorie, zoals particulier of kmo. De categorie is die op
  de lead; leads zonder staan bij **(geen categorie)**.
- **Verliesredenen**: per reden het aantal verloren leads en geweigerde offertes. De redenen komen uit de keuzelijst
  [Verliesredenen](../administration/loss-reasons.md).

![Het tabblad Conversie met de keuze Per leadbron en Per klantcategorie, links de lijst Per leadbron (bron, leads, met offerte, aanvaard, conversie en aanvaard bedrag) en rechts Verliesredenen (reden, leads verloren, offertes geweigerd).](../images/statistieken-conversie.png)

De periode telt op de dag dat een lead binnenkwam: een offerte die een maand later aanvaard wordt, telt bij de maand van de lead. Een
lead telt één keer, ook met meerdere offertes. Enkel een offerte die uit de lead gemaakt is (de knop **Offerte maken** op de lead),
telt als offerte van die lead. Een geweigerde offerte telt op haar offertedatum.

Opent u dit tabblad met **Alles bekijken** vanop het [dashboard](../getting-started/dashboard.md#het-dashboard-zelf-indelen)
met een verantwoordelijke gekozen, dan staat er bovenaan *Enkel de leads en offertes van* die persoon. **Iedereen tonen** haalt
die filter weg.

## Verkoopoverzicht

Het tabblad **Verkoopoverzicht** volgt per verkoper wat hij verkocht en wat er nog loopt. Kies bovenaan bij **Verkoper** wie u wil
zien; standaard staan **Alle verkopers** samen. Wie op geen enkele offerte verkoper is, staat niet in de lijst. Offertes zonder
verkoper kiest u met **Zonder verkoper**.

Met de functie [Een verkoper ziet enkel zijn eigen verkoop](../administration/roles.md#enkel-de-eigen-verkoop) aan ziet een verkoper
zonder het recht **Alle verkoop zien** enkel zijn eigen cijfers, zonder de keuze **Verkoper**.

![Het tabblad Verkoopoverzicht met de keuze Verkoper, de vijf cijfers Verkocht, Slaagpercentage, Gemiddelde orderwaarde, Lopende offertes en Verlopen zonder beslissing, de grafiek Verkocht per maand, de donut met het slaagpercentage in groen en rood met daaronder goedgekeurd en niet goedgekeurd, en onderaan het begin van de tabel Per maand.](../images/statistieken-verkoopoverzicht.png)

### Hoe er geteld wordt

- **Een offerte telt één keer.** Een offerte met meerdere versies of varianten is één aanbod aan de klant. Aanvaardt de klant twee
  varianten, dan tellen hun bedragen samen.
- **Verkocht is wat de klant aanvaardde**, excl. btw, op de dag dat hij besliste. Niet de dag van de offerte: een offerte van
  november die in januari aanvaard wordt, telt in januari.
- **Het slaagpercentage telt enkel besliste offertes**: goedgekeurd tegenover goedgekeurd plus geweigerd. Een offerte waarop de
  klant nog niet besliste, telt niet mee, en een offerte in klad ook niet. Zo daalt het percentage niet omdat een verkoper veel
  offertes uitstuurt die nog lopen.
- **Lopend** is elke verstuurde offerte zonder beslissing die nog geldig is, nu, los van de periode. Is een oude versie ingehaald
  door een nieuwere die verstuurd is, dan telt enkel die nieuwe.
- **Verlopen zonder beslissing** is een verstuurde offerte zonder beslissing waarvan de geldigheid voorbij is, ook los van de periode.
  Ze wacht niet meer op de klant maar op iemand die ze afsluit, en telt daarom apart. Is één versie of variant nog geldig, dan is de
  offerte lopend.
- **De verkoper** is de verkoper op de offerte (zie [Offertes](quotes.md)). Hij wordt nooit afgeleid uit de verantwoordelijke.

Een aanvaarde of geweigerde offerte zonder beslisdatum telt in geen enkele periode. Een melding boven de grafieken zegt hoeveel dat er
zijn. Nimble verzint geen datum.

### De cijfers

- **Verkocht, excl. btw**: wat de klant in de periode aanvaardde, met het aantal aanvaarde offertes.
- **Slaagpercentage**: hoeveel van de besliste offertes goedgekeurd werden, bijvoorbeeld *5 van 8 besliste offertes goedgekeurd*.
- **Gemiddelde orderwaarde, excl. btw**: wat een aanvaarde offerte gemiddeld opbracht.
- **Lopende offertes**: hoeveel offertes er nog geldig bij de klant liggen, en voor welk bedrag. Bij varianten telt de duurste.
- **Verlopen zonder beslissing** (rood): hoeveel verstuurde offertes over hun geldigheid zijn zonder dat de klant besliste, en voor
  welk bedrag. Klik erop om ze in de offertelijst te zien en ze op aanvaard of geweigerd te zetten.

Een streepje betekent dat er niets te meten is, bijvoorbeeld geen enkele beslissing in de periode. Nimble toont dan geen 0 %.

### De grafieken

- **Verkocht per maand** toont elke maand van de periode, ook een maand zonder verkoop.
- **Slaagpercentage** zet goedgekeurd (groen) tegenover niet goedgekeurd (rood). Daaronder staan het aantal en het bedrag van elk,
  en het slaagpercentage op bedrag.
- **Slaagpercentage per leadbron** toont per bron hoeveel van de besliste offertes goedgekeurd werden. De bron komt van de lead
  waaruit de offerte gemaakt is. Dit blok ziet u enkel met het recht om leads te bekijken.

### Per maand

De tabel **Per maand** zet voor elke maand van de periode op één regel wat er verkocht is, hoeveel offertes goedgekeurd en niet
goedgekeurd werden, en het slaagpercentage van die maand. Alles telt op de dag dat de klant besliste. Zonder beslissing in die maand
staat er een streepje bij het slaagpercentage.

Met de functie **Verwachte beslissing op offertes** aan staan er ook de **verwachte beslissingen**: hoeveel offertes de klant in die
maand nog zou beslissen, en voor welk bedrag. De tabel loopt dan door in de komende maanden. Een offerte waarvan de verwachte datum
voorbij is, staat niet in de tabel maar bij **Voorbij** in het blok [Verwachte beslissingen](#verwachte-beslissingen).

![De tabel Per maand: een rij per maand met het verkochte bedrag, goedgekeurd, niet goedgekeurd, slaagpercentage, verwachte beslissingen en verwacht bedrag. De onderste maanden moeten nog komen en tonen enkel de verwachte beslissingen.](../images/statistieken-per-maand.png)

Klik op een onderstreept getal om die offertes in de offertelijst te zien.

### Lopende offertes

Onderaan staan de lopende offertes van de gekozen verkoper, de oudste bovenaan. De verlopen offertes staan er niet in: het nummer, de klant, de offertedatum, het bedrag
excl. btw, het **laatste contact** en **geldig tot**. Het laatste contact is het laatste moment dat de offerte verstuurd werd of dat
er een opvolgmoment op genoteerd is. Met de functie **Opvolgmomenten op offertes** aan staat er ook de **volgende stap** uit het
laatste opvolgmoment (zie [Een opvolgmoment noteren](quotes.md#een-opvolgmoment-noteren)). **Dubbelklik** een rij om de offerte te
openen.

### Verwachte beslissingen

Met de functie **Verwachte beslissing op offertes** aan noteert de verkoper op een offerte wanneer de klant zou beslissen (zie
[Offertes](quotes.md)). Het blok **Verwachte beslissingen**, boven de lopende offertes, telt dan de offertes zonder beslissing, lopend
of verlopen, per maand waarin de klant zou beslissen: het aantal en het bedrag excl. btw, bij varianten de duurste.

![Het blok Verwachte beslissingen: bovenaan in het rood Voorbij, daaronder drie maanden en onderaan Zonder datum, elk met het aantal offertes en het bedrag.](../images/statistieken-verwachte-beslissingen.png)

- **Voorbij** (rood) staat bovenaan: offertes waarvan de verwachte beslissing al voorbij is. Tijd om de klant te bellen.
- Daarna de maanden, de vroegste eerst. Een datum van vandaag telt in deze maand.
- **Zonder datum** staat onderaan: offertes waarop niemand een datum noteerde.

Heeft een nieuwe versie geen datum, dan telt de datum van de vorige versie. Klik op een regel om die offertes in de offertelijst te zien.

### Doorklikken

Klik op **Verkocht**, **Gemiddelde orderwaarde**, **Lopende offertes** of **Verlopen zonder beslissing**, op **Goedgekeurd** of **Niet goedgekeurd** onder de donut
of op een regel bij een leadbron, en de
[offertelijst](quotes.md#lijst) opent met precies die offertes. Een balk bovenaan zegt wat u ziet, bijvoorbeeld *de lopende
offertes van Sofie Maes*. **Filter wissen** toont weer de hele lijst.

![De offertelijst na een doorklik: bovenaan de balk Uit het verkoopoverzicht met Filter wissen, en de lijst met de lopende offertes en de kolom Verkoper.](../images/offertes-doorklik.png)

## Exporteren

Elke lijst heeft **Exporteren**, naar Excel of CSV.

## Zie ook

- [Facturen](invoices.md)
- [Aankoopfacturen](../purchasing/purchase-invoices.md)
- [Orderboek](order-book.md)
- [Leads](../crm/leads.md): de leadbron en de verliesreden
- [Projecten](../work/projects.md): de nacalculatie per project
