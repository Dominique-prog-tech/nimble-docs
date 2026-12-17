# Productiestatus

De **productiestatus** zegt waar het werk staat in de uitvoering: in voorbereiding, wacht op materiaal,
bezig, opgeleverd … U bepaalt zelf welke stappen uw bedrijf hanteert en hoe ze heten.

## Het scherm openen

1. Klik onderaan in de zijbalk op **Platformbeheer**.
2. Klik in de groep **Projecten** op de tegel **Productiestatus**.

![De lijst met productiestatussen, met een gekleurd blokje en de kleurcode per stap, en rechts de kolom Termijn (dagen), hier bij geen enkele stap ingevuld.](../images/productiestatus-lijst.png)

## Waar de status gebruikt wordt

- Op de **projectfiche**, in de rechterkolom onder Status.
- Als **kolom in de projectenlijst**, waar u erop kunt sorteren en filteren.
- Als **kolom op het projectbord**, met de termijn op de kaart als de stap er een heeft.

## Een stap toevoegen of wijzigen

Klik op **Nieuwe waarde**, of dubbelklik op een bestaande rij. Er opent een venster met onderstaande velden en de knoppen **Bewaren** en **Annuleren**; bij een bestaande waarde staat rechts ook **Verwijderen**. Met **Exporteren** boven de lijst haalt u de lijst binnen in een bestand.

| Veld | Opmerking |
|---|---|
| **Volgorde** | Bepaalt de plaats in de keuzelijst; laagste getal bovenaan |
| **Code** | Uw eigen korte sleutel — verplicht en uniek. Bij een nieuwe waarde vult Nimble ze in terwijl u de naam typt, zie [Stamgegevens](master-data.md#een-waarde-aanmaken-of-bewerken) |
| **Naam (NL)** en **Naam (FR)** | De naam in de basistaal van uw bedrijf is verplicht; de andere taal draagt het label *optioneel*. Blijft die leeg, dan verschijnt de naam in de basistaal |
| **Kleur** | Optioneel; kies een tegel uit het palet of klik onderaan het palet op **Geen kleur** |
| **Termijn (dagen)** | Hoeveel dagen een project in deze stap mag staan. Leeg = geen termijn. Zie hieronder |

## De termijn van een stap

Geeft u een stap een **Termijn (dagen)**, dan toont het [projectbord](../work/projects.md#het-bord) op de kaart hoe lang het
project al in die stap staat, bijvoorbeeld *6 d van 10*, en de projectfiche onder de productiestatus ook:

- **groen** zolang minder dan de helft van de termijn voorbij is;
- **oranje** vanaf de helft;
- **rood** wanneer de termijn voorbij is. De volgende ochtend krijgt de verantwoordelijke van het project een taak *Fase over
  tijd*, met prioriteit Hoog. Eén keer per keer dat het project in die stap komt: vinkt u de taak af en blijft het project
  staan, dan volgt er geen nieuwe.

De termijn telt in kalenderdagen vanaf de dag dat het project in de stap kwam: bij het aanmaken, bij het bewaren met een
andere productiestatus of door te slepen op het bord. Bewaart u het project met dezelfde stap, dan loopt de klok door.
Weet Nimble niet sinds wanneer een project in zijn stap staat, dan toont het geen kleur en maakt het geen taak.

De termijn staat ook als kolom **Termijn (dagen)** in de lijst.

!!! tip "Zet de stappen in de volgorde van het werk"
    Gebruik de volgorde zoals het werk verloopt — voorbereiding, uitvoering, oplevering. Dan leest de
    keuzelijst als een verloop en niet als een alfabetische opsomming.

## De kleur

![Het bewerkvenster van Voorbereiding met het kleurenpalet, en daaronder het lege veld Termijn (dagen) met zijn uitleg.](../images/productiestatus-bewerken.png)

De kleur verschijnt als een gekleurd blokje vóór de status in de **projectenlijst**. Zo ziet u in één
oogopslag waar elk project staat, zonder elke regel te lezen.

Een schaal werkt het best: een waarschuwende kleur voor stappen die aandacht vragen, een neutrale voor
werk dat loopt, en groen naarmate een project klaar raakt.

!!! info "Kleur is optioneel"
    Kiest u geen kleur, dan staat er gewoon geen blokje. De status zelf werkt onveranderd.

## Wat als u deze lijst niet gebruikt?

Laat u de lijst leeg, dan **verdwijnt het veld Productiestatus** van de projectfiche en uit de
projectenlijst. Er valt niets uit te schakelen: de lijst zelf bepaalt of het veld er staat.

Dat geldt ook omgekeerd. Voegt u later een eerste stap toe, dan verschijnt het veld vanzelf.

## Een stap verwijderen

**Verwijderen** archiveert de stap: ze verdwijnt uit de keuzelijst, maar projecten die ze al dragen
houden ze gewoon. Zo blijft oude informatie leesbaar. Terughalen kan via de [prullenbak](recycle-bin.md).
