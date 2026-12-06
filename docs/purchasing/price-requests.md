# Prijsaanvragen

Met een **prijsaanvraag** vraagt u dezelfde posten aan meerdere leveranciers of onderaannemers, legt u per partij haar antwoord vast,
zet u de antwoorden naast elkaar en kiest u. Daarna neemt u de prijzen over in uw offerte of maakt u meteen een bestelling.

!!! info "Een functie"
    Prijsaanvragen is een [functie](../administration/features.md): uw beheerder zet ze aan op **Platformbeheer → Functies**. Staat ze
    uit, dan staat **Prijsaanvragen** niet in de zijbalk en maakt u op een offerte een eenvoudige
    [prijsaanvraag naar één leverancier](../sales/quotes.md#een-prijsaanvraag-naar-een-leverancier).

## Het scherm openen

Klik in de zijbalk op **Inkoop → Prijsaanvragen**. U hebt het recht nodig om offertes of de inkoop te bekijken. De bedragen ziet u met
het recht **Marges en kostprijzen bekijken**.

![De lijst Prijsaanvragen met twee aanvragen. PA-2026-0002 staat op Lopend: Sanitair badkamer eerste verdieping, op project P2026-001, 1 van 2 beantwoord. PA-2026-0001 staat op Gekozen: Ketel, pompen en thermostaat, op offerte OFF-2026-0011, 2 van 3 beantwoord.](../images/prijsaanvragen.png)

## De lijst

Per aanvraag staan het **Nummer**, de **Stand**, de **Omschrijving**, de **Offerte** of het **Project** waar ze bij hoort, **Antwoord
vóór**, hoeveel deelnemers antwoordden (**Antwoorden**) en of er een antwoord **Te laat** is.

Bovenaan staan de aanvragen in klad en de lopende, met de vroegste antwoorddatum eerst. Daaronder de gekozen. Geannuleerde aanvragen
ziet u met het vinkje **Ook geannuleerde**.

## Een prijsaanvraag maken

### Op een offerte

1. Open de offerte en bewaar ze: de aanvraag komt uit de bewaarde offerte. U hebt het recht nodig om de offerte te bewerken.
2. Kies onder **Meer…** de handeling **Prijsaanvraag…**.
3. Vul in **Wat vraagt u?**, **Antwoord graag vóór** en eventueel al een eerste leverancier of onderaannemer.
4. Kies bij **Welke blokken gaan mee?** de blokken van de offerte. Hun regels worden de posten, zonder prijs.
5. Klik **Prijsaanvraag maken**. De fiche van de aanvraag opent, in klad.

### Op een project

Na de aanvaarding moet het werk nog besteld worden, en de prijs in de offerte was een raming. Klik op het tabblad **Materiaal** van
het [project](../work/projects.md) op **Prijsaanvraag**. U ziet de knop als u het project en de inkoop mag bewerken.

- Kies bij **Uit een aanvaarde offerte** een offerte van het project en de blokken die meegaan. Elke offerte staat er met haar
  nummer, datum en totaal.
- Of laat het veld leeg en voeg de posten daarna zelf toe op de fiche.

Klik **Prijsaanvraag maken**. De aanvraag hangt aan het project.

## De fiche

Bovenaan staan het nummer, de omschrijving, de stand en hoeveel deelnemers al antwoordden. Is er gekozen, dan staat erbij wie en
door wie.

Op het tabblad **Algemeen**:

- **Omschrijving** en **Antwoord vóór**.
- De **Offerte** of het **Project**, en de **Bestellingen** die uit de aanvraag kwamen.
- **Interne notitie**: gaat niet naar de leveranciers.

![De fiche van PA-2026-0001 op Gekozen, met bovenaan dat Sanitair Depot België BV gekozen is en door wie. Onder Deelnemers drie leveranciers met hun stand, de verzending en hun antwoord. Onder Vergelijking per post de eenheidsprijs van Thermotech Groothandel NV, bij Sanitair Depot in totaal, en onderaan de totalen, met het laagste totaal met bijkomende kosten in het groen. Onderaan de knoppen Overnemen in de offerte, Bestelling maken, Keuze intrekken en Verwijderen.](../images/prijsaanvraag-fiche.png)

### De posten

De posten zijn wat elke deelnemer krijgt: omschrijving, aantal en eenheid, zonder prijs. In klad voegt u een post toe of haalt u er een
weg. Vanaf de eerste verzending liggen de posten vast: wie andere posten wil, maakt een nieuwe aanvraag.

### De deelnemers

Kies een leverancier of onderaannemer en klik **Toevoegen**. Elke deelnemer heeft een stand: **Te versturen**, **Verstuurd**,
**Beantwoord** of **Afgezegd**.

- **Mailen** stuurt de aanvraag naar die deelnemer, met het sjabloon **Prijsaanvraag naar een leverancier** van uw
  [mailsjablonen](../settings/mail-templates.md). De mail staat daarna onder **Mails** van de aanvraag.
- **Als verstuurd markeren** gebruikt u als de partij de vraag langs een andere weg kreeg, bijvoorbeeld telefonisch.
- **Zegt af**: de partij doet geen prijs.
- Een deelnemer die nog niets kreeg, haalt u weer weg.

Is **Antwoord vóór** voorbij en antwoordde een verstuurde deelnemer nog niet, dan staat hij op **Te laat**.

## Een antwoord vastleggen

Klik bij de deelnemer op **Antwoord vastleggen** (of **Antwoord aanpassen**).

- Vul bij elke post een **Eenheidsprijs** in: dan rekent Nimble het **Totaal excl. btw** zelf. Of vul enkel het totaal in.
- **Bijkomende kosten**, **Levertermijn**, **Geldig tot** en een **Opmerking** zijn niet verplicht.
- Mag uw bedrijf de AI gebruiken, dan sleept u de offerte van de partij (pdf of foto) in het venster. Nimble vult het totaal in, en de
  prijzen per post als zijn offerte regel voor regel aansluit op de posten. Kijk ze na en klik **Bewaren**. Het bestand komt bij de
  **Bijlagen** van de aanvraag.

![Het venster Antwoord van Sanitair Depot België BV: per post het aantal, de eenheid, een eenheidsprijs en een opmerking. Daaronder het Totaal excl. btw, berekend uit de prijzen per post, en de velden Bijkomende kosten, Levertermijn, Geldig tot en Opmerking.](../images/prijsaanvraag-antwoord.png)

## Vergelijken en kiezen

De **Vergelijking** zet de antwoorden naast elkaar: per post de eenheidsprijs van elke deelnemer, en onderaan het totaal, de
bijkomende kosten, het totaal met bijkomende kosten, de levertermijn en de geldigheid. De laagste prijs per post en het laagste
totaal met bijkomende kosten staan in het groen. Gaf een partij enkel een totaal, dan staat bij de posten **in totaal**.

Klik boven een deelnemer met een antwoord op **Kiezen**. Daarna liggen de deelnemers en hun antwoorden vast. Kiest u later een andere
deelnemer met **Kiezen** boven zijn kolom, dan vervangt die de keuze. **Keuze intrekken** maakt de aanvraag weer lopend.

## Overnemen in de offerte

Op een gekozen aanvraag die van een offerte komt, zet **Overnemen in de offerte** de prijzen van de gekozen partij als kostprijs op de
offerteregels. U hebt het recht **Marges en kostprijzen bekijken** nodig.

1. De offerte opent, in haar nieuwste versie, met het venster om de prijzen over te nemen.
2. Per post staat de **Regel in de offerte** waar hij bij hoort, met de huidige en de nieuwe kostprijs. Vond Nimble de regel niet,
   kies hem dan zelf. Wijzigde het aantal in de offerte, dan staat dat erbij: kijk na of de prijs nog geldt.
3. Een regel zonder verkoopprijs krijgt er een met de **Marge** die u invult. Nimble stelt **Marge groen vanaf (%)** van uw
   [bedrijfsfiche](../settings/company-profile.md) voor. De marge is die op de verkoopprijs, zoals bij **Marges tonen**.
4. Gaf de partij enkel een totaal, of rekent ze bijkomende kosten, dan is een deel verdeeld naar de verkoopwaarde van de regels. Dat is
   een schatting en staat zo aangeduid.
5. Klik **Overnemen** en bewaar de offerte.

Is de offerte al verstuurd en veranderden enkel kostprijzen, dan bewaart Nimble ze zonder te vragen naar een nieuwe versie: de klant ziet
geen kostprijzen. Een aanvaarde of afgesloten offerte verandert niet meer; bestel dan bij de gekozen partij.

![Het venster om de prijzen van Sanitair Depot België BV over te nemen uit PA-2026-0001. Bovenaan de melding dat een deel van de prijzen verdeeld is, omdat de partij enkel een totaal gaf. Per post de regel in de offerte, de huidige en de nieuwe kostprijs met de vermelding verdeeld, en de verkoopprijs.](../images/prijsaanvraag-overnemen.png)

## Een bestelling maken

Op een gekozen aanvraag maakt **Bestelling maken** een bestelling bij de gekozen partij.

1. Elke aangevinkte post wordt een bestelregel met de geantwoorde prijs. Gaf de partij enkel een totaal, dan is de prijs per post
   verdeeld: kijk ze na in de bestelling. Bijkomende kosten staan niet op de regels; voeg ze toe als de leverancier ze aanrekent.
2. Een bestelregel vraagt een artikel. Heeft een post er geen, kies dan een artikel, of klik **Nieuw artikel**: met de code, de naam,
   de familie, de eenheid en eventueel **Dienst** maakt u het meteen aan. Het artikel krijgt geen aankoopprijs: een prijs uit één
   aanvraag is geen catalogusprijs. Daarvoor hebt u het recht nodig om artikelen te bewerken.
3. Klik **Naar de bestelling**. Een nieuwe [bestelling](purchase-orders.md) opent, ingevuld. Vul het **Nummer** in en klik **Bewaren**.

De prijs op de artikelfiche verandert niet. De bestelling staat daarna bij **Bestellingen** op de aanvraag.

![Het venster Bestellen bij Sanitair Depot België BV met de melding dat de prijs per post verdeeld is. Drie aangevinkte posten met hun aantal, de verdeelde eenheidsprijs en het artikel. Onderaan Naar de bestelling en Annuleren.](../images/prijsaanvraag-bestellen.png)

## Opvolging

Antwoordt een verstuurde deelnemer niet vóór **Antwoord vóór**, dan maakt de ochtendronde de volgende dag één taak voor wie de aanvraag
verstuurde. De taak vinkt vanzelf af bij het antwoord of de afzegging van die partij, bij een keuze en bij annuleren. Nimble mailt de
leverancier zelf niet.

Uw beheerder zet die taken aan of uit met **Prijsaanvragen zonder antwoord opvolgen** op
[Platformbeheer → Opvolging](../administration/lead-follow-up.md). Standaard staat het aan.

## Annuleren, heropenen en verwijderen

- **Aanvraag annuleren**: een lopende aanvraag die niet meer nodig is. Er gaat niets naar de deelnemers. **Heropenen** maakt ze weer
  lopend. Een gekozen aanvraag annuleert u pas na **Keuze intrekken**.
- **Verwijderen** zet de aanvraag in de [prullenbak](../administration/recycle-bin.md). Een klad verwijdert u in plaats van te
  annuleren. Kwam er een bestelling uit de aanvraag, dan verwijdert u eerst de bestelling.

## Het journaal

Onder **Journaal** staan de **Taken**, **Notities**, **Bijlagen** en **Mails** van de aanvraag, en het **Logboek**: wie de aanvraag
wijzigde, en per leverancier wanneer ze verstuurd en beantwoord werd, met het totaal.

Op een offerte en een project toont het tabblad **Prijsaanvragen** onder **Journaal** hun aanvragen.

## Veelgemaakte fouten

!!! warning
    - **Een post aanpassen na de verzending.** Dat kan niet: de deelnemers kregen al deze posten. Maak een nieuwe aanvraag.
    - **Geen bedragen zien.** Daarvoor is het recht Marges en kostprijzen bekijken nodig.
    - **Een klad annuleren.** Er vertrok nog niets: verwijder de klad.
    - **Overnemen in een aanvaarde offerte.** De kostprijzen van een aanvaarde offerte liggen vast. Maak een bestelling bij de gekozen
      partij.

!!! info "Rechten per handeling"
    Met de functie **Rechten per handeling** aan vraagt versturen het recht **Documenten versturen** en goedkeuren het recht **Goedkeuren
    en definitief maken**, bovenop het bewerkrecht. Zonder dat recht ziet u de knop niet. Zie
    [Versturen en goedkeuren](../administration/roles.md#versturen-en-goedkeuren).

## Zie ook

- [Offertes](../sales/quotes.md)
- [Projecten](../work/projects.md)
- [Bestellingen](purchase-orders.md)
- [Functies](../administration/features.md)
