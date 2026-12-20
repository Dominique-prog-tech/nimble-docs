# Planning

Op de **planning** ziet u wie wanneer waar staat: per ploeg en per dag de werven, week per week. U plant een
werf door ze naar een dag te slepen.

## Het scherm openen

Klik in de zijbalk op **Werk → Planning**.

![Het planbord van een week: bovenaan de tellers, links Nog in te plannen, rechts per ploeg de dagen met werven, op sommige kaarten het rode materiaalsignaal.](../images/planbord.png)

## De tellers bovenaan

| Teller | Wat het zegt |
|---|---|
| **Geplande ploegdagen** | Hoeveel ploegdagen er deze week ingepland zijn, en over hoeveel werven |
| **Geplande mandagen** | Dezelfde dagen maal het aantal actieve leden van elke ploeg, met de bezetting van vandaag. Iemand die in twee ploegen zit, telt per dag één keer |
| **Niet startklaar** | Werven die binnen een dag starten of al over tijd zijn, terwijl hun voorbereiding niet rond is |
| **Past niet** | Werven die op hun dag meer werk dragen dan die dag telt |

Staat **Niet startklaar** of **Past niet** boven nul, dan staat eronder welke werven het zijn.

Heeft een ploeg geen leden, of staat een werf nog zonder ploeg, dan telt die niet mee in de mandagen. Het
scherm zegt dat dan onder de tellers: het getal staat dan te laag. Vul de leden aan op de
[ploegenfiche](teams.md). Een inactieve medewerker telt niet mee, ook niet als hij nog in een ploeg staat.

## Het bord

Elke rij is een ploeg; de bovenste rij **Niet toegewezen** houdt werven die nog geen ploeg hebben. Onder de naam
staan de leden van de ploeg. De kleur die u de ploeg gaf op de [ploegenfiche](teams.md) staat als streep voor de
naam en kleurt de hele rij licht mee, zodat u ook op een groot scherm ziet welke rij van welke ploeg is. Elke kolom
is een dag. Met de pijlen links en rechts van **Vandaag** bladert u een week terug of vooruit; **Weekend tonen** voegt
zaterdag en zondag toe. Werkt uw bedrijf op zaterdag of zondag, dan staat die dag altijd op het bord: dat stelt
de beheerder in op de [bedrijfsfiche](../settings/company-profile.md#planning).

Een werf staat als kaart op haar dag, met haar duur. Bovenaan de kaart staat de **werfnaam**; is die niet
ingevuld, dan de projectnaam. Daaronder staat wat er gebeurt en in welke gemeente. Het projectnummer ziet u
wanneer u met de muis over de kaart gaat. Loopt een werf over meer dagen, dan staat op de volgende dagen
*loopt door van* met de startdag. Het balkje onderaan een dag toont **hoe vol die dag is**; wordt het rood, dan
staat er meer werk op dan de dag telt. Een werkdag waarop een ploeg nog niets heeft, is **grijs gearceerd**: zo
ziet u in één oogopslag waar er nog plaats is.

Start een werf binnenkort en ontbreekt er nog materiaal, dan staat op de kaart **Materiaal: niet alles besteld** (rood) of
**Materiaal: niet alles binnen** (oranje). Het eerste zegt dat er nog iets besteld moet worden, het tweede dat alles besteld
is maar nog niet geleverd. Hoeveel weken vooraf het signaal verschijnt, stelt u in op
[Opvolging](../administration/lead-follow-up.md) (standaard 2). Wat er ontbreekt, ziet u op het tabblad
[Materiaal](projects.md#tabblad-materiaal) van het project. Een open [productieopdracht](production-orders.md) telt als
**niet alles binnen**: het stuk staat nog in het atelier.

Zit een medewerker in twee ploegen en staat hij op een dag samen meer dan een volle dag gepland, dan staat onder de
datum van die dag een oranje markering, bijvoorbeeld *Jan Peeters staat 2× gepland*. Beweeg de muis erover voor de
uitleg. Het is een waarschuwing: plannen blijft mogelijk. Twee halve dagen in twee ploegen zijn samen één dag en
krijgen geen markering.

Valt er op een dag een [mijlpaal](projects.md#mijlpalen) van een project, dan staat in de kop van die dag een vlaggetje met
de naam van de mijlpaal en het projectnummer, bijvoorbeeld *Keuring · P2026-001*. Is de mijlpaal te laat, dan is het
vlaggetje rood; is ze bereikt, dan is het grijs. Beweeg de muis erover om te lezen van welk project de mijlpaal is. Een klik
opent het project.

Is iemand van een ploeg [afwezig](absences.md), dan staat in de cel van die ploeg en die dag zijn naam met de soort, bijvoorbeeld
*Sam Rombouts · Ziekte*. Plant u een blok op een dag dat iemand van de ploeg afwezig is, door te slepen of in het venster, dan meldt
Nimble wie en op welke dagen. Het blok staat er toch: het is een waarschuwing, geen verbod.

Een duur telt in **werkdagen**: een werf van drie dagen vanaf vrijdag loopt door op maandag en dinsdag.
Zaterdag, zondag en de **wettelijke feestdagen** slaat ze over, tenzij de werf er zelf op begint. Is de
zaterdag of de zondag bij u een werkdag, dan loopt een werf er gewoon over door. Een feestdag
staat getint op het bord, met haar naam onder de datum. Kan Nimble de feestdagen even niet ophalen, dan staat
er een melding boven het bord en telt die dag als gewone werkdag.

![Het planbord in een week met een feestdag: die dag is getint, met de naam van de feestdag onder de datum.](../images/planbord-feestdag.png)

## Op een groot scherm

Met **Groot scherm** rechts boven het bord toont u het bord voor een tv, bijvoorbeeld in het atelier: zonder menu, zonder
tellers en zonder de lijst met wat nog in te plannen is, met grotere letters. Op het groot scherm verschuift u niets, ook
niet wanneer u de planning mag bewerken. Het bord ververst zichzelf elke 5 minuten. Bewaar het adres als bladwijzer op de
tv; zo opent het meteen op het groot scherm. Met **Groot scherm verlaten** gaat u terug naar het gewone bord.

## Een werf inplannen

Links staat **Nog in te plannen**: verkochte of lopende projecten die nog geen planning hebben, en klaargezette
blokken. Met **Zoek project…** vindt u een project snel terug.

- **Slepen:** sleep een werf naar een dag in de rij van de juiste ploeg. Laat u ze los **op** een andere werf,
  dan komt ze ervóór; in de lege ruimte van een dag komt ze achteraan. De volgorde op een dag is de volgorde
  van het werk.
- **Naar een andere week:** tijdens het slepen verschijnt links en rechts van het bord een strook **Vorige
  week** en **Volgende week**. Blijf er even op: het bord springt een week, en blijft springen zolang u erop
  blijft. Laat de werf dan los op een dag.
- **Klikken:** klik een werf aan en klik dan een dag. Dat werkt ook met een vinger op een tablet, en ook in een
  andere week: blader gerust verder voor u de dag aanklikt.
- **Annuleren:** hebt u een werf aangeklikt, of een sleepbeweging afgebroken, en wilt u ze toch niet plaatsen,
  klik dan op **Annuleren** bij **Nog in te plannen**.
- **Een vakje aanklikken:** klik op een vakje zonder eerst een werf aan te klikken, dan opent het
  **Planningsblok** met die ploeg en die dag al ingevuld. Kies het project, of laat het leeg voor een vrij blok.
- **Terugzetten:** sleep een blok terug naar **Nog in te plannen** om het weer klaar te zetten, zonder dag.

### Een blok klaarzetten

Weet u al hoelang een werf duurt, maar nog niet wanneer, klik dan op **Blok klaarzetten** bij het project. Het
blok staat dan bij **Nog in te plannen** met zijn duur, tot u het op een dag zet. Dat kan ook vanuit het project
zelf, op het tabblad [Planning](projects.md#tabblad-planning) van de projectfiche.

## Een blok openen

Klik op het pictogram van een kaart om het **Planningsblok** te openen:

| Veld | Betekenis |
|---|---|
| **Project** | De werf. Leeg = een **vrij blok**, bijvoorbeeld voor onderhoud of een opleiding |
| **Ploeg** | Wie het doet. Leeg = **Niet toegewezen** |
| **Dag** | De startdag. Leeg = klaargezet, nog zonder dag |
| **Duur (dagen)** | Hoelang het werk duurt, ook in halve dagen |
| **Werkorder** | De werkorder van het project waar dit blok bij hoort |
| **Omschrijving** | Wat er op dit blok gebeurt, bijvoorbeeld een fase. Verplicht bij een vrij blok |
| **Notitie** | Een opmerking voor de ploeg of de planner |

Met **Naar het project** opent u de projectfiche. Met Ctrl-klik (Cmd-klik op een Mac) opent ze in een nieuw
tabblad, zodat het bord blijft staan.

Sneller: **dubbelklik** op een kaart opent meteen de projectfiche. Met **Terug** in de browser komt u weer in
dezelfde week uit. Een vrij blok hoort bij geen project; daar doet een dubbelklik niets.

!!! warning "Eerst een andere kaart aangeklikt?"
    Een dubbelklik is twee klikken. Is er al een andere kaart gekozen (blauw omrand), dan zet de eerste klik die
    kaart vóór de kaart waarop u dubbelklikt — zoals een gewone klik dat doet. Klik eerst op **Annuleren** als u
    enkel de fiche wilt openen.

**Vrij blok** bovenaan het bord maakt meteen een blok zonder project.

## Werksoorten op het planbord

Staat de functie **Werksoorten** aan op de pagina [Functies](../administration/features.md), dan draagt een blok een
[werksoort](../administration/work-types.md) en de uren werk die erbij horen. De duur blijft in dagen: de uren zijn het werk
dat het blok bevat. Staat de functie uit, dan ziet het bord eruit zoals hierboven beschreven, ook voor blokken die al een
werksoort dragen.

### Op de kaart

Een blok met een werksoort krijgt rechts op de kaart een streep in de kleur van de werksoort, en naast de duur de uren,
bijvoorbeeld *1,5 d · 24 u*. Gaat u met de muis over de kaart, dan staat de werksoort met haar uren erbij. Een blok zonder
werksoort toont enkel de duur.

### De legende en de filter

Boven het bord, onder de knoppen om te bladeren, staat **Werksoorten** met elke werksoort in haar kleur. Klik op een
werksoort om haar kaarten te laten opvallen: alle andere kaarten worden gedimd, ook die zonder werksoort en de vrije
blokken. Bij **Nog in te plannen** wordt een project gedimd als het niets van die werksoort draagt. Klik nog eens op dezelfde
werksoort, of op **Alle werksoorten**, om alles weer gewoon te tonen.

### Open uren inplannen

Bij **Nog in te plannen** staan onder elk project de werksoorten waarvan er nog uren open zijn, elk in haar kleur, met
bijvoorbeeld *24 u open*. Open uren zijn de begrote uren van het project min wat er al gepland staat, ook in klaargezette
blokken. De begrote uren komen uit de aanvaarde offertes: zie [Uren per werksoort](../sales/quotes.md#uren-per-werksoort).
Een project met open uren staat in deze lijst, ook als het al verder gepland is.

- **Slepen:** sleep de werksoort naar een dag in de rij van een ploeg. Nimble maakt een blok met die werksoort, alle open
  uren en een voorgestelde duur.
- **Klikken:** klik de werksoort aan en klik dan een dag.
- Kan Nimble voor die ploeg geen duur voorstellen, dan maakt het bord nog niets: het **Planningsblok** opent met het
  project, de werksoort, de uren, de ploeg en de dag ingevuld. Het venster zegt waarom er geen voorstel is; vul de duur zelf
  in en bewaar.

Inplannen vraagt het recht om de planning te bewerken.

### In het blokvenster

In het **Planningsblok** staan **Werksoort** en **Uren** op dezelfde regel als **Dag** en **Duur (dagen)**. Kiest u een
werksoort, dan zijn de uren verplicht. Zonder werksoort blijft het veld **Uren** leeg.

Met een werksoort, uren en een ploeg stelt Nimble onder de duur een duur voor, bijvoorbeeld *Deze ploeg doet 24 u in 1,5 d.*
Ernaast staat waaruit dat volgt: hoeveel ploegleden die werksoort kunnen en hoeveel uren per dag ze samen werken. Nimble
rekent met de interne ploegleden die de werksoort als **Hoofdwerksoort** of bij **Ook inzetbaar voor** hebben op hun
[medewerkersfiche](staff.md#werksoorten): hun uren per week gedeeld door 5. Het rondt af naar boven, op een tiende dag.

- Bij een nieuw blok volgt de duur het voorstel, tot u de duur zelf invult.
- Bij een bestaand blok verandert de duur nooit vanzelf. Verschilt het voorstel van de duur, dan zet **Overnemen** het
  voorstel in de duur.

Komt er geen voorstel, dan zegt het venster waarom: er is geen ploeg gekozen, de ploeg heeft geen actieve leden, niemand in
de ploeg kan die werksoort, enkel onderaannemers kunnen ze (en die tellen niet mee), of wie ze kan, heeft geen uren per week
op zijn medewerkersfiche. Vul de duur dan zelf in.

### Op de tijdlijn

Op de **Tijdlijn** van het tabblad [Planning](projects.md#tabblad-planning) van een project heeft de balk van een blok met
een werksoort de kleur van die werksoort. Een blok zonder werksoort, of met een werksoort zonder kleur, houdt de kleur van de
ploeg. Gaat u met de muis over een balk, dan staan de werksoort en haar uren erbij.

## Exporteren naar Excel

Met **Exporteren** op de balk boven het bord haalt u de planning binnen in Excel. U kiest de **week** die op het bord
staat, of de **maand** waarin die week begint — de keuze noemt de periode zelf, bijvoorbeeld *Week 41 (05/10 – 11/10)*
of *Oktober 2026*.

In het bestand staat een rij per ploeg en een kolom per werkdag. In elke cel staan de werven van die dag: het
projectnummer, de werfnaam en de fase. Een werf die over meer dagen loopt, staat op elke dag — ook als ze al vóór de
periode begon. Staan er twee werven op dezelfde dag, dan staan ze naast elkaar, gescheiden door een punt.

!!! note "Zonder ploegkleur"
    De kleuren van de ploegen staan nog niet in het Excel-bestand; de rijen dragen de naam van de ploeg.

## Grafieken

Met **Bord | Grafieken** bovenaan schakelt u naar twee grafieken over één jaar; met de pijlen naast het
jaartal bladert u naar een ander jaar.

- **Ploegdagen per maand en per ploeg** — per maand een staaf, opgebouwd uit de ploegen in hun kleur;
  **Niet toegewezen** staat in het grijs. Er telt hetzelfde als op het bord: een werf die over twee maanden
  loopt, telt in elke maand voor de werkdagen die erin vallen. Vrije blokken, zoals verlof, tellen niet.
- **Omzetvooruitblik: budget per maand** — elk project telt met zijn volledige budget (excl. btw) in de maand
  waarin het de meeste geplande werkdagen heeft. Verschuift u een werf op het bord, dan schuift het budget mee.
  Projecten met een budget maar nog zonder blok op het bord staan onder de grafiek, met hun totaal. Deze grafiek
  ziet enkel wie de financiële cijfers mag zien; het budget vult u in op de [projectfiche](projects.md).

![De grafieken van de planning: de ploegdagen per maand en per ploeg, en daaronder de omzetvooruitblik.](../images/planning-grafieken.png)

!!! note "Dagen, geen uren"
    De planning rekent in dagen. Hoeveel uren een ploegdag telt, legt Nimble niet vast; een blok van een halve
    dag vult dus een halve dag, ongeacht het uur.

## Capaciteit

Staat de functie **Capaciteit** aan op de pagina [Functies](../administration/features.md), dan staat bovenaan naast
**Bord** en **Grafieken** een derde knop: **Capaciteit**. Die weergave zet per week wat er gepland staat tegenover de uren
die uw mensen beschikbaar zijn. Staat ook de functie **Werksoorten** aan, dan staat er een rij per werksoort, een rij
**Zonder werksoort** en een rij **Totaal**; anders enkel het totaal. Wie de planning mag bekijken, ziet ook deze weergave.

![De weergave Capaciteit over vier weken: bovenaan Vooruit met 4 weken gekozen, het vinkje Ook evenveel weken terugkijken en de knop Exporteren; daaronder de melding Deze cijfers zijn onvolledig, met een ploeg zonder actieve leden en blokken zonder werksoort; dan per werksoort (Montage, Sanitair, Schrijnwerk, Inregeling, Elektriciteit) en voor Zonder werksoort en Totaal de geplande tegenover de beschikbare uren per week, met een balkje en de uren van wie het ook kan, en rechts Nog in te plannen en de Werkvoorraad in weken.](../images/planning-capaciteit.png)

- **Vooruit:** kies **4 weken**, **8 weken** of **13 weken**, te beginnen bij deze week.
- **Ook evenveel weken terugkijken** zet evenveel voorbije weken ervoor.
- **Exporteren** opent de tabel als Excel-bestand, zonder kleuren.

In elke cel van deze of een komende week staat *gepland / beschikbaar*, met een balkje dat rood wordt boven 100 %. Gaat u met
de muis over de cel, dan staat het percentage erbij. Voor een voorbije week staat er *gepresteerd / gepland*: de werkuren op
de werkbonnen tegenover wat er gepland stond.

| Getal | Hoe Nimble het telt |
|---|---|
| **Beschikbaar** | De **Uren per week** van elke actieve interne medewerker gedeeld door 5, op maandag tot vrijdag, binnen zijn periode in dienst. Feestdagen en [afwezigheden](absences.md) gaan ervan af. Een zaterdag of zondag die bij u een werkdag is, telt geen beschikbare uren |
| **Gepland** | De uren van de blokken met een werksoort, verdeeld over hun dagen. Een blok zonder werksoort telt voor zijn dagen × de uren van zijn ploegleden. Blokken zonder ploeg en klaargezette blokken tellen niet mee |
| **Nog in te plannen** | De verkochte uren van de lopende projecten die nog in geen blok staan. Een opgeleverd of afgewerkt project telt niet mee, zoals bij **In te plannen** op het planbord |
| **Werkvoorraad** | Wat gepland staat plus wat nog in te plannen is, gedeeld door de beschikbare uren per week |

Met de functie **Werksoorten** aan telt elke medewerker bij zijn **Hoofdwerksoort**. Onder de cel van een werksoort staat
apart hoeveel uren er bijkomen van wie ze bij **Ook inzetbaar voor** heeft, bijvoorbeeld *+ 40 u van wie het ook kan*. In
het totaal telt iedereen één keer. De rij **Zonder werksoort** toont enkel de geplande uren: die blokken zetten de hele ploeg
in, dus er is geen eigen noemer.

Ontbreekt er iets, dan staat boven de tabel **Deze cijfers zijn onvolledig:** met wat er ontbreekt: medewerkers zonder uren
per week (zij tellen niet mee), ploegen met blokken maar zonder actieve leden, blokken zonder werksoort, of feestdagen die
Nimble niet kon ophalen. Vul de **Uren per week** aan op de [medewerkersfiche](staff.md) en de leden op de
[ploegenfiche](teams.md); dan worden de cijfers volledig.

### Een taak bij te weinig capaciteit

Met de functie **Waarschuwen bij te weinig capaciteit** aan krijgt de planner elke ochtend een taak voor elke week in het rood.
De planner en hoeveel weken vooruit Nimble kijkt, kiest u op [Opvolging](../administration/lead-follow-up.md#te-weinig-capaciteit).

## Zie ook

- [Projecten](projects.md) — de werven die u inplant, met hun voorbereiding
- [Werkorders](work-orders.md) — het werk op een project
- [Ploegen](teams.md) — wie er in een ploeg zit, en dus hoeveel mandagen een ploegdag is
- [Afwezigheden](absences.md) — wie er wanneer niet is
