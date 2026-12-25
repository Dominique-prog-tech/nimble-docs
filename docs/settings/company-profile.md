# Bedrijfsfiche

Op de **Bedrijfsfiche** beheert u de eigen gegevens van uw bedrijf: identiteit, contact, financiële instellingen, adres, bankrekeningen en logo. Deze gegevens worden gebruikt op documenten zoals offertes en facturen.

## Het scherm openen

1. Klik onderaan in de zijbalk op **Platformbeheer**.
2. Klik in de groep **Bedrijf** op de tegel **Bedrijfsfiche**.

![De Bedrijfsfiche met bovenaan de tabbladen Bedrijfsgegevens en Logboek, links de kaarten Identiteit en Contact, rechts Projectnummering en Factuurnummering, en rechtsonder de knop Bewaren; de andere kaarten staan eronder, na het schuiven.](../images/bedrijfsfiche.png)

!!! info "De naam staat op uw offertes en facturen"
    De **naam** van uw bedrijf vult u hier zelf in. Hij staat bovenaan elke offerte en factuur. Het veld is verplicht en telt hoogstens 60 tekens.

Staat er **Nog geen bedrijfsfiche voor deze tenant.**, klik dan op **Bedrijfsfiche aanmaken**. De kaarten verschijnen daarna en u kunt ze invullen.

De fiche heeft twee tabbladen: **Bedrijfsgegevens** met de kaarten hieronder, en rechts het **[Logboek](#logboek)**.

## De kaarten

| Kaart | Velden |
|---|---|
| **Identiteit** | Naam (verplicht) en BTW / ondernemingsnr. met de knop **Ophalen** |
| **Contact** | Telefoon, Fax, E-mail, Website, **Website-leads naar**, **Online offerte-antwoorden naar**, **Mail bij het toewijzen van een taak** |
| **Financiële instellingen** | Standaard betalingstermijn (dagen), Korting voor contante betaling (%), Eerste aanmaning na (dagen), Daarna elke (dagen), Marge groen vanaf (%), Marge oranje vanaf (%), Prijzen op een nieuwe offerte, Facturatieschema (met de functie Facturatieschema aan), Standaard-uurartikel (regie), Reistijd registreren, Uren op de werkbon, Artikel voor reistijd (regie), Uren goedkeuren vanaf (met de functie Uren goedkeuren aan), Automatisch vanaf, Uur van vertrek en Automatisch versturen (met de functie Aanmaningen automatisch versturen aan) |
| **Projectnummering** | Voorvoegsel, Jaartal, Scheidingsteken, Volgnummer, Nummerjaar begint op. Zie [Projectnummering](#projectnummering) |
| **Factuurnummering** | Volgend factuurnummer, Volgend creditnotanummer |
| **Nummering van documenten** | Per reeks (Offertes, Bestellingen, Facturen, Creditnota's): Voorvoegsel, Jaartal, Scheidingsteken, Volgnummer. Zie [Nummering van documenten](#nummering-van-documenten) |
| **Planning** | Zaterdag is een werkdag, Zondag is een werkdag |
| **Adres** | Straat, Nr., Bus, Postcode, Gemeente, Land |
| **Bank** | IBAN, BIC, Rekening, en een tweede rekening: IBAN (2), BIC (2), Rekening (2). Een gewijzigde IBAN moet geldig zijn voor u kunt bewaren. Met de functie Boekhoudadres aan ook **Boekhoudadres** en **Vanaf factuurdatum** |
| **Documenten & huisstijl** | Logo |

Het **E-mail**-adres van de kaart **Contact** is het antwoordadres van de mails die Nimble verstuurt: antwoordt een klant
op een offerte, een aanmaning of een getekende werkbon, dan komt zijn antwoord daar terecht. Zie
[Mailafzenders](mail-senders.md#waar-komt-een-antwoord-terecht).

## Website-leads naar

Vult iemand het contactformulier op uw website in, dan maakt Nimble daar automatisch een lead van en
verwittigt u per e-mail. In het veld **Website-leads naar** bepaalt u wie die melding krijgt.

![De kaart Contact met het veld Website-leads naar en de uitleg eronder.](../images/bedrijfsfiche-blok-contact.png)

- Vul een adres in van de persoon of de ploeg die aanvragen opvolgt — een groepsadres zoals
  `verkoop@uwbedrijf.be` mag ook.
- Laat u het veld **leeg**, dan gaat de melding naar het **e-mailadres** hierboven op deze kaart.
- Staan beide leeg, dan krijgt u geen mail. De lead wordt wél aangemaakt en er staat een taak klaar, dus
  er gaat niets verloren — maar u ziet ze pas wanneer u in Nimble kijkt.

Zie [Leads](../crm/leads.md) voor wat er met zo'n aanvraag gebeurt.

## Online offerte-antwoorden naar

Aanvaardt of weigert een klant een offerte via de online link, dan krijgen twee mensen een mail: wie de
offerte mailde, en het adres in het veld **Online offerte-antwoorden naar**.

- Vul een adres in van wie de offertes opvolgt — een groepsadres zoals `verkoop@uwbedrijf.be` mag ook.
- Laat u het veld **leeg**, dan gaat de mail naar het adres bij **Website-leads naar**, en staat dat ook
  leeg, naar het **e-mailadres** hierboven.
- Is het adres hetzelfde als dat van wie de offerte mailde, dan vertrekt er één mail.

Zie [Offertes](../sales/quotes.md#de-offerte-online-voorleggen) voor wat er in die mail staat.


## Mail bij het toewijzen van een taak

Staat **Mail bij het toewijzen van een taak** aan, dan krijgt wie een taak toegewezen krijgt een mail: de taak, waar ze bij
hoort, de begin- en vervaldag en een link naar [Taken](../crm/tasks.md).

- Het geldt voor elke nieuwe toewijzing, ook voor een taak die Nimble zelf aanmaakt, zoals de opvolging van een lead.
- Wie zichzelf een taak geeft, krijgt geen mail.
- De mail volgt de taal van wie de taak krijgt.
- De tekst past u aan op [Mailsjablonen](mail-templates.md), sjabloon **Taak toegewezen**.

Standaard staat het **uit**.

## Verkoopfacturen via Peppol versturen

In de kaart **Bank** staat **Verkoopfacturen via Peppol versturen**. Staat het aan, dan staat op een uitgereikte factuur, in het
venster **E-factuur (Peppol)**, de knop **Versturen via Peppol**, als de klant op Peppol staat. Zie
[Verkoopfacturen](../sales/invoices.md#versturen-via-peppol).

Standaard staat het **uit**. Laat het uit zolang uw boekhouder of een ander pakket uw facturen al via Peppol verstuurt: anders
vertrekt dezelfde factuur langs twee wegen.

## Boekhoudadres

Staat de functie **Boekhoudadres** aan op de pagina [Functies](../administration/features.md), dan staan in de kaart
**Bank**, onder **Verkoopfacturen via Peppol versturen**, de velden **Boekhoudadres** en **Vanaf factuurdatum**. Staat de
functie uit, dan staan ze er niet; wat er ingevuld was, blijft bewaard.

| Veld | Wat het doet |
|---|---|
| **Boekhoudadres** | Het e-mailadres waarop uw boekhouding uw verkoopfacturen ontvangt, bijvoorbeeld het verkoopboek bij Clearfacts. Precies één adres. Leeg: er vertrekt niets |
| **Vanaf factuurdatum** | Vanaf welke factuurdatum de stukken naar dit adres gaan. Vult u een adres in zonder datum, dan zet Nimble er de datum van vandaag. Kiest u een vroegere datum, dan gaan ook de oudere facturen mee |

Elke nacht krijgt het boekhoudadres elke factuur en creditnota die gisteren of vroeger uitgereikt werd, met een
factuurdatum vanaf **Vanaf factuurdatum**:

- Per stuk vertrekt één mail, met de pdf en de e-factuur (UBL) als bijlage.
- Ook een stuk dat via Peppol naar de klant vertrok, gaat naar de boekhouding.
- Kan de e-factuur niet gemaakt worden, dan vertrekt de pdf alleen, en zegt de mail dat.
- Elk stuk vertrekt één keer. Lukt de mail niet, dan probeert Nimble het de volgende nacht opnieuw.

**Wat vertrok, ligt vast.** Tot die nacht kan een uitgereikte factuur nog terug naar klad. Is ze naar de boekhouding
vertrokken, dan kan ze niet meer terug naar klad en niet meer geannuleerd worden: rechtzetten gaat met een creditnota. Op de
factuur staat dan de regel [Naar de boekhouding](../sales/invoices.md#naar-de-boekhouding).

Wat de ronde elke nacht deed, ziet u bij [Opvolging](../administration/lead-follow-up.md#het-logboek-van-de-rondes), bij de
ronde **Facturen naar de boekhouding**.

Het scherm weigert te bewaren als het boekhoudadres meer dan één adres of geen geldig e-mailadres is, of als er een adres
staat zonder **Vanaf factuurdatum**.

## Agenda koppelen met Google of Outlook

In de kaart **Bank** staat **Medewerkers mogen hun afspraken naar hun Google- of Outlook-agenda laten gaan**. Staat het aan, dan
staat bovenaan de [agenda](../crm/agenda.md#uw-agenda-koppelen-met-google-of-outlook) het blok waarmee elke medewerker zelf zijn
agenda koppelt.

Standaard staat het **uit**. De titel, de klant, de plaats en een link van elke afspraak gaan dan naar Microsoft of Google,
mogelijk naar een persoonlijk adres. Telefoonnummers, e-mailadressen en bedragen gaan niet mee. Dat beslist uw bedrijf.

## Planning tonen in het klantenportaal

In de kaart **Bank** staat **Bouwheren zien in het klantenportaal wanneer er aan hun project gewerkt wordt**. Staat het aan,
dan toont de projectpagina in het [portaal voor uw klanten](../crm/portaal-voor-klanten.md#een-project) het blok
**Planning**: de geplande dagen die nog komen of lopen, met hun duur.

Standaard staat het **uit**. De omschrijving, de ploeg en de notitie van een planning gaan nooit mee. Een klant rekent op
een datum die hij ziet: zet het pas aan als uw planning dat draagt.

## Financiële instellingen

Deze kaart bevat de grenzen die u zelf kiest voor facturatie en voor de marge van projecten.

![De kaart Financiële instellingen met Standaard betalingstermijn (dagen) op 30, Korting voor contante betaling (%) op 2, Eerste aanmaning na en Daarna elke leeg met de tip 14 (standaard), Marge groen vanaf 25, Marge oranje vanaf 15, Prijzen op een nieuwe offerte op Per regel, Nieuwe offerte geldig (dagen) op 30, Facturatieschema met Bij aanvaarding en Bij de start leeg en Saldo bij oplevering niet aangevinkt, Standaard-uurartikel (regie) op Werkuur installateur, Reistijd registreren niet aangevinkt, Uren op de werkbon op Allebei, Artikel voor reistijd (regie) leeg, Uren goedkeuren vanaf met een datum en de uitleg dat uren op een dag vóór die datum als goedgekeurd gelden, Automatisch vanaf op 01/10/2026 en Uur van vertrek leeg met 9 (standaard), onder Automatisch versturen Eerste aanmaning en Tweede aanmaning aangevinkt en Laatste aanmaning niet, met de uitleg en de telling dat er de volgende werkdag geen enkele aanmaning automatisch vertrekt, en onderaan Ploeg van het atelier op Atelier en Klaar tegen: werkdagen vóór de start leeg met 5 (standaard), met de uitleg eronder.](../images/bedrijfsfiche-blok-financieel.png)

| Veld | Wat het doet |
|---|---|
| **Standaard betalingstermijn (dagen)** | Geldt voor klanten zonder eigen termijn. Laat u het leeg, dan stelt Nimble geen vervaldag voor en vult u die zelf in op de factuur. |
| **Korting voor contante betaling (%)** | Het gebruikelijke percentage korting voor klanten zonder eigen percentage, hoogstens 5 %. Houdt een klant korting én borg in, dan verdeelt Nimble het verschil bij de betaling (zie [Korting én borg op één betaling](../sales/invoices.md#korting-en-borg-op-een-betaling)). Leeg = geen voorstel. Komt niet op de factuur en verandert geen bedrag of btw. |
| **Eerste aanmaning na (dagen)** | Hoelang u een klant na de vervaldag met rust laat. Leeg betekent veertien dagen. |
| **Daarna elke (dagen)** | De tijd tussen de eerste en de tweede aanmaning, en tussen elke volgende. Leeg betekent veertien dagen — niet: geen aanmaningen. |
| **Marge groen vanaf (%)** | Vanaf deze marge kleurt een project groen op de projectfiche. Nimble stelt ze ook voor als marge bij *Leveranciersofferte inlezen*. |
| **Marge oranje vanaf (%)** | Vanaf deze marge kleurt een project oranje. Daaronder is het rood. Met de functie **Goedkeuring onder de minimummarge** aan is dit ook de grens waaronder een offerte eerst goedgekeurd moet worden, zie [Goedkeuring onder de minimummarge](../sales/quotes.md#goedkeuring-onder-de-minimummarge). |
| **Prijzen op een nieuwe offerte** | Hoe een nieuwe offerte haar prijzen op het document toont: **Per regel**, **Enkel per blok** of **Enkel het totaal**. Per offerte aan te passen; enkel het document verandert, de totalen niet. Zie [Offertes](../sales/quotes.md#prijzen-op-het-blad) |
| **Nieuwe offerte geldig (dagen)** | Een nieuwe offerte krijgt bij **Geldig tot** de offertedatum plus dit aantal dagen. Per offerte aan te passen. Leeg (*Niet ingesteld*) = een nieuwe offerte krijgt geen datum. Een nieuw bedrijf begint op 30. Zie [Offertes](../sales/quotes.md#een-nieuwe-offerte) |
| **Facturatieschema** | Het standaardschema voor een offerte: een voorschot **Bij aanvaarding** en **Bij de start**, elk een percentage of een bedrag, en **Saldo bij oplevering**. Leeg = geen schema. Het geldt voor offertes die aanvaard worden nadat u het instelt; een al aanvaarde offerte verandert niet. Zie [Een facturatieschema](../sales/quotes.md#een-facturatieschema). Het veld staat er enkel als de functie **Facturatieschema** aan staat op de pagina [Functies](../administration/features.md) |
| **Standaard-uurartikel (regie)** | Het uurartikel voor facturatie in regie, voor elke medewerker zonder eigen uurartikel. Leeg = elke medewerker heeft een eigen uurartikel nodig, anders houdt Nimble de regiefactuur tegen |
| **Reistijd registreren** | Aangevinkt vraagt de werkbon per persoon ook de uren verplaatsing. Ze tellen mee als kost voor het project en staan apart in de nacalculatie. Zie [Werkbonnen](../work/work-sheets.md) |
| **Uren op de werkbon** | Hoe de werkbon de uren per persoon vraagt: een **Aantal uren**, een **Begin- en einduur** (Nimble rekent het aantal uit), of **Allebei**. Standaard een aantal uren. Een middagpauze zijn twee regels. Zie [Werkbonnen](../work/work-sheets.md#uren-per-medewerker) |
| **Artikel voor reistijd (regie)** | Het artikel waartegen reistijd in regie gefactureerd wordt, als eigen regel. Leeg (*— reistijd niet aanrekenen —*): reistijd komt niet op een regiefactuur, en het voorstel zegt hoeveel uren dat zijn |
| **Uren goedkeuren vanaf** | Uren op een dag vóór deze datum gelden als goedgekeurd. Enkel met de functie **Uren goedkeuren** aan. Zie [Uren goedkeuren](#uren-goedkeuren) hieronder |
| **Automatisch vanaf**, **Uur van vertrek**, **Automatisch versturen** | Welke aanmaningen vanzelf vertrekken, vanaf welk uur, en voor facturen die vervallen vanaf welke dag. Enkel met de functie **Aanmaningen automatisch versturen** aan. Zie [Aanmaningen automatisch versturen](#aanmaningen-automatisch-versturen) hieronder |

Laat u beide margevelden leeg, dan kleurt de projectfiche niet. Nimble zegt dan niets over uw grenzen.

Twee combinaties weigert het scherm bij het bewaren:

- **De oranjegrens ligt boven de groengrens.** Groen is de bovenste grens: zet oranje lager.
- **Er staat een oranjegrens zonder groengrens.** Zonder groengrens kleurt er niets — vul ze allebei in, of laat ze allebei leeg.

Zie [Aanmaningen](../sales/reminders.md) voor wat er met de aanmaningstermijnen gebeurt.

### Uren goedkeuren

Staat de functie **Uren goedkeuren** aan op de pagina [Functies](../administration/features.md), dan staat in deze kaart het veld
**Uren goedkeuren vanaf**. Uren op een dag vóór deze datum gelden als goedgekeurd: ze gaan zonder goedkeuring naar een
[factuur in regie](../work/projects.md#factureren-in-regie) en de [urenstaat](../work/timesheet.md#uren-goedkeuren) vraagt er niets
voor.

Wanneer u de functie aanzet, vult Nimble de dag van vandaag in als het veld leeg is. Zo blokkeert de functie de uren van vroeger niet.
Wilt u ook oudere uren laten goedkeuren, zet dan een vroegere datum. Leeg betekent dat elke dag goedgekeurd moet worden.

### Aanmaningen automatisch versturen

Staat de functie **Aanmaningen automatisch versturen** aan op de pagina [Functies](../administration/features.md), dan staan in
deze kaart drie velden en een telling:

| Veld | Wat het doet |
|---|---|
| **Automatisch vanaf** | Enkel facturen die op of na deze dag vervallen, krijgen hun aanmaning automatisch. Bij elk aanzetten van de functie vult Nimble de dag van vandaag in. Wilt u oudere facturen meenemen, zet de datum dan terug |
| **Uur van vertrek** | Vanaf welk uur de aanmaningen op een werkdag vertrekken. Leeg is 9u |
| **Automatisch versturen** | **Eerste aanmaning**, **Tweede aanmaning** en **Laatste aanmaning**: welke vanzelf vertrekken. Bij het eerste aanzetten staan de eerste en de tweede aangevinkt. De ingebrekestelling vertrekt nooit automatisch |

Daaronder staat bijvoorbeeld *Met deze instellingen vertrekt er de volgende werkdag 1 aanmaning automatisch.* Dat getal volgt
elke wijziging, nog vóór u bewaart: zet u **Automatisch vanaf** vroeger, dan ziet u meteen hoeveel oudere facturen er de volgende
werkdag een aanmaning krijgen. Wanneer er precies een vertrekt, staat op [Aanmaningen](../sales/reminders.md#automatisch-versturen).

### Productieopdrachten

Staat de functie **Productieopdrachten** aan op de pagina [Functies](../administration/features.md), dan staan in deze kaart
twee velden:

| Veld | Wat het doet |
|---|---|
| **Ploeg van het atelier** | De ploeg die een nieuwe [productieopdracht](../work/production-orders.md) krijgt. **Geen vaste ploeg** laat de ploeg op elke opdracht open |
| **Klaar tegen: werkdagen vóór de start** | Hoeveel werkdagen vóór de eerste geplande werfdag een opdracht klaar moet zijn. Leeg is 5 |

Beide zijn een voorstel: op elke opdracht past u ze aan.

## Projectnummering

Hier kiest u of Nimble een nummer voorstelt voor een nieuw project, en in welke vorm.

| Veld | Wat het doet |
|---|---|
| **Voorvoegsel** | De letters vóór elk projectnummer, bijvoorbeeld PRJ. Laat u het leeg, dan stelt Nimble geen nummer voor en typt u het zelf |
| **Jaartal** | Het jaar in het nummer, met 4 cijfers (2026) of 2 cijfers (26) |
| **Scheidingsteken** | Een streepje tussen voorvoegsel, jaar en volgnummer, of niets |
| **Volgnummer** | Het aantal cijfers van het volgnummer: 3 (001) of 4 (0001) |
| **Nummerjaar begint op** | De dag waarop het volgnummer opnieuw bij 1 begint: 1 januari (het kalenderjaar) of de eerste dag van een andere maand, bijvoorbeeld als uw boekjaar op 1 juli begint |

Onder de velden ziet u meteen hoe een nummer eruitziet, bijvoorbeeld **PRJ-2026-001** of **PRJ26001**.

Het volgnummer begint elk nummerjaar opnieuw bij 1. Een voorgesteld nummer kunt u altijd overschrijven. Bestaat
het volgende nummer al, dan slaat Nimble het over. Projecten die al een nummer hebben, behouden het.

Begint het nummerjaar niet op 1 januari, dan staat in het nummer het jaar waarin het nummerjaar eindigt. Met
voorvoegsel O, 2 cijfers, geen scheidingsteken, 4 cijfers en een begin op 1 juli krijgt het eerste project van
juli 2026 het nummer **O270001**, en het eerste van juli 2027 **O280001**. Onder de velden leest u van wanneer
tot wanneer het lopende nummerjaar loopt.

Werkt u met het nummer van het stuk waaruit het project ontstaat, zoals een offerte of een bestelbon, laat
het voorvoegsel dan leeg.

## Factuurnummering

Hier ziet u welk nummer de volgende factuur en de volgende creditnota van dit jaar krijgen, en kunt u dat
nummer verhogen.

| Veld | Wat het doet |
|---|---|
| **Volgend factuurnummer** | Het volgnummer van de volgende factuur. Eronder ziet u hoe het nummer eruitziet, bijvoorbeeld **F-2026-0166** |
| **Volgend creditnotanummer** | Hetzelfde voor de creditnota's, die een eigen reeks hebben: **CN-2026-0013** |

Een factuur krijgt haar nummer pas bij **Definitief maken**. Zo valt er geen gat in de reeks wanneer u een
klad weggooit.

Loopt uw factuurreeks van dit jaar al, vul dan het volgnummer in dat volgt op uw laatste factuur. Was dat
20260165, dan vult u 166 in, en uw eerste factuur in Nimble wordt F-2026-0166. Zo loopt de reeks zonder gat door.
Doe hetzelfde voor de creditnota's.

U kunt een nummer enkel verhogen. Een lager nummer kan al op een factuur staan; het veld springt dan terug naar
het huidige nummer. Klik op **Bewaren** om het nieuwe nummer vast te leggen.

Het voorbeeld onder de velden volgt de vorm die u kiest bij [Nummering van documenten](#nummering-van-documenten).

## Nummering van documenten

Hier kiest u hoe de nummers van uw offertes, bestellingen, facturen en creditnota's eruitzien. Per reeks staan dezelfde
keuzes als bij de [Projectnummering](#projectnummering):

![De kaart Nummering van documenten met vier reeksen onder elkaar, Offertes, Bestellingen, Facturen en Creditnota's, elk met Voorvoegsel, Jaartal, Scheidingsteken en Volgnummer en eronder het volgende nummer, bijvoorbeeld OFF-2026-0001 bij de offertes en B20260001 bij de bestellingen.](../images/bedrijfsfiche-blok-nummering.png)

| Veld | Wat het doet |
|---|---|
| **Voorvoegsel** | De letters vóór het nummer, bijvoorbeeld OFF, B of F. Leeg geeft bij offertes, facturen en creditnota's een nummer met enkel cijfers (**20260001**). Bij bestellingen betekent leeg: Nimble stelt geen nummer voor, en u typt het bestelnummer zelf |
| **Jaartal** | Het jaar in het nummer, met 4 cijfers (2026) of 2 cijfers (26). Het jaar staat altijd in het nummer: het volgnummer begint elk jaar opnieuw bij 1 |
| **Scheidingsteken** | Een streepje tussen voorvoegsel, jaar en volgnummer, of niets |
| **Volgnummer** | Het aantal cijfers van het volgnummer: 3, 4 of 5 |

Onder elke reeks staat het volgende nummer, bijvoorbeeld **OFF-2026-0001** of **B20260001**. Zonder keuze gebruikt Nimble
de vaste vorm: **OFF-2026-0001**, **F-2026-0001** en **CN-2026-0001**. Bestellingen hebben dan geen reeks.

Klik **Bewaren** om de vorm vast te leggen. Documenten die al een nummer hebben, behouden het.

!!! info "Een nieuwe vorm voor facturen en creditnota's gaat op 1 januari in"
    Werd er dit jaar al een factuur- of creditnotanummer uitgedeeld, dan geldt een nieuwe vorm voor die reeks pas vanaf
    1 januari. Eén reeks hoort één vorm te hebben: twee vormen in hetzelfde jaar leest uw boekhouder als twee reeksen. Onder
    de reeks staat dan van wanneer de nieuwe vorm geldt, en welk nummer er tot dan volgt. Offertes en bestellingen krijgen
    de nieuwe vorm meteen.

Met een vorm voor de bestellingen laat u het nummer van een nieuwe [bestelling](../purchasing/purchase-orders.md#een-bestelling-aanmaken)
leeg: ze krijgt het volgende nummer bij het bewaren. Typt u toch een nummer, dan slaat de reeks het over als ze het later
tegenkomt.

## Planning

Werkt uw bedrijf ook op zaterdag of zondag, vink dan **Zaterdag is een werkdag** of **Zondag is een werkdag**
aan. Standaard staan ze uit.

Een werkdag in het weekend staat dan altijd op de [planning](../work/planning.md), en een werf van meerdere dagen
loopt erover door — ook op de projectfiche, in de app en in de grafieken. Wettelijke feestdagen blijven vrij.

!!! warning "Bestaande planning schuift"
    Zet u een weekenddag aan, dan eindigt een werf die nu over een weekend loopt een dag vroeger: ze werkt die
    dag voortaan door. Kijk de planning van de komende weken even na.

## Gegevens ophalen uit de KBO

1. Vul uw **BTW / ondernemingsnr.** in.
2. Klik op **Ophalen**.
3. Nimble vult het adres in vanuit de Kruispuntbank van Ondernemingen (KBO/BCE) en zet het nummer in de juiste vorm.

![De kaart Identiteit met de naam, het btw-nummer en de knop Ophalen.](../images/bedrijfsfiche-blok-identiteit.png)

Vindt de KBO geen onderneming voor dat nummer, dan meldt het scherm **Geen onderneming gevonden voor dat nummer.**

Onder de knop staat daarna waar de gegevens vandaan komen: de bron, de datum van de gegevens en of het adres de maatschappelijke zetel of een vestiging is. Gaat het om een natuurlijk persoon, dan staat er ook dat u de gegevens niet voor direct marketing mag gebruiken. Is de KBO even niet bereikbaar, dan meldt het scherm **De KBO is nu niet bereikbaar. Probeer het later opnieuw.** en blijft alles zoals het was.

## Adres invullen

- Typ in het veld **Postcode** — kies uit de lijst; de gemeente wordt automatisch ingevuld.
- U kunt in het veld **Postcode** ook op gemeentenaam zoeken. Staat bij **Land** een ander land dan België, dan typt u de postcode zelf in.
- Kies het **Land** uit de lijst.

## Logo instellen

1. Sleep een afbeelding naar het sleepvak, of klik erop om een bestand te kiezen.
2. Toegestaan: PNG, JPG, GIF of WebP — maximaal 4 MB.
3. Klik op **Verwijderen** naast het logo om het te wissen.

## Bewaren

Klik rechtsonder op **Bewaren**. Het logo wordt apart bewaard, meteen bij het uploaden.

Deze fiche heeft geen knop Annuleren. Wilt u uw wijzigingen niet bewaren, klik dan bovenaan op **← Terug naar platformbeheer** en kies **Weggaan** bij de vraag of u zonder bewaren wilt vertrekken. Sluit of herlaadt u het tabblad met onbewaarde wijzigingen, dan vraagt uw browser het.

Klopt er iets niet aan uw telefoonnummer of aan een van de twee e-mailadressen, dan staat dat er meteen onder het veld — u hoeft niet eerst te klikken. Klikt u toch, dan noemt een balk bovenaan in één regel álle velden die het bewaren nog tegenhouden.

## Logboek

Het tabblad **Logboek** toont wie wat wijzigde op de bedrijfsfiche, en wanneer: per veld de oude en de nieuwe
waarde. Een verwijzing staat er met haar naam, bijvoorbeeld het standaard-uurartikel met de naam van het
artikel. Het logboek leest opnieuw telkens u het tabblad opent, dus ook meteen na het bewaren.

## Veelgemaakte fouten

!!! warning
    - **Bewaren vergeten** — wijzigingen aan de velden worden pas bewaard na een klik op **Bewaren** (het logo wél meteen).
    - **Ongeldig e-mailadres of telefoonnummer** — leeg laten mag, maar wat u invult moet kloppen; anders weigert het scherm te bewaren.
    - **Verkeerd adres voor website-leads** — een typfout in dit veld valt nergens op: de aanvragen via uw website komen dan gewoon nooit aan.
    - **Een leeg aanmaningsveld lezen als "geen aanmaningen"** — leeg betekent veertien dagen.
    - **Enkel een oranjegrens invullen** — zonder groengrens kleurt er niets, en het scherm weigert te bewaren.
    - **Logo te groot** — maximaal 4 MB; verklein de afbeelding eerst.
    - **Het volgende factuurnummer te hoog invullen.** Verlagen kan niet meer: de nummers ertussen blijven dan onbenut, en dat is een gat in uw factuurreeks. Kijk het nummer na vóór u bewaart.

## Zie ook

- [Platformbeheer](../administration/platform-management.md)
- [Documentsjablonen](document-templates.md) — uw briefhoofd op de offerte en de factuur
- [Aanmaningen](../sales/reminders.md)
