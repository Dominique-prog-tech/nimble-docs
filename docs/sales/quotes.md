# Offertes

Een offerte is uw prijsvoorstel aan een klant. U bouwt ze op uit **blokken** met daarin regels — werken,
materialen en uren. Daarna volgt u op of de klant ze aanvaardt, en maakt u er een factuur van.

## Het scherm openen

Klik in de zijbalk op **Verkoop → Offertes**.

## De lijst en het bord

Links bovenaan kiest u tussen twee weergaven: **Lijst** en **Bord**. Uw keuze wordt bewaard: opent u het
scherm later opnieuw, dan staat het op de weergave die u het laatst gebruikte.

### Lijst

![De offertelijst met de kolommen Nummer, Klant, Datum, Geldig tot, Bedrag, Status en Verkoper, en rechts het begin van Verwachte beslissing. Twee verstuurde
offertes zijn over hun geldigheidsdatum: de kolom Geldig tot toont in het rood Verlopen.](../images/offertes-lijst.png)

| Kolom | Wat u ziet |
|---|---|
| **Nummer** | Het offertenummer. Varianten en versies dragen een achtervoegsel, zoals `-A` of `-v2` |
| **Klant** | Voor wie de offerte is |
| **Datum** | De datum van het voorstel |
| **Geldig tot** | Tot wanneer de prijs geldt. Is een verstuurde offerte over die datum, dan staat er in het rood **Verlopen**. Wijst u ernaar, dan ziet u hoelang al, bijvoorbeeld *Verlopen sinds 10 dagen* |
| **Bedrag** | Het totaal inclusief btw |
| **Status** | Klad, Verstuurd, Aanvaard, Geweigerd of Vervangen |
| **Verkoper** | Op wiens naam de offerte staat. Enkel met de functie **Verkoopoverzicht per verkoper** aan |

Naast de weergaveknoppen staat een keuzelijst om snel af te bakenen: **Klad**, **Verstuurd**, **Aanvaard**,
**Geweigerd**, **Vervangen**, **Oude versies** of **Verlopen**, telkens met het aantal erachter. Een keuze die nergens voorkomt, staat er
niet bij. Rechts staan **Nieuwe offerte**, **Exporteren** en het zoekveld.

**Dubbelklik** een rij om de offerte te openen.

Komt u hier via een cijfer op het [verkoopoverzicht](statistics.md#verkoopoverzicht), dan toont de lijst enkel de offertes achter dat
cijfer, met bovenaan een balk die zegt wat u ziet. **Filter wissen** toont weer de hele lijst.

Rechts van de lijst staat de smalle balk **Journaal**. Klapt u die open, dan ziet u de taken, notities,
bijlagen, mails en het logboek van de offerte die u in de lijst aangeklikt hebt, zonder ze te openen.

### Bord

![Het offertebord met de vier statuskolommen Klad, Verstuurd, Aanvaard en Geweigerd.](../images/offertes-bord.png)

Het bord verdeelt dezelfde offertes over vier kolommen: **Klad**, **Verstuurd**, **Aanvaard** en
**Geweigerd**. Elke kaart toont de klant, het nummer, het bedrag, de datum en tot wanneer de offerte geldig
is. Is de geldigheid van een verstuurde offerte verstreken, dan staat er *Geldigheid verstreken*.

Een **vervangen** versie staat niet op het bord: het bord toont wat nog moet gebeuren. U vindt ze in de
lijst, met de keuze **Vervangen**.

Hetzelfde geldt voor een **oude versie**: een klad of verstuurde versie waarvan u al een nieuwere versie verstuurd hebt.
De klant bekijkt enkel de nieuwe, dus de lijst en het bord tonen enkel die, en tellen het bedrag ook maar één keer. De
oude versie houdt haar status; u vindt ze in de lijst met de keuze **Oude versies**. Een aanvaarde versie blijft altijd
staan: zolang de nieuwe niet aanvaard is, is zij de afspraak. Voor een oude versie vertrekt er ook geen automatische
herinnering en komt er geen opvolgtaak.

- **Klik** een kaart om de offerte te openen.
- **Sleep** een kaart naar een andere kolom om de status te wijzigen. Mag die wissel niet, dan leest u
  waarom en blijft de kaart staan.
- Met de dubbele pijl rechts in de kolomkop klapt u een kolom **in**: ze wordt een smalle strook met haar naam en het
  aantal kaarten. Klik de pijl opnieuw om ze uit te klappen. Welke kolommen ingeklapt zijn, onthoudt Nimble per gebruiker.

## Een nieuwe offerte

Klik op **Nieuwe offerte**. U vult eerst het blok **Offertegegevens** in. Links staat voor wie en waarover de offerte gaat (nummer,
klant, adres, project, lead, uw referentie), rechts wanneer en hoe (datum, geldig tot, verkoper, prijzen op het blad,
facturatieschema).

| Veld | Betekenis |
|---|---|
| **Nummer** | Laat u het leeg, dan krijgt de offerte bij het bewaren het volgende nummer (`OFF-2026-0001`). Vult u zelf een nummer in, dan blijft dat staan; het moet uniek zijn |
| **Klant** | Verplicht. Kies uit uw [relaties](../relations.md). Onder het veld staat **Naar de klantfiche**: zo past u de klant aan. Heeft u nog wijzigingen die niet bewaard zijn, dan vraagt Nimble eerst of u weg wilt. De knop staat er ook op een offerte die afgesloten is |
| **Adres** | Enkel zichtbaar als de klant extra [adressen](../relations.md#tabblad-adressen) heeft. Leeg = het hoofdadres van de klant; de grijze tekst zegt welk adres het is. Of kies een ander adres van de klant. Zodra de offerte verstuurd, aanvaard of geweigerd is, ligt het adres vast op de offerte: het staat er dan als tekst, met *bewaard op het stuk* erachter |
| **Project** | Optioneel. Hangt de offerte aan een project, dan hoort ze bij het dossier van dat project. Het geldt voor alle versies en varianten van de offerte, en u kunt het ook na het aanvaarden nog kiezen of wijzigen |
| **Datum** | Verplicht. De datum van het voorstel; staat standaard op vandaag |
| **Geldig tot** | Optioneel. Tot wanneer uw prijs geldt. Een nieuwe offerte krijgt een voorstel: de datum plus het aantal dagen bij **Nieuwe offerte geldig (dagen)** op de [bedrijfsfiche](../settings/company-profile.md#financiele-instellingen). Verzet u de datum, dan schuift het voorstel mee. Een datum die u zelf kiest of leegmaakt, blijft staan |
| **Verwachte beslissing** | Enkel met de functie **Verwachte beslissing op offertes** aan. Wanneer de klant zou beslissen, bijvoorbeeld na een telefoon. De klant ziet deze datum niet: wijzigt u enkel dit veld op een verstuurde offerte, dan vraagt Bewaren geen nieuwe versie. Het [verkoopoverzicht](statistics.md#verwachte-beslissingen) telt de offertes per maand; de offertelijst krijgt er een kolom voor |
| **Uw referentie** | Optioneel. Het kenmerk van de klant: zijn bestelbonnummer, dossier of werf. Het staat op de offerte bij de datums en gaat mee naar de factuur en naar een nieuwe vorderingsstaat. U kunt het ook na het aanvaarden nog invullen — de klant stuurt zijn bestelbon vaak samen met zijn akkoord. Op een aanvaarde offerte wordt het meteen bewaard |
| **Onderwerp** | Enkel met de functie **Onderwerp op offertes** aan. Een korte omschrijving, bijvoorbeeld *Vervanging ketel*. U ziet ze in de lijst en op het bord en vindt de offerte ermee terug in het zoekvenster. De klant ziet het onderwerp niet |
| **Notitie op de offerte** | Optioneel. Deze tekst staat onderaan op de offerte van de klant, bijvoorbeeld een voorwaarde of een woord uitleg |
| **Verkoper** | Op wiens naam de offerte in de [statistieken](statistics.md#marges) staat. Een nieuwe offerte krijgt een voorstel: de verkoper van de lead, anders de verantwoordelijke van die lead, anders de verkoper van het gekozen project, anders uzelf. Een nieuwe versie en het project bij de aanvaarding nemen de verkoper over. Op een aanvaarde offerte kunt u hem nog wijzigen; dat wordt meteen bewaard |
| **Prijzen op het blad** | Hoe de prijzen op het document staan: **Per regel**, **Enkel per blok** of **Enkel het totaal**. Een nieuwe offerte neemt de keuze van de [bedrijfsfiche](../settings/company-profile.md). Zie [Prijzen op het blad](#prijzen-op-het-blad) |
| **Foto's van de artikelen op de offerte** | Zet bij elke regel met een artikel de foto van dat artikel op het document |
| **Niet opvolgen** | Geen opvolgtaak voor deze offerte, ook als uw bedrijf verstuurde offertes opvolgt. Zie [Een opvolgtaak en een herinnering](#een-opvolgtaak-en-een-herinnering) |
| **Facturatieschema** | **Standaard van het bedrijf**, **Eigen schema** of **Geen schema**. Enkel met de functie **Facturatieschema** aan. Zie [Een facturatieschema](#een-facturatieschema) |
| **Lead** | Enkel zichtbaar bij een offerte die u met **Offerte maken** op een lead maakte: de lead waaruit ze komt, met een link naar zijn fiche. Wordt deze offerte — of een nieuwe versie ervan — aanvaard, dan gaat die lead vanzelf naar **Gewonnen**. Zie [Leads](../crm/leads.md#een-offerte-maken-voor-een-lead) |
| **Opmeting** | Enkel met de functie **Opmeting** aan. Een link naar de [opmeting](../crm/opmeting.md) waaruit de offerte ingevuld is, en naar die van haar lead |

Onder de offertegegevens staat meteen een eerste blok. U kunt dus al regels toevoegen, een
[sjabloon invoegen](#een-sjabloon-gebruiken) of de [btw voor alle regels](#btw-voor-alle-regels) kiezen voor u de offerte
bewaart. Klik daarna op **Bewaren**: de blokken en regels worden mee bewaard.

Ontbreekt er een verplicht veld, dan staat bovenaan de fiche welk. Hebt u iets gewijzigd en nog niet bewaard,
dan staat *Niet bewaard* bovenaan, na de status.

## De offertefiche

Bovenaan staan het nummer, de klant, de datum en de status van de offerte. Rechtsboven staat het **Totaal incl. btw**;
dat blijft staan wanneer u naar beneden scrolt. Een factuur en een vorderingsstaat hebben dezelfde kop.

![De fiche van offerte OFF-2026-0002-v3 voor Familie Peeters-Claes: bovenaan het nummer, de klant, de datum en rechts het
Totaal incl. btw van € 3.298,72; daaronder de Offertegegevens met nummer, datum, klant, geldig tot, verwachte beslissing, verkoper, prijzen
op het blad, facturatieschema, project en uw referentie, de balk Versies met v1, v2 en v3, het vinkje Marges tonen en het
eerste blok met de regels. Onderaan de knoppen Bewaren,
Afdrukvoorbeeld, Mailen, Markeren als aanvaard, Weigeren, Meer…, Annuleren en Verwijderen.](../images/offerte-fiche.png)

De fiche heeft de tabbladen **Offerte** en **Journaal**, met daaronder **Taken**, **Notities**, **Bijlagen**, **Mails** en **Logboek**. Hoe
die laatste vijf werken, leest u in [Werken met een fiche](../fiches.md). Staat de functie **Prijsaanvragen** aan, dan staat na
**Taken** ook **Prijsaanvragen**: de [prijsaanvragen](../purchasing/price-requests.md) van deze offerte met hun stand.

Kwam de offerte binnen via de koppeling met een ander programma (de API), dan staat na de status **Aangemaakt via** met de naam van dat programma. Zo'n offerte staat altijd in klad: u werkt ze verder af en verstuurt ze zelf. Zolang niemand die offertes mag bewerken de fiche opende, meldt het belletje rechtsboven hoeveel zulke offertes er zijn.

Is de offerte verstuurd of online voorgelegd, dan staan er in het blok Offertegegevens extra regels:

- **Verstuurd op** — wanneer de offerte verstuurd is, en naar welk adres als ze gemaild werd. Zette u ze met **Markeren als verstuurd** op Verstuurd, dan staat er enkel het tijdstip.
- **Online voorgelegd** — de link die de klant krijgt, met de datum tot wanneer ze geldig is. U kunt die
  link kopiëren en zelf doorsturen.
- **Geopend**: hoe vaak de klant de online offerte opende, en wanneer. Enkel met de functie **Offerte geopend**, zie
  [Weten wanneer de klant de offerte opende](#weten-wanneer-de-klant-de-offerte-opende).

## Blokken en regels

Een offerte is een **document**, geen boodschappenlijstje. U verdeelt het werk in blokken met een kop
erboven — "Voorbereidende werken", "Dakbedekking", "Afwerking" — zodat de klant leest wat hij koopt.

![Het blok Materiaal van een offerte: bovenaan de kop met het vinkje subtotaal en de links + regel en + artikel,
daaronder drie regels met omschrijving, optie, aantal, eenheid, btw van 6%, prijs, korting en netto — een condensatieketel,
acht radiatoren en acht radiatorkranen — en onderaan het Subtotaal blok van € 3.637,00.](../images/offerte-blok-regels.png)

- **+ Blok toevoegen** (onder het laatste blok) maakt een nieuw blok.
- De **kop** van het blok typt u bovenin. Laat u die leeg, dan toont de offerte geen kop.
- Een blok met een kop maar zonder regels is een **titel**: *Gelijkvloers* boven de blokken *Elektriciteit* en *Sanitair* staat zo op de
  offerte van de klant, zonder bedrag. Staat er na zo'n blok niets meer, dan komt de titel niet op het blad. Onder elk leeg blok leest u
  wat er gebeurt.
- **subtotaal** aanvinken toont het totaal van dat blok onder de regels, als *Subtotaal blok*.
- Het rode ✕ naast de kop verwijdert het blok met zijn regels. Die knop staat er zodra er meer dan één blok
  is. Staan er regels in het blok, dan vraagt Nimble eerst een bevestiging, met het aantal regels.
- Met de pijltjes **↑** en **↓** links van de kop verschuift u het blok met zijn regels, een plaats naar boven of naar beneden. Heeft het
  blok onderblokken (ingesprongen eronder), dan verhuizen die mee. Een onderblok schuift enkel tussen de andere onderblokken van
  hetzelfde blok.

Per blok hebt u twee manieren om een regel toe te voegen:

- **+ regel** — een lege regel die u zelf beschrijft.
- **+ artikel** — kies een artikel uit uw [catalogus](../inventory/articles.md). Omschrijving, eenheid en
  verkoopprijs komen mee. De regel komt in dát blok terecht.

Kopiëren gaat zo:

- Het **kopieericoon** naast het rode ✕ van een regel zet een kopie van die regel er meteen onder, met artikel, aantal,
  prijs, btw en optie. Het aantal is meteen klaar om aan te passen.
- **Blok kopiëren** in de kop van een blok zet een kopie van het blok met al zijn regels meteen onder het origineel, met zijn
  onderblokken erbij.

![Het venster Artikel kiezen, met nummer, omschrijving, familie en prijs.](../images/offerte-artikelzoeker.png)

!!! tip "Zoek op nummer of op omschrijving"
    In het venster **Artikel kiezen** typt u een artikelnummer, een deel van de omschrijving, of allebei.
    "DIE weekend" vindt het artikel `DIE-9002 — Werkuur installateur — weekend`. Bij een dienst staat
    **Dienst** achter de familie en de eenheid, bij een
    [offerteartikel](../inventory/articles.md#de-soort-van-een-artikel) **Offerteartikel**.

### Een prijsafspraak inladen

Geldt er voor de klant op de offertedatum een [prijsafspraak](price-agreements.md), dan staat boven de regels
*Voor deze klant geldt op de offertedatum een prijsafspraak:* met een knop **'…' inladen**. Die zet alle posten
van de afspraak op de offerte, met de afgesproken prijs en hoeveelheid 0, elk onder zijn hoofdstuk. Een artikel dat
u met **+ artikel** kiest, krijgt ook de afgesproken prijs. Zo'n regel draagt het kenmerk **Prijsafspraak**, tot u
de prijs met de hand wijzigt.

Wijzigt u daarna de klant of de offertedatum en geldt er nu een andere prijs, dan verschijnt boven de regels een melding
met per regel de oude en de nieuwe prijs, bijvoorbeeld *Kabel XVB 3G2,5: € 2,95 → € 2,50*. Met **Prijzen aanpassen** zet u
die regels op de prijs die nu geldt. Doet u niets, dan blijven uw prijzen staan: Nimble wijzigt een prijs nooit vanzelf.
Bewaart u met de oude prijs, dan verdwijnt het kenmerk **Prijsafspraak** van die regel.

Staan er bij het afdrukken of mailen nog regels met hoeveelheid 0 op, dan waarschuwt Nimble.

### Een staffelprijs

Heeft een artikel een [verkoopstaffel](../inventory/articles.md#de-verkoopstaffel), dan krijgt een regel met dat artikel
de prijs van de hoogste staffel die het aantal haalt. Wijzigt u het aantal, dan volgt de prijs de staffel; onder de eerste
staffel geldt de verkoopprijs van het artikel. Een prijsafspraak met de klant gaat voor de staffel.

Een regel met een staffelprijs draagt het kenmerk **Staffel**, zoals een regel uit een prijsafspraak het kenmerk
**Prijsafspraak** draagt. Typt u de prijs zelf, dan verdwijnt het kenmerk en blijft uw prijs staan, ook als u het aantal wijzigt. Het
kenmerk blijft bij de regel bewaard. Wijzigt iemand later de staffel van het artikel, dan blijft de prijs op de offerte
staan.

### Een prijsaanvraag naar een leverancier

Hebt u voor een deel van het werk eerst een prijs nodig van een leverancier of onderaannemer, kies dan onder **Meer…**
**Prijsaanvraag naar een leverancier…**. In het venster kiest u:

- de **leverancier of onderaannemer**;
- tegen wanneer u het **antwoord** wilt (standaard over een week);
- welke **blokken** meegaan, als de offerte er meer dan één heeft.

**Voorbeeld** toont de prijsaanvraag als pdf, **Mail opstellen** opent het mailvenster met het sjabloon **Prijsaanvraag
naar een leverancier** (zie [Mailsjablonen](../settings/mail-templates.md)). De posten gaan mee met hun omschrijving,
aantal en eenheid, **zonder één prijs**: uw verkoopprijs met marge hoort niet bij de leverancier. Het nummer van deze
offerte staat erop als uw referentie, met de werf als het project een werfadres heeft.

De mail staat daarna onder **Journaal** › **Mails** van de offerte, en een kopie van de pdf bij de **Bijlagen**. Bewaar de
offerte eerst: de prijsaanvraag komt uit de bewaarde offerte. Het antwoord van de leverancier leest u in zoals hieronder.

Staat de functie **Prijsaanvragen** aan op [Functies](../administration/features.md), dan heet de handeling **Prijsaanvraag…**.
Ze maakt dan een prijsaanvraag met een eigen nummer: u stuurt dezelfde posten naar meerdere leveranciers of onderaannemers,
vergelijkt hun antwoorden en neemt de gekozen prijs over als kostprijs op de offerteregels. Zie
[Prijsaanvragen](../purchasing/price-requests.md).

### Een leveranciersofferte inlezen

Krijgt u voor een deel van het werk een offerte van een leverancier (ramen, een warmtepomp, een keuken), dan leest de AI
haar regels voor u. Kies onder **Meer…** de handeling **Leveranciersofferte inlezen** en sleep de offerte van de
leverancier in het venster (pdf, JPG, PNG of WebP).

- De AI leest per regel de omschrijving, het aantal, de eenheid en de netto prijs. U ziet ze in een lijst, met de
  **inkoopprijs** en de **verkoopprijs**.
- Vul uw **marge** in procent in: Nimble rekent de verkoopprijs zo dat die marge op de verkoopprijs overblijft, dezelfde marge die u bij *Marges tonen* ziet. Nimble stelt **Marge groen vanaf (%)** van uw bedrijfsfiche voor. Vink af wat niet mee moet.
- Met **Toevoegen aan de offerte** komen de regels in een blok met de naam van de leverancier en zijn offertenummer
  (die naam kunt u aanpassen). Ze krijgen het btw-tarief van de laatste regel, zoals bij **+ regel**.
- **Niets wordt bewaard tot u de offerte bewaart**, behalve de artikels die u laat aanmaken (zie hieronder). Kijk de regels na: de AI kan zich vergissen. Wijkt de som van de
  regels af van het totaal op de offerte van de leverancier, of kon de AI een prijs niet lezen, dan zegt het venster dat.
- De inkoopprijs en de artikelcode van de leverancier komen **niet** op de offerte van de klant.
- De offerte van de leverancier hangt daarna als bijlage aan deze offerte (*Leveranciersofferte, gelezen door de AI*).

#### Artikels aanmaken uit de gelezen regels

Wie artikelen mag bewerken en de financiële gegevens mag zien, krijgt in de lijst een kolom **Als artikel aanmaken**. Vink
er de regels aan die een artikel moeten worden, bijvoorbeeld een raam of een toestel dat u vaker aanbiedt. Standaard staat
geen enkel vinkje aan: wie niets aanvinkt, krijgt de regels zoals vroeger, zonder artikel.

- Zodra er een regel aangevinkt is, verschijnt een blok met **Leverancier** en **Familie van de nieuwe artikels**. Nimble
  zoekt de leverancier die de AI las onder uw leveranciers en vult hem in als er precies één past; anders kiest u hem zelf.
  Hebt u bij die leverancier al eens een prijslijst ingelezen, dan stelt Nimble de familie van toen voor.
- Een **nieuw artikel** krijgt het artikelnummer van de leverancier, de omschrijving, de eenheid en de gekozen familie. De
  leverancier wordt zijn voorkeursleverancier, met de gelezen prijs als aankoopprijs.
- **Bestaat het artikel al** bij deze leverancier (hetzelfde artikelnummer), dan krijgt de regel dat artikel en verandert zijn
  prijs **niet**: een offerte is één prijs voor één klus. Een nieuwe prijs zet u met
  [een prijslijst inlezen](../inventory/articles.md#een-prijslijst-inlezen).
- Achter elk vinkje staat wat er zal gebeuren: *Wordt een nieuw artikel*, *Bestaat al bij deze leverancier*, of waarom het
  niet kan. Een regel zonder artikelnummer kunt u niet aanvinken. Een eenheid die Nimble niet kent, een artikelnummer dat al
  bij een ander artikel hoort of een ontbrekende familie geeft geen artikel; de regel komt dan als vrije regel in de offerte.
- De artikels worden aangemaakt bij **Toevoegen aan de offerte**, dus vóór u de offerte bewaart. Ze blijven bestaan, ook als
  u de offerte daarna niet bewaart.
- Ontbreekt de leverancier of de familie, dan zegt het venster dat en voegt het nog niets toe. Lukt het aanmaken van een
  artikel niet, dan meldt Nimble welk, en komt die regel als vrije regel in de offerte.

 en toestemming voor documentanalyse, zoals bij het
[laten lezen van een aankoopfactuur](../purchasing/purchase-invoices.md#laten-lezen-door-de-ai). De kosten betaalt u
rechtstreeks aan uw AI-leverancier.

### Een sjabloon gebruiken

Maakt u vaak een gelijkaardige offerte, bewaar dan de blokken en regels als **sjabloon**.

- **Meer…** → **Opslaan als sjabloon**: geef een naam, bijvoorbeeld *Badkamer standaard*, en klik **Bewaren**. Het sjabloon
  bewaart de blokken en regels van deze offerte, zonder klant.
- **Meer…** → **Sjabloon invoegen**: kies een sjabloon en klik **Invoegen**. De blokken en regels komen onderaan deze offerte bij.
  Een regel met een artikel krijgt de prijs van vandaag: de prijsafspraak van de klant, anders de verkoopprijs. Een regel zonder
  artikel houdt de bewaarde prijs. Bewaar daarna de offerte.
- Een sjabloon dat u niet meer nodig hebt, verwijdert u met het rode ✕ in het venster **Sjabloon invoegen**. Het gaat naar de
  [prullenbak](../administration/recycle-bin.md). Offertes die ermee gemaakt zijn, blijven zoals ze zijn.

**Sjabloon invoegen** kan ook op een nieuwe offerte, vóór u ze de eerste keer bewaart.

### Maten koppelen aan een sjabloon

Staat **Opmeting** aan bij [Functies](../administration/features.md), dan kan een sjabloon zijn hoeveelheden uit een
[opmeting](../crm/opmeting.md) halen.

1. Klik op **Meer…** → **Sjabloon invoegen** en klik bij het sjabloon op **Maten**. In het venster **Offerte maken uit een opmeting** heet
   dezelfde knop **Maten koppelen aan dit sjabloon**.
2. Kies per regel de **Maat**: een getal van een van uw [opmetingsbladen](../administration/survey-sheets.md). Laat ze leeg voor een vast aantal.
3. Vul bij **Toeslag %** een percentage in voor snijverlies, als u dat wilt. 116 m² met 5 % wordt 121,8.
4. Klik op **Bewaren**.

![Het venster Maten in sjabloon Badkamer volgens opmeting: per regel het vaste aantal, de gekozen maat en de toeslag. Vloertegels leveren en plaatsen haalt haar hoeveelheid uit de maat Vloertegels met een toeslag van 10 procent, Dichtheidsproef en oplevering heeft geen maat en houdt haar vaste aantal.](../images/sjabloon-maten-koppelen.png)

De maten vullen de offerte wanneer u ze maakt vanaf een opmeting, met **Offerte maken**. Gebruikt u **Sjabloon invoegen**, dan krijgen de regels
hun vaste aantal. Maakt u met **Opslaan als sjabloon** een nieuw sjabloon, koppel dan ook daar de maten.

### De regelvelden

| Veld | Betekenis |
|---|---|
| **Omschrijving** | Wat de klant leest. Vrij aanpasbaar, ook bij een artikel uit de catalogus |
| **optie** | De regel staat mét prijs op de offerte maar telt **niet** mee in het totaal |
| **onderdelen op het blad** | Enkel bij een samengesteld artikel. Aangevinkt staan de onderdelen ingesprongen onder de regel op het document, met hun aantal en eenheid maar zonder eigen prijs: de klant ziet waaruit de post bestaat en betaalt de prijs van de post |
| **+ toelichting** | Een extra tekst onder de omschrijving, bijvoorbeeld een merk of een voorwaarde |
| **Aantal** | Mag decimalen bevatten (0,25 uur) |
| **Eenh.** | Stuks, uren, meter — komt mee met het artikel |
| **Btw** | De [btw-code](../administration/vat-codes.md) van deze regel. De open lijst toont wat elke code betekent |
| **Prijs** | De eenheidsprijs |
| **Korting** | In procent, enkel met de functie **Kortingen** (zie [Korting geven](#korting-geven)) |
| **Netto** | Aantal × prijs, min de korting, berekend |

Met de pijltjes ↑ en ↓ verplaatst u een regel binnen zijn blok. Het rode ✕ verwijdert ze. Een regel
*— witregel —* is enkel witruimte op het document; ook die kunt u verplaatsen of verwijderen. Een **tussentitel**
binnen een blok staat vet als kop, zonder aantal, eenheid, btw of prijs; ook die verplaatst of verwijdert u zo.

!!! tip "Een nieuwe regel krijgt de btw van de vorige"
    Een nieuwe regel krijgt de btw-code van de laatste regel op de offerte. Werkt u met medecontractant, dan
    hoeft u dat dus niet op elke regel opnieuw te kiezen. Op een lege offerte krijgt de eerste regel de
    [btw-code van de klant](#de-btw-code-van-de-klant), en anders de eerste code uit uw lijst met btw-codes.

### Btw voor alle regels

Staat de offerte al vol en moet alles naar een ander tarief, bijvoorbeeld van 21 % naar 6 % voor een renovatie,
of na een ingevoegd sjabloon met een ander tarief:

1. Kies **Meer…** → **Btw voor alle regels…**.
2. Kies de btw-code. Het venster zegt hoeveel regels ze krijgen.
3. Klik **Toepassen**, en daarna **Bewaren**.

Titels, tussenkoppen en witregels blijven zoals ze zijn; een optieregel krijgt de code wel. Zolang u niet bewaard
hebt, zet **Annuleren** alles terug. Op een aanvaarde of geweigerde offerte staat de handeling er niet.

### De btw-code van de klant

Met de functie **Btw per klant** aan begint een nieuwe offerte met de btw-code die op de
[klantfiche](../relations.md#blok-btw-op-offertes-en-facturen) staat. Heeft de klant een code zonder btw, zoals medecontractant,
dan krijgen ook de regels uit een sjabloon die code.

Kiest u een andere klant, of kopieert u een oude offerte, dan verandert Nimble de regels niet vanzelf. Onder de totalen staat dan
hoeveel regels een andere btw-code hebben dan die van de klant. De knop **Alle regels op … zetten** zet ze in één keer om; klik
daarna op **Bewaren**. Heeft de klant een Belgisch btw-nummer maar nog geen btw-code, dan zegt de melding dat ook.

## De totalen

Onder de blokken staat de opsplitsing:

![De totalen van een offerte: bovenaan het Subtotaal en het lege veld Korting op het geheel, daaronder Totaal excl. btw € 5.434,00, Btw 6% over € 5.434,00 € 326,04, en Totaal incl. btw
€ 5.760,04.](../images/offerte-totalen.png)

- **Totaal excl. btw**.
- Eén regel per btw-tarief, met het bedrag waarover die btw berekend is — bijvoorbeeld *Btw 6% (over
  € 2.418,00)*.
- **Totaal incl. btw**.
- Daaronder de wettelijke vermelding die bij een btw-code hoort, zoals de tekst bij verlegde btw. Die
  vermelding staat ook op het document. Bij verlegde btw staat op de offerte de korte zin; de volledige vermelding, met
  de termijn om te betwisten, komt op de factuur.

!!! info "Hoe de btw gerekend wordt"
    Nimble rekent de btw één keer per tarief: over de som van de regels aan dat tarief, afgerond op de cent.
    Zo rekent ook de Europese norm voor e-facturen, en zo blijven offerte en factuur tot op de cent gelijk.
    Offertes die vroeger gemaakt zijn, rekenden de btw per regel en houden hun bedragen.

Rekent een btw-code 0 % zonder wettelijke vermelding, dan staat er een waarschuwing. Kijk dan na of dat
klopt: bij verlegde btw, een intracommunautaire levering of uitvoer hoort de reden op het document te staan.

Staan er optieregels op de offerte, dan komt daar **Opties (incl. btw, niet in het totaal)** onder. Twee
dingen om te weten bij dat bedrag:

- Het telt **niet** mee in het totaal erboven. Kiest de klant de optie, dan komt het bedrag er nog bij. Legt u
  de offerte [online voor](#opties-op-de-online-offerte), dan vinkt de klant de opties daar zelf aan.
- Het is **inclusief btw**, terwijl de optieregel zelf haar bedrag exclusief btw toont — net als elke
  andere regel. De twee getallen horen dus te verschillen.

### Korting geven

Met de functie **Kortingen** (zie [Functies](../administration/features.md)) geeft u korting op een regel, op het
geheel, of op allebei:

- **Op een regel**: vul in de kolom **Korting** een percentage in. **Netto** toont het bedrag na korting.
- **Op het geheel**: vul onder de regels **Korting op het geheel** in en kies **%** of **€**. Een bedrag in euro is
  exclusief btw. Wisselt u van % naar €, dan vult u het getal opnieuw in.

![Een offerte met korting: in de kolom Korting staat 10 bij de eerste regel, en onder de regels staan het Subtotaal, Korting op het geheel met 5 en de keuze %, en het totaal na korting.](../images/offerte-korting.png)

De korting op het geheel geldt op het **Subtotaal**: de regels samen, na hun eigen korting. Opties tellen niet mee. Een
bedrag dat groter is dan het subtotaal, bewaart Nimble niet.

Een voorbeeld:

| | Bedrag |
|---|---|
| Tegels: 40 m² × € 50,00 met 10 % korting, btw 21% | € 1.800,00 |
| Plaatsing: € 1.000,00, btw 6% | € 1.000,00 |
| **Subtotaal** | € 2.800,00 |
| **Korting 5 %** | € -140,00 |
| **Totaal excl. btw** | € 2.660,00 |

Staan er verschillende btw-tarieven op de offerte, dan verdeelt Nimble de korting naar verhouding over die tarieven.
Hier gaat € 90,00 van de regels aan 21% en € 50,00 van de regels aan 6%. Zo klopt de btw per tarief, ook op de factuur.

Op het document staat een kolom **Korting** zodra minstens één regel korting heeft. De korting op het geheel staat onderaan, tussen het
subtotaal en het totaal. Zonder korting ziet het document eruit zoals altijd.

- Kiest de klant een optie, dan geldt een percentage op het geheel ook daarvoor. Op de
  [online offerte](#opties-op-de-online-offerte) staat het bedrag van de optie al na die korting. Een vast bedrag
  verandert niet mee.
- De korting gaat mee naar de factuur, een voorschot, een vorderingsstaat, een nieuwe versie en een variant.
- De [marge](#marges) rekent met de bedragen na korting.

## Marges

Met het recht om marges en kostprijzen te bekijken staat boven de blokken het vinkje **Marges tonen**. Vinkt u het aan, dan
krijgt elke regel een veld **Kostprijs** (per eenheid) met daarnaast de marge in euro en in procent, bijvoorbeeld *€ 645,00 ·
32,5 %*. Onder de totalen staat dan de **Marge** van de hele offerte.

![Een offerte met Marges tonen aangevinkt: per regel de kostprijs en de marge in euro en procent, en onder de totalen de marge van de hele offerte.](../images/offerte-marges.png)

- De kostprijs komt bij het kiezen van een artikel uit zijn aankoopprijs. U kunt ze per regel aanpassen. Ze staat nooit op het
  document.
- Een regel zonder kostprijs toont **geen kostprijs** en telt niet mee in de marge onderaan; dat staat er ook bij.
- Opties tellen niet mee, net zoals in het totaal.

### Goedkeuring onder de minimummarge

Met de functie **Goedkeuring onder de minimummarge** aan op de pagina [Functies](../administration/features.md) gaat een offerte met een
te lage marge niet naar de klant voordat iemand met het recht ze goedkeurde. De grens is **Marge oranje vanaf (%)** op de
[bedrijfsfiche](../settings/company-profile.md#financiele-instellingen). Staat die leeg, dan telt **Marge groen vanaf (%)**. Zijn beide leeg,
dan vraagt Nimble geen goedkeuring.

Zakt de marge onder de grens, dan staat er bovenaan de offerte een blok. Zolang de offerte niet goedgekeurd is, kunt u ze niet mailen, online
voorleggen, laten ondertekenen of als verstuurd markeren. Een klad meteen op aanvaard zetten, zoals op het bord, kan dan ook niet. De pdf
bekijken en de offerte weigeren kan wel.

![Een offerte met bovenaan het blok over de goedkeuring: de marge, de grens en de knoppen Goedkeuren en Weigeren.](../images/offerte-goedkeuring.png)

1. Klik op **Goedkeuring vragen**. Bewaar eerst uw wijzigingen, anders is de knop grijs.
2. Wie mag goedkeuren, krijgt een taak met de offerte erbij.
3. Die opent de offerte en klikt op **Goedkeuren**, of op **Weigeren** met een reden.
4. U krijgt een taak met het antwoord. Bij een weigering staat de reden erin.

Goed om te weten:

- Goedkeuren vraagt het recht **Offertes onder de minimummarge goedkeuren** bij [Rollen](../administration/roles.md). Standaard heeft enkel de
  beheerder het. Wie het recht heeft, kan ook goedkeuren zonder dat iemand het vroeg.
- Zakt de marge na de goedkeuring nog verder, dan is er een nieuwe goedkeuring nodig. Haalt de offerte de grens weer, dan verdwijnt het blok.
- Regels zonder kostprijs tellen niet mee. Het blok zegt hoeveel het er zijn; vul hun kostprijs aan voor een juiste marge.
- Wie geen marges mag zien, ziet enkel dat er een goedkeuring nodig is, zonder de cijfers.
- De automatische herinnering aan de klant vertrekt niet zolang de goedkeuring ontbreekt.
- Een offerte die al bij de klant is, kan hij altijd aanvaarden, ook als u de functie pas daarna aanzette.

## Uren per werksoort

Staat de functie **Werksoorten** aan op de pagina [Functies](../administration/features.md), dan staat rechts boven de
totalen het blok **Uren per werksoort**: hoeveel uren werk deze offerte verkoopt, per
[werksoort](../administration/work-types.md), met de kleur van de werksoort ervoor. Het blok rekent met de regels zoals ze op
het scherm staan, ook vóór u bewaart. Staat de functie uit, of staat er geen enkele dienst op de offerte, dan staat het blok
er niet.

- Een regel met een **dienst** die een werksoort heeft, telt voor het aantal × de **Uren per eenheid** van die dienst. Die
  twee velden vult u in op de fiche van de dienst, bij de [artikelen](../inventory/articles.md).
- Een **offerteartikel** met een samenstelling telt voor de diensten in die samenstelling.
- Een optie telt enkel als ze gekozen is. Materiaal en witregels dragen geen uren.
- Een dienst **zonder werksoort** telt niet mee, maar staat onderaan het blok bij **Diensten zonder werksoort (tellen niet
  mee)**. Zo valt een vergeten werksoort op.
- Staat er op een dienstregel een andere eenheid dan die van de dienst, bijvoorbeeld *dag* op een dienst per uur, dan
  waarschuwt het blok en zegt het hoeveel uren die regel telt.

Staat er wel een dienst op de offerte, maar geen met een werksoort, dan zegt het blok *Geen diensten met een werksoort op
deze offerte.*

Met het recht om marges en kostprijzen te bekijken en **Marges tonen** aangevinkt, krijgt het blok ook een kolom **Kost**:
wat die uren kosten volgens de kostprijzen. Een regel zonder kostprijs telt daar niet mee; een sterretje en een zin onder
het blok zeggen dat.

Het blok staat nooit op het document dat de klant krijgt. De uren van een aanvaarde offerte tellen mee in de begrote uren
van het project, op het tabblad [Planning](../work/projects.md#tabblad-planning) van de projectfiche.

## De knoppen onderaan

Welke knoppen er staan, hangt af van de status van de offerte en van uw rechten. Van links naar rechts. Minder
gebruikte handelingen staan onder **Meer…**, vóór Annuleren.

![De knoppen onderaan een verstuurde offerte — Bewaren, Afdrukvoorbeeld, Mailen, Markeren als aanvaard, Weigeren,
Meer…, Annuleren en Verwijderen — met het menu Meer… open op Online voorleggen.](../images/offerte-knoppen-meer.png)

| Knop | Wanneer | Wat ze doet |
|---|---|---|
| **Bewaren** | Klad en Verstuurd | Bewaart uw wijzigingen |
| **Afdrukvoorbeeld** | Altijd | Toont het document zoals de klant het krijgt |
| **Mailen** | Altijd | Opent het verzendvenster |
| **Meer…** → **Online voorleggen** | Klad en Verstuurd | Zet de offerte online, zodat de klant ze kan aanvaarden of weigeren |
| **Meer…** → **Opnieuw online voorleggen** | Klad en Verstuurd, zodra de offerte online staat | Toont de offerte zoals ze nu is, achter dezelfde link |
| **Meer…** → **Online intrekken** | Zodra de offerte online staat | Haalt de online versie weg |
| **Meer…** → **Bekijk zoals de klant** | Zodra de offerte online staat, met de functie **Offerte geopend** | Opent de online offerte zoals de klant ze ziet, in een nieuw tabblad. Uw bezoek telt niet als opening |
| **Markeren als verstuurd** | Klad en Geweigerd | Zet de status om en vult **Verstuurd op**; er vertrekt niets |
| **Markeren als aanvaard** · **Weigeren** | Verstuurd | Legt het antwoord van de klant vast. Hangt de offerte nog aan geen project, dan maakt Nimble er bij het aanvaarden een aan — zie *Aanvaard werk hangt aan een project* hieronder |
| **Project maken** | Aanvaard, zonder project | Opent een nieuw project met de klant en het werfadres van de offerte al ingevuld. Bij het bewaren hangt de offerte, met al haar versies, aan dat project |
| **Factureren** | Aanvaard | Maakt een kladfactuur met de regels van de offerte, min de voorschotten |
| **Meer…** → **Voorschotfactuur** | Aanvaard, zolang Factureren kan | Maakt een kladfactuur voor een deel van de offerte, zie *Een voorschot factureren* |
| **Meer…** → **Opties kiezen** | Aanvaard, met minstens één regel die een optie is of was | Kiest of wijzigt de opties die de klant neemt, zie *Opties kiezen na de aanvaarding* |
| **Meer…** → **Nieuwe versie** | Aanvaard, Geweigerd en Vervangen | Maakt een bewerkbare kopie |
| **Meer…** → **Nieuwe variant** | Elke bewaarde offerte, met de functie **Varianten van een offerte** | Maakt een variant die naast deze offerte staat, zie *Een variant maken* |
| **Meer…** → **Variant hernoemen** | Een variant met een naam, met dezelfde functie | Geeft de variant een andere naam, zie *Een variant hernoemen* |
| **Meer…** → **Herinnering sturen** | Verstuurd | Opent het verzendvenster met de herinnering, zie *De offerte opvolgen* |
| **Meer…** → **Sjabloon invoegen** · **Opslaan als sjabloon** | Klad en Verstuurd · altijd | Zie *Een sjabloon gebruiken* |
| **Annuleren** | Klad en Verstuurd | Laat uw wijzigingen vallen. Op een afgesloten offerte staat de knop er niet: u gaat terug met **Naar de lijst** bovenaan |
| **Verwijderen** | Klad, Verstuurd en Geweigerd | Verplaatst de offerte na bevestiging naar de prullenbak. Een aanvaarde, vervangen of gefactureerde offerte kan niet weg |

Afdrukvoorbeeld kan iedereen die offertes mag bekijken. Alle andere knoppen vragen het recht om offertes te
bewerken.

!!! info "In de knoppen staat het woord van uw bedrijf"
    De knoppen *Markeren als …* gebruiken de statusnamen die u zelf instelt onder
    [Offertestatus](../administration/quote-status.md).

## De offerte afdrukken

Klik op **Afdrukvoorbeeld**. U ziet het document zoals de klant het krijgt. Met de werkbalk boven het
document bladert u door de bladzijden, zoomt u in en drukt u af. Bovenaan het venster staan **Downloaden**
— de offerte belandt als PDF in uw downloadmap — en **Doorsturen per mail**.

![De eerste bladzijde van offerte OFF-2026-0001 voor Vandersteen Bouwprojecten BV, zoals de klant ze krijgt: bovenaan de gegevens van uw bedrijf en rechts de klant, daaronder de datum, Geldig tot en Uw referentie, de blokken Materiaal en Plaatsing en afwerking met hun regels en subtotaal, een optieregel, de totalen met de btw en de notitie van de offerte.](../images/offerte-afdruk.png)

Bovenaan het document staan uw eigen gegevens — naam, adres, telefoon, btw-nummer en uw logo. Die komen uit
de [bedrijfsfiche](../settings/company-profile.md) in het platformbeheer. Briefhoofd, aanhef en voorwaarden
stelt u in bij [Documentsjablonen](../settings/document-templates.md).

!!! info "De offerte volgt de taal van de klant"
    Het document wordt opgemaakt in de taal die op de klantenfiche bij **Documenttaal** staat, niet in de
    taal waarin u zelf werkt. Is dat veld leeg, dan volgt de offerte de taal van uw bedrijf.

Vinkt u bij de offertegegevens **Foto's van de artikelen op de offerte** aan, dan staat bij elke regel met een artikel de foto
van dat artikel. Welke foto dat is, kiest u op de [artikelfiche](../inventory/articles.md#de-foto-van-een-artikel). Een artikel
zonder foto krijgt er geen.

Kopregels en witregels komen op het blad als tussentitel en als witruimte, zonder aantal of bedrag. Per blok
staat het subtotaal eronder, en onderaan de opsplitsing.

Lukt het afdrukken niet, dan opent het venster *De afdruk kon niet gemaakt worden* met de technische
oorzaak. Geef die tekst door wanneer u hulp vraagt.

### Prijzen op het blad

Het veld **Prijzen op het blad** bij de offertegegevens bepaalt hoe de prijzen op het document staan:

- **Per regel**: elke regel met zijn eenheidsprijs en bedrag.
- **Enkel per blok**: per blok één bedrag, zonder prijzen per regel.
- **Enkel het totaal**: geen prijzen per regel of per blok, enkel de totalen onderaan.

Enkel het document verandert: het scherm, de totalen en de online offerte blijven gelijk. Een optie houdt altijd haar bedrag, want
zonder prijs kan de klant ze niet kiezen.

## De offerte mailen

Klik op **Mailen**. Hebt u nog onbewaarde wijzigingen, dan vraagt Nimble u eerst te bewaren: wat u mailt,
moet ook in het dossier staan.

Het venster **Offerte mailen** staat al ingevuld met de mail uit uw [mailsjabloon](../settings/mail-templates.md)
*Offerte*, met de gegevens van deze offerte:

| Veld | Inhoud |
|---|---|
| **Van** | De afzender van het mailsjabloon, of uw standaardafzender — zie [Mailafzenders](../settings/mail-senders.md) |
| **Aan** | Verplicht. Het e-mailadres van de klant |
| **Onderwerp** | Verplicht. Uit het mailsjabloon, met uw offertenummer erin |
| **Tekst** | De mail zoals ze vertrekt |
| **Bijlage** | De offerte als PDF, met de grootte erbij |

![Het venster Offerte mailen: bovenaan Van, daaronder de velden Aan en Onderwerp, dan de tekst van de mail met de knop Tekst aanpassen, en onderaan de bijlage en de knoppen Versturen en Annuleren.](../images/offerte-mailvenster.png)

**Aan** en **Onderwerp** past u rechtstreeks aan. Wilt u ook de tekst aanpassen, klik dan op **Tekst
aanpassen**: de mail komt in een editor. Wat u daar wijzigt, geldt enkel voor deze mail — het mailsjabloon
blijft zoals het is. De mail vertrekt in de taal van de klant, net als de offerte zelf.

Staat in het mailsjabloon de link naar de online offerte, dan krijgt de klant die link in de mail:

- Staat de offerte al online, dan is het die link.
- Staat ze nog niet online, is de link vervallen, of wijzigde de offerte sinds het voorleggen, dan meldt het venster: *Deze mail bevat de link naar de
  online offerte. Bij het versturen zet Nimble de offerte online.* Dat gebeurt pas wanneer u op
  **Versturen** klikt, en enkel als de link dan nog in de mail staat.

Na het versturen gebeuren er vier dingen:

- Stond de offerte op **Klad**, dan gaat ze vanzelf naar **Verstuurd**.
- Een kopie van de verstuurde PDF komt bij de **Bijlagen** van de offerte, met het adres erbij.
- Op de fiche verschijnt **Verstuurd op**, met datum en adres.
- De mail zelf staat bij **Mails** op de offerte, zoals ze vertrok.

!!! tip "Zelf al bezorgd? Gebruik Markeren als verstuurd"
    Hebt u de offerte per post of vanuit uw eigen mailprogramma bezorgd, gebruik dan **Markeren als
    verstuurd**. Die knop zet de status om en stuurt niets. Op de fiche verschijnt **Verstuurd op**, en de offerte komt op uw
    naam in de opvolging.

!!! warning "Te grote offerte"
    Boven 10 MB weigert Nimble te versturen. Daarboven zou de mail vertrekken zónder offerte. Liever een
    offerte die niet vertrekt dan een die leeg aankomt.

### Technische fiches meesturen

Met de functie **Technische fiches bij de offerte** aan toont het venster **Offerte mailen** de technische fiches van de artikelen op
de offerte. Van een offerteartikel met een samenstelling zijn dat ook de fiches van de onderdelen. Elke fiche staat er één keer.
Hoe u een pdf aanduidt als fiche, leest u bij [Een technische fiche bij een
artikel](../inventory/articles.md#een-technische-fiche-bij-een-artikel).

![Het venster Offerte mailen met onder het onderwerp de technische fiches van de artikelen op de offerte, elk met een vinkje en de grootte.](../images/offerte-mail-fiches.png)

- De fiches staan **aangevinkt**. Vink uit wat niet mee moet.
- Een fiche groter dan **10 MB** kan niet mee in een mail. Samen met de offerte is **22 MB** het maximum. Wat niet past, staat
  uit, met de reden erbij.
- Bij de **Bijlagen** van de offerte staat bij de bewaarde kopie welke fiches meegingen.

De fiches gaan mee met de mail. Op de [online offerte](#de-offerte-online-voorleggen) staan ze niet.

## De offerte online voorleggen

Met **Meer…** → **Online voorleggen** zet Nimble de offerte op een eigen pagina. De klant kan ze daar bekijken en
aanvaarden of weigeren. Onbewaarde wijzigingen worden eerst bewaard.

- De link staat daarna op de fiche bij **Online voorgelegd**. Stuur ze zelf door, of zet de variabele
  `{{online_link}}` in uw [mailsjabloon](../settings/mail-templates.md#de-link-naar-de-online-offerte): dan
  krijgt de klant de link in de mail.
- De link geldt tot de datum bij **Geldig tot**. Staat daar niets, dan geldt ze dertig dagen.
- Ligt **Geldig tot** in het verleden, dan weigert Nimble de offerte online te zetten en leest u waarom.
- Aanvaardt of weigert de klant online, dan past Nimble de status van de offerte aan. Hebt u de offerte
  intussen zelf al op Aanvaard of Geweigerd gezet, dan blijft uw beslissing staan.
- Aanvaardt de klant online een offerte zonder project, dan maakt Nimble er een aan, zoals hieronder beschreven.
- **U wordt verwittigd.** Het **belletje** rechtsboven toont *2 offertes online beantwoord door de klant* —
  aan wie offertes mag bewerken. De melding verdwijnt zodra iemand de offerte opent.
- **En per mail:** wie de offerte mailde, en het adres bij **Online offerte-antwoorden naar** op de
  [Bedrijfsfiche](../settings/company-profile.md#online-offerte-antwoorden-naar). In de mail staan de offerte,
  de klant, de naam die hij opgaf, bij een aanvaarding de opties die hij koos en bij een weigering zijn reden,
  met een link naar de offerte. Een offerte die u mailde vóór versie 0.5.108 kent haar verzender niet: dan gaat
  de mail enkel naar de bedrijfsfiche.
- **De link werkt één keer.** Heeft de klant geantwoord, dan toont de link geen formulier meer, maar een melding
  om contact op te nemen met zijn contactpersoon. Moet hij opnieuw antwoorden, leg de offerte dan opnieuw online
  voor. Een link die u al verstuurde vóór versie 0.5.121 blijft werken zoals toen, tot u de offerte opnieuw voorlegt.

**Wijzigt u de offerte nadat ze online staat**, dan blijft de pagina de oude inhoud tonen tot u **Meer…** → **Opnieuw
online voorleggen** kiest. De fiche meldt dat zolang het zo is, en de melding verdwijnt zodra de pagina weer klopt. Een
wijziging die de klant niet ziet, zoals een interne notitie, geeft geen melding. Voor een link van vóór versie 0.5.121
kan Nimble dit niet zien. De link blijft dezelfde: wie de mail al kreeg, ziet de nieuwe inhoud. Had de klant de oude
pagina nog open en antwoordt hij daarop, dan past Nimble dat niet toe en verneemt u het, zoals hieronder beschreven.

Aanvaardt de klant een bedrag dat niet meer op de offerte staat, dan zet Nimble de offerte niet op Aanvaard. U krijgt een melding met
het bedrag dat hij zag en het bedrag van nu.

**Meer…** → **Online intrekken** haalt de pagina weg. De link werkt dan niet meer, ook niet de verstuurde. Verwijdert u de offerte, of
kreeg de klant een nieuwere versie, dan trekt Nimble de oude link vanzelf in, binnen het kwartier.

### Weten wanneer de klant de offerte opende

Staat de functie **Offerte geopend** aan op de pagina [Functies](../administration/features.md), dan weet u wanneer de klant de
online offerte bekeek. Zo belt u op het juiste moment, en niet een week te laat.

- **Op de fiche** staat bij Offertegegevens de regel **Geopend**: *Nog niet geopend*, *1 keer, op 08/12/2026 om 10:14* of
  *3 keer, eerst op …, laatst op …*.
- **Per mail:** opent de klant de offerte voor het eerst, dan krijgen dezelfde mensen een mail als bij een
  [online antwoord](#de-offerte-online-voorleggen): wie de offerte mailde, en het adres bij **Online offerte-antwoorden naar**
  op de Bedrijfsfiche. Een tweede of derde opening geeft geen nieuwe mail; het aantal staat op de fiche.
- **In de lijst:** via **Kolommen kiezen** zet u de kolom **Eerst geopend** aan.
- **In het Logboek** van de offerte staat *Eerste online opening* met het tijdstip.
- **Meer…** → **Bekijk zoals de klant** toont de online offerte zoals de klant ze ziet. Uw eigen bezoek telt niet mee.

Goed om te weten:

- Nimble weet **dat** de pagina geopend werd, niet **wie** ze las. Stuurde de klant de link door, dan telt ook die opening.
- **Opnieuw online voorleggen** met een andere inhoud, bijvoorbeeld een ander bedrag, begint opnieuw: de fiche toont dan
  *Nog niet geopend*, en de eerste opening van de nieuwe versie geeft opnieuw een mail. Legt u dezelfde inhoud opnieuw voor,
  dan blijft de telling staan.
- Zet u de functie aan, dan haalt Nimble de openingen van de voorbije weken op en toont ze op de fiche. Een mail krijgt u enkel
  over een opening van de laatste drie dagen.
- Antwoordt ADM One niet, dan toont de fiche geen regel **Geopend**. Ze komt terug zodra ADM One weer antwoordt.

!!! note "Vermeld het in uw privacyverklaring"
    Het openen van een online offerte wordt geregistreerd: het tijdstip en het aantal, niets over wie keek. Vermeld dat in de
    privacyverklaring die u aan uw klanten geeft.

### Een online antwoord dat Nimble niet verwerkt

Soms antwoordt de klant online, ziet hij een bevestiging, en past Nimble het antwoord toch niet toe:

- De offerte was al beslist of afgesloten, bijvoorbeeld omdat u ze intussen zelf op Aanvaard zette.
- De klant had nog een tabblad open met een **oudere versie** van de pagina, van vóór u de offerte opnieuw voorlegde.
- De klant koos een optie die niet meer op de offerte staat.
- Een andere versie van de offerte is al gefactureerd.

De offerte verandert dan niet. De klant denkt wel dat het geregeld is, dus Nimble verwittigt u op dezelfde manier
als bij een gewoon antwoord: via het belletje en per mail. Op de fiche staat een gekleurd blok *Online antwoord van de
klant niet verwerkt*, met wanneer hij antwoordde, wat hij koos en waarom het niet doorging. Neem contact op met de
klant. Staat de offerte nog open en moet hij opnieuw antwoorden, leg ze dan opnieuw online voor: het blok verdwijnt
en de link gaat weer open.

### Opties op de online offerte

Staan er [optieregels](#de-regelvelden) op de offerte, dan kiest de klant ze zelf op de online pagina.

- Bovenaan staat de offerte met haar totaal zonder opties, gemarkeerd als *Inbegrepen*: die kan de klant niet
  uitvinken. Daaronder staat per blok elke optie met een vinkje, haar omschrijving, het aantal en haar bedrag
  inclusief btw.
- De opties staan **uitgevinkt**. Vinkt de klant er een aan, dan telt de pagina haar bedrag bij het totaal.
- Aanvaardt hij, dan worden de opties die hij aanvinkte **gewone regels** van de offerte: ze tellen mee in het
  totaal, op de factuur en in de vorderingsstaat. De opties die hij niet koos, blijven optie. Het Logboek
  toont welke regels zo veranderden, en het actielogboek noemt de gekozen opties of zegt *zonder de opties*.
- Een gekozen optie draagt op de offerte de badge **gekozen optie**. Wil de klant achteraf iets anders, zie
  [Opties kiezen na de aanvaarding](#opties-kiezen-na-de-aanvaarding).

!!! warning "Wijzigt u de opties nadat de offerte online staat"
    Haalt u een optie weg of zet u het vinkje **optie** af terwijl de offerte online staat, en kiest de klant
    net die optie, dan zet Nimble de offerte **niet** op Aanvaard. Dat is [een antwoord dat Nimble niet
    verwerkt](#een-online-antwoord-dat-nimble-niet-verwerkt). Neem contact op met de klant en leg zijn antwoord zelf vast.
    Past u de opties aan, kies dan meteen **Meer…** → **Opnieuw online voorleggen**: de link blijft dezelfde en toont
    vanaf dan de nieuwe opties.

## De offerte laten ondertekenen

Heeft uw bedrijf een OKSign-contract, gekoppeld in ADM One, dan staat er op de offertefiche een blok **Ondertekenen
via OKSign**. Daarmee tekent de klant de pdf van de offerte met een echte handtekening, bijvoorbeeld voor grote
werken. Het is een tweede weg naast de online offerte: u kiest per offerte welke.

Klik in het blok op **Laten ondertekenen**. Het venster toont wie kan tekenen: de klant zelf en zijn
contactpersonen. Kies wie tekent en klik op **Ter ondertekening versturen**.

- OKSign vraagt van de ondertekenaar een **e-mailadres** en een **gsm-nummer**. Ontbreekt er een, of is het nummer
  een vast nummer, dan staat dat bij die persoon en kunt u hem niet kiezen. Vul het aan op de relatie of de
  contactpersoon.
- De ondertekenaar krijgt een mail met een persoonlijke link, uit het [mailsjabloon](../settings/mail-templates.md)
  **Offerte ondertekenen (OKSign)**. De tekenpagina staat in zijn taal.
- Onderaan de pdf staat een vak **Voor akkoord** met zijn naam: daar tekent hij.
- Stond de offerte op Klad, dan gaat ze naar **Verstuurd**.

Dit kan niet bij:

- een offerte met **opties**: leg die [online voor](#de-offerte-online-voorleggen), want daar vinkt de klant de opties aan;
- een offerte die **online staat**: trek eerst de online offerte in;
- een offerte die al aanvaard, geweigerd of vervangen is;
- een offerte met een regel zonder eenheidsprijs.

Zolang een verzoek wacht, toont het blok de link van de ondertekenaar. Daarmee kunt u:

- **Opnieuw mailen** — dezelfde link nog eens;
- **Stand nakijken** — vraagt meteen na of hij al tekende;
- **Intrekken** — als de klant nee zegt, of als u de offerte wil aanpassen. OKSign verwijdert het document en de
  link werkt niet meer. OKSign heeft zelf geen knop om te weigeren: noteer een weigering daarna met **Weigeren**.

**Zodra de klant tekende**, zet Nimble de offerte op **Aanvaard**. Onder de melding bovenaan staat dan *door de
klant ondertekend via OKSign*, en de getekende pdf staat bij de **Bijlagen**. U wordt verwittigd zoals bij een online
antwoord: via het belletje en per mail. Nimble kijkt de stand na wanneer u de offerte opent, en elke ochtend.

!!! warning "Wijzigt u de offerte nadat ze ter ondertekening vertrok"
    De klant tekent het document zoals het vertrok. Wijzigt u de offerte daarna, dan zet Nimble ze na de
    handtekening **niet** vanzelf op Aanvaard: het blok meldt *Getekend, maar NIET aanvaard*. Bekijk de getekende
    pdf en leg de beslissing zelf vast, of trek het verzoek in vóór de klant tekent en verstuur de offerte opnieuw.

## De offerte opvolgen

| Status | Wat u kunt doen |
|---|---|
| **Klad** | Aanpassen, mailen, online voorleggen, of **Markeren als verstuurd** |
| **Verstuurd** | Nog aanpassen (zie [Een verstuurde offerte aanpassen](#een-verstuurde-offerte-aanpassen)), of het antwoord vastleggen met **Markeren als aanvaard** of **Weigeren** |
| **Aanvaard** | **Factureren**, onder **Meer…** de **Opties kiezen**, of onder **Meer…** een **Nieuwe versie** maken |
| **Geweigerd** | **Markeren als verstuurd** als de klant toch terugkomt, of onder **Meer…** een **Nieuwe versie** maken |
| **Vervangen** | Niets meer: een nieuwere versie van dezelfde offerte is aanvaard. Ze blijft bewaard om na te kijken wat de klant eerder kreeg |

!!! warning "Een aanvaarde of geweigerde offerte is afgesloten"
    Zodra de klant geantwoord heeft, staat het document vast. Bovenaan staat *Deze offerte is afgesloten en
    kan niet meer gewijzigd worden.* Velden, blokken en regels zijn niet aan te passen, en onderaan staan geen
    Bewaren en Annuleren: u gaat terug met **Naar de lijst** bovenaan. Dat is met opzet: de klant heeft een
    prijs gekregen, en die hoort niet stilzwijgend te veranderen.

    Moet er toch iets wijzigen, klik dan onder **Meer…** op **Nieuwe versie**. U krijgt een kopie met de regels van nu, in
    Klad en één versienummer hoger. Ze is zo lang geldig als een nieuwe offerte: het aantal dagen op uw
    [bedrijfsfiche](../settings/company-profile.md). De oude versie blijft bestaan, zodat u kunt nakijken
    wat de klant gekregen heeft.

    Het nummer volgt op de hoogste versie, ook als die gearchiveerd is: haar nummer wordt niet opnieuw
    gebruikt. Na `…-v2` en een gearchiveerde v3 krijgt u dus `…-v4`.

Een aanvaarde offerte wisselt niet van status, ook niet op het bord. Een geweigerde wel: die zet u
terug met **Markeren als verstuurd**.

### Een verstuurde offerte aanpassen

Bewaart u een offerte die op **Verstuurd** staat, dan opent eerst het venster **Deze offerte is al verstuurd**. Past u
de offerte aan, dan klopt ze immers niet meer met wat de klant kreeg. U kiest:

- **Nieuwe versie maken** (de hoofdknop): de verstuurde offerte blijft zoals de klant ze kreeg, en de nieuwe versie
  neemt uw wijzigingen mee. Ze opent meteen, in Klad en één versienummer hoger, zoals elke
  [nieuwe versie](#versies-en-varianten).
- **Annuleren**: er wordt niets bewaard. Uw wijzigingen blijven op het scherm staan.
- **Toch deze aanpassen**: bewaart de wijzigingen op de verstuurde offerte zelf, bijvoorbeeld om een tikfout recht te
  zetten voor de klant reageerde. Zolang u op de fiche blijft, vraagt Nimble het daarna niet opnieuw.

### Een opvolgtaak en een herinnering

Vinkt u bij de offertegegevens **Niet opvolgen** aan, dan maakt Nimble voor deze offerte geen opvolgtaak.

Staat de offerteopvolging aan, dan maakt Nimble 's nachts een taak **Offerte opvolgen** voor wie de offerte mailde of op Verstuurd zette, zodra een
offerte een week op **Verstuurd** staat zonder antwoord. Standaard staat ze uit. De taak staat onder **Journaal** › **Taken** van de offerte en in uw [takenlijst](../crm/tasks.md). Mailt u de
offerte opnieuw, dan begint de telling opnieuw. Aanvaardde de klant al een andere variant, dan komt er geen taak. Aanzetten, en na hoeveel dagen, doet u bij
[Opvolging](../administration/lead-follow-up.md).

Nimble stuurt de klant zelf niets. Wilt u hem herinneren, klik dan **Meer…** → **Herinnering sturen**. Het verzendvenster opent
met de tekst van de herinnering en de offerte als bijlage; u past de tekst aan en klikt **Versturen**. Die tekst stelt u in bij
[Mailsjablonen](../settings/mail-templates.md), onder *Herinnering bij een offerte*.

Met de functie **Herinnering aan de klant bij een offerte zonder antwoord** aan vertrekt die herinnering vanzelf, één keer, na het
aantal dagen dat u kiest bij [Opvolging](../administration/lead-follow-up.md#herinnering-aan-de-klant-bij-een-offerte-zonder-antwoord).
Met de functie **Grote offertes persoonlijk toelichten** aan krijgt de verkoper bij een grote offerte een taak om ze persoonlijk toe te
lichten (zie [Opvolging](../administration/lead-follow-up.md#grote-offertes-persoonlijk-toelichten)).

### Een opvolgmoment noteren

Met de functie **Opvolgmomenten op offertes** aan staat op het tabblad **Notities** van de offerte de knop **Opvolgmoment**, naast de
gewone notitie. Het venster vraagt:

| Veld | Wat u invult |
|---|---|
| **Kanaal** | Hoe u de klant sprak, bijvoorbeeld telefoon of e-mail |
| **Wat er gezegd is** | Het gesprek in een paar zinnen |
| **Bezwaar van de klant** | Wat hem tegenhoudt, bijvoorbeeld de prijs of de timing |
| **Volgende stap** | Wat u nu gaat doen |
| **Datum** | Niet verplicht. Met een datum komt de volgende stap als taak in uw lijst |

Het opvolgmoment staat daarna als notitie onder **Notities**, met het bezwaar en de volgende stap erbij.

### Het antwoord van de klant vastleggen

Klikt u **Markeren als aanvaard** of **Weigeren**, of sleept u een kaart op het bord naar **Aanvaard** of
**Geweigerd**, dan vraagt Nimble eerst de gegevens hieronder:

![Het venster Offerte aanvaarden: de uitleg dat de gegevens als bewijs van het akkoord op de offerte komen, de velden
Datum van de beslissing en Wie bij de klant, en de knoppen Aanvaarden en Annuleren.](../images/offerte-beslissing-aanvaard.png)

| Veld | Wat u invult |
|---|---|
| **Datum van de beslissing** | De dag waarop de klant besliste. Staat op vandaag; belde de klant maandag en noteert u het woensdag, zet dan maandag |
| **Wie bij de klant** | Wie ja of nee zei. Niet verplicht |
| **Reden** | Enkel bij weigeren: een reden uit de keuzelijst [Verliesredenen](../administration/loss-reasons.md), als u ze weet. De redenen komen terug in de [statistieken](statistics.md#conversie) |
| **Toelichting** | Enkel bij weigeren: een vrije uitleg |

Reden en toelichting zijn niet verplicht, tenzij de functie **Reden verplicht bij een geweigerde offerte** aan staat (zie
[Functies](../administration/features.md)). Dan krijgt **Reden** een sterretje en kiest u er een uit de lijst; heeft uw bedrijf
geen verliesredenen, dan krijgt **Toelichting** het sterretje en vult u die in. Klikt u **Weigeren** zonder reden, dan staat
onder het veld in het rood wat ontbreekt en bewaart Nimble niets. Weigert de klant zelf online, dan blijft de reden vrij: hij
kiest ze niet uit uw lijst.

Daarna staat onder de melding bovenaan de offerte bijvoorbeeld *Aanvaard op 22/09/2026 door Jan Peeters —
genoteerd door een medewerker.* Beslist de klant online, dan staat er *online, door de klant*; tekende hij via
[OKSign](#de-offerte-laten-ondertekenen), dan *door de klant ondertekend via OKSign*. **Annuleren**
laat de offerte zoals ze was; op het bord springt de kaart terug.

Zet u een geweigerde offerte terug met **Markeren als verstuurd**, dan vervalt die weigering. Het Logboek
bewaart wat er eerder stond.

### De overdracht na de aanvaarding

Met de functie **Overdracht na een aanvaarde offerte** aan krijgt de verkoper een taak **Overdracht voorbereiden** zodra een offerte
aanvaard is, met de hand, online of door ondertekening. Zonder verkoper gaat ze naar wie de offerte verstuurde. De taak vervalt twee
werkdagen later. De overdracht zelf legt u vast op het tabblad [Overdracht](../work/projects.md#tabblad-overdracht) van het project.

### Opties kiezen na de aanvaarding

Kiest de klant pas na zijn akkoord welke opties hij neemt, of verandert hij van mening, dan legt u dat vast op de aanvaarde
offerte. Kies onder **Meer…** de keuze **Opties kiezen**. U ziet ze wanneer u offertes mag bewerken en de offerte minstens
één regel heeft die een optie is of was.

Het venster **Opties kiezen** toont elke regel die een optie is of was, met een vinkje, de omschrijving en het bedrag.
Daaronder staat het totaal van de aangevinkte opties: *Gekozen opties samen: € … excl. btw.* Klik op **Bewaren**.

- Een **aangevinkte** optie wordt een gewone regel. Ze telt mee in het totaal van de offerte, in het projectbudget en in het
  materiaalvoorstel. Op de regel staat de badge **gekozen optie**.
- Een optie die u **uitvinkt**, wordt weer een optie en telt niet mee. Dat geldt ook voor een optie die de klant online koos
  bij het aanvaarden.
- Het actielogboek noemt de gekozen opties bij naam.

Kiezen kan zolang er geen factuur uit de offerte bestaat en het project niet per vorderingsstaat gefactureerd wordt. Een
voorschotfactuur telt daarbij niet mee. Kan het niet, dan zegt het venster waarom: een optie die de klant dan nog kiest,
rekent u aan als [meerwerk](../work/extra-work.md).

Is er al een voorschot gefactureerd, dan mag de offerte door het uitvinken niet onder dat voorschot zakken, per btw-tarief:
de eindfactuur zou dan negatief worden. Nimble weigert en zegt hoeveel er te veel voorschot is. Crediteer eerst het voorschot,
of een deel ervan, en kies dan opnieuw.

## Aanvaard werk hangt aan een project

Een aanvaarde offerte hoort bij een project: het orderboek, de planning en de nacalculatie rekenen per project.
Aanvaardt u een offerte zonder project — met **Markeren als aanvaard**, op het bord, of doordat de klant ze online
aanvaardt — dan maakt Nimble er zelf een aan:

| | Wat het nieuwe project krijgt |
|---|---|
| **Nummer** | Het volgende nummer uit uw projectreeks. Hebt u geen projectreeks ingesteld, dan het offertenummer |
| **Naam** | Het **Onderwerp** van de offerte, als u die functie gebruikt. Anders de eerste regel van de notitie op de offerte. Is die ook leeg, dan de klantnaam en het offertenummer |
| **Klant** en **werfadres** | De klant van de offerte, en het adres dat u op de offerte koos. Koos u er geen, of een factuuradres, dan het hoofdadres van de klant |
| **Voorbereiding** | De standaardlijst van uw [werfvoorbereiding](../administration/site-preparation.md) |

Hangt een andere versie of variant van dezelfde offerte al aan een project, dan komt de offerte bij dát project.
Nimble meldt aan welk project de offerte nu hangt. Vul daarna op de projectfiche aan wat nog ontbreekt, zoals
de verantwoordelijke en de fase, en kijk het werfadres na.

### Bestellen bij het atelier

Staat de functie **Productieopdrachten** aan op de pagina [Functies](../administration/features.md), dan staat op een
aanvaarde offerte met een project achter elke gewone regel een sleutel: **Bestellen bij het atelier**. Een kop, een
witregel of een optie die de klant niet koos, heeft er geen. U ziet de sleutel enkel als u werk mag bewerken.

Klik erop, en het venster **Nieuwe productieopdracht** opent met het project, de omschrijving en het aantal van de regel
al ingevuld. Heeft het artikel een samenstelling, dan komt die als gepland materiaal op de opdracht.

Daarna staat het nummer van de opdracht bij de regel. Klik erop om de opdracht te openen. Zolang die opdracht niet
geannuleerd is, staat er bij die regel geen sleutel meer. Alles over de opdracht zelf leest u bij
[Productieopdrachten](../work/production-orders.md).

## Factureren

Op een aanvaarde offerte maakt **Factureren** een kladfactuur met de regels van de offerte, en opent die
meteen. Het project en **Uw referentie** gaan mee. Het factuurnummer komt pas wanneer u de factuur definitief maakt — zie [Facturen](invoices.md).

Kan het niet, dan staat de knop grijs en staat de reden ernaast:

- *Deze offerte is al gefactureerd.* Een kladfactuur die u verwijderde, telt daarbij niet mee: de offerte kan opnieuw
  gefactureerd worden, ook met een voorschot.
- *Deze offerte bevat geen enkele factureerbare regel.* — bijvoorbeeld wanneer er enkel optieregels op
  staan.
- *Dit project wordt per vorderingsstaat gefactureerd.* — het resterende werk factureert u via een volgende
  staat; zie [Vorderingsstaten](progress-reports.md).

### Een voorschot factureren

Vraagt u een voorschot bij de bestelling, dan factureert u dat vóór het werk klaar is:

1. Open de aanvaarde offerte en kies onder **Meer…** de keuze **Voorschotfactuur**. Of begin bij de facturen: in
   **Factuur uit offerte** kiest u bij **Soort** de keuze **Voorschotfactuur**, en de offerte opent met dit venster.
2. Kies bij **Voorschot als** een **Percentage van de offerte** (standaard 30 %) of een **Vast bedrag (excl. btw)**.
   Het venster toont meteen het bedrag excl. en incl. btw.
3. Klik op **Voorschot maken**. Nimble maakt een kladfactuur "Voorschot 30 % op offerte …" en opent ze. Maak ze
   definitief en verstuur ze zoals elke factuur.

Draagt de offerte meer dan één btw-tarief, dan verdeelt Nimble het voorschot in dezelfde verhouding over die
tarieven: één regel per tarief, met de btw-code van de offerte. Ook medecontractant en de vermelding bij 6 % komen
zo mee.

Naast **Factureren** staan de voorschotten van de offerte, met een link naar elk. U kunt er meer dan één maken,
zolang ze samen niet boven het offertebedrag uitkomen.

Is het werk klaar, dan klikt u zoals gewoonlijk op **Factureren**. De kladfactuur bevat alle regels van de offerte
en onderaan, per voorschot en per btw-tarief, een regel **Verrekening voorschotfactuur F-… van …** met een negatief
bedrag. Het totaal is wat de klant nog moet betalen, en het blad zegt in één zin hoeveel er al als voorschot
gefactureerd is.

- Enkel een voorschotfactuur die **definitief** is, wordt verrekend. Staat er nog een in klad, dan vraagt Nimble
  of u toch wilt factureren.
- Een voorschot dat al verrekend is, kunt u niet meer crediteren. Crediteer eerst de factuur die het verrekent;
  dan komt het voorschot weer vrij.
- Een project dat per vorderingsstaat gefactureerd wordt, krijgt geen voorschot: de staten zouden het nooit
  aftrekken.
- Had de offerte al een uitgereikt voorschot vóór het project per staat gefactureerd werd, dan komt ze niet op de
  staat en factureert u ze met **Factureren**; zie [Een offerte met een voorschot](progress-reports.md#een-offerte-met-een-voorschot).
- Een voorschot hoort bij het **aanbod**, niet bij één versie. Maakt u na een voorschot nog een nieuwe versie (v2)
  en aanvaardt de klant die, dan staat het voorschot ook op v2, en trekt de factuur van v2 het af. Een andere
  **variant** (A, B) neemt het niet over: dat is een ander voorstel.


### Een facturatieschema

!!! info "Enkel met de functie Facturatieschema"
    Het veld **Facturatieschema** staat op de offerte en op de bedrijfsfiche enkel als de functie **Facturatieschema** aan staat
    op de pagina [Functies](../administration/features.md). Staat ze uit, dan zet Nimble niets klaar. Een schema dat al bewaard is,
    blijft bewaard: zet u de functie weer aan, dan gaat Nimble verder waar het stond.

Een facturatieschema laat Nimble de facturen van een aanvaarde offerte op het juiste moment klaarzetten:

- **Bij aanvaarding**: een voorschot, een percentage van de offerte of een vast bedrag excl. btw.
- **Bij de start**: een voorschot op de eerste dag dat het project op het [planbord](../work/planning.md) staat.
- **Saldo bij oplevering**: de eindfactuur, die de voorschotten verrekent, op de opleverdatum van het project.

Aanvaardt de klant een tweede offerte op een project dat al loopt, dan wacht haar schema op haar eigen werk: enkel een geplande dag
of een oplevering vanaf de dag van de aanvaarding telt.

Op elk moment zet Nimble de factuur **als klad** klaar, met een taak **Factuur uitreiken** voor de verantwoordelijke van het project
(anders voor wie de offerte verstuurde). Uitreiken doet u zelf. Zodra u de factuur definitief maakt, sluit Nimble die taak vanzelf.

Op de offerte kiest u bij **Facturatieschema**:

- **Standaard van het bedrijf**: het schema op de [bedrijfsfiche](../settings/company-profile.md). Heeft het bedrijf er geen, dan staat er
  dat er in één keer gefactureerd wordt.
- **Eigen schema**: een schema voor deze offerte alleen. Een schema dat niet klopt (samen meer dan 100 %), wordt gemeld vóór het
  bewaren.
- **Geen schema**: Nimble zet niets klaar.

De gekozen knop is blauw gevuld.

Bij de aanvaarding wordt het schema op de offerte vastgelegd: wie daarna de standaard op de bedrijfsfiche wijzigt, verandert geen
aanvaarde offerte meer. Een offerte die aanvaard werd zonder schema, krijgt er ook later geen.

Onder het veld staat welke stappen al klaargezet zijn, met een link naar de factuur, of waarom een stap niet kon.

!!! info "Wat al gefactureerd is, telt mee"
    - Elke stap gebeurt één keer, ook als de offerte opnieuw bevestigd wordt.
    - Een voorschot dat er al is, ook met de hand gemaakt of nog als klad, telt mee: de stap vult aan tot het schema. Staat er al
      30 % en vraagt de stap 30 %, dan maakt Nimble niets en noteert het *Al gedekt*.
    - De eindfactuur wacht tot geen enkel voorschot nog in klad staat, want ze verrekent enkel definitieve voorschotten.
    - Kan een stap niet (bijvoorbeeld een project dat per vorderingsstaat gefactureerd wordt), dan staat de reden onder het veld en
      krijgt de verantwoordelijke van het project een taak **Factuur niet klaargezet**. Nimble probeert die stap niet opnieuw.
    - Lukt een stap niet door een korte storing, dan probeert Nimble ze de volgende nacht vanzelf opnieuw.

Reikt u een factuur uit waarmee het project boven het afgesproken bedrag komt, dan zegt Nimble dat eerst, met het bedrag te veel, en
vraagt het of u ze **toch uitreikt**. Meerwerk zonder offerte bestaat, dus Nimble waarschuwt maar weigert niet.

## Versies en varianten

Hoort de offerte bij een reeks, dan staan er bovenaan het tabblad Offerte knoppen met de bedragen naast
elkaar. Klik er één aan om naar die offerte te gaan; de offerte die u bekijkt, is ingekleurd.

- **Versies** (v1, v2, v3) zijn opeenvolgende voorstellen voor dezelfde vraag. De hoogste is de geldige en
  draagt de vermelding *actueel*.
- **Varianten** zijn verschillende antwoorden op dezelfde vraag — bijvoorbeeld "A — inloopdouche" naast
  "B — ligbad". Elke variant heeft haar eigen versienummers, en dus haar eigen *actueel*.

Elke knop toont ook de status van die versie.

### Een variant maken

Wilt u de klant twee uitvoeringen laten kiezen, bijvoorbeeld een dak in EPDM naast een in bitumen, maak dan een variant.
Dat kan met de functie **Varianten van een offerte** aan op de pagina [Functies](../administration/features.md).

1. Open de offerte waarvan u vertrekt en kies **Meer…** → **Nieuwe variant**.
2. Heeft deze offerte nog geen naam, dan vraagt het venster er eerst één voor haar. Nimble stelt *Variant A* voor.
3. Geef de nieuwe variant een naam. Nimble stelt de eerste vrije letter voor, zoals *Variant B*.
4. Klik **Variant maken**.

De nieuwe variant opent meteen. Ze is een kopie met alle blokken en regels, in Klad en als versie 1, voor dezelfde klant, hetzelfde
project en dezelfde lead. Haar nummer is dat van de offerte met een letter erachter, zoals `OFF-2026-0012-B`; het venster zegt welk.
Een letter van een variant in de prullenbak blijft bezet. U kunt het nummer op de nieuwe variant nog aanpassen.

Elke variant heeft daarna haar eigen versies. De klant kiest er één: aanvaardt u een variant, dan blijven de andere staan zoals ze zijn.

### Een variant hernoemen

Kies **Meer…** → **Variant hernoemen**, typ de nieuwe naam en klik **Hernoemen**. De naam geldt voor alle versies van de variant.

- Twee varianten van dezelfde offerte kunnen niet dezelfde naam dragen. Hoofdletters en spaties tellen daarbij niet.
- Een naam is hoogstens 120 tekens.
- Is een versie van de variant al verstuurd, dan kan de naam niet meer wijzigen: hij staat op de pdf die de klant kreeg. Maak dan
  liever een nieuwe variant.

Staat de functie uit, dan verdwijnen beide handelingen uit het menu. Varianten die al bestaan, blijven op de fiche en de pdf staan.

### Wanneer een nieuwe versie aanvaard wordt

Er is maar één geldig akkoord per offerte. Wordt een nieuwe versie aanvaard — met de knop, of door de klant
online — dan springt de vorige aanvaarde versie van dezelfde variant op **Vervangen**. Ze blijft bestaan,
maar telt niet meer mee in het bedrag *Afgesproken* op het project, en ze kan niet gefactureerd worden.

!!! warning "Is een vorige versie al gefactureerd, dan kan een nieuwe niet aanvaard worden"
    Nimble weigert dan met de melding *Versie … van deze offerte is al gefactureerd.* Een wijziging na de
    facturatie hoort in een [meerwerk](../work/extra-work.md) of een creditnota, niet in een nieuwe versie —
    anders factureert u hetzelfde werk twee keer. Een **voorschot** telt hier niet als facturatie: dat gaat mee
    naar de nieuwe versie (zie *Een voorschot factureren*).

    Aanvaardt de klant zo'n versie online, dan wordt dat niet toegepast. U vindt het terug in het
    actielogboek als *Aanvaarding tegengehouden*.

![De versieknoppen boven een offerte, met de bedragen per versie en de vermelding actueel bij de hoogste.](../images/offerte-versies.png)

### Twee versies vergelijken

Met de functie **Offerteversies vergelijken** aan ziet u wat er tussen twee versies veranderde.

1. Open de offerte en kies **Meer…** → **Versies vergelijken**.
2. Kies bij **Van** de oudere versie en bij **Naar** de nieuwere. **Omwisselen** draait ze om.
3. Regels die gelijk bleven, ziet u eerst niet. Haal het vinkje bij **Enkel de verschillen** weg om ze ook te tonen.

![Twee versies van een offerte naast elkaar: bovenaan het verschil in totaal, daaronder per regel of ze nieuw, weg of gewijzigd is, met het aantal, de prijs en het bedrag van beide versies.](../images/offerte-vergelijken.png)

Bovenaan staat het verschil in het totaal, zonder en met btw. Daaronder staat per regel of ze **Nieuw**, **Weg** of **Gewijzigd** is, met het
aantal, de prijs en het bedrag van beide versies. Met het recht op marges ziet u ook de kostprijs en de marge. U kunt hier niets wijzigen, en
de klant krijgt dit niet te zien.

## Veelgemaakte fouten

!!! warning
    - **Een regel zonder btw-code** rekent 0 % btw. Controleer dat de
      [btw-codes](../administration/vat-codes.md) in Platformbeheer ingevuld zijn.
    - **Een optieregel meetellen in het totaal** — dat gebeurt niet, en dat is de bedoeling. Wilt u het
      bedrag wél in het totaal, haal dan het vinkje **optie** weg.
    - **Een aanvaarde offerte willen aanpassen** — maak een nieuwe versie in plaats van de oude te
      wijzigen.
    - **Een aanvaarde offerte willen verwijderen** — dat kan niet: de klant heeft ze aanvaard. Klopt ze
      niet meer, maak dan een nieuwe versie; de oude wordt *Vervangen* zodra de nieuwe aanvaard is.
    - **Twee keer hetzelfde nummer** — past u het nummer met de hand aan, kies dan iets dat nog niet
      bestaat.

!!! info "Rechten per handeling"
    Met de functie **Rechten per handeling** aan vraagt versturen het recht **Documenten versturen** en goedkeuren het recht **Goedkeuren
    en definitief maken**, bovenop het bewerkrecht. Zonder dat recht ziet u de knop niet. Zie
    [Versturen en goedkeuren](../administration/roles.md#versturen-en-goedkeuren).

## Zie ook

- [Facturen](invoices.md) — wat er na een aanvaarde offerte komt
- [Artikelen](../inventory/articles.md) — de catalogus waaruit u regels kiest
- [Prijsafspraken](price-agreements.md) — afgesproken prijzen per klant inladen
- [Relaties](../relations.md) — uw klanten en hun documenttaal
- [Btw-codes](../administration/vat-codes.md) — de tarieven en hun wettelijke vermelding
- [Offertestatus](../administration/quote-status.md) — de tekst van de vier statussen aanpassen
- [Documentsjablonen](../settings/document-templates.md) — briefhoofd, aanhef en voorwaarden
- [Werken met een fiche](../fiches.md) — tabbladen, bewaren en verwijderen
- [Lijsten filteren](../lijsten-filteren.md) — de trechterknop en de filterbouwer
- [Wanneer uw account beperkt is](../getting-started/account-restricted.md) — wanneer een nieuwe offerte aanmaken of mailen niet kan
