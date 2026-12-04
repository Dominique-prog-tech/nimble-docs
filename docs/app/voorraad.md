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

## Veelgemaakte fouten

!!! warning "De voorraadstand is leeg"
    Enkel artikelen met een minimum worden opgevolgd. Zet een minimum op de [artikelfiche](../inventory/articles.md) in
    de backoffice.

!!! warning "De aankoopprijs ontbreekt"
    Die staat er enkel voor wie *Marges en kostprijzen bekijken* heeft, zoals in de backoffice.

## Zie ook

- [Artikelen](../inventory/articles.md) en [Voorraadstand](../inventory/stock-level.md) in de backoffice
- [Inkoop](inkoop.md): de bestellingen
- [Overzicht en planning](overzicht.md): de kaart Onder minimumvoorraad
