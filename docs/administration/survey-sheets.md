# Opmetingsbladen

Een **opmetingsblad** bepaalt welke maten en gegevens u ter plaatse noteert, per soort werk. Een dakwerker maakt bijvoorbeeld een blad
*Plat dak* met oppervlakte, dakrand en afvoeren, een installateur een blad *Badkamer* met tegels en afvoerpunten.

U ziet dit scherm wanneer **Opmeting** aan staat bij [Functies](features.md).

## Het scherm openen

1. Klik onderaan in de zijbalk op **Platformbeheer**.
2. Klik in de groep **Leads** op de tegel **Opmetingsbladen**.

Dubbelklik op een rij om een blad te openen, of klik op **Nieuw blad**.

![De lijst Opmetingsbladen met één blad, Badkamer, voor het type aanvraag Renovatie badkamer, met de velden erachter.](../images/opmetingsbladen-lijst.png)

## Een blad maken

| Veld | Wat u invult |
|---|---|
| **Naam (NL)** en **Naam (FR)** | De naam in de basistaal van uw bedrijf is verplicht |
| **Type aanvraag** | Bij een lead van dit [type](lead-request-types.md) staat dit blad meteen klaar. Laat leeg voor elk type |
| **Volgorde** | De plaats in de keuzelijst |

### De velden

Klik op **Veld toevoegen** voor elke maat of elk gegeven. Een blad heeft minstens één veld. Met de pijlen zet u de velden in de volgorde waarin
u ze ter plaatse invult.

| Soort | Waarvoor | Wat u erbij invult |
|---|---|---|
| **Getal** | Een maat of een aantal. Enkel een getal kan een offerteregel vullen | De eenheid, bijvoorbeeld *m²*. Verschilt ze in het Frans, vul dan ook de Franse in |
| **Keuze** | Een antwoord uit een vaste lijst, zoals *goed* of *slecht* | De keuzes, één per lijn |
| **Tekst** | Een vrije notitie, zoals de toegang tot de werf | Niets |

![Het opmetingsblad Badkamer: bovenaan de naam in het Nederlands en het Frans, het type aanvraag en de volgorde, daaronder zes velden. Vloertegels, Wandtegels, Waterleiding en Afvoerpunten zijn een getal met een eenheid, Staat van de muren is een keuze met drie antwoorden en Toegang is een tekst. Onder de velden staat de knop Veld toevoegen.](../images/opmetingsblad-fiche.png)

!!! note "De soort ligt vast na het bewaren"
    De soort van een bewaard veld kunt u niet wijzigen. Hebt u een andere soort nodig, voeg dan een nieuw veld toe en verwijder het oude.

Klik onderaan op **Bewaren**.

## Een blad wijzigen of verwijderen

Haalt u een veld weg, dan blijven de maten van gedane [opmetingen](../crm/opmeting.md) staan. Een nieuwe opmeting vraagt het veld niet meer.
Een offertesjabloon dat dit veld gebruikt, geeft voor die regel hoeveelheid 0 tot u een andere maat kiest.

Met **Verwijderen** gaat het hele blad naar de [prullenbak](recycle-bin.md). Gedane opmetingen blijven bestaan.

## Maten in een offertesjabloon

Welke maat welke offerteregel vult, kiest u per sjabloon. Zie
[Maten koppelen aan een sjabloon](../sales/quotes.md#maten-koppelen-aan-een-sjabloon).

## Zie ook

- [Opmeting](../crm/opmeting.md)
- [Types aanvraag](lead-request-types.md)
- [Functies](features.md)
- [Platformbeheer](platform-management.md)
