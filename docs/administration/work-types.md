# Werksoorten

Met **werksoorten** deelt u het werk in per vakgebied: montage, sanitair, elektriciteit, tegelwerk … Elke werksoort
krijgt een kleur. De werksoort verbindt de offerte, de planning en de werkbon: een dienst telt uren voor een werksoort,
een medewerker heeft zijn specialisaties, en de planning toont per werksoort wat er verkocht, gepland en gewerkt is.

!!! info "Enkel met de functie Werksoorten"
    Deze lijst, en alles wat op de andere schermen over de werksoort gaat, ziet u enkel als de functie **Werksoorten**
    aan staat op de pagina [Functies](features.md). Staat ze uit, dan staat de tegel er niet, en wie het adres van de
    lijst opent, leest *Deze functie staat uit.* Uitzetten wist niets: zet u de functie weer aan, dan vindt u alles
    terug zoals het was.

## Het scherm openen

1. Klik onderaan in de zijbalk op **Platformbeheer**.
2. Klik in de groep **Projecten** op de tegel **Werksoorten**.

U hebt het recht nodig om medewerkers te bewerken.

![De lijst Werksoorten met vijf werksoorten, elk met hun volgorde, code, naam in het Nederlands en het Frans en hun kleur als gekleurd blokje met de kleurcode: Montage, Sanitair (Sanitaire), Elektriciteit (Électricité), Inregeling (Mise en service) en Schrijnwerk (Menuiserie).](../images/werksoorten-lijst.png)

## Waar de werksoort gebruikt wordt

- Op de fiche van een **dienst**, bij de [artikelen](../inventory/articles.md): de velden **Werksoort** en **Uren per
  eenheid**. Zo weet Nimble hoeveel uren van welke werksoort een offerteregel verkoopt.
- Op de **medewerkersfiche**: **Hoofdwerksoort** en **Ook inzetbaar voor**, zie [Medewerkers](../work/staff.md#werksoorten).
- Op de **offerte**: het blok [Uren per werksoort](../sales/quotes.md#uren-per-werksoort).
- Op het tabblad [Planning](../work/projects.md#tabblad-planning) van een project: per werksoort de begrote, geplande,
  open en gepresteerde uren.
- Op het **planbord**: een streep in de kleur van de werksoort op elke kaart, een legende die ook filtert, en de open uren
  bij **Nog in te plannen**. Zie [Werksoorten op het planbord](../work/planning.md#werksoorten-op-het-planbord).
- Op de [werkbon](../work/work-sheets.md) en in de [urenstaat](../work/timesheet.md#de-werksoort): de werksoort per
  urenregel.
- In de weergave [Capaciteit](../work/planning.md#capaciteit) van de planning, als ook die functie aan staat.
- In de app: op [Vandaag](../app/vandaag.md#de-werksoort), op de werkbon, bij de klok en in
  [Mijn uren](../app/taken-en-uren.md#per-werksoort).

## Een werksoort toevoegen of wijzigen

Klik op **Nieuwe waarde**, of dubbelklik op een bestaande rij. Er opent een venster met onderstaande velden en de knoppen
**Bewaren** en **Annuleren**; bij een bestaande waarde staat rechts ook **Verwijderen**.

| Veld | Opmerking |
|---|---|
| **Volgorde** | Bepaalt de plaats in de keuzelijst; laagste getal bovenaan. In die volgorde staan de werksoorten ook op de offerte en in de legende van het planbord |
| **Code** | Uw eigen korte sleutel, verplicht en uniek. Bij een nieuwe waarde vult Nimble ze in terwijl u de naam typt, zie [Stamgegevens](master-data.md#een-waarde-aanmaken-of-bewerken) |
| **Naam (NL)** en **Naam (FR)** | De naam in de basistaal van uw bedrijf is verplicht. Blijft de andere taal leeg, dan verschijnt de naam in de basistaal |
| **Kleur** | Kies een tegel uit het palet. Naast het palet staat de gekozen kleur met haar code |

De kleur ziet u terug als streep op de kaarten van het planbord, in de legende, op de tijdlijn van een project, naast de
werksoort op de offerte en in de weergave Capaciteit, en in de app. Heeft een werksoort geen kleur, dan is de streep op het
planbord grijs en krijgt een balk op de tijdlijn de kleur van de ploeg.

## Een werksoort verwijderen

**Verwijderen** archiveert de werksoort: ze verdwijnt uit de keuzelijsten, maar wat ze al draagt (een dienst, een
medewerker, een planningsblok, een werkbonuur), houdt ze. Terughalen kan via de [prullenbak](recycle-bin.md).

## Zie ook

- [Functies](features.md)
- [Medewerkers](../work/staff.md)
- [Offertes](../sales/quotes.md)
- [Planning](../work/planning.md)
- [Urenstaat](../work/timesheet.md)
