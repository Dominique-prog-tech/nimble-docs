# Meerwerken

Een **meerwerk** is werk dat niet in de offerte stond en dat op de werf toch nodig blijkt. Uw ploeg meldt
het op een werkbon; op dit scherm ziet u alles wat er zo gemeld is, over alle projecten heen.

Het bestaat om één reden: **meerwerk dat blijft liggen, wordt uitgevoerd zonder dat het aangerekend wordt.**

## Het scherm openen

Klik in de zijbalk op **Werk → Meerwerken**.

![Het meerwerkenscherm met bovenaan de vier tegels, daaronder de waarschuwing over het oudste onbesliste meerwerk, en de lijst met de kolommen Datum, Project, Werkorder, Wat, Status, Dagen open, Geschat en Staat op.](../images/meerwerken.png)

## De vier standen

| Stand | Betekenis |
|---|---|
| **Gemeld** | De ploeg heeft het vastgesteld. Er is nog niets beslist — dit is het geval dat aandacht vraagt |
| **Goedgekeurd** | De klant is akkoord. Het mag uitgevoerd en aangerekend worden |
| **Geweigerd** | De klant gaat niet akkoord. Het werk wordt niet aangerekend |
| **Gefactureerd** | Verwerkt in een factuur. Hiermee is de kring rond |

Elke stand heeft een eigen tegel bovenaan met het aantal, ook wanneer dat nul is:

- **Gemeld · nog te beslissen**
- **Goedgekeurd**, met het geschatte bedrag dat nog gefactureerd mag worden
- **Gefactureerd · verwerkt in een factuur**
- **Geweigerd · klant niet akkoord — niet aanrekenen**

Draagt een goedgekeurd meerwerk geen bedrag, dan staat onder de tegels dat het bedrag daardoor te laag
staat.

## Meerwerk in het afgesproken bedrag

Goedgekeurd en gefactureerd meerwerk met een bedrag telt mee in het bedrag **Afgesproken** van het project: op
de [projectfiche](projects.md#het-blok-financieel), bij het uitreiken van een factuur en in het
[orderboek](../sales/order-book.md). Zo staat een project met gefactureerd meerwerk niet boven de afspraak. Dat
geldt enkel op een project met een aanvaarde offerte.

!!! warning "Maakt u voor een meerwerk een aparte offerte?"
    Laat dan het bedrag op de werkbon leeg. Staat hetzelfde meerwerk in een aanvaarde offerte én met een bedrag
    op de werkbon, dan telt het twee keer. Op de projectfiche staan de offertes en het meerwerk apart onder het
    afgesproken bedrag, zodat u het ziet.

## De waarschuwing bovenaan

Ligt er een gemeld meerwerk dat nog niet beslist is, dan verschijnt er een balk die zegt hoeveel dagen het
oudste er al ligt. Dat is geen foutmelding maar een geheugensteun: zolang er niets beslist is, gaat het werk
mogelijk door zonder dat iemand het aanrekent.

## De kolommen

| Kolom | Wat het zegt |
|---|---|
| **Datum** | Wanneer het gemeld is op de werkbon |
| **Project** en **Werkorder** | Waar het vandaan komt |
| **Wat** | De omschrijving die de ploeg gaf |
| **Status** | De stand: Gemeld, Goedgekeurd, Geweigerd of Gefactureerd |
| **Dagen open** | Hoelang het al onbeslist ligt |
| **Geschat** | Het bedrag dat de ploeg of werfleider inschatte |

De kolom **Dagen open** telt alleen bij **Gemeld**. Zodra er beslist is — goedgekeurd, geweigerd of
gefactureerd — stopt de teller en staat er een streepje. Ligt een meerwerk langer dan 14 dagen open, dan
staat het aantal dagen in het rood.

!!! warning "Geschat is geen factuurbedrag"
    Het bedrag in deze lijst is een inschatting van de werf. Wat u werkelijk aanrekent, bepaalt u bij het
    opmaken van de factuur. De twee kunnen verschillen, en dat is normaal.

## Meerwerk factureren

Staat de functie **Meerwerk factureren** aan op de pagina [Functies](../administration/features.md), dan zet u goedgekeurd
meerwerk rechtstreeks op een factuur. Dat kan op twee manieren.

**Een nieuwe factuur vanaf het project**

1. Open het project en klik onderaan op **Meerwerk factureren**.
2. Het venster toont het goedgekeurde meerwerk van dit project dat nog nergens aangerekend is. Alles staat aangevinkt; vink af
   wat u nog niet wilt factureren.
3. Klik op **Klad-factuur maken**. U komt op een klad-factuur met één regel per meerwerk, aan het geschatte bedrag. Pas de
   tekst, de prijs en de btw aan waar nodig.

**Op een factuur die nog in klad staat**

1. Open de factuur. Er moet een project op gekozen zijn.
2. Klik onder de regels op **Meerwerk ophalen**, vink aan wat erbij moet en klik op **Toevoegen**.
3. Bewaar de factuur.

U hebt het recht nodig om facturen te bewerken. Goedgekeurd meerwerk **zonder bedrag** staat apart in het venster, met een link
naar de werkbon: vul daar eerst het bedrag in.

De stand volgt de factuur vanzelf:

| Wat er gebeurt | Wat u ziet |
|---|---|
| Het meerwerk staat op een klad-factuur | De stand blijft **Goedgekeurd**, en het meerwerk is nergens anders meer te kiezen |
| De factuur wordt definitief gemaakt | De stand wordt **Gefactureerd** |
| Alles op de [vorderingsstaten](../sales/progress-reports.md) is definitief gefactureerd | De stand wordt **Gefactureerd** |
| De klad wordt verwijderd, of de factuur wordt volledig gecrediteerd | Het meerwerk is weer **Goedgekeurd** en opnieuw te factureren |

De kolom **Staat op** in de lijst toont op welke factuur of vorderingsstaat een meerwerk staat. Op de werkbon liggen de stand en
het bedrag vast zolang het op een factuur staat, en de werkbon is dan niet te verwijderen.

!!! warning "Factureert u ook in regie?"
    [Factureren in regie](projects.md#factureren-in-regie) neemt de gewerkte uren van een werkbon, ook van een werkbon met
    meerwerk. Zitten die uren al in het bedrag van het meerwerk, vink ze dan af in het regievenster. Anders rekent u ze twee
    keer aan.

## Beslissen doet u op de werkbon

Dit scherm is een **overzicht**: het toont wat er wacht en hoelang al. Dubbelklik op een rij om de werkbon
te openen. Daar zet u de stand op **Goedgekeurd** of **Geweigerd**, en vult u in wanneer en door wie er
beslist is. Zie [Werkbonnen](work-sheets.md#het-meerwerk-beschrijven-en-beslissen).

Staat het meerwerk al op een vorderingsstaat, dan zegt de werkbon dat zodra u **Geweigerd** kiest. Weigeren haalt het daar niet weg: zie
[Een post aanpassen of verwijderen](../sales/progress-reports.md#een-post-aanpassen-of-verwijderen).

Zo blijft er één plek waar een meerwerk beschreven en beslist wordt, en één plek waar u ziet wat er
openstaat.
