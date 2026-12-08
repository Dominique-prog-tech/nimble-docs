# Statistieken

De **statistieken** tonen uw omzet per klant en per artikel, uw aankopen per leverancier, uw brutowinst per maand, de omzet en marge
per verkoper en wat uw leadbronnen opleveren, over een periode die u kiest.

## Het scherm openen

Klik in de zijbalk op **Verkoop → Statistieken**. U hebt het recht nodig om facturen te bekijken. Het tabblad **Aankoop** ziet u
enkel met het recht om de inkoop te bekijken, de tabbladen **Winst** en **Verkopers** enkel met het recht om marges en kostprijzen te
bekijken, en het tabblad **Conversie** enkel met het recht om leads te bekijken.

![De statistieken op het tabblad Verkoop met de periode Van en Tot en met, de zin met de omzet excl. btw van de periode, en naast elkaar Omzet per klant (klant, facturen, omzet) en Omzet per artikel (artikel, aantal, omzet), elk met Exporteren.](../images/statistieken.png)

## De periode

**Van** en **Tot en met** kiezen de periode, op factuurdatum. Standaard staat dit jaar tot vandaag.

## Verkoop

Bovenaan staat de omzet excl. btw van de periode en het aantal facturen. Daaronder:

- **Omzet per klant**: de omzet excl. btw en het aantal facturen per klant, hoogste eerst.
- **Omzet per artikel**: het aantal en de omzet excl. btw per artikel, hoogste eerst. Enkel regels met een artikel tellen; een vrije
  tekstregel niet.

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

## Verkopers

**Omzet en marge per verkoper** zet per verkoper het aanbod naast het werk. De verkoper staat op de offerte en op het project (zie
[Offertes](quotes.md) en [Projecten](../work/projects.md)).

- **Offertes**: de offertes met een offertedatum in de periode. Een aanbod met meerdere versies of varianten telt één keer.
- **Aanvaard** en **Aanvaard bedrag**: hoeveel daarvan aanvaard zijn, en voor welk bedrag excl. btw.
- **Geraamde marge**: de marge van de aanvaarde offertes op de kostprijs van hun regels, dezelfde berekening als onderaan een offerte.
- **Omzet excl. btw**, **Brutowinst** en **Werkelijke marge**: het werk op de projecten van de verkoper in de periode, met dezelfde
  regels als het tabblad **Winst**. Samen geven alle verkopers het totaal van dat tabblad.

![Het tabblad Verkopers met de uitleg, de meldingen over regels zonder kostprijs en over uren en materiaal zonder prijs, en de lijst Omzet en marge per verkoper met per verkoper de offertes, aanvaard, aanvaard bedrag, geraamde marge, omzet, brutowinst en werkelijke marge, en een rij zonder verkoper.](../images/statistieken-verkopers.png)

Een offerte of project zonder verkoper staat op de rij **zonder verkoper**: de verantwoordelijke wordt hier nooit als verkoper
geteld. Ontbreekt een kostprijs, dan staat er een melding boven de lijst. Een aanvaarde offerteregel zonder kostprijs telt niet mee in
de geraamde marge, en voor uren en materiaal zonder prijs gelden dezelfde meldingen als op het tabblad **Winst**.

## Conversie

Het tabblad **Conversie** toont wat uw leadbronnen opleveren, en waarom u verliest.

- **Per leadbron**: de leads die in de periode binnenkwamen, per bron. Per bron het aantal **leads**, hoeveel er een offerte kregen
  (**Met offerte**), hoeveel er een aanvaarde offerte hebben (**Aanvaard**), de **Conversie** (aanvaard tegenover het aantal leads) en
  het **Aanvaard bedrag** excl. btw.
- **Verliesredenen**: per reden het aantal verloren leads en geweigerde offertes. De redenen komen uit de keuzelijst
  [Verliesredenen](../administration/loss-reasons.md).

![Het tabblad Conversie met links Per leadbron (bron, leads, met offerte, aanvaard, conversie en aanvaard bedrag) en rechts Verliesredenen (reden, leads verloren, offertes geweigerd).](../images/statistieken-conversie.png)

De periode telt op de dag dat een lead binnenkwam: een offerte die een maand later aanvaard wordt, telt bij de maand van de lead. Een
lead telt één keer, ook met meerdere offertes. Enkel een offerte die uit de lead gemaakt is (de knop **Offerte maken** op de lead),
telt als offerte van die lead. Een geweigerde offerte telt op haar offertedatum.

Opent u dit tabblad met **Alles bekijken** vanop het [dashboard](../getting-started/dashboard.md#het-dashboard-zelf-indelen)
met een verantwoordelijke gekozen, dan staat er bovenaan *Enkel de leads en offertes van* die persoon. **Iedereen tonen** haalt
die filter weg.

## Exporteren

Elke lijst heeft **Exporteren**, naar Excel of CSV.

## Zie ook

- [Facturen](invoices.md)
- [Aankoopfacturen](../purchasing/purchase-invoices.md)
- [Orderboek](order-book.md)
- [Leads](../crm/leads.md): de leadbron en de verliesreden
- [Projecten](../work/projects.md): de nacalculatie per project
