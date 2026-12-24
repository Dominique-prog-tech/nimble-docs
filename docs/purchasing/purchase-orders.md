# Bestellingen

Een **bestelling** legt vast wat u bij een leverancier besteld hebt en hoever de levering staat. Bij het
ontvangen boekt Nimble de goederen in de voorraad — u hoeft dat niet apart bij te houden. Wat rechtstreeks naar een werf
gaat, komt niet in de voorraad: zie [Rechtstreeks naar de werf](#rechtstreeks-naar-de-werf).

## Het scherm openen

Klik in de zijbalk op **Inkoop** en daarna op **Bestellingen**.

## De lijst

![De lijst met bestellingen, met de kolommen Nummer, Leverancier, Besteldatum, Totaal excl. btw, Status, Bevestigd, Verwacht en Reclamatie. Bij een bestelling die te laat is, staat de verwachte datum in het rood met het aantal dagen te laat; bij B2026-0003 staat in de kolom Reclamatie Open in het rood. Onder de status van B2026-0001 staat Creditnota verwacht.](../images/bestellingen-lijst.png)

| Kolom | Wat het zegt |
|---|---|
| **Nummer** | Uw bestelnummer |
| **Leverancier** | Bij wie u bestelde |
| **Besteldatum** | Wanneer u bestelde |
| **Totaal excl. btw** | Aantal × prijs, opgeteld over de regels. Staat er *onvolledig*, dan heeft minstens één regel geen prijs — vul die in op de bestelling |
| **Status** | Hoever de bestelling staat, zie [De status](#de-status). Wacht u na een retour nog op een creditnota, dan staat **Creditnota verwacht** eronder |
| **Bevestigd** | Wanneer de leverancier de bestelling bevestigde. Leeg zolang er geen bevestiging is |
| **Verwacht** | Enkel met de functie **Inkoopopvolging** aan: de verwachte leverdatum, in het rood met het aantal dagen te laat zodra ze voorbij is. Zie [Leveringen te laat](#leveringen-te-laat) |
| **Reclamatie** | Enkel met de functie **Reclamaties** aan: **Open** in het rood zolang er een probleem met een levering niet afgesloten is, **Afgesloten** daarna. Leeg zonder probleem. Zie [Reclamaties](#reclamaties) |

Met de functie **Retour naar de leverancier** aan is er ook een kolom **Retour**. Ze staat standaard uit; u zet ze aan met de kolomkiezer.

Dubbelklik een rij om de bestelling te openen. U kunt zoeken, sorteren, filteren en exporteren zoals in de
andere lijsten.

Klik rechts op de rail **Journaal** en kies een bestelling in de lijst. Het paneel toont de tabbladen
**Taken**, **Notities**, **Bijlagen** en **Logboek** van die bestelling.

!!! info "Nog geen leverancier of artikel?"
    Dan toont het scherm geen lijst maar de melding dat u eerst een leverancier en een artikel moet
    toevoegen. Zonder die twee valt er niets te bestellen.

## Een bestelling aanmaken

Klik **Nieuwe bestelling**. Vul in de kaart **Bestelgegevens** in:

| Veld | Opmerking |
|---|---|
| **Nummer** | Koos uw bedrijf een vorm voor de bestelnummers (zie [Nummering van documenten](../settings/company-profile.md#nummering-van-documenten)), dan laat u het leeg: er staat *Volgt bij het bewaren*, en de bestelling krijgt bij het bewaren het volgende nummer, bijvoorbeeld **B20260001**. Anders typt u het zelf, en dan is het verplicht |
| **Leverancier** | Verplicht — kies uit uw relaties die als leverancier gemarkeerd zijn |
| **Project** | Leeg betekent **Magazijn**. Kies een project als de goederen rechtstreeks naar de werf gaan: nieuwe regels krijgen dat project. Zie [Rechtstreeks naar de werf](#rechtstreeks-naar-de-werf) |
| **Besteldatum** | Verplicht — staat standaard op vandaag |
| **Verwachte leverdatum** | Wanneer de leverancier levert. Zo ziet u of kritiek materiaal op tijd binnen is |
| **Status** | Een nieuwe bestelling staat op **Klad** |
| **Notitie** | Afspraken met de leverancier, leveradres, bijzonderheden |

In de kaart **Levering en bevestiging** eronder staat:

| Veld | Opmerking |
|---|---|
| **Leveradres** | **De werf van het project**, **Het magazijn (adres van het bedrijf)** of **Een ander adres**. Heeft de bestelling geen project, of het project geen werfadres, dan geldt bij de werf het adres van uw bedrijf, en dat staat onder het veld |
| **Adres** | Enkel bij **Een ander adres**, en dan verplicht |
| **Op de bestelbon** | Het adres zoals het op de bestelbon komt |
| **Bevestigd door de leverancier op** | Wanneer de leverancier de bestelling bevestigde. Leeg = *Nog niet bevestigd* |
| **Ordernummer van de leverancier** | Uit zijn bevestiging: om zijn leverbon en factuur terug te vinden |

Een bevestigde bestelling houdt haar status: **Bevestigd door de leverancier op** staat naast de status, ook wanneer er al
een deel geleverd is.

Klik **Bewaren**. Ontbreekt er een verplicht veld, dan noemt de melding bovenaan het veld bij naam. U blijft
na het bewaren op de fiche.

### Meer dan het project nog vraagt

Bestelt een regel voor een project meer van een artikel dan het project nog vraagt, dan vraagt Nimble het bij het bewaren:
*Meer dan het project nog vraagt*, met hoeveel u bestelt en hoeveel het project nog vraagt. Wat op andere bestellingen voor
hetzelfde project al staat, telt mee (ook een bestelling in klad, niet een geannuleerde).

- **Toch bewaren** bewaart de bestelling zoals ze is, bijvoorbeeld voor een verpakking per tien of een reserve voor breuk.
- **Aanpassen** laat u het aantal verlagen.

Na het bewaren krijgt een artikel van het project dat nu volledig besteld is, het vinkje **Besteld**. Is het maar voor een deel
besteld, dan blijft de rest op [Te bestellen](to-order.md) staan.

Een bestelling kan ook uit een gekozen [prijsaanvraag](price-requests.md#een-bestelling-maken) komen. Dan staan de leverancier
en de regels met de geantwoorde prijzen al ingevuld, en staat de bestelling daarna bij **Bestellingen** op de aanvraag.

## Regels toevoegen

![De fiche van bestelling B2026-0003 met status Deels geleverd en ernaast in het rood hoeveel dagen ze te laat is en Reclamatie open: Bestelgegevens met leverancier Ventura Air Systems BV en Verwachte leverdatum, daaronder de kaart Levering en bevestiging met Leveradres De werf van het project, het adres Op de bestelbon, Bevestigd door de leverancier op met Nog niet bevestigd en Ordernummer van de leverancier, daaronder de kaart Regels met de bestelde artikelen en de kolom Nog te komen, en de knoppen Bewaren, Receptioneren, Deellevering boeken, Bestelbon, Mailen naar de leverancier, Meer…, Annuleren en Verwijderen.](../images/bestelling-fiche.png)

Onder de kaart **Regels** staat een rij om een regel toe te voegen. Kies een **Artikel**, vul het **Aantal**
in en klik **Regel toevoegen**. De keuzelijst toont materiaal en diensten — een dienst bestelt u bijvoorbeeld bij
een onderaannemer of een verhuurder. Een [offerteartikel](../inventory/articles.md#de-soort-van-een-artikel)
bestelt u niet.

De keuzelijst toont per artikel vier kolommen:

| Kolom | Wat |
|---|---|
| **Artikel** | De naam van het artikel |
| **Code leverancier** | Onder welk nummer de leverancier van deze bestelling het artikel kent, als die code op de artikelfiche staat |
| **Prijs** | De prijs die Nimble op de regel zet, zie hieronder |
| **Voorkeursleverancier** | Bij wie u het artikel gewoonlijk koopt, ook als dat een andere leverancier is dan die van deze bestelling |

U zoekt in alle kolommen tegelijk: typ een deel van de naam of van de code van de leverancier.

Boven de keuzelijst staat **Enkel artikelen van** met de naam van de leverancier van de bestelling. Staat dat vakje
aan, dan toont de lijst enkel de artikelen die deze leverancier levert, zoals op het tabblad **Leveranciers** van
de artikelfiche. Zet het uit om alle artikelen te zien, bijvoorbeeld voor een artikel dat u voor het eerst bij
deze leverancier bestelt. Het vakje staat aan zodra de leverancier minstens één artikel levert. Levert hij nog
niets, dan staat het uit en ziet u alles.

Zodra u een artikel kiest, vult Nimble de **Prijs** in:

- **Levert de leverancier van deze bestelling het artikel**, dan staat er zijn prijs.
- **Heeft het artikel geen leveranciers**, dan staat er de aankoopprijs van het artikel.
- **Heeft het artikel andere leveranciers, maar niet deze**, dan blijft de prijs leeg: Nimble kent de prijs
  van deze leverancier niet. Vul ze zelf in.

Heeft de leverancier [staffelprijzen](../inventory/articles.md#staffelprijzen) voor het artikel, dan volgt de
voorgestelde prijs het **Aantal**. Haalt het aantal een staffel, dan staat er de prijs van die staffel en leest
u onder het prijsveld vanaf welk aantal ze geldt, bijvoorbeeld *Staffelprijs vanaf 10*. Wijzigt u het aantal,
dan past de prijs zich aan; een prijs die u zelf intypte, blijft daarbij staan.

De leveranciers van een artikel en hun prijzen staan op het tabblad **Leveranciers** van de
[artikelfiche](../inventory/articles.md#leveranciers-van-een-artikel). Is deze levering anders geprijsd, pas
de prijs dan aan vóór u de regel toevoegt. Kiest u een andere leverancier terwijl er al een artikel gekozen
staat, dan past de voorgestelde prijs zich aan.

| Kolom | Wat het zegt |
|---|---|
| **Artikel** | Nummer en naam van het artikel |
| **Project** | **Magazijn**, of het project waar de regel rechtstreeks naartoe gaat |
| **Aantal** | Wat u besteld hebt |
| **Ontvangen** | Wat er al binnen is |
| **Nog te komen** | Wat er van deze regel nog onderweg is |
| **Prijs** | De prijs per eenheid |
| **Subtotaal** | Aantal maal prijs |

Onder de regels staat het **Totaal**. Met het kruisje achteraan haalt u een regel weg. Een regel waarvan al iets ontvangen is,
heeft geen kruisje. Moet een ontvangst terug, zie dan [Een levering ongedaan maken](#een-levering-ongedaan-maken).

Vergeet niet te **bewaren**: een regel die nog niet bewaard is, kan niet ontvangen worden.

## Rechtstreeks naar de werf

Bestelt u materiaal dat de leverancier op de werf levert, of een dienst voor één project, geef de regel dan een
**Project**. Zo'n regel gaat niet via het magazijn:

- Bij het ontvangen telt de hoeveelheid voor de status van de bestelling, maar de regel komt **niet in de voorraad**.
  De ploeg haalt hem dus ook niet met een werkbon uit het magazijn.
- De kost komt op het project via de [aankoopfactuur](purchase-invoices.md#een-factuur-aan-een-project-toewijzen). Is de
  factuur aan deze bestelling gekoppeld, dan stelt Nimble de projecten en bedragen van de bestelling voor.
- In de [voorraadstand](../inventory/stock-level.md) telt zo'n regel niet als **Onderweg**: hij komt niet naar het magazijn.

Het **Project** in de kaart **Bestelgegevens** geldt voor nieuwe regels. Wijzigt u het, dan volgen de regels die het
vorige project droegen. Een regel die u bewust een ander project of **Magazijn** gaf, blijft staan. Per regel kiest u
in de kolom **Project** een ander project, of **Magazijn**.

!!! info "Na een ontvangst ligt het project vast"
    Is er op een regel al iets ontvangen, dan kan het project van die regel niet meer wijzigen. Wat al in de voorraad
    zit, zou anders zonder boeking naar een project verhuizen, of omgekeerd. Maak in dat geval eerst de levering
    ongedaan (zie [Een levering ongedaan maken](#een-levering-ongedaan-maken)).

## Voor een project, in het magazijn

Dit deel geldt enkel als de functie **Voorraadreservatie** aan staat op de pagina
[Functies](../administration/features.md).

Kiest u als **Leveradres** **Het magazijn (adres van het bedrijf)**, dan gaat een regel met een project niet rechtstreeks
naar de werf. Hij gaat bij ontvangst in de voorraad en ligt daar opzij voor dat project. De ploeg haalt het materiaal met
een werkbon uit het magazijn. Op het tabblad [Materiaal](../work/projects.md#tabblad-materiaal) van het project staat bij
die regel hoeveel er in het magazijn ligt, bijvoorbeeld *2 in het magazijn*.

Het scherm zegt dat op twee plaatsen:

- onder **Project**: *Voor nieuwe regels. Het leveradres is het magazijn: een regel met een project gaat bij ontvangst in
  de voorraad, niet rechtstreeks naar de werf.*
- onder **Leveradres**, zodra de bestelling een regel met een project heeft: *De regels voor een project gaan bij
  ontvangst in de voorraad en liggen daar opzij voor dat project; hun kost komt via de werkbon.*

Voor zo'n regel geldt:

- Tot de ontvangst telt hij op de [voorraadstand](../inventory/stock-level.md) niet als **Onderweg**. Na de ontvangst
  telt hij er als **Gereserveerd** voor het project, tot het project het materiaal verbruikt.
- De kost komt op het project via de [werkbon](../work/work-sheets.md). **Overnemen uit bestelling** op de
  [aankoopfactuur](purchase-invoices.md#een-factuur-aan-een-project-toewijzen) neemt zo'n regel daarom niet over.
- Of een ontvangen regel in de voorraad ging, ligt vast bij de ontvangst. Zet u de functie later uit, dan verandert dat
  niets aan wat al ontvangen is.
- Maakt u de levering ongedaan, dan wordt wat in de voorraad ging teruggeboekt, zoals bij een regel zonder project.

!!! info "Na een ontvangst liggen het leveradres en het project vast"
    Is er op een regel met een project al iets ontvangen, dan kan het **Leveradres** niet meer van of naar het magazijn.
    Tussen de werf en een ander adres wisselen kan wel. Lag het leveradres op het magazijn, dan toont de kaart het als
    tekst. Het project van een ontvangen regel ligt vast, zoals bij elke ontvangst. Moet het toch anders, maak dan eerst
    de levering ongedaan (zie [Een levering ongedaan maken](#een-levering-ongedaan-maken)).

## Goederen ontvangen

Op een bewaarde bestelling die niet **Ontvangen** of **Geannuleerd** is, staan onderaan de fiche twee
knoppen. Het verschil telt:

- **Receptioneren** boekt in één keer alles wat nog openstaat. Gebruik dit wanneer de levering volledig is.
- **Deellevering boeken** opent het venster **Levering ontvangen**, waarin u per regel invult wat er
  binnengekomen is. De bestelling blijft daarna openstaan voor de rest.

![Het venster Levering ontvangen van B2026-0003 met de velden Ontvangen op en Notitie, en per regel Artikel, Besteld, Ontvangen, Nu ontvangen, Prijs, Probleem en Opmerking. Bij de ventilatiekanalen staat Nu ontvangen op 10 terwijl er 12 open stonden, en het venster stelt Tekort voor.](../images/bestelling-ontvangst.png)

In het venster vult u in:

| Veld | Opmerking |
|---|---|
| **Ontvangen op** | Staat op vandaag |
| **Notitie** | Leveringsbon, chauffeur, bijzonderheden |
| **Nu ontvangen** | Per regel. Staat al ingevuld met wat er nog openstaat — pas het aan als er minder kwam |
| **Prijs** | Rekent de leverancier iets anders aan dan besteld, pas de prijs dan hier aan. Laat u ze staan, dan geldt de prijs van de bestelling |

Met de functie **Reclamaties** aan staan er per regel nog twee kolommen: **Probleem** (*Geen*, *Tekort*, *Schade* of
*Verkeerd artikel*) en **Opmerking**. **Nu ontvangen** is dan wat bruikbaar binnenkwam: wat stuk of verkeerd is, telt niet
mee. Kwamen er 12 kanalen, waarvan 2 geplet, vul dan 10 in, kies *Schade* en schrijf wat er misliep. Was alles verkeerd,
vul dan 0 in met het probleem. Wat niet bruikbaar is, gaat niet in de voorraad en blijft open op de bestelling, voor de
vervanging. Zie [Reclamaties](#reclamaties).

Vult u minder in dan er openstaat, dan stelt het venster *Tekort* voor. Kondigde de leverancier een deellevering aan, zet
het probleem dan terug op *Geen*.

Klik **Boeken**. Staat er bij geen enkele regel een hoeveelheid of een probleem, dan zegt het venster dat. **Annuleren**
sluit het venster zonder iets te boeken.

Na het boeken staan de goederen in de voorraad, behalve de regels met een project (die gingen rechtstreeks naar de
werf), en past de status zich aan: **Deels geleverd** zolang er
iets openstaat, **Ontvangen** wanneer alles binnen is. Een dienst wordt ontvangen zoals elke regel, maar komt
niet in de voorraad: een dienst heeft er geen.

### De leveringen

Zodra er iets ontvangen is, verschijnt de kaart **Leveringen**. Daar staat per ontvangen regel de
**Datum**, het **Artikel**, het **Aantal** en de **Prijs**. Met de functie **Reclamaties** aan ook het **Probleem**, in het
rood, met de opmerking.

Is een regel aan een andere prijs geleverd dan besteld, dan staat die prijs in het oranje. Daaronder
verschijnt de melding om dat na te kijken vóór u de aankoopfactuur goedkeurt.

### Een levering ongedaan maken

Tikte u een levering verkeerd in (een verkeerd aantal, de verkeerde bestelling), klik dan naast die levering op
**Ongedaan maken** en bevestig. U maakt telkens een hele levering ongedaan, met al haar regels.

- Wat naar de voorraad ging, wordt teruggeboekt. Op het tabblad Voorraad van het artikel staan dan allebei de
  boekingen: de ontvangst en de tegenboeking *Ontvangst ongedaan gemaakt*.
- Een regel met een project ging nooit naar de voorraad en wordt dus ook niet teruggeboekt.
- De status volgt: **Deels geleverd** als er nog een andere levering staat, anders weer **Besteld**.
- Daarna ontvangt u opnieuw, met **Receptioneren** of **Deellevering boeken**.

Stuurde u van die levering al materiaal terug naar de leverancier, dan verwijdert u eerst die [retour](#retour-naar-de-leverancier).

Het actielogboek noteert wie welke levering ongedaan maakte. Heeft u onbewaarde wijzigingen op de fiche,
bewaar die dan eerst.

## Reclamaties

Dit deel geldt enkel als de functie **Reclamaties** aan staat op de pagina [Functies](../administration/features.md).

Noteert u bij een ontvangst een probleem op een regel, dan krijgt de bestelling **Reclamatie open** in het rood, naast de status
en in de kolom **Reclamatie** van de lijst. Op de fiche staat de kaart **Reclamatie open** met de regels die niet of niet goed
aankwamen: de datum, het artikel, hoeveel er goed ontvangen is, het probleem en de opmerking. Zolang de reclamatie open staat,
staan **Reclamatie mailen…** en **Reclamatie afsluiten** onder **Meer…** onderaan de fiche.

![De fiche van bestelling B2026-0003 met de rode kaart Reclamatie open: een tabel met de datum, het artikel, Goed ontvangen en het Probleem met de opmerking, voor de ventilatiekanalen (Schade, 12 kanalen geplet bij het lossen) en de ventilatie-unit (Verkeerd artikel), en daaronder het veld Dossiernummer bij de leverancier.](../images/bestelling-reclamatie.png)

- **Reclamatie mailen…** opent een venster met het e-mailadres van de leverancier, het onderwerp en de tekst van het
  mailsjabloon **Reclamatie (aan de leverancier)** (zie [Mailsjablonen](../settings/mail-templates.md)), met een tabel van
  de regels. De mail volgt de **documenttaal** van de leverancier, en de artikels staan erin met zijn code als die op de
  artikelfiche staat. Pas aan wat nodig is en klik **Versturen**. Foto's van de schade zet u bij de **Bijlagen** van de
  bestelling.
- **Dossiernummer bij de leverancier**: zijn retour- of dossiernummer voor deze reclamatie. Klik **Bewaren**.
- **Reclamatie afsluiten** vraagt een korte **Uitkomst**, bijvoorbeeld *vervanging geleverd* of *creditnota ontvangen*. Daarna
  staat er *Afgesloten op* met de datum en de uitkomst, en verdwijnt het rood.

Komt de vervanging zelf weer met een probleem binnen, dan staat de reclamatie opnieuw open, met enkel de nieuwe regels.
De vervanging ontvangt u zoals elke levering: wat bruikbaar is, gaat in de voorraad.

Zet u de functie uit, dan verdwijnen de kolommen, de kaart, het rood en de knoppen. Er wordt niets gewist: zet u ze weer
aan, dan staat alles er terug.

## Retour naar de leverancier

Dit deel geldt enkel als de functie **Retour naar de leverancier** aan staat op de pagina [Functies](../administration/features.md).

Kwam er iets beschadigd binnen, of bestelde u te veel, dan boekt u de retour op de bestelling waarmee het kwam. De kaart **Retour naar de
leverancier** staat onder de leveringen, zodra er iets ontvangen is.

1. Bewaar uw wijzigingen op de bestelling en klik op **Retour boeken**.
2. Kies de **Datum** en de **Afhandeling**: wat u van de leverancier verwacht.
3. Vul bij **Reden** in waarom u het terugstuurt. Dat hoeft niet.
4. Vul per artikel bij **Nu terug** het aantal in. Meer dan er ontvangen is, kan niet; wat al eerder terugging, staat bij **Al terug**.
5. Klik op **Retour boeken**.

| Afhandeling | Wat er daarna gebeurt |
|---|---|
| **Vervanging** | Het aantal staat opnieuw open op de bestelling, en de status gaat terug naar **Deels geleverd** of **Besteld**. Komt de vervanging toe, dan ontvangt u ze als een gewone levering |
| **Creditnota** | De bestelling toont **Creditnota verwacht**, ook in de lijst, tot u op de kaart aanvinkt dat de creditnota binnen is. De creditnota zelf boekt u bij de [aankoopfacturen](purchase-invoices.md) |

![De kaart Retour naar de leverancier op een bestelling, met de datum, het artikel, het aantal, de afhandeling Creditnota verwacht met een vinkje en de reden, en de knop Retour boeken.](../images/bestelling-retour.png)

Lag het materiaal in de voorraad, dan zakt de voorraad met dat aantal. Werd het rechtstreeks op de werf geleverd, dan verandert de voorraad
niet.

Boekte u een retour verkeerd, klik dan op het rode kruisje achter de regel en bevestig. Wat uit de voorraad ging, komt er weer bij, en een
vervanging staat niet langer open op de bestelling.

!!! tip "Retour of reclamatie?"
    Een [reclamatie](#reclamaties) noteert u bij het ontvangen: wat niet bruikbaar is, komt dan nooit in de voorraad. Een retour gaat over
    materiaal dat u al ontvangen had.

## Leveringen te laat

Staat de functie **Inkoopopvolging** aan op [Functies](../administration/features.md), dan volgt Nimble de **Verwachte
leverdatum** op. Een bestelling is te laat wanneer die datum voorbij is en ze nog op **Besteld** of **Deels geleverd** staat. De
verwachte dag zelf is nog op tijd.

- In de lijst staat de datum in de kolom **Verwacht** in het rood, met bijvoorbeeld *2 d te laat*.
- Op de bestelling staat **… d te laat** naast de status.
- Het [dashboard](../getting-started/dashboard.md) toont de kaart **Leveringen te laat**.
- De ochtend na de verwachte datum krijgt de verantwoordelijke van het project van de bestelling een taak **Levering te laat**.
  Hangt de bestelling aan geen project, dan gaat de taak naar de **Verantwoordelijke voor bestellingen** op
  [Opvolging](../administration/lead-follow-up.md#inkoop). De taak vinkt vanzelf af bij de volledige ontvangst, het annuleren, het
  verwijderen of een nieuwe verwachte datum. Gaat ook die datum voorbij, dan komt er een nieuwe taak. Nimble mailt de leverancier niet.
  Zet u de opvolging aan, dan krijgen enkel de bestellingen die hooguit 14 dagen te laat zijn een taak. Oudere achterstand ziet u in de
  lijst en op het dashboard, zonder een golf taken.

Zonder verwachte leverdatum volgt Nimble niets op. Vul ze in bij het bestellen, en zet de nieuwe datum op de bestelling wanneer de
leverancier een andere belooft.

## De bestelbon afdrukken en mailen

**Bestelbon** toont de bewaarde bestelling als pdf: uw briefhoofd, de leverancier, de besteldatum en de gewenste levering,
het leveradres, en per regel de code van de leverancier (als die op de artikelfiche staat), het aantal, de prijs en het
totaal. Het **leveradres** is de werf van het project van de bestelling, en zonder project het adres van uw bedrijf. De
**Notitie** komt onderaan: zet daar dus enkel wat de leverancier mag lezen. Een bestelling in **Klad** draagt het woord
*ONTWERP* in de titel.

**Mailen naar de leverancier** opent een venster met zijn e-mailadres, het onderwerp en de tekst van het mailsjabloon
**Bestelbon naar de leverancier** (zie [Mailsjablonen](../settings/mail-templates.md)), en de bestelbon als bijlage. Pas
aan wat nodig is en klik **Versturen**.

- Staat de bestelling nog in **Klad**, dan gaat ze na het versturen op **Besteld**: wie mailt, heeft besteld. De
  bestelbon in de mail draagt daarom nooit *ONTWERP*.
- De mail staat daarna onder **Journaal** › **Mails** van de bestelling, en een kopie van de pdf bij de **Bijlagen**.
- Bewaar eerst: de bestelbon komt uit de bewaarde bestelling. Met onbewaarde wijzigingen vraagt Nimble om eerst te
  bewaren.
- De bestelbon en de mail volgen de **documenttaal** van de leverancier.

## De status

| Status | Betekenis |
|---|---|
| **Klad** | Nog niet verstuurd naar de leverancier |
| **Besteld** | Verstuurd, nog niets ontvangen |
| **Deels geleverd** | Een deel is binnen, er staat nog iets open |
| **Ontvangen** | Alles binnen en in de voorraad geboekt |
| **Geannuleerd** | Gaat niet door |

In het veld **Status** kiest u zelf enkel **Klad**, **Besteld** of **Geannuleerd**. **Deels geleverd** en
**Ontvangen** volgen uit het boeken van een levering; die kunt u niet met de hand kiezen.

!!! info "Wat telt als onderweg"
    Op de [Voorraadstand](../inventory/stock-level.md) telt enkel wat openstaat op een bestelling met status
    **Besteld** of **Deels geleverd**. Een bestelling in **Klad** telt nog niet mee.

Op een **geannuleerde** bestelling kan niets meer ontvangen worden.

## Een bestelling verwijderen

Klik op de fiche op **Verwijderen** en bevestig. De bestelling verdwijnt uit de lijst en komt in de
[prullenbak](../administration/recycle-bin.md). Van daaruit zet u ze met **Herstellen** terug.

## Waar de voorraad zichtbaar is

Na een ontvangst ziet u het resultaat onder **Voorraad → Artikelen**, op het tabblad **Voorraad** van het
artikel. Elke ontvangst staat daar als *Ontvangst bestelling* gevolgd door het bestelnummer. Zie
[Artikelen](../inventory/articles.md).

!!! info "Rechten per handeling"
    Met de functie **Rechten per handeling** aan vraagt versturen het recht **Documenten versturen** en goedkeuren het recht **Goedkeuren
    en definitief maken**, bovenop het bewerkrecht. Zonder dat recht ziet u de knop niet. Zie
    [Versturen en goedkeuren](../administration/roles.md#versturen-en-goedkeuren).

## Zie ook

- [Voorraadstand](../inventory/stock-level.md)
- [Aankoopfacturen](purchase-invoices.md)
- [Prijsaanvragen](price-requests.md)
- [Prullenbak](../administration/recycle-bin.md)
- [Werken met een fiche](../fiches.md)
