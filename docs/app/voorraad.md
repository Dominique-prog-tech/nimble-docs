# Voorraad in de app

Hoeveel ligt er nog van een artikel, wat is er besteld, en wat moet er bijbesteld worden? Onder **Voorraad** in het
menu staan de artikelen en de voorraadstand.

![Een artikel in de app: Materiaal en Onder het minimum, de voorraad met in stock, onderweg, minimum, streef en bij te bestellen, de gegevens, wat er besteld is en de recentste boekingen.](../images/app-artikel.png){ width="320" }

## Wie ziet wat

| Wat | Recht |
|---|---|
| **Artikelen** en **Voorraadstand** | *Artikelen en voorraad bekijken* |
| De aankoopprijs van een artikel | ook *Marges en kostprijzen bekijken* |
| Wat er van een artikel besteld is | ook *Bestellingen bekijken* |
| **Mijn bestelwagen** | Geen recht nodig: wie de vaste medewerker van een bestelwagen is |

## Artikelen

Zoek op code, naam, EAN, fabrikant of familie, of tik op het **scanicoon** in het zoekveld en scan de barcode: is er
precies één artikel met die code, dan opent de fiche meteen. De lijst opent op **Actief**; met **Alle** ziet u ook de artikelen die
niet meer actief zijn. Per artikel ziet u de naam, de code, de familie, de verkoopprijs en hoeveel er in voorraad ligt.

Een dienst of een offerteartikel heeft geen voorraad: daar blijft de stand leeg, en het artikel draagt zijn soort.

## De artikelfiche

- **Voorraad**: in voorraad, onderweg (besteld en nog niet geleverd), het minimum, de streefvoorraad en wat er bij te
  bestellen is. Ligt er minder dan het minimum, dan staat er **Onder het minimum**; is er al genoeg besteld, dan
  **al besteld**.
- Staat er geen minimum op het artikel, dan zegt de fiche dat er geen bestelsignaal is: het artikel wordt niet
  opgevolgd.
- De **gegevens**: familie, eenheid, fabrikant, EAN, verkoopprijs en, met het recht erop, de aankoopprijs.
- **Besteld**: de lopende bestellingen met dit artikel, met wat er nog moet komen. Een tik opent de bestelling.
- **Recentste boekingen**: de laatste tien ontvangsten, verbruiken en correcties, met waar ze vandaan komen
  (bijvoorbeeld *Verbruik werkbon 22/10/2026*).

## Voorraadstand

Dezelfde lijst als de [voorraadstand](../inventory/stock-level.md) in de backoffice: de opgevolgde artikelen die onder
hun minimum zakken. Ze opent op **Bij te bestellen**; met **Alle** ziet u ook wat al besteld is en op levering wacht.
Per artikel staan de stand, het minimum en wat onderweg is, en rechts hoeveel er bijbesteld moet worden. Een tik opent
het artikel.

## Met voorraadreservatie

Dit deel geldt enkel als de functie **Voorraadreservatie** aan staat op de pagina
[Functies](../administration/features.md). De app toont dan ook wat projecten opzij houden. Reserveren zelf gebeurt op
kantoor, op het tabblad [Materiaal](../work/projects.md#tabblad-materiaal) van een project.

- Op de **artikelfiche** staan onder **In voorraad** ook **Gereserveerd**, wat lopende projecten nog uit het magazijn
  moeten halen, en **Vrij**, wat er dan nog vrij ligt. Vrij onder nul staat in het rood: de voorraad dekt de reservaties
  niet.
- Het bestelsignaal rekent op wat vrij ligt, zoals de [voorraadstand](../inventory/stock-level.md#met-voorraadreservatie)
  in de backoffice. **Onder het minimum** betekent dat wat vrij ligt onder het minimum zakt.
- Heeft het artikel geen minimum, dan zegt de fiche *Geen minimum ingesteld: enkel de reservaties van projecten worden
  bewaakt.* Zijn die reservaties niet gedekt, dan draagt het artikel **Voorraad te kort**, en is **Bij te bestellen** wat
  nodig is om ze te dekken.
- In de **voorraadstand** staat in elke regel ook *vrij* met het aantal, bijvoorbeeld
  *24 in voorraad · vrij -9 · minimum — · onderweg 0*. Een artikel zonder minimum staat erin zodra zijn reservaties niet
  gedekt zijn.

## Mijn bestelwagen

Dit deel geldt enkel als de functie **Voorraadlocaties** aan staat op de pagina [Functies](../administration/features.md),
en kantoor u bij een bestelwagen als **vaste medewerker** heeft ingesteld (zie
[Voorraadlocaties](../inventory/stock-locations.md#een-locatie-aanmaken-of-bewerken)). Dan staat **Mijn bestelwagen** in
het menu, ook als u de rest van de voorraad niet mag zien.

Het scherm toont wat er volgens Nimble in uw bestelwagen ligt: per artikel de naam, de code en het aantal. Wat u op een
werkbon boekt, gaat hier af. Trek het scherm naar beneden om het opnieuw te laden. Zonder bereik ziet u de stand van de
laatste keer, met bovenaan het uur waarop hij bijgewerkt werd.

![Mijn bestelwagen in de app: Bestelwagen sanitair met de knoppen Laden, Lossen en Tellen, en per artikel wat erin ligt: 62 m meerlagenbuis, 40 perskoppelingen en 2 sifons.](../images/app-bestelwagen.png){ width="320" }

- Een aantal onder nul staat in het rood: er werd meer afgeboekt dan er lag. U zet dat zelf recht door uw
  [wagen te tellen](#uw-wagen-tellen); kantoor kan het ook, met een
  [telling](../inventory/stock-locations.md#een-locatie-tellen).
- Materiaal bijladen of terugbrengen boekt u zelf, met **Laden** en **Lossen** (zie hieronder). Kantoor kan het ook,
  met een [overboeking](../inventory/stock-locations.md#materiaal-overboeken).

### Laden en lossen

Onder de stand staan twee knoppen: **Laden** brengt materiaal van een magazijn naar uw bestelwagen, **Lossen** brengt
het terug. Is uw bestelwagen leeg, dan staat er enkel **Laden**.

![Laden in de app: uit Magazijn, gezocht op 16, naast elk artikel wat er in het magazijn en in de wagen ligt, en onderaan Te laden met 20 m meerlagenbuis en 10 perskoppelingen, en de knop Laden in de wagen.](../images/app-laden.png){ width="320" }

1. Tik op **Laden** of **Lossen**.
2. Bovenaan staat het magazijn: standaard het hoofdmagazijn. Heeft uw bedrijf maar één magazijn, dan staat er enkel
   bijvoorbeeld *Uit Magazijn*. Zijn er meer, dan kiest u het in de lijst.
3. Zoek een artikel op naam, code of EAN, of tik op het **scanicoon** en scan de barcode. Naast elk artikel staat wat
   er volgens Nimble ligt, bijvoorbeeld *94 in Magazijn · -8 in uw wagen*. Past de barcode op precies één artikel, dan
   vraagt de app meteen het aantal.
4. Tik op het artikel, vul het aantal in en tik op **Toevoegen**. Het artikel komt onder **Te laden** of **Te lossen**.
   Kiest u hetzelfde artikel nog eens, dan telt de app de aantallen samen. Met het kruisje haalt u een regel weer weg.
5. Tik op **Laden in de wagen** of **Lossen in het magazijn**.

Lukt het, dan staat er **Geladen.** of **Gelost.**, en het aantal in uw bestelwagen past zich aan.

- Zodra er een artikel in de lading staat, ligt het magazijn vast: een lading gaat altijd naar één magazijn.
- Neemt u meer dan er volgens Nimble ligt, dan krijgt u een waarschuwing, bijvoorbeeld *Volgens Nimble ligt er 62 m in
  Bestelwagen sanitair*. U kunt toch verder: wat u in de hand hebt, telt. De stand gaat dan onder nul; u zet die recht door
  uw [wagen te tellen](#uw-wagen-tellen).
- Weigert Nimble de lading, bijvoorbeeld omdat een artikel intussen niet meer actief is, dan staat de reden in het rood
  onder de lading. Pas de lading aan en probeer opnieuw.

**Zonder bereik** kunt u ook laden en lossen. U kiest dan uit wat er volgens Nimble in uw bestelwagen ligt; zoeken in
alle artikelen kan enkel met bereik. Na de knop staat er *Bewaard op uw toestel. Nimble boekt het zodra er bereik is,
op het uur van nu.* De lading wacht in [Nog niet verstuurd](zonder-bereik.md#nog-niet-verstuurd) en wordt geboekt op
het moment dat u op de knop tikte, niet op het moment dat ze vertrekt. Zonder bereik weet de app niet wat er in het
magazijn ligt, en waarschuwt ze bij laden dus niet.

### Uw wagen tellen

Klopt de stand niet meer, dan telt u uw bestelwagen zelf. Tik onder **Laden** en **Lossen** op **Tellen**. Het scherm
**Wagen tellen** toont elk artikel dat er volgens Nimble ligt, met naast de code bijvoorbeeld *Volgens Nimble 40 st*,
en rechts een vak **Geteld**.

![Wagen tellen in de app: per artikel wat er volgens Nimble ligt en een vak Geteld; bij de perskoppelingen staat 38 st geteld, met verschil -2 in het oranje, en onderaan 1 van 3 geteld en de knop Telling bewaren.](../images/app-tellen.png){ width="320" }

1. Vul bij elk artikel dat u telde in hoeveel er ligt. Ligt het er niet meer, vul dan 0 in. Een leeg vak is niet
   geteld en verandert niets.
2. Wijkt uw aantal af, dan staat het verschil erbij, bijvoorbeeld *verschil -2*. Onderaan ziet u hoeveel artikelen u
   al telde, bijvoorbeeld *1 van 3 geteld*.
3. Ligt er iets in uw wagen dat niet in de lijst staat, zoek het dan op naam, code of EAN, of scan de barcode. Wat u
   vindt, staat onder **Niet in uw wagen volgens Nimble**; een tik zet het bovenaan de lijst, klaar om te tellen. Een
   scan van een artikel dat al in de lijst staat, zet dat artikel bovenaan.
4. Tik op **Telling bewaren**.

Nimble boekt per geteld artikel het verschil met wat er op dat moment in uw wagen ligt, en Mijn bestelwagen toont
meteen de nieuwe stand. Onderaan staat hoeveel verschillen er geboekt zijn, of *Geen verschillen: de stand klopte.*

- Tellen kan **enkel met bereik**: Nimble rekent het verschil tegen wat er op het moment van bewaren in uw wagen ligt.
  Toont de app de stand van de laatste keer, dan is **Telling bewaren** grijs en staat de reden eronder. Valt het bereik
  weg terwijl u bewaart, dan blijft het scherm open met wat u telde; probeer opnieuw zodra er bereik is.
- U telt enkel uw eigen bestelwagen. Een magazijn telt kantoor, met een
  [telling](../inventory/stock-locations.md#een-locatie-tellen).
- Weigert Nimble de telling, dan staat de reden in het rood boven de knop.

## Veelgemaakte fouten

!!! warning "De voorraadstand is leeg"
    Enkel artikelen met een minimum worden opgevolgd. Zet een minimum op de [artikelfiche](../inventory/articles.md) in
    de backoffice.

!!! warning "De aankoopprijs ontbreekt"
    Die staat er enkel voor wie *Marges en kostprijzen bekijken* heeft, zoals in de backoffice.

!!! warning "Mijn bestelwagen staat niet in het menu"
    U bent van geen actieve bestelwagen de vaste medewerker, of de functie Voorraadlocaties staat uit. Kantoor stelt de
    vaste medewerker in bij [Voorraadlocaties](../inventory/stock-locations.md).

## Zie ook

- [Artikelen](../inventory/articles.md) en [Voorraadstand](../inventory/stock-level.md) in de backoffice
- [Inkoop](inkoop.md): de bestellingen
- [Overzicht en planning](overzicht.md): de kaart Onder minimumvoorraad
