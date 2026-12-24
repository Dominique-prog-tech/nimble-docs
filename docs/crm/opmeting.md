# Opmeting

Met een **opmeting** noteert u ter plaatse de maten en gegevens die u voor de offerte nodig hebt, zoals de oppervlakte van een dak of het
aantal afvoeren. Een offertesjabloon haalt er daarna zijn hoeveelheden uit, zodat u ze niet opnieuw hoeft te typen.

U ziet dit scherm wanneer **Opmeting** aan staat bij [Functies](../administration/features.md). Welke velden u invult, bepaalt u zelf met een
[opmetingsblad](../administration/survey-sheets.md).

## Het scherm openen

1. Open een [lead](leads.md) of de fiche van een [klant](../relations.md).
2. Klik op het tabblad **Opmeting**.

U ziet de opmetingen van die lead of klant: wanneer er gemeten is, met welk blad, de omschrijving en de maten zelf. Dubbelklik op een rij om een
opmeting te openen. Wordt een lead klant, dan staan zijn opmetingen ook bij die klant.

![De fiche van een lead op het tabblad Opmeting: de lijst Opmetingen met één rij, met de kolommen Opgemeten op, Opmetingsblad, Omschrijving en Maten en gegevens, en bovenaan de knop Nieuwe opmeting.](../images/lead-tab-opmeting.png)

## Een opmeting invullen

1. Klik op het tabblad **Opmeting** op **Nieuwe opmeting**.
2. Kies het **Opmetingsblad**. Hoort er een blad bij het type aanvraag van de lead, dan staat het al klaar.
3. Vul de maten en gegevens in.
4. Klik op **Bewaren**.

| Veld | Wat u invult |
|---|---|
| **Opmetingsblad** | Verplicht. Bepaalt welke velden eronder staan |
| **Opgemeten op** | Verplicht. De dag van het bezoek |
| **Omschrijving** | Om meerdere opmetingen uit elkaar te houden, bijvoorbeeld *achterbouw* |
| **Opgemeten door** | De collega die gemeten heeft |
| **Maten en gegevens** | De velden van uw blad. U hoeft ze niet allemaal in te vullen |
| **Notitie** | Wat nergens anders past |

!!! note "Leeg is niet hetzelfde als 0"
    Laat een maat leeg als u ze niet opgemeten hebt. Vul **0** in als er echt niets is, bijvoorbeeld geen afvoeren.

### Deelmaten optellen

Bestaat een oppervlakte uit meerdere stukken, dan telt Nimble ze op:

1. Klik naast de maat op **Deelmaten**.
2. Vul per stuk een omschrijving en één of twee getallen in. Twee getallen worden vermenigvuldigd: 12 × 8.
3. Klik op **+ Deelmaat** voor het volgende stuk.

Onder de stukken staat het totaal. Een stuk van 12 × 8 en een van 5 × 4 geven samen 116 m².

![Een ingevulde opmeting van een badkamer. Bij Maten en gegevens bestaan Vloertegels en Wandtegels elk uit twee deelmaten met hun totaal eronder: Samen 9,58 m² en Samen 7,44 m². Waterleiding en Afvoerpunten hebben één getal, Staat van de muren is een keuze en Toegang is een tekst. Onderaan staan de knoppen Bewaren, Offerte maken, Annuleren en Verwijderen.](../images/opmeting-fiche.png)

### Foto's, schetsen en taken

Op een bewaarde opmeting staat rechts het tabblad **Journaal**, met **Taken**, **Notities**, **Bijlagen** en **Logboek**. Foto's en
schetsen zet u bij **Bijlagen**. Het **Logboek** toont wie welke maat wijzigde.

## Een offerte maken uit een opmeting

1. Klik onderaan de opmeting op **Offerte maken**.
2. Kies een **Offertesjabloon**. U ziet per regel welke hoeveelheid ze krijgt en waar die vandaan komt.
3. Klik op **Offerte maken**. Is de lead nog geen klant, dan zet Nimble hem eerst om, zoals bij
   [een offerte voor een lead](leads.md#een-offerte-maken-voor-een-lead).
4. Kijk de offerte na en klik op **Bewaren**.

![Het venster Offerte maken uit een opmeting met het sjabloon Badkamer volgens opmeting. Per regel staat waar de hoeveelheid vandaan komt: Vloertegels leveren en plaatsen komt van Vloertegels 9,58 + 10 % en wordt 10,54 m², Dichtheidsproef en oplevering heeft een vast aantal. Onderaan staan Offerte maken, Annuleren en Lege offerte.](../images/opmeting-offerte-maken.png)

| Regel van het sjabloon | Hoeveelheid op de offerte |
|---|---|
| Met een maat | De opgemeten maat, met de toeslag die u bij het sjabloon koos: 116 m² met 5 % wordt 121,8 |
| Met een maat die niet opgemeten is | **0**. Een melding bovenaan de offerte noemt die regels, zodat u ze aanvult |
| Zonder maat | Het vaste aantal uit het sjabloon |

Haalt een sjabloon nog geen maten uit een opmeting, klik dan op **Maten koppelen aan dit sjabloon**. Hoe dat werkt, leest u bij
[Maten koppelen aan een sjabloon](../sales/quotes.md#maten-koppelen-aan-een-sjabloon).

Klikt u op een lead met opmetingen op **Offerte maken**, dan krijgt u hetzelfde venster. Met **Lege offerte** begint u zonder maten.

## De opmeting wijzigt na het maken van de offerte

Een offerte verandert nooit vanzelf. Past u een opmeting aan nadat u er een offerte mee maakte, dan meldt die offerte het zolang ze in klad staat:

1. Open de offerte. Boven de regels staat voor hoeveel regels nu een andere maat geldt.
2. Klik op **Wijzigingen bekijken**. U ziet per regel de oude en de nieuwe maat, wat er op de offerte staat en wat het zou worden.
3. Vink aan welke hoeveelheden u overneemt. Een hoeveelheid die u zelf aanpaste op de offerte, staat uitgevinkt.
4. Klik op **Toepassen** en daarna op **Bewaren**.

Wat u niet aanvinkt, blijft zoals het is, en die wijziging wordt niet opnieuw gemeld. Is een maat van de opmeting verdwenen, dan ziet u dat ook,
maar valt er niets over te nemen.

Een verstuurde offerte meldt niets: ze toont wat de klant kreeg. Maakt u er een nieuwe versie van, dan meldt die de gewijzigde maten wel.

## De opmeting terugvinden op de offerte en het project

- Op de **offerte** staat onder **Opmeting** een link naar de opmeting waaruit ze ingevuld is, en naar die van de lead waaruit ze komt.
- Op het **project** staan die opmetingen bij de offertes en facturen, met de maten erbij.

Zo vindt ook wie het werk uitvoert de maten en de foto's terug.

## Verwijderen

Open de opmeting en klik onderaan op **Verwijderen**. Na bevestiging gaat ze naar de [prullenbak](../administration/recycle-bin.md). Offertes die
ermee gemaakt zijn, blijven zoals ze zijn.

## Veelgemaakte fouten

!!! warning
    - **Er staat geen blad in de keuzelijst**: maak er eerst een onder **Platformbeheer → Opmetingsbladen**.
    - **Offerte maken vraagt om eerst te bewaren**: de offerte neemt de bewaarde maten. Bewaar de opmeting en klik opnieuw.
    - **Alle hoeveelheden blijven het vaste aantal**: het sjabloon is nog niet aan maten gekoppeld.

## Zie ook

- [Opmetingsbladen](../administration/survey-sheets.md)
- [Leads](leads.md)
- [Relaties](../relations.md)
- [Offertes](../sales/quotes.md)
