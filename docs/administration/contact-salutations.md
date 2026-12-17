# Aansprekingen

**Aansprekingen** zijn de aansprekingen die u aan een contactpersoon kunt hangen: de heer, mevrouw … De lijst voedt het veld **Aanspreking** op de contactfiche.

## Het scherm openen

1. Klik onderaan in de zijbalk op **Platformbeheer**.
2. Klik in de groep **Relaties** op de tegel **Aansprekingen**.

## De lijst

| Kolom | Betekenis |
|---|---|
| **Volgorde** | Bepaalt de volgorde in de keuzelijst (laag = bovenaan) |
| **Code** | Korte, unieke code. Bij een nieuwe waarde vult Nimble ze in terwijl u de naam typt, zie [Stamgegevens](master-data.md#een-waarde-aanmaken-of-bewerken) |
| **Naam (NL)** | Nederlandstalige naam |
| **Naam (FR)** | Franstalige naam |

Dubbelklik op een rij om ze te bewerken, of klik op **Nieuwe waarde**. Met **Exporteren** haalt u de lijst binnen in een bestand.

## Een aanspreking aanmaken of bewerken

Er opent een venster **Nieuwe waarde** of **Bewerken**.

1. De **Volgorde** wordt automatisch voorgesteld (hoogste + 10); pas ze aan om de waarde te verplaatsen.
2. De **Code** is verplicht en uniek. Bij een nieuwe waarde vult Nimble ze in terwijl u de naam typt (stap 3): in hoofdletters, zonder
   accenten en met een liggend streepje tussen de woorden, bijvoorbeeld `ANDERE_LEVERANCIER`. Is die code al bezet, ook bij een waarde
   in de [prullenbak](recycle-bin.md), dan komt er `_2` achter. U kunt de code aanpassen; daarna volgt ze de naam niet meer, tot u het
   veld leegmaakt. Typt u een code die al bestaat, dan staat meteen onder het veld bij welke waarde ze hoort.
3. Vul de naam in de **basistaal van uw bedrijf** in — verplicht. De andere taal draagt het label **optioneel**.
4. Klik op **Bewaren**, of op **Annuleren** om het venster te sluiten zonder te bewaren.

Bij een bestaande waarde verandert de code niet mee wanneer u de naam wijzigt: andere gegevens kunnen ernaar verwijzen.

## Verwijderen

Open de aanspreking en klik rechts in het venster op **Verwijderen**. Na bevestiging komt ze in de [prullenbak](recycle-bin.md); bestaande contactpersonen die ze gebruiken behouden hun aanspreking. Terughalen kan via de prullenbak.

## Veelgemaakte fouten

!!! warning
    - **Franse naam vergeten** — Franstalige gebruikers zien dan de naam in de basistaal.
    - **Aansprekingen verwijderen die nog in gebruik zijn** — bestaande contactpersonen behouden hun aanspreking, maar nieuwe kunnen ze niet meer kiezen.

## Zie ook

- [Platformbeheer](platform-management.md)
- [Contactpersonen](../crm/contactpersonen.md) — waar deze aansprekingen gebruikt worden
- [Stamgegevens](master-data.md) — de andere sorteerbare lijsten
