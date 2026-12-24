# Documentsjablonen

Uw offerte draagt uw eigen briefhoofd, uw eigen aanhef en uw eigen voorwaarden. Die stelt u hier in. Met de functie
**Eigen factuursjabloon** doet u dat ook voor uw facturen: zie [Het factuursjabloon](#het-factuursjabloon).

## Het scherm openen

1. Klik onderaan in de zijbalk op **Platformbeheer**.
2. Klik in de groep **Verkoop** op de tegel **Documentsjablonen**.

U hebt er het recht *Documentsjablonen beheren* voor nodig.

![Het scherm Documentsjablonen met de tabbladen Sjabloon en Logboek: bovenaan de keuzelijst Document en de tabbladen Beide talen, Nederlands en Français; links de vakken Briefhoofd en klantgegevens, Aanhef en Voorwaarden, rechts de lijst Variabelen, en onderaan de knoppen Bewaren, Annuleren en Afdrukvoorbeeld.](../images/documentsjablonen-scherm.png)

## Document en taal

Bovenaan kiest u het **Document** (de offerte, of met de functie **Eigen factuursjabloon** ook de factuur) en, met de tabbladen bij **Taal**, de taal:
**Beide talen**, **Nederlands** of **Français**. Op **Beide talen** geldt uw tekst voor Nederlandstalige én
Franstalige klanten. Wilt u ze laten verschillen, dan maakt u per taal een eigen versie; de taal van de klant
bepaalt welke er op het blad komt.

Een ander tabblad of een ander document kiezen opent dat sjabloon. Hebt u nog niet bewaard, dan vraagt Nimble eerst of u uw
wijzigingen wilt laten vallen.

## De knoppen

De knoppen staan onderaan in de vaste balk: **Bewaren**, **Annuleren** en **Afdrukvoorbeeld**, en aan de overkant
**Standaard herstellen**.

| Knop | Wat hij doet |
|---|---|
| **Bewaren** | Bewaart de drie vakken voor het gekozen document en de gekozen taal |
| **Annuleren** | Brengt u zonder te bewaren terug naar **Platformbeheer** |
| **Afdrukvoorbeeld** | Toont uw sjabloon op een voorbeeldofferte — zie **Uw werk nakijken** hieronder |
| **Standaard herstellen** | Verwijdert uw eigen tekst voor dit document en deze taal, na bevestiging. De knop staat er enkel wanneer er een eigen sjabloon bewaard is |

## De drie vakken

| Vak | Waar het staat |
|---|---|
| **Briefhoofd en klantgegevens** | Bovenaan het blad, boven de titel van de offerte |
| **Aanhef** | Tussen de kenmerken en de eerste regels |
| **Voorwaarden** | Onder de totalen: betaaltermijn, geldigheid, ondertekening |

U bewerkt ze met opmaak zoals in een tekstverwerker. De werkbalk boven elk vak bevat, van links naar
rechts: ongedaan maken en opnieuw, **Lettertype**, **Grootte**, vet (**B**), een knop **⋯** met meer
opmaak, het menu **Alinea**, het menu **Invoegen** en het menu **Tabel**.

!!! info "Een leeg vak betekent: standaard"
    Laat een vak leeg om de standaardopmaak te gebruiken. U vult dus enkel in wat u wil aanpassen — u hoeft
    het briefhoofd niet over te typen als u alleen voorwaarden wil toevoegen.

## Variabelen

Rechts staat de lijst **Variabelen**. Sleep er een in een vak, en op de offerte komt de echte waarde te
staan. Klikt u op een variabele, dan kopieert u ze; plak ze daarna waar u wilt.

Een variabele herkent u aan de accolades, bijvoorbeeld `{{klant_naam}}`. De lijst bevat onder meer:

| Variabele | Wat er op de offerte komt |
|---|---|
| `{{afzender_naam}}` | Uw bedrijfsnaam |
| `{{klant_naam}}` | Naam van de klant |
| `{{nummer}}` | Offertenummer |
| `{{datum}}` | Datum van de offerte |
| `{{geldig_tot}}` | Geldigheidsdatum |
| `{{totaal_incl}}` | Totaal inclusief btw |

Daarnaast vindt u er variabelen voor uw logo, uw adres, uw contactgegevens en uw btw-nummer, het adres van
de klant, de titel, de variant en de versie van de offerte, de andere totalen en de notitie van de offerte.
Houd de muis boven een variabele om de uitleg te zien, waar die er is.

Staat er in een vak een naam die niet bestaat, dan toont het scherm boven de vakken **Onbekende variabelen:**
met die namen. Die melding verschijnt wanneer u bewaart of het scherm opnieuw opent — niet terwijl u typt.
Een onbekende naam blijft leeg op de offerte.

!!! warning "Niet elke naam werkt overal"
    De lijst rechts toont enkel de variabelen die in déze drie vakken werken. Namen die met een regel te
    maken hebben — een aantal, een prijs — krijgen alleen binnen de regeltabel een waarde, en die tabel
    stelt u niet zelf in.

## Wat u niet kunt aanpassen

De **regels, de bedragen en de totalen** liggen vast. Dat is met opzet: daar staan de cijfers die naar uw
klant gaan, en een opmaakfout mag ze niet kunnen wegnemen.

De **notitie van de offerte zelf** — wat de verkoper bij dát document typte — staat er ook altijd, onder de
totalen en boven uw voorwaarden.

## Het factuursjabloon

Dit deel staat er als uw bedrijf de functie **Eigen factuursjabloon** aanzet. Zie [Functies](../administration/features.md). Kies
daarna bij **Document** voor **Factuur**.

| Vak | Waar het staat |
|---|---|
| **Briefhoofd** | Linksboven op het blad, naast de gegevens van de klant |
| **Inleiding** | Tussen de kenmerken en de regels |
| **Factuurvoorwaarden** | Onder het betaalkader. Een lange tekst loopt door op de volgende bladzijde |

![Het scherm Documentsjablonen met Factuur gekozen bij Document. Links staan de vakken Briefhoofd, Inleiding en Factuurvoorwaarden, hier nog leeg; rechts de lijst Variabelen, en onderaan de knoppen Bewaren, Afdrukvoorbeeld en Annuleren.](../images/factuursjabloon-scherm.png)

De lijst **Variabelen** past zich aan. U vindt er onder meer:

| Variabele | Wat er op de factuur komt |
|---|---|
| `{{vervaldag}}` | De vervaldag |
| `{{mededeling}}` | De gestructureerde mededeling |
| `{{iban}}` | Uw rekeningnummer |
| `{{klantreferentie}}` | *Uw referentie*, zoals op de factuur |
| `{{project}}` en `{{werf}}` | Het project en het werfadres |

Al de rest ligt vast: de gegevens van de klant, het nummer, de datums, de regels, de btw, de wettelijke vermeldingen en het
betaalkader met de QR-code.

!!! info "Uw wettelijke gegevens blijven op de factuur"
    Een factuur moet uw naam, adres en btw-nummer dragen. Maakt u een eigen briefhoofd, dan zet Nimble die gegevens en uw
    rekeningnummer ook onderaan elke bladzijde. Vergeet u er een in uw briefhoofd, dan staat het dus toch op de factuur.

### Welke tekst staat op welke factuur?

- Een **klad** volgt altijd het sjabloon van vandaag.
- Bij **Definitief maken** onthoudt de factuur haar tekst. Wijzigt u later uw voorwaarden, dan verandert een uitgereikte factuur
  niet meer, ook niet bij een nieuwe afdruk of als bijlage bij een aanmaning.
- Zet u een factuur [terug naar klad](../sales/invoices.md#een-factuur-terug-naar-klad-zetten), dan volgt ze weer het sjabloon van
  vandaag.
- Facturen die al uitgereikt waren vóór u een sjabloon maakte, houden hun gewone blad.
- Op een **creditnota** en op een [vorderingsstaat](../sales/progress-reports.md#afdrukken) komt enkel uw briefhoofd. Uw inleiding en uw
  factuurvoorwaarden horen daar niet.

Zet u de functie later uit, dan krijgen nieuwe facturen weer het gewone blad. Uitgereikte facturen houden hun eigen tekst, en uw
sjabloon blijft bewaard.

## Uw werk nakijken

**Afdrukvoorbeeld** toont uw sjabloon op een voorbeeldofferte of een voorbeeldfactuur met verzonnen gegevens. Het voorbeeld gebruikt
wat er nú in de vakken staat, ook als u nog niet bewaard hebt. Zo ziet u welke tekst uit een variabele komt
en welke vast in uw sjabloon staat, zonder een echte offerte te openen.

![Het afdrukvoorbeeld met het standaardsjabloon: offerte OFF-2026-0001 van Uw bedrijf voor Voorbeeld Klant BV, met verzonnen gegevens — een blok Voorbeeld met twee regels, het subtotaal en de totalen.](../images/documentsjabloon-afdruk.png)

Staat de taal op *Beide talen*, dan volgt het voorbeeld de taal waarin u Nimble gebruikt. Met **Downloaden**
bewaart u het voorbeeld als PDF.

## Logboek

Het scherm heeft twee tabbladen: **Sjabloon** en rechts **Logboek**. Het logboek toont de geschiedenis van het
document en de taal die u bovenaan koos: wie wanneer bewaarde, per vak de oude en de nieuwe tekst, en wanneer
iemand de standaard herstelde. Ook wat vóór zo'n herstel bewaard was, blijft er staan.

Het logboek leest opnieuw telkens u het tabblad opent, dus ook meteen na het bewaren.

## Veelgemaakte fouten

!!! warning
    - **Een variabele overtypen in plaats van slepen.** `{{klant naam}}` met een spatie werkt niet. Sleep ze
      uit de lijst, dan staat ze juist.
    - **Bedragen in het briefhoofd verwachten.** Het totaal hoort onderaan; in de kop is `{{totaal_incl}}`
      nog niet berekend op de plaats waar u het zet.
    - **Denken dat het afdrukvoorbeeld bewaart.** Het voorbeeld toont uw tekst, maar pas **Bewaren** zet hem
      op uw offertes.

## Zie ook

- [Offertes](../sales/quotes.md) — waar uw sjabloon terechtkomt
- [Facturen](../sales/invoices.md) — waar uw factuursjabloon terechtkomt
- [Bedrijfsfiche](company-profile.md) — uw naam, adres en logo, die het briefhoofd vult
