# Mailsjablonen

Nimble verstuurt voor u de mail bij een offerte, een factuur en een creditnota, de aanmaningen, de getekende werkbon en de melding van een toegewezen
taak. Hier bepaalt u
van welk adres die mails vertrekken, en per taal het onderwerp en de tekst.

## Het scherm openen

1. Klik onderaan in de zijbalk op **Platformbeheer**.
2. Klik in de groep **Verkoop** op de tegel **Mailsjablonen**.

U hebt er het recht *Documentsjablonen beheren* voor nodig.

![Het scherm Mailsjablonen: bovenaan de keuzelijsten Sjabloon en Afzender met de link Afzenders beheren, daaronder de tabbladen Nederlands en Frans met het onderwerp en de tekst, en rechts de lijst Variabelen.](../images/mailsjablonen-scherm.png)

## Sjabloon en afzender

Bovenaan kiest u het **Sjabloon**:

![De keuzelijst Sjabloon opengeklapt op het scherm Mailsjablonen: Offerte, Herinnering bij een offerte, Offerte ondertekenen (OKSign), Factuur naar de klant, Creditnota naar de klant en Eerste aanmaning; de andere staan eronder, na het schuiven.](../images/mailsjabloon-keuze.png)

| Sjabloon | Waar het vertrekt |
|---|---|
| **Offerte** | Bij **Mailen** op een offerte |
| **Herinnering bij een offerte** | Bij **Meer…** → **Herinnering sturen** op een verstuurde offerte — zie [De offerte opvolgen](../sales/quotes.md#een-opvolgtaak-en-een-herinnering). Zelfde variabelen als de offerte |
| **Offerte ondertekenen (OKSign)** | Bij **Laten ondertekenen** op een offerte: de mail met de persoonlijke link om te tekenen — zie [De offerte laten ondertekenen](../sales/quotes.md#de-offerte-laten-ondertekenen) |
| **Factuur naar de klant** | Bij **Mailen naar de klant** op een factuur: zie [Mailen naar de klant](../sales/invoices.md#mailen-naar-de-klant) |
| **Creditnota naar de klant** | Bij **Mailen naar de klant** op een creditnota |
| **Eerste aanmaning** | Bij **Versturen…** op het scherm Aanmaningen, voor de eerste stap |
| **Tweede aanmaning** | Idem, voor de tweede stap |
| **Laatste aanmaning** | Idem, voor de derde stap |
| **Aanmaning — ingebrekestelling (incasso)** | Idem, voor de aankondiging van de incasso |
| **Getekende werkbon** | Wanneer de ploegbaas de getekende werkbon vanuit de app naar de klant mailt |
| **Bestelbon naar de leverancier** | Bij **Mailen naar de leverancier** op een bestelling — zie [De bestelbon](../purchasing/purchase-orders.md#de-bestelbon-afdrukken-en-mailen) |
| **Leverbon naar de klant** | Bij **Mailen naar de klant** op een leverbon: zie [Afdrukken en mailen](../inventory/delivery-notes.md#afdrukken-en-mailen) |
| **Vorderingsstaat naar de klant** | Bij **Mailen naar de klant** op een vorderingsstaat: zie [Mailen naar de klant](../sales/progress-reports.md#mailen-naar-de-klant) |
| **Prijsaanvraag naar een leverancier** | Bij **Meer…** → **Prijsaanvraag naar een leverancier** op een offerte — zie [Een prijsaanvraag](../sales/quotes.md#een-prijsaanvraag-naar-een-leverancier). Met de functie **Prijsaanvragen** aan: bij **Mailen** naast een deelnemer van een [prijsaanvraag](../purchasing/price-requests.md#de-deelnemers) |
| **Taak toegewezen** | Wanneer iemand een taak toegewezen krijgt — enkel als dat aanstaat op de [Bedrijfsfiche](company-profile.md#mail-bij-het-toewijzen-van-een-taak) |
| **Onderhoud komt eraan (aan de klant)** | Wanneer Nimble een onderhoudsbezoek klaarzet, als u de klant verwittigt: zie [Onderhoud](../work/maintenance.md#de-klant-verwittigen) |
| **Onderhoud gepland (aan de klant)** | Zodra het klaargezette onderhoudsbezoek een dag heeft op het planbord |
| **Serviceverzoek ontvangen (aan de klant)** | Bij een nieuw serviceverzoek, als het vinkje **Ontvangstbevestiging mailen** aanstaat: zie [Serviceverzoeken](../work/service-requests.md#de-klant-verwittigen) |
| **Serviceverzoek ingepland (aan de klant)** | Zodra de werkorder van een serviceverzoek een dag heeft op het planbord, en opnieuw als die dag verschuift |
| **Afspraak bevestigd (aan de klant)** | Binnen het kwartier na het bewaren van een afspraak met **Klant verwittigen per mail**: zie [De klant verwittigen](../crm/agenda.md#de-klant-verwittigen) |
| **Afspraak gewijzigd (aan de klant)** | Wanneer de dag, het uur of de plaats van zo'n afspraak verandert |
| **Afspraak geannuleerd (aan de klant)** | Wanneer u zo'n afspraak annuleert of verwijdert, als de klant ze bevestigd kreeg |
| **Herinnering aan een afspraak (aan de klant)** | De dag vóór zo'n afspraak, op het uur van [Opvolging](../administration/lead-follow-up.md#afspraken-met-klanten) |
| **Werf gepland (aan de klant)** | Bij **Klant verwittigen…** op een project waarvan de klant nog geen startdatum kreeg. Enkel met de functie **Werfstart aan de klant** aan: zie [De werfstart aan de klant](../work/projects.md#de-werfstart-aan-de-klant) |
| **Werf verschoven (aan de klant)** | Idem, wanneer de start verschoof ten opzichte van wat de klant kent |
| **Reclamatie (aan de leverancier)** | Bij **Reclamatie mailen…** op een bestelling met een open reclamatie. Enkel met de functie **Reclamaties** aan: zie [Reclamaties](../purchasing/purchase-orders.md#reclamaties) |
| **Opleverdocument (aan de klant)** | Bij **Doorsturen per mail** in het afdrukvoorbeeld van het opleverdocument: zie [Opleverdocument](../work/projects.md#opleverdocument) |

Elke stap van de aanmaningen heeft een eigen sjabloon: een eerste aanmaning schrijft u anders dan een
ingebrekestelling.

Daarnaast kiest u de **Afzender** uit uw [mailafzenders](mail-senders.md). Laat u het veld leeg, dan staat er
*Standaard:* met het adres dat dan geldt: uw standaardafzender, of de naam van uw bedrijf met
*noreply@adm-concept.be* als u er geen hebt. Zo vertrekt de mail ook.
Met **Afzenders beheren** opent u de lijst van afzenders.

Staat de gekozen afzender in de Prullenbak, dan meldt het scherm dat de mail van de standaard vertrekt. Kies
dan een andere afzender, of zet de afzender terug uit de Prullenbak.

## Onderwerp en tekst per taal

Onder de keuzelijsten staan twee tabbladen: **Nederlands** en **Frans**. Elk tabblad heeft een vak
**Onderwerp** en een vak **Tekst**. De taal van de klant bepaalt welke versie vertrekt.

!!! info "Een leeg vak betekent: de standaardtekst"
    Laat een vak leeg om de standaardtekst van Nimble te versturen. In een leeg onderwerp ziet u die
    standaard in het grijs staan. Dat geldt per taal en per vak: past u enkel het Nederlandse onderwerp
    aan, dan vertrekt de Franse mail nog volledig met de standaardtekst.

Wilt u de tekst aanpassen, klik dan op **Standaardtekst invullen**. De tekst van Nimble komt dan in het vak,
en u werkt verder vanaf die tekst. Was ook het onderwerp leeg, dan krijgt dat het standaardonderwerp. Staat er
al tekst in het vak, dan verandert de knop niets — uw werk blijft staan.

De tekst bewerkt u met opmaak, zoals in een tekstverwerker.

## Variabelen

Rechts staat de lijst **Variabelen**. Sleep er een in het onderwerp of de tekst; in de mail komt de echte
waarde te staan. Klikt u op een variabele, dan kopieert u ze; plak ze daarna waar u wilt. De lijst toont
enkel de variabelen die in het gekozen sjabloon werken.

| Variabele | Wat er in de mail komt | Sjablonen |
|---|---|---|
| `{{klant}}` | Naam van de klant | Offerte, offerte ondertekenen, factuur, creditnota, aanmaningen, getekende werkbon, onderhoud, serviceverzoeken, afspraken, opleverdocument |
| `{{nummer}}` | Nummer van de offerte, factuur, creditnota of bestelling. Bij een prijsaanvraag op een offerte: het nummer van uw offerte, uw referentie. Met de functie **Prijsaanvragen** aan: het nummer van de prijsaanvraag | Offerte, offerte ondertekenen, factuur, creditnota, aanmaningen, bestelbon, prijsaanvraag, reclamatie |
| `{{datum}}` | Datum van het document | Offerte, offerte ondertekenen, factuur, creditnota, aanmaningen, getekende werkbon, bestelbon, prijsaanvraag |
| `{{geldig_tot}}` | Geldig tot | Offerte, offerte ondertekenen |
| `{{bedrag}}` | Bedrag. Bij een creditnota zonder minteken | Offerte, offerte ondertekenen, factuur, creditnota, aanmaningen |
| `{{vervaldag}}` | Vervaldag | Factuur, aanmaningen |
| `{{dagen_te_laat}}` | Dagen te laat | Aanmaningen |
| `{{werkorder}}` | Werkorder | Getekende werkbon |
| `{{project}}` | Project | Getekende werkbon, bestelbon, prijsaanvraag, onderhoud, opleverdocument |
| `{{getekend_door}}` | Wie tekende | Getekende werkbon |
| `{{afzender}}` | De volledige naam van wie verstuurt, zoals bij **Gebruikers**. Niet de aanmeldnaam; zonder naam blijft de regel leeg | Offerte, offerte ondertekenen, factuur, creditnota, aanmaningen, getekende werkbon, bestelbon, prijsaanvraag, opleverdocument, reclamatie |
| `{{bedrijf}}` | Uw bedrijfsnaam | Alle |
| `{{online_link}}` | Een link naar de online offerte | Offerte |
| `{{ontvanger}}` | Wie de taak krijgt | Taak toegewezen |
| `{{taak}}` | Het onderwerp van de taak | Taak toegewezen |
| `{{taak_omschrijving}}` | De omschrijving van de taak | Taak toegewezen |
| `{{taak_begin}}` | De begindatum van de taak | Taak toegewezen |
| `{{taak_vervaldag}}` | De vervaldag van de taak | Taak toegewezen |
| `{{taak_bij}}` | Waar de taak bij hoort (project, relatie, lead) | Taak toegewezen |
| `{{toegewezen_door}}` | Wie de taak toewees, of Nimble bij een automatische taak | Taak toegewezen |
| `{{taak_link}}` | Een link naar de takenlijst in Nimble | Taak toegewezen |
| `{{ondertekenaar}}` | Naam van wie de offerte tekent | Offerte ondertekenen |
| `{{teken_link}}` | De persoonlijke link om de offerte te ondertekenen | Offerte ondertekenen |
| `{{leverancier}}` | Naam van de leverancier | Bestelbon, prijsaanvraag, reclamatie |
| `{{leverdatum}}` | De gewenste leverdatum van de bestelling, of *in overleg* | Bestelbon |
| `{{mededeling}}` | De gestructureerde mededeling voor de betaling, of het factuurnummer als er geen is | Factuur |
| `{{betaald}}` | Wat er al op de factuur betaald is | Factuur |
| `{{openstaand}}` | Wat er op de factuur nog te betalen is | Factuur |
| `{{betaalzin}}` | De zin die om betaling vraagt: het hele bedrag, enkel het restbedrag, of dat de factuur betaald is | Factuur |
| `{{bij_factuur}}` | De factuur die de creditnota rechtzet: haar nummer, of het nummer en de datum van een factuur buiten Nimble | Creditnota |
| `{{antwoord_voor}}` | Tegen wanneer u het antwoord op de prijsaanvraag wilt | Prijsaanvraag |
| `{{bezoek}}` | De omschrijving van het onderhoudsbezoek | Onderhoud |
| `{{voorzien}}` | De dag waarop het bezoek voorzien is (nog niet ingepland) | Onderhoud komt eraan |
| `{{afspraak_link}}` | Een link naar uw boekingspagina, als u online afspraken gebruikt (anders leeg) | Onderhoud komt eraan |
| `{{geplande_dag}}` | De dag waarop het bezoek ingepland is op het planbord | Onderhoud gepland, serviceverzoek ingepland |
| `{{verzoek_nummer}}` | Het nummer van het serviceverzoek | Serviceverzoeken |
| `{{verzoek}}` | Wat de klant meldde: de eerste regel van de omschrijving | Serviceverzoeken |
| `{{toestel}}` | De installatie van het verzoek, met merk, model en serienummer (leeg zonder installatie) | Serviceverzoeken |
| `{{afspraak}}` | De titel van de afspraak | Afspraken |
| `{{wanneer}}` | De dag en het uur van de afspraak, voluit | Afspraken |
| `{{plaats}}` | De plaats van de afspraak, of *nog af te spreken* als ze leeg is | Afspraken |
| `{{opgeleverd_op}}` | De dag van de oplevering | Opleverdocument |
| `{{start}}` | De startdag van de werf, voluit (*dinsdag 8 december 2026*) | Werf gepland, werf verschoven |
| `{{vorige_start}}` | De startdag die de klant eerder kreeg | Werf verschoven |
| `{{werfadres}}` | Het adres van de werf, of *uw werf* zonder adres | Werf gepland, werf verschoven |
| `{{referentie}}` | Het ordernummer van de leverancier, uit zijn bevestiging (leeg als het niet op de bestelling staat) | Reclamatie |
| `{{regels}}` | De tabel met de regels die niet of niet goed aankwamen: artikel, besteld, goed ontvangen, geleverd op, probleem en opmerking | Reclamatie |

### De link naar de online offerte

Met `{{online_link}}` in de tekst krijgt de klant een link *Bekijk en beantwoord de offerte online*. Daar kan
hij de offerte bekijken en aanvaarden of weigeren — zie [De offerte online voorleggen](../sales/quotes.md#de-offerte-online-voorleggen).

Staat de offerte nog niet online wanneer u ze mailt, dan zet Nimble ze online op het moment dat u op
**Versturen** klikt — en enkel als de link dan nog in de mail staat. Annuleert u het venster, dan blijft de
offerte zoals ze was.

In het onderwerp blijft `{{online_link}}` leeg: een link hoort in de tekst.

### Een naam die niet bestaat

Staat er een naam tussen accolades die dit sjabloon niet kent, dan toont het scherm boven de tabbladen
*Deze namen kent dit sjabloon niet; ze blijven leeg in de mail:* met die namen. Die melding verschijnt
wanneer u bewaart, het voorbeeld opent of het scherm opnieuw opent — niet terwijl u typt.

## De knoppen

| Knop | Wat hij doet |
|---|---|
| **Bewaren** | Bewaart de afzender en beide talen van het gekozen sjabloon |
| **Voorbeeld** | Toont de mail in beide talen met verzonnen gegevens — zie hieronder |
| **Annuleren** | Terug naar Platformbeheer |
| **Standaard herstellen** | Verwijdert uw eigen versie van dit sjabloon, na bevestiging. De standaardtekst van Nimble en de standaardafzender gelden daarna weer. Enkel zichtbaar wanneer er een eigen versie bewaard is |

Kiest u een ander sjabloon terwijl er nog onbewaarde wijzigingen zijn, dan vraagt het scherm eerst of u die
wilt laten vallen.

### Uw werk nakijken

**Voorbeeld** toont de mail in het Nederlands en in het Frans, telkens met **Van** en **Onderwerp** erbij,
zoals ze zou vertrekken met wat er nú in de vakken staat — ook als u nog niet bewaard hebt. De gegevens zijn
verzonnen, zodat u ziet welke tekst uit een variabele komt.

![Het venster Voorbeeld voor het sjabloon Offerte: bovenaan, onder Nederlands, de mail met Van, Onderwerp en de tekst met een tabel van offertenummer, datum, geldig tot en bedrag; daaronder, onder Frans, dezelfde mail in het Frans. Alle gegevens zijn verzonnen.](../images/mailsjabloon-voorbeeld.png)

## Bij het versturen

Een sjabloon is het vertrekpunt. In het venster waarmee u een offerte of een aanmaning verstuurt, ziet u de
mail zoals ze vertrekt, met de echte gegevens. Met **Tekst aanpassen** past u ze voor die ene mail nog aan —
het sjabloon zelf verandert daar niet door. Zie [De offerte mailen](../sales/quotes.md#de-offerte-mailen) en
[Aanmaningen](../sales/reminders.md#versturen).

De getekende werkbon vertrekt vanuit de app, zonder venster: daar geldt het sjabloon zoals het is. Ook de melding van een
toegewezen taak vertrekt zonder venster, in de taal van wie de taak krijgt — niet die van een klant.

## Veelgemaakte fouten

!!! warning
    - **Een variabele overtypen in plaats van slepen.** `{{dagen te laat}}` met spaties werkt niet. Sleep
      ze uit de lijst, dan staat ze juist.
    - **Een afzender kiezen waarvan het domein nog niet geverifieerd is.** De mail kan dan
      geweigerd worden. Op het scherm [Mailafzenders](mail-senders.md) ziet u welke adressen in orde zijn.
    - **Denken dat het voorbeeld bewaart.** Pas **Bewaren** zet uw tekst op de mails die vertrekken.
    - **Vergeten dat er twee talen zijn.** Past u enkel het Nederlands aan, dan krijgt een Franstalige
      klant nog de standaardtekst. Kijk ook het tabblad **Frans** na.

## Zie ook

- [Mailafzenders](mail-senders.md) — de adressen waarvan uw mails vertrekken
- [Offertes](../sales/quotes.md) — de offerte mailen en online voorleggen
- [Aanmaningen](../sales/reminders.md) — de vier stappen van een aanmaning
- [Werkbonnen](../work/work-sheets.md) — de handtekening van de klant
- [Documentsjablonen](document-templates.md) — het briefhoofd en de voorwaarden op de offerte zelf
