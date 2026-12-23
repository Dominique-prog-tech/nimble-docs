# Stamgegevens (keuzelijsten)

Onder **Platformbeheer** beheert u ook de sorteerbare keuzelijsten die overal in Nimble in vervolgkeuzelijsten verschijnen. Deze pagina geeft een overzicht; elke lijst heeft ook een eigen pagina.

| Lijst | Groep | Gebruikt bij |
|---|---|---|
| [Productiestatus](production-statuses.md) | Projecten | Hoever het werk van een project staat |
| [Verkoopfases](pipeline-statuses.md) | Projecten | Hoever de verkoop van een project staat |
| [Projecttypes](project-types.md) | Projecten | Indeling van projecten (renovatie, nieuwbouw …) |
| [Soorten installatie](installation-types.md) | Projecten | De soort van een installatie, met haar vaste controlepunten |
| [Soorten afwezigheid](absence-types.md) | Projecten | De soort van een afwezigheid (verlof, ziekte …) |
| [Soorten onkosten](expense-types.md) | Projecten | De soort van een onkost |
| [Werksoorten](work-types.md) | Projecten | De vakgebieden, voor de diensten en de specialisaties van uw medewerkers |
| [Soorten materieel](equipment-types.md) | Projecten | Indeling van het register van uw materieel |
| [Soorten bijlagen](attachment-types.md) | Projecten | De soort van een bijlage of foto, om erop te filteren |
| [Rollen op een project](project-party-roles.md) | Projecten | De rol van een partij op een project (architect, studiebureau …) |
| [Oorzaken van een margeverschil](margin-causes.md) | Projecten | Waarom een project meer of minder kostte dan geraamd |
| [Klantcategorieën](account-categories.md) | Relaties | Indeling van klanten (particulier, architect …) |
| [Contactfuncties](contact-functions.md) | Relaties | Functietitels op contactpersonen |
| [Aansprekingen](contact-salutations.md) | Relaties | Aansprekingen op contactpersonen |
| [Leadbronnen](lead-sources.md) | Leads | Waar een lead vandaan komt |
| [Verliesredenen](loss-reasons.md) | Leads | Waarom een lead verloren ging of een offerte geweigerd werd |
| [Soorten afspraken](appointment-types.md) | Leads | De soort van een afspraak, zichtbaar in de agenda |

Al deze lijsten werken op dezelfde manier. Enkele hebben een extra kolom; die staan hieronder bij [De lijst](#de-lijst).

Vijf lijsten horen bij een functie en verschijnen enkel als die functie aan staat op de pagina [Functies](features.md):
**Werksoorten** (functie Werksoorten), **Soorten materieel** (functie Materieel), **Soorten bijlagen** (functie Soort van een
bijlage), **Rollen op een project** (functie Partijen op een project) en **Soorten afspraken** (functie Soort van een afspraak).

## Het scherm openen

1. Klik onderaan in de zijbalk op **Platformbeheer**.
2. Klik in de groep **Projecten**, **Relaties** of **Leads** op de gewenste tegel.

![De sorteerbare lijst Productiestatus, met de volgorde per rij, een kleurstaal met kleurcode en rechts de kolom Termijn (dagen), hier leeg.](../images/productiestatus-lijst.png)

## De lijst

| Kolom | Betekenis |
|---|---|
| **Volgorde** | Bepaalt de volgorde in de keuzelijsten (laag = bovenaan) |
| **Code** | Korte, unieke code. Bij een nieuwe waarde vult Nimble ze in terwijl u de naam typt, zie [hieronder](#een-waarde-aanmaken-of-bewerken) |
| **Naam (NL)** | Nederlandstalige naam |
| **Naam (FR)** | Franstalige naam |
| **Kleur** | Bij Productiestatus en Werksoorten: een gekleurd blokje met de kleurcode, bv. `#28AB45` |
| **Termijn (dagen)** | Enkel bij Productiestatus: hoeveel dagen een project in die stap mag staan. Zie [De termijn van een stap](production-statuses.md#de-termijn-van-een-stap) |
| **Controlepunten** | Enkel bij Soorten installatie: hoeveel vaste controlepunten de soort heeft. Zie [Controlepunten](installation-types.md#controlepunten) |

Dubbelklik op een rij om ze te bewerken, of klik op **Nieuwe waarde**. Met **Exporteren** haalt u de lijst binnen in een bestand.

## Een waarde aanmaken of bewerken

Er opent een venster **Nieuwe waarde** of **Bewerken**.

1. De **Volgorde** wordt automatisch voorgesteld (hoogste + 10); pas ze aan om de waarde te verplaatsen.
2. De **Code** is verplicht en uniek. Bij een nieuwe waarde vult Nimble ze in terwijl u de naam typt (stap 3): in hoofdletters, zonder
   accenten en met een liggend streepje tussen de woorden, bijvoorbeeld `ANDERE_LEVERANCIER`. Is die code al bezet, ook bij een waarde
   in de [prullenbak](recycle-bin.md), dan komt er `_2` achter. U kunt de code aanpassen; daarna volgt ze de naam niet meer, tot u het
   veld leegmaakt. Typt u een code die al bestaat, dan staat meteen onder het veld bij welke waarde ze hoort.
3. Vul de naam in de **basistaal van uw bedrijf** in — verplicht. De andere taal draagt het label **optioneel**, bijvoorbeeld **Naam (FR, optioneel)**.
4. Bij Productiestatus en Werksoorten: kies een **Kleur** uit het palet, of **Geen kleur**. Bij Productiestatus vult u eventueel ook een **Termijn (dagen)** in, bij Soorten installatie de **Controlepunten**, één punt per regel.
5. Klik op **Bewaren**, of op **Annuleren** om het venster te sluiten zonder te bewaren.

Bij een bestaande waarde verandert de code niet mee wanneer u de naam wijzigt: andere gegevens kunnen ernaar verwijzen.

Ontbreekt er iets, dan noemt een melding bovenaan het venster welke velden nog leeg zijn.

!!! tip "Stappen van 10"
    De volgorde springt standaard met 10 (10, 20, 30 …). Zo kunt u later makkelijk een waarde tussenvoegen zonder alles te hernummeren.

## Verwijderen

Open de waarde en klik rechts in het venster op **Verwijderen**. Na bevestiging komt de waarde in de [prullenbak](recycle-bin.md); bestaande records die ze gebruiken blijven behouden. Terughalen kan via de prullenbak.

## Veelgemaakte fouten

!!! warning
    - **Naam in de andere taal vergeten** — gebruikers in die taal zien dan de naam in de basistaal.
    - **Waarden verwijderen die nog in gebruik zijn** — de records behouden hun waarde, maar nieuwe records kunnen ze niet meer kiezen.

## Zie ook

- [Platformbeheer](platform-management.md)
- [Types aanvraag](lead-request-types.md) en [Leadfases](lead-status.md) — keuzelijsten voor leads met een eigen scherm
- [Btw-codes](vat-codes.md), [Offertestatus](quote-status.md) en [Factuurstatus](invoice-status.md) — keuzelijsten voor verkoop
