# Portaal voor uw klanten

In het **portaal voor uw klanten** volgt een klant zijn eigen projecten op: hoe ver ze staan, wie zijn contactpersoon is,
de documenten die u met hem deelt, en zijn facturen met wat er nog te betalen is. U geeft toegang per klant, op de
relatiefiche. Uw klant meldt zich aan met zijn eigen e-mailadres en wachtwoord en ziet nooit iets van de rest van Nimble.

!!! info "Niet te verwarren met het Klantenportaal in de zijbalk"
    Het [Klantenportaal](../getting-started/customer-portal.md) onderaan de zijbalk is uw eigen omgeving bij ADM-Concept.
    Deze pagina gaat over het portaal dat u aan uw klanten geeft.

## Toegang geven

1. Open de [relatiefiche](../relations.md) van de klant.
2. Klik op het tabblad **Portaal**. Het staat enkel op de fiche van een klant.
3. Klik op **Uitnodigen**.
4. Kies bij **Wie** de klant zelf of een van zijn contactpersonen.
5. Klik op **Uitnodiging versturen**.

De persoon krijgt een mail met een link. Die link is **7 dagen** geldig.

![Het tabblad Portaal op de fiche van De Wilde Interieur BV: Sofie De Wilde heeft toegang en staat op actief, met de knoppen Toegang intrekken en Uitnodigen.](../images/relatie-portaal.png)

In de lijst **Wie** staan enkel de klant en zijn contactpersonen met een e-mailadres die nog geen toegang hebben. Staat de
persoon er niet bij, voeg hem dan eerst toe op het tabblad **Contactpersonen**, met zijn e-mailadres.

Uitnodigen kan wie relaties mag bewerken.

### Wie toegang heeft

Onder de uitleg staat elke persoon met toegang, met zijn e-mailadres en zijn stand:

| Stand | Wat het betekent |
|---|---|
| **uitgenodigd, nog geen wachtwoord gekozen** | De uitnodiging is vertrokken, maar de persoon heeft de link nog niet gebruikt |
| **wachtwoord gekozen, tweestapsverificatie nog niet ingesteld** | De persoon heeft een wachtwoord, maar kan het portaal nog niet in |
| **actief** | De persoon kan het portaal gebruiken |
| **account uitgeschakeld** | Het account van de persoon staat uit |

- **Opnieuw uitnodigen** stuurt een nieuwe link. De knop staat er zolang de persoon nog geen wachtwoord koos, bijvoorbeeld
  als de eerste link verlopen is.
- **Toegang intrekken** neemt de toegang tot deze klant weg, na een bevestiging. Is de persoon op dat moment aangemeld,
  dan stopt zijn sessie binnen enkele minuten.

Vertrekt een contactpersoon en haalt u hem bij de klant weg of archiveert u zijn fiche, dan vraagt Nimble of zijn toegang ook
ingetrokken moet worden. Met **Toegang laten** blijft ze bestaan.

Heeft een persoon al toegang voor een andere klant, dan krijgt hij geen nieuw account: hij ziet de projecten van deze klant
er gewoon bij.

## Wat uw klant doet

1. Hij klikt op de link in de uitnodiging en kiest een **wachtwoord**: minstens 8 tekens, met een cijfer, een hoofdletter en
   een kleine letter.
2. Hij meldt zich aan met zijn e-mailadres en dat wachtwoord.
3. Hij stelt [tweestapsverificatie](../getting-started/tweestapsverificatie.md) in met een authenticator-app op zijn telefoon (Google Authenticator, Microsoft
   Authenticator, Authy). Dat is verplicht: zonder kan hij het portaal niet in.

Daarna vraagt het portaal bij elke aanmelding de code uit die app. Bovenaan kiest hij **NL** of **FR**.

## Wat uw klant ziet

Bovenaan het portaal staan het logo en de naam van uw bedrijf, zoals op de [bedrijfsfiche](../settings/company-profile.md).
Eronder het menu met **Mijn projecten** en **Mijn facturen**, en **Mijn meldingen** als uw bedrijf het
[melden van storingen](#storing-melden) aanzette.

### Mijn projecten

Elk project van de klant, het nieuwste eerst, met zijn nummer, zijn naam en een van drie standen:

- **In voorbereiding**: de startdatum is nog niet bereikt.
- **In uitvoering**: de startdatum is voorbij.
- **Opgeleverd**: het project heeft een opleverdatum of is afgerond.

Daaronder de periode, bijvoorbeeld *Van 25/08/2026 tot 18/09/2026*. Een gearchiveerd project staat er niet bij. Staat het
melden van storingen aan, dan staat rechtsboven de knop **Storing melden**.

![Mijn projecten in het portaal van Sofie De Wilde: het project Ventilatie kantoorverdieping, P2026-004, met de stand Opgeleverd, en rechtsboven de knop Storing melden.](../images/portaal-projecten.png)

### Een project

Een klik op een project toont deze blokken. **Planning** en **Installaties en onderhoud** staan er enkel als ze iets te tonen
hebben:

- **Gegevens**: het werfadres, de start, het einde en de datum van oplevering.
- **Contact**: de verantwoordelijke van het project als **Uw contactpersoon**, en de naam, het adres, het telefoonnummer en
  het e-mailadres van uw bedrijf.
- **Planning**: enkel als op de [bedrijfsfiche](../settings/company-profile.md#planning-tonen-in-het-klantenportaal)
  **Bouwheren zien in het klantenportaal wanneer er aan hun project gewerkt wordt** aan staat. Per gepland blok de dag
  waarop het begint en hoeveel werkdagen het duurt, bijvoorbeeld *do 26/11/2026 2,5 werkdagen*. Wat al voorbij is en wat
  nog geen dag heeft, staat er niet. Werken twee ploegen op dezelfde dag even lang, dan staat die dag er één keer.
  Daaronder staat **Mijlpalen**: de naam en de datum van elke [mijlpaal](../work/projects.md#mijlpalen) die nog komt, vandaag
  inbegrepen. De opmerking bij een mijlpaal ziet de klant nooit.
- **Installaties en onderhoud**: enkel als het project [installaties](../work/installations.md) of een
  [onderhoudscontract](../work/maintenance.md) heeft. Per installatie wanneer ze het laatst nagekeken werd, met het **Verslag** van dat
  bezoek. Staat het melden van storingen aan, dan staat bij elke installatie in gebruik **Storing melden**. Daaronder het contract en
  de onderhoudsbezoeken.
- **Documenten**: de documenten die u met hem deelt, met de datum. Een klik opent een foto of pdf in de browser; een ander
  bestand wordt gedownload.

![Het project Ventilatie kantoorverdieping in het portaal, met de blokken Gegevens en Contact (met Uw contactpersoon Pieter Janssens), het blok Installaties en onderhoud met de ventilatie-unit en de link Storing melden, en het blok Documenten met één gedeelde werffoto.](../images/portaal-project.png)

### Mijn facturen

Bovenaan staat **Nog te betalen**: het totaal van de open en vervallen facturen, met wat daarvan vervallen is. Daaronder
elke factuur met haar nummer, het project, de datum, de vervaldag, het bedrag en de stand:

- **Open** of **Vervallen**, met wat er nog te betalen is;
- **Betaald**;
- **Creditnota**: ze staat erbij, maar telt niet mee in wat hij nog moet betalen;
- **Bedrag niet gekend**: er staat geen bedrag op de factuur.

Met **PDF** opent hij de factuur zoals u ze verstuurt. Staat er nog iets open, dan vraagt de betaal-QR op de pdf precies dat
bedrag. Enkel uitgereikte facturen staan erbij: geen klad en geen geannuleerde factuur.

![Mijn facturen in het portaal: bovenaan Nog te betalen, € 2.474,55; daaronder factuur F-2026-0001 met de stand Vervallen en de link PDF.](../images/portaal-facturen.png)

### Storing melden

Staat **Klanten kunnen een storing melden in het portaal** aan op
[Opvolging](../administration/lead-follow-up.md#serviceverzoeken), dan meldt uw
klant zelf een storing. Hij klikt op **Storing melden** bij een installatie op de projectpagina, of rechtsboven op **Mijn projecten** of
**Mijn meldingen**.

![Het formulier Storing melden in het portaal: de installatie Renson Endura Delta 450 is al gekozen, daaronder Wat is er? met een beschrijving, het vinkje Dringend, het vak voor foto's, het telefoonnummer om terug te bellen en de knoppen Versturen en Mijn meldingen.](../images/portaal-storing-melden.png)

| Veld | Wat het is |
|---|---|
| **Voor** | Enkel als hij toegang heeft voor meer dan één klant: voor wie hij meldt |
| **Installatie** | Een installatie van hem die in gebruik is, of **Weet ik niet / geen installatie**. Vanaf een installatie staat het al ingevuld |
| **Wat is er?** | Verplicht: wat er is |
| **Dringend** | Bijvoorbeeld geen verwarming of een waterlek |
| **Foto's** | Hoogstens 5 foto's van elk hoogstens 10 MB |
| **Telefoon om u terug te bellen** | Ingevuld met het nummer dat u van hem kent. Hij mag het aanpassen |

Na **Versturen** ziet hij het nummer van zijn melding, bijvoorbeeld *SV-2026-0005*. Bij u komt een
[serviceverzoek](../work/service-requests.md#een-melding-uit-het-portaal) binnen. Staat het verwittigen van de klant aan, dan krijgt
hij ook de ontvangstbevestiging per mail.

### Mijn meldingen

Elk serviceverzoek van de klant, ook wat u voor hem noteerde, met het nummer, de dag van de melding, de installatie, wat er is en
de status in zijn woorden:

- **Ontvangen**: het verzoek kwam binnen.
- **In behandeling**: iemand nam het op, of er is een werkorder zonder dag.
- **Ingepland op** een dag: de werkorder staat op het planbord.
- **Afgewerkt**: het werk is gedaan.
- **Afgesloten**, met de reden: u sloot het af zonder bezoek, bijvoorbeeld *Afgesloten: telefonisch opgelost*.

Wie het behandelt, de werkorder en de ploeg ziet hij niet. Een melding via de
[QR-sticker](../work/service-requests.md#een-melding-via-de-qr-sticker) verschijnt hier pas wanneer iemand bij u ze opnam of er een
werkorder van maakte: wie de sticker scant, is niet aangemeld.

![Mijn meldingen in het portaal: melding SV-2026-0005 voor de Renson Endura Delta 450, Ventilatie maakt een luid zoemend geluid, met de status Ingepland op een dag, en rechtsboven de knop Storing melden.](../images/portaal-meldingen.png)

## Documenten delen

Uw klant ziet enkel de documenten die u met hem deelt. Nooit standaard alles: interne nota's, aankoopfacturen en prijzen van
leveranciers horen er niet bij.

- **Per document**: op het tabblad [Documenten](../work/projects.md#tabblad-documenten) van het project vinkt u in de kolom
  **Portaal** aan wat de klant mag zien. Afvinken haalt het document meteen weer uit zijn portaal.
- **Per map**: op [Standaardmappen](../administration/default-folders.md) zet u bij een map het vinkje **Nieuwe documenten
  standaard zichtbaar in het portaal**. Een document dat daarna in die map van een project komt, staat meteen aangevinkt.
  Dat geldt ook voor een werffoto die een monteur met de [mobiele app](../app/project.md) in die map zet. Per document kunt u
  het nog omzetten.

Het [actielogboek](../administration/audit-log.md) houdt bij wie een document zichtbaar maakte of weer verborg.

## Wat uw klant nooit ziet

Interne notities en taken, het logboek, aankoopfacturen en leveranciers, marges, nacalculatie en budget, werkbonnen, uren
per monteur en de namen van monteurs, de omschrijving en de ploeg van een planning, de opmerking bij een mijlpaal, kortingen
en prijsafspraken, en wie zijn melding behandelt. Ook de projecten van een andere klant ziet hij niet,
ook niet als hij het adres van zo'n pagina zou kennen.

## Veelgemaakte fouten

!!! warning
    - **De persoon staat niet in de lijst Wie.** Hij heeft geen e-mailadres, of hij heeft al toegang. Vul het e-mailadres in
      op het tabblad **Contactpersonen**.
    - **De uitnodiging is verlopen.** Klik op **Opnieuw uitnodigen**: de klant krijgt een nieuwe link, weer 7 dagen geldig.
    - **De klant geraakt niet binnen na zijn wachtwoord.** Hij moet eerst tweestapsverificatie instellen. Zolang dat niet
      gebeurd is, staat bij hem *wachtwoord gekozen, tweestapsverificatie nog niet ingesteld*.
    - **Een document staat niet in zijn portaal.** Het vinkje in de kolom **Portaal** staat niet aan. Het vinkje op
      Standaardmappen geldt enkel voor mappen die een project daarna krijgt, en voor documenten die daarna in zo'n map
      komen.
    - **De klant ziet geen planning.** Op de bedrijfsfiche staat **Bouwheren zien in het klantenportaal wanneer er aan
      hun project gewerkt wordt** uit, of het project heeft geen geplande dag die nog komt of loopt.
    - **De klant ziet geen knop Storing melden.** Het melden staat uit op Opvolging. Staat het aan maar ontbreekt de link bij één installatie, dan is die installatie niet in gebruik.
    - **De klant kan geen melding meer versturen.** Hij meldde de voorbije 24 uur al 10 storingen. Het portaal vraagt hem dan
      te bellen.
    - **Een e-mailadres van een collega gebruiken.** Op een adres waarop al een gebruiker van Nimble staat, kunt u geen
      toegang tot het portaal geven. Kies een ander adres.

## Zie ook

- [Relaties](../relations.md): de relatiefiche en het tabblad Contactpersonen
- [Projecten](../work/projects.md#tabblad-documenten): het tabblad Documenten
- [Standaardmappen](../administration/default-folders.md)
- [Facturen](../sales/invoices.md#de-betaal-qr): de betaal-QR
- [Serviceverzoeken](../work/service-requests.md#een-melding-uit-het-portaal): een melding uit het portaal
