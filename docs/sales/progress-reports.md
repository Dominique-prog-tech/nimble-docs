# Vorderingsstaten

Met een **vorderingsstaat** factureert u een werf naar gelang van de uitvoering. Per staat legt u vast hoeveel
er tot nu toe gedaan is, de bouwheer of zijn architect keurt ze goed, en daarna wordt ze gefactureerd.

## Het scherm openen

Klik in de zijbalk op **Verkoop → Vorderingsstaten** voor alle staten over de projecten heen. De staten van één
project staan op de projectfiche, op het tabblad **Vorderingsstaten**. Dat tabblad verschijnt bij een project
met een aanvaarde offerte.

![De lijst Vorderingsstaten met twee staten van P2026-001: een goedgekeurde en een ingediende.](../images/vorderingsstaten-lijst.png)

Is een staat gefactureerd, dan staat het nummer van de factuur in de kolom **Factuur**. Klik op het nummer om de factuur
te openen. Is de factuur nog een klad, dan staat er *klad*. Het tabblad **Vorderingsstaten** op de projectfiche heeft
dezelfde kolom.

De kolom **Referentie** toont de referentie van elke staat. Zoekt u een staat op het bestelbonnummer van uw klant, typ
het nummer dan in het zoekvak boven de lijst.

## Een nieuwe staat

Op de projectfiche, tabblad **Vorderingsstaten**, klikt u op **Nieuwe vorderingsstaat**. De staat krijgt:

- de regels van de **aanvaarde offerte** van het project, met hun titels — elke regel is een **post**;
- het **goedgekeurde meerwerk** van het project, elk als eigen post onder de kop **Meerwerken**.

Heeft het project meer dan één aanvaarde offerte, dan staat elke offerte onder haar nummer. Optieregels en lege
regels van de offerte komen er niet op. Een volgende staat neemt de posten van de vorige over, plus meerwerk dat
intussen goedgekeurd is.

Bij **Referentie** staat meteen **Uw referentie** van de offerte, bijvoorbeeld het bestelbonnummer van de klant. Is dat veld
op de offerte leeg, dan staat er de naam van het project. Komen de posten uit offertes met een verschillende referentie,
dan staan die naast elkaar. U kunt de tekst aanpassen tot de staat goedgekeurd is.

Een nieuwe staat kan pas als de vorige **goedgekeurd** is: ze rekent verder op wat die vorige staat vastlegde.
Anders zegt het tabblad welke staat nog openstaat.

### Een offerte met een voorschot

Een aanvaarde offerte waarop al een voorschotfactuur **uitgereikt** is, komt niet op de staat: een staat trekt geen
voorschot af, en de klant zou het dan twee keer betalen. Zo'n offerte factureert u met **Factureren** op de offerte
zelf; die factuur trekt het voorschot af. Bovenaan de staat staat welke offerte dat is, zolang de staat nog niet
goedgekeurd is.

- Een voorschot in **klad** telt niet: de offerte komt gewoon op de staat. Die klad kan daarna niet meer uitgereikt
  worden; verwijder ze.
- Een voorschot dat volledig gecrediteerd is, telt evenmin.
- Een factuur in klad die u weggooide, houdt de offerte niet van de staat.

## De kop van de staat

Bovenaan de staat staan het nummer (bijvoorbeeld *Staat 2*), de klant, de datum, de status en het project. Is de
staat gefactureerd, dan staat er ook het nummer van de factuur, bijvoorbeeld *F-2026-0012*: klik erop om de factuur te
openen. Is de factuur nog een klad zonder nummer, dan heet de link **Naar de factuur**. Rechts staat het **Totaal incl. btw**: wat de klant
voor deze staat betaalt. Een offerte en een factuur hebben dezelfde kop. **Naar het project** bovenaan brengt u terug
naar de projectfiche.

## De posten invullen

![Een ingediende vorderingsstaat: per post de offerte, de vorige staat, deze staat en het cumulatief, met naast elke omschrijving een potlood. Onder de blokken uit de offerte en Meerwerken staat het blok Bijkomende posten met een extra afvoer en een minderwerk, daaronder de knoppen Post toevoegen en Nieuwe posten ophalen, en onderaan het totaalblok met Totaal van de opdracht.](../images/vorderingsstaat.png)

Per post vult u in hoeveel er **in totaal** uitgevoerd is, tot en met deze staat — niet enkel deze periode:

- in de kolom **Hoev.** onder **Cumulatief**, als hoeveelheid (m², lm, stuks …);
- of in de kolom **%**, als percentage van de offerte. Nimble rekent de hoeveelheid dan zelf uit. Dat is
  handig voor een forfaitaire post.

Nimble rekent de rest per post:

| Kolom | Wat het zegt |
|---|---|
| **Offerte** | Hoeveelheid, eenheidsprijs en bedrag van de post, uit de offerte of zoals u ze zelf invulde |
| **Vorige staat** | Wat er tot en met de vorige staat uitgevoerd was |
| **Deze staat** | Het verschil: wat deze staat bijvordert |
| **Cumulatief** | Wat er in totaal uitgevoerd is, met het percentage van de offerte |

Wie de vorige keer te veel vorderde, vult nu gewoon het juiste totaal in: **Deze staat** wordt dan negatief
en de post draagt het label *Minder dan vorige staat: een correctie*. Meer uitvoeren dan geofferd mag ook —
bij een vermeten post is dat gewoon — en de post draagt dan het label *Meer uitgevoerd dan geofferd*.

### De eerste staat van een project

Werd er voor dit project al gevorderd vóór u in Nimble begon, vul dan op de **eerste** staat bij **Vorige
staat** per post in hoeveel er al gefactureerd was. Op een volgende staat is die kolom vast: ze komt van de
vorige staat.

Heeft het project staten uit de vorige toepassing, dan staat boven de posten de knop **Overnemen uit de vorige
toepassing**. Hij vult **Vorige staat** voor u in:

- Nimble telt per post op wat de **gefactureerde** staten van de vorige toepassing vorderden. Een staat die daar nog
  op goedkeuring wacht, telt niet mee: die vordering maakt u opnieuw op deze staat, en factureert u in Nimble.
- Een lijn komt op een post als omschrijving en prijs gelijk zijn, of anders artikel en prijs, en enkel als er
  precies één post past.
- Wat niet op een post past, staat eronder met omschrijving, prijs, hoeveelheid en bedrag. Vaak is dat meerwerk dat
  niet in de offerte stond. Plaats het zelf, of laat het weg als het al afgerekend is.
- Was **Cumulatief** lager dan de nieuwe vorige staat, dan gaat het mee omhoog. Vul daarna in wat er sinds de laatste
  staat bijkwam.

De knop bewaart niets. Leg het resultaat naast uw laatste staat uit de vorige toepassing en klik dan op **Bewaren**.

## Posten aanpassen en toevoegen

Zolang een staat **In opmaak** of **Ingediend** is, past u haar posten zelf aan. Wat u in een venster invult, staat op
de staat zodra u op **Bewaren** klikt.

### Een post aanpassen of verwijderen

Klik op het potlood naast de omschrijving van een post. Het venster **Post aanpassen** opent.

- De **omschrijving**, de **eenheid** en de **hoeveelheid** kunt u altijd wijzigen.
- De **eenheidsprijs**, de **korting** (met de functie **Kortingen**) en de **btw** wijzigt u zolang er op die post nog niets gevorderd is. Daarna liggen ze vast,
  want de vorige staten rekenden met die prijs. Voor een verschil voegt u een bijkomende post toe.
- Bij een titel wijzigt u enkel de tekst.

Klik op **Toepassen** en daarna op **Bewaren**.

Een post waarop nog niets gevorderd is en waarvan het cumulatief op 0 staat, heeft naast het potlood ook een rood
kruisje: daarmee verwijdert u hem. Goedgekeurd meerwerk verwijdert u niet op de staat, want de volgende staat zou het opnieuw opnemen.

Weigert de klant meerwerk dat al op de staat staat, zet het dan op de werkbon op **Geweigerd** (zie [Meerwerken](../work/extra-work.md)).
De post krijgt op de staat een geel label:

- Is er nog niets van gevorderd, dan verwijdert u de post met het rode kruisje.
- Is er al van gevorderd, zet dan het cumulatief op 0. Deze staat trekt het bedrag weer af, en een volgende staat neemt de post
  niet meer over.

!!! note "Een offerte met korting"
    De korting op een regel gaat mee naar de post: elk bedrag op de staat is na korting. Een korting op het geheel staat
    op de staat als een eigen post met een negatief bedrag, één per btw-tarief. Vorder die post mee met het werk,
    bijvoorbeeld 50 % wanneer de helft van het werk gedaan is.

### Een post toevoegen

**Post toevoegen**, onder de posten, opent een leeg venster met de omschrijving, de eenheid, de hoeveelheid, de
eenheidsprijs en de btw. De btw staat al op het tarief dat het vaakst op de staat voorkomt.

De post komt onder de kop **Bijkomende posten**, op het scherm en op de afdruk. Zo ziet de bouwheer wat niet uit de
offerte komt. Een volgende staat neemt hem over, zoals de andere posten.

**Minderwerk** is een bijkomende post met een negatieve eenheidsprijs, bijvoorbeeld *1 st × -645,00* voor een
badkamermeubel dat de klant zelf levert.

!!! note "Een staat van nul of lager"
    Vordert een staat door minderwerk minder dan de vorige, dan staat er **Creditnota maken** in plaats van **Factureren**.
    Zie [Een staat die lager uitkomt](#een-staat-die-lager-uitkomt). Komt ze precies op nul uit, dan valt er niets te
    factureren en zegt Nimble dat.

### Nieuwe posten ophalen

**Nieuwe posten ophalen** toont wat er voor dit project nog niet op de staat staat:

- aanvaarde offertes waarvan geen enkele regel op de staat staat, en die niet apart gefactureerd zijn en geen
  uitgereikt voorschot hebben (zie [Een offerte met een voorschot](#een-offerte-met-een-voorschot));
- goedgekeurd meerwerk dat nog niet op de staat staat.

Vink aan wat erbij moet en klik op **Ophalen**. Een offerte komt op de staat onder haar nummer, met haar secties
als tussenkoppen, en haar posten beginnen op 0. Stond er tot dan één offerte zonder nummer op de staat, dan krijgt
die ook haar nummer als kop, zodat beide offertes op dezelfde manier staan.

Een **andere versie** van een offerte die al op de staat staat, verschijnt in de lijst met een waarschuwing en is
niet aangevinkt: ze toevoegen vordert hetzelfde werk twee keer. Pas dan liever de bestaande posten aan, of voeg toe
wat verschilt.

**Ophalen** bewaart meteen. Staat er nog iets ingetikt dat niet bewaard is, dan vraagt Nimble eerst om te bewaren.
Is er niets nieuws, dan opent er geen venster en zegt Nimble dat.

## Het totaal

Onder de posten staat:

- **Totaal van de opdracht** (de posten van de offertes, het meerwerk en de bijkomende posten samen) en **Totaal
  uitgevoerd (cumulatief)**;
- **Reeds gevorderd in vorige staten**;
- **Bedrag deze staat, excl. btw** — wat er gefactureerd wordt;
- de btw per tarief, zoals op de offerte, met de wettelijke vermelding bij verlegde btw;
- **Te betalen, incl. btw**.

## Van opmaak tot factuur

| Stap | Knop | Wat er gebeurt |
|---|---|---|
| **In opmaak** | **Bewaren** | U vult de posten in. Een staat in opmaak kan nog verwijderd worden |
| **Ingediend** | **Indienen** | De staat is naar de bouwheer of de architect. Aanpassen kan nog |
| **Goedgekeurd** | **Goedkeuren** | De staat ligt vast. **Goedkeuring intrekken** zet ze terug op Ingediend |
| **Gefactureerd** | **Factureren** | Er bestaat een factuur voor deze staat |

**Terug naar opmaak** brengt een ingediende staat terug in opmaak. Tekent de bouwheer op de werf, dan mag u
van **In opmaak** meteen naar **Goedgekeurd**.

Bestaat er al een latere staat, dan kan de goedkeuring niet meer weg: die latere staat rekent erop verder. Pas de hoeveelheden dan
aan op de laatste staat.

Rekent een btw-code 0 % zonder wettelijke vermelding, zoals een nultarief, dan staat er een gele melding bij het totaal. Met de functie
**Bevestigen bij 0 % btw zonder vermelding** vraagt Nimble het ook bij **Goedkeuren**. Gaat het om verlegde btw (medecontractant), klik dan
op **Annuleren** en kies eerst bij elke post de code voor verlegging: de factuur neemt de code van de staat over. Klopt het nultarief,
klik dan op **Toch goedkeuren**.

Klikt u op een stap terwijl er nog iets ingetikt staat dat niet bewaard is, dan bewaart Nimble het eerst.

## Afdrukken

**Afdrukvoorbeeld** maakt de staat als PDF voor de bouwheer: uw briefhoofd, de klant, alle posten met de
kolommen offerte, vorige staat, deze staat en cumulatief, het totaal met de btw, en een vak *voor akkoord*
om te ondertekenen. De meerwerken en de bijkomende posten staan elk onder hun eigen kop, zoals op het scherm. Het document volgt de taal van de klant. Een staat in opmaak draagt het merkteken
**ONTWERP**.

Met de functie **Btw per regel op het blad** staat er naast de eenheid een kolom **Btw**, met de btw-code van elke post, zoals
*21%* of *MC*.

Maakte u een eigen briefhoofd bij [Het factuursjabloon](../settings/document-templates.md#het-factuursjabloon), dan staat dat ook op de
staat, met uw naam, adres, btw-nummer en rekeningnummer onderaan elke bladzijde. De inleiding en de factuurvoorwaarden komen er niet op.
Drukt u een oudere staat opnieuw af, dan draagt ze het briefhoofd van vandaag.

## Mailen naar de klant

**Mailen naar de klant** (ook onderaan het afdrukvoorbeeld) opent het verzendvenster: het adres van de klant, een onderwerp en een tekst
in de taal van de klant, met het bedrag van de staat incl. btw, en de staat als PDF in bijlage. U kunt het adres, het onderwerp en de
tekst nog aanpassen voor u op **Versturen** klikt. De standaardtekst stelt u in bij [Mailsjablonen](../settings/mail-templates.md),
sjabloon **Vorderingsstaat naar de klant**.

Hebt u nog iets ingetikt dat niet bewaard is, dan vraagt Nimble eerst om te bewaren: de PDF toont de bewaarde staat.

Stond de staat nog **In opmaak**, dan vraagt Nimble na het versturen of ze op **Ingediend** mag, met vandaag als indieningsdatum. Kiest u
**Zo laten**, dan blijft ze in opmaak en zet u ze later zelf op Ingediend. Een staat die al ingediend of goedgekeurd is, kunt u opnieuw
mailen; haar status verandert dan niet.

Op de staat zelf ziet u daarna bij **Verstuurd** naar wie en wanneer ze gemaild werd, de laatste bovenaan, met wie in kopie stond.
De verstuurde mail en de PDF vindt u terug in het journaal van het project, bij **Mails** en **Bijlagen**.

## Factureren

Op een goedgekeurde staat maakt **Factureren** een **kladfactuur**: één regel per btw-tarief met het bedrag van
deze staat, bijvoorbeeld *Vorderingsstaat 3 — uitgevoerde werken t.e.m. 30/09/2026*. De PDF van de staat hangt
als bijlage aan de factuur. De **Referentie** van de staat komt op de factuur bij **Uw referentie**, met hoogstens
100 tekens. Het factuurnummer komt wanneer u de factuur definitief maakt — zie [Facturen](invoices.md).

Gooit u de kladfactuur weg, dan staat de staat weer op **Goedgekeurd** en kan ze opnieuw gefactureerd worden.

### Een staat die lager uitkomt

Komt een goedgekeurde staat lager uit dan de vorige, dan krijgt de klant geld terug. Een gele zin zegt hoeveel, en onderaan staat
**Creditnota maken**. Dat maakt een **kladcreditnota** met het verschil, op de laatste factuur uit een eerdere staat waar het bedrag
op past. Kijk ze na en maak ze definitief. Met **Naar de creditnota** opent u ze later opnieuw.

Is de factuur uit de vorige staat nog een klad, maak die dan eerst definitief: een creditnota verwijst naar een uitgereikte factuur.

### Een eerdere staat die nog openstaat

Maakt u een nieuwe staat, of factureert u er een, terwijl een eerdere staat goedgekeurd is maar nog niet gefactureerd of gecrediteerd,
dan toont Nimble het venster **Eerdere staat nog niet verrekend** met het bedrag. Dat bedrag komt niet vanzelf op een volgende factuur.
Klik op **Annuleren** en handel eerst die staat af, of kies **Toch doorgaan**.

### Opnieuw factureren na een creditnota

Klopt een factuur niet meer die al naar de klant ging, bijvoorbeeld door een verkeerde btw-code, dan zet u ze zo recht:

1. Maak op de factuur een [creditnota](invoices.md#creditnotas) voor het volledige bedrag, en maak ze definitief. De staat staat
   dan weer op **Goedgekeurd**. De creditnota toont bij **Vorderingsstaat** om welke staat het gaat.
2. Moet er iets veranderen aan de staat, klik dan op **Goedkeuring intrekken**, pas de post aan (zie
   [Een post aanpassen of verwijderen](#een-post-aanpassen-of-verwijderen)), bewaar en keur de staat weer goed. Zo neemt ook de
   volgende staat het juist over.
3. Klik op **Factureren**. U krijgt een nieuwe kladfactuur.

Crediteert u maar een deel, dan blijft de staat op **Gefactureerd**.

### Per post

Staat de functie **Factuur uit een vorderingsstaat per post** aan (zie [Functies](../administration/features.md)), dan
krijgt de factuur één regel per post die in deze staat bijkomt: de omschrijving, de hoeveelheid van deze staat, de
eenheid, de eenheidsprijs en de btw. De koppen van de offerte staan erboven, zoals op de offerte. Het totaal is
hetzelfde als dat van de staat.

- Een post waarvoor deze staat niets bijvordert, staat niet op de factuur. Een kop waaronder niets meer staat, ook niet.
  De staat zelf, als bijlage, toont alle posten met wat vorige keer gevorderd werd.
- Zou hoeveelheid maal prijs een cent verschillen van wat de staat voor die post vordert, dan staat de post er als 1
  maal het bedrag van deze staat, met de berekening eronder. Zo klopt het totaal altijd met de staat.
- In de e-factuur via Peppol gaan enkel de posten mee als lijn; de koppen staan op de PDF.

!!! note "Per staat of in één keer"
    Een project dat per vorderingsstaat gefactureerd wordt, factureert zijn offerte niet nog eens in één keer:
    op de offerte staat **Factureren** dan grijs, met de reden ernaast. Het werk van een offerte die later
    aanvaard werd, zet u op de open staat met **Nieuwe posten ophalen**.

## Staten met de status Oude toepassing

Een staat met de status **Oude toepassing** is alleen-lezen. U ziet er de datum, de referentie en het bedrag
van; posten staan er niet bij, en ze telt niet mee als vorige staat. Wat zulke staten al gefactureerd hebben, neemt
**Overnemen uit de vorige toepassing** over op de eerste staat in Nimble (zie hierboven).

### Een oude staat die u in Nimble factureerde

Factureert u een oude staat in Nimble, bijvoorbeeld met een of meer facturen die u zelf opmaakt, dan weet de oude staat dat
niet: zijn status komt uit de oude toepassing. Markeer hem dan als gefactureerd:

1. Open de staat en klik op **Als gefactureerd markeren**.
2. Vul bij **Gefactureerd met** in met welke factuur of facturen, bijvoorbeeld *2026-208 en 2026-209*.
3. Klik op **Bewaren**.

De staat heet daarna **Gefactureerd (oude staat)**, en telt mee als gefactureerd bij **Overnemen uit de vorige toepassing**
op een volgende staat. Wat u bij **Gefactureerd met** invulde, staat in de kolom **Factuur** van de lijst. Vergist? Klik
op **Gefactureerd met…** en daarna op **Markering wissen**.

De knop staat er niet bij een oude staat die in de oude toepassing al gefactureerd was: die telt al mee.

!!! info "Rechten per handeling"
    Met de functie **Rechten per handeling** aan vraagt versturen het recht **Documenten versturen** en goedkeuren het recht **Goedkeuren
    en definitief maken**, bovenop het bewerkrecht. Zonder dat recht ziet u de knop niet. Zie
    [Versturen en goedkeuren](../administration/roles.md#versturen-en-goedkeuren).

## Zie ook

- [Projecten](../work/projects.md) — het tabblad Vorderingsstaten op de projectfiche
- [Offertes](quotes.md) — de posten van een staat komen uit de aanvaarde offerte
- [Meerwerken](../work/extra-work.md) — goedgekeurd meerwerk komt als post op de staat
- [Facturen](invoices.md) — de factuur uit een staat definitief maken
