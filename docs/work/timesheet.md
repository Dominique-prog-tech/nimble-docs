# Urenstaat

In de **urenstaat** ziet u de uren uit de werkbonnen per medewerker en per dag, over een periode die u kiest, met een totaal per
medewerker. Handig voor de loonverwerking of om na te kijken wie waar gewerkt heeft. Wijzigen doet u op de
[werkbon](work-sheets.md).

## Het scherm openen

Klik in de zijbalk op **Werk → Urenstaat**. U hebt het recht nodig om werkorders en werkbonnen te bekijken.

![De urenstaat met bovenaan Van, Tot en met, een lege keuze Medewerker, de keuze Werksoort en het vinkje Enkel te keuren, met eronder de zin dat uren vóór een datum als goedgekeurd gelden; daaronder het blok Totaal per medewerker met per medewerker de uren Werk, de Dagen en Goedgekeurd, met de knop Goedkeuren bij wie nog uren te keuren heeft, zoals Dieter Cools, en Alles goedgekeurd bij Kris Van Damme; en de lijst Urenstaat met Datum, Medewerker, Werkorder, Project, Soort, Werksoort, Uren en Status, waar elke zichtbare regel op Goedgekeurd staat en de regels vanaf 23/11 de knop Intrekken dragen.](../images/urenstaat.png)

## De periode en de medewerker

- **Van** en **Tot en met** kiezen de periode. Standaard staat de maand van vandaag.
- **Medewerker** toont de uren van één medewerker; leeg is **Iedereen**.

## Totaal per medewerker

Per medewerker staan de uren **Werk** en het aantal **Dagen** waarop hij werkte. Een dag met twee werkbonnen telt één keer. Registreert
uw bedrijf reistijd op de [bedrijfsfiche](../settings/company-profile.md), of staan er in de gekozen periode toch verplaatsingsuren,
bijvoorbeeld van vóór u het uitzette, dan staan er ook de uren **Verplaatsing** en de som van beide (**Samen**).

Het blok toont de eerste zes medewerkers. Zijn het er meer, dan staat eronder **+ … meer**: daarmee ziet u ze allemaal, en met
**Minder tonen** klapt het blok weer dicht. Zo blijft er ruimte voor de lijst eronder.

## Uren zonder medewerker

Een oudere werkbon kan een urentotaal dragen zonder urenregels, bijvoorbeeld "8 u" zonder te zeggen wie. Een nieuwe werkbon kan dat niet meer: het totaal is altijd de som van de urenregels. Die uren horen bij niemand en staan dus
niet in de urenstaat. Bovenaan verschijnt dan een melding met het aantal werkbonnen en hun uren. Open die werkbonnen en zet de uren op een
medewerker; daarna tellen ze mee.

## De lijst

Elke regel is één urenregel van een werkbon: de dag, de medewerker, de werkorder, het project, de soort (werk of verplaatsing), de
uren, of de klant de werkbon getekend heeft, en de notitie bij die uren. U zoekt, sorteert en filtert zoals in elke
[lijst](../lijsten-filteren.md), en met **Exporteren** neemt u de lijst mee naar Excel of CSV.

Een verwijderde werkbon telt niet mee.

## De werksoort

Staat de functie **Werksoorten** aan op de pagina [Functies](../administration/features.md), dan heeft de lijst een kolom
**Werksoort**, tussen de soort en de uren: de [werksoort](../administration/work-types.md) van die urenregel, zoals ze op de
werkbon staat. Verplaatsing krijgt nooit een werksoort; werkuren zonder werksoort laten de kolom leeg.

Naast **Medewerker** staat dan ook de keuze **Werksoort**; leeg is **Alle werksoorten**. Kiest u een werksoort, dan tonen
de lijst en het **Totaal per medewerker** enkel de uren van die werksoort. Zo ziet u bijvoorbeeld wie er deze maand hoeveel
uren sanitair werkte.

Staat de functie uit, dan staan de kolom en de keuze er niet.

## Uren goedkeuren

Staat de functie **Uren goedkeuren** aan op de pagina [Functies](../administration/features.md), dan keurt een verantwoordelijke hier de
uren goed voor ze naar de loonverwerking of naar een [factuur in regie](projects.md#factureren-in-regie) gaan.

![De urenstaat met het vinkje Enkel te keuren aangevinkt: in het blok Totaal per medewerker staat de knop Goedkeuren bij wie nog uren te keuren heeft, zoals Dieter Cools en Elektro Smets bvba, en bij de anderen Alles goedgekeurd; de lijst toont enkel de regels met de Status Te keuren, op werkorder WO-2026-004, elk met een knop Goedkeuren.](../images/urenstaat-goedkeuren.png)

- In **Totaal per medewerker** staat de kolom **Goedgekeurd**, bijvoorbeeld *22 van 26 u*. Met **Goedkeuren** keurt u alle te keuren
  uren van die medewerker in de gekozen periode in één keer goed. Zijn ze allemaal goedgekeurd, dan staat er *Alles goedgekeurd*.
- In de lijst staat bij elke regel de **Status**: *Goedgekeurd* of *Te keuren*. Met **Goedkeuren** op een regel keurt u enkel de uren
  van die medewerker op die werkbon goed. Met **Intrekken** trekt u een goedkeuring weer in.
- Vink **Enkel te keuren** aan om enkel de regels te zien die nog goedgekeurd moeten worden.

U keurt goed per werkbon, per medewerker en per soort: werk en verplaatsing zijn twee aparte goedkeuringen. Twee regels van dezelfde
medewerker op dezelfde werkbon keurt u samen goed, en trekt u samen in.

Loopt de [klok](work-sheets.md#de-klok-van-de-ploeg) van een werkorder die dag nog, dan kunt u de uren van die dag pas goedkeuren als de
klok gestopt is.

### Wat goedgekeurd betekent

Goedgekeurde uren liggen vast. Op de [werkbon](work-sheets.md#goedgekeurde-uren) staat bij die regels *Goedgekeurd*. Het aantal uren,
het begin- en einduur of de medewerker wijzigen, de regel verwijderen of de werkbon verwijderen, kan pas nadat iemand de goedkeuring
intrekt. Ook de mobiele app weigert dat. Een notitie of een werksoort kunt u wel nog aanpassen: die raken de uren niet.

Is de goedkeuring ingetrokken, of veranderden de uren toch, bijvoorbeeld terwijl de functie uit stond, dan staan ze weer op
*Te keuren*.

Er is geen *Afgekeurd*. Klopt een uur niet, pas het dan aan op de werkbon en keur het daarna goed.

### Uren van vóór de start

Bovenaan staat bijvoorbeeld *Uren vóór 23/11/2026 gelden als goedgekeurd.* Die datum is **Uren goedkeuren vanaf** op de
[bedrijfsfiche](../settings/company-profile.md#uren-goedkeuren). Nimble vult de dag in waarop u de functie aanzet, zodat de uren van
vroeger niet allemaal nog goedgekeurd moeten worden. Zulke uren staan op *Goedgekeurd*, maar ze liggen niet vast en hebben geen
**Intrekken**.

### Signalen

Onder een medewerker in het totaal kan een extra regel staan met wat u best nakijkt voor u goedkeurt:

- een week met meer uren dan de **Uren per week** op zijn [personeelsfiche](staff.md);
- uren op een dag waarop hij [afwezig](absences.md) staat;
- een klok van een vorige dag die nog loopt.

Een signaal houdt niets tegen: u beslist zelf.

### Wie mag goedkeuren

Goedkeuren en intrekken vraagt het recht **Uren goedkeuren**, naast het recht om werkorders en werkbonnen te bekijken. De
systeemrol heeft het vanzelf; een andere rol krijgt het bij [Rollen](../administration/roles.md). Zonder dat recht ziet u de status, maar niet de
knoppen.

Staat de functie uit, dan verdwijnen de kolommen **Goedgekeurd** en **Status**, de knoppen, het vinkje en de signalen, en werkt alles
zoals vroeger. De goedkeuringen blijven bewaard en tellen weer mee zodra u de functie aanzet.

## Veelgemaakte fouten

!!! warning
    - **Uren zoeken die niet op een werkbon staan.** De urenstaat leest enkel werkbonnen. Uren die nog niet ingevuld zijn, ziet u
      hier niet.
    - **Een uur willen corrigeren in de urenstaat.** Dat kan niet: open de werkbon en pas het daar aan.
    - **Een goedgekeurd uur willen aanpassen.** Trek eerst de goedkeuring in, hier of op de werkbon. Daarna staat het uur weer op
      *Te keuren*.

## Zie ook

- [Werkbonnen](work-sheets.md)
- [Medewerkers](staff.md)
- [Factureren in regie](projects.md#factureren-in-regie)
