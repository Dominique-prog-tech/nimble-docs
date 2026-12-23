# Betalen

Op de pagina **Betalen** maakt u van uw goedgekeurde aankoopfacturen één SEPA-betaalbestand. U laadt het op in uw bank en keurt de
overschrijvingen daar goed. Nimble stuurt zelf niets naar de bank.

!!! info "Een functie"
    Betalen hoort bij de [functie](../administration/features.md) **Betaalbestand (SEPA)**: uw beheerder zet ze aan op
    **Platformbeheer → Functies**. Staat ze uit, dan staan **Betalen** in de zijbalk en de knop **Betalen** bij de aankoopfacturen er
    niet, en toont geen enkele factuur **In betaalbestand**.

## Het scherm openen

Klik in de zijbalk op **Financieel → Betalen**, of op de knop **Betalen** naast de titel van [Aankoopfacturen](purchase-invoices.md). U
hebt het recht nodig om de inkoop te bewerken, zoals voor **Goedkeuren** en **Markeren als betaald**.

![De pagina Betalen met bovenaan Van rekening BE68 5390 0754 7034, Uitvoeringsdatum en Aanvinken wat vervalt tot. In de lijst vier goedgekeurde facturen: VF26-0207 van Verhuur Machines Kempen BV zonder vinkje, met Geen IBAN op de relatiefiche en Naar de relatie; 2026-4512 van Ventura Air Systems BV aangevinkt, met de mededeling Factuur 2026-4512; 2026-4417 van Elektro Partner Distributie NV met een gestructureerde mededeling; SD-2026-1180 van Sanitair Depot België BV met de waarschuwing dat de factuur een andere rekening vraagt. Daaronder dat 2 openstaande aankoopfacturen nog op goedkeuring wachten, de knop Betaalbestand maken en Aangevinkt: 1 overschrijving, samen € 2.356,40. Onderaan Betaalbestanden met BET-2026-0001 op Afgehandeld en de knop Downloaden.](../images/betalen.png)

## Bovenaan

| Veld | Uitleg |
|---|---|
| **Van rekening** | De rekening van uw bedrijf waarvan de overschrijvingen vertrekken. Ze komt van de [bedrijfsfiche](../settings/company-profile.md). Staan er daar twee, dan kiest u er een. Staat er geen, dan vraagt de pagina om ze eerst in te vullen. |
| **Uitvoeringsdatum** | De dag waarop de bank betaalt: vandaag of later, tot een jaar vooruit. Staat standaard op vandaag. |
| **Aanvinken wat vervalt tot** | Nimble vinkt de facturen aan die tot en met die dag vervallen, en de facturen zonder vervaldag. Staat standaard op vandaag. Kiest u een andere dag, dan volgen de vinkjes die dag, behalve wat u zelf aan- of uitvinkte: dat blijft zo, net als een bedrag dat u zelf invulde. |

## De facturen

De lijst toont elke aankoopfactuur die **goedgekeurd om te betalen** is, nog openstaat en in geen open betaalbestand zit.

| Kolom | Wat het zegt |
|---|---|
| **Leverancier** | Aan wie u betaalt. Kan een factuur niet mee, dan staat hier waarom (zie hieronder) |
| **Factuur** | Het nummer van de leverancier. Klik erop om de factuur te openen |
| **Vervaldag** | In het rood als ze voorbij is |
| **IBAN** | De rekening van de leverancier, van zijn relatiefiche |
| **Mededeling** | Wat de leverancier bij uw betaling leest (zie hieronder) |
| **Open** | Wat er van de factuur nog openstaat |
| **Te betalen** | Standaard het volledige open bedrag. Betaalt u minder, bijvoorbeeld omdat u een deel betwist, typ dan het bedrag. Meer dan wat openstaat, kan niet |

Onder de lijst staat hoeveel overschrijvingen u aanvinkte, en hun totaal.

### De mededeling

- Draagt de factuur een gestructureerde mededeling in **Betaalreferentie**, dan gaat die mee als gestructureerde mededeling. Zo
  herkent de leverancier uw betaling vanzelf.
- Een andere betaalreferentie gaat mee als vrije mededeling.
- Zonder betaalreferentie wordt het *Factuur* met het nummer van de leverancier, in de documenttaal van de leverancier: *Facture* in
  het Frans.

### Een factuur die niet mee kan

Dan staat er geen vinkje, en onder de naam van de leverancier waarom, met de link **Naar de relatie**:

- **Geen IBAN op de relatiefiche.**
- **De IBAN op de relatiefiche is ongeldig.**
- **De rekening ligt buiten SEPA.**
- **Buiten de EER is de BIC verplicht**: vul hem in op de relatiefiche.

Vul de rekening in op de relatiefiche (zie [De rekening van een leverancier](#de-rekening-van-een-leverancier)) en open **Betalen**
opnieuw.

### Een factuur die een andere rekening vraagt

Kwam een factuur via Peppol binnen met een andere rekening dan op de relatiefiche, dan staat onder de leverancier *Let op: de factuur
vraagt een andere rekening*, met dat nummer. Nimble vinkt zo'n factuur nooit vanzelf aan. Vinkt u ze toch aan, dan gaat het geld naar
de rekening van de relatiefiche, niet naar die van de factuur.

!!! warning "Kijk een nieuw rekeningnummer na bij de leverancier"
    Een factuur met een ander rekeningnummer is de bekendste vorm van factuurfraude: een vervalste factuur, of een mailbox die
    overgenomen werd. Bel de leverancier op een nummer dat u al kende, niet op een nummer van de factuur. Pas daarna de relatiefiche
    aan.

### Creditnota's en facturen die wachten

- Heeft een leverancier uit de lijst nog een open creditnota, dan staat ze onder de lijst. Een creditnota gaat niet mee in het
  bestand: verreken ze met de leverancier.
- Wachten er nog aankoopfacturen op goedkeuring, dan zegt een zin onder de lijst hoeveel, met de link **Naar Aankoopfacturen**.

## Het betaalbestand maken

1. Vink de facturen aan die u betaalt, en pas waar nodig **Te betalen** aan.
2. Klik **Betaalbestand maken**.
3. Bovenaan verschijnt dat het bestand gemaakt is, met zijn nummer (bijvoorbeeld *BET-2026-0002*) en de knop **Downloaden**.
   Download het bestand.
4. Laad het op in uw bank, in het bankportaal of de bankapp waar u een SEPA-bestand kunt opladen, en keur de overschrijvingen daar
   goed.

Het bestand bevat één overschrijving per factuur. Het is een SEPA-bestand dat de banken in de SEPA-landen aanvaarden. Het
ondernemingsnummer van uw bedrijf gaat mee als het een geldig Belgisch nummer is. Is het dat niet, dan zegt de pagina het; de bank
heeft het niet nodig.

Veranderde er iets sinds u de pagina opende, bijvoorbeeld een bedrag, een rekening, of een factuur die intussen betaald werd, dan maakt
Nimble geen bestand. De melding vraagt om de lijst opnieuw na te kijken. Zo laadt u nooit een bestand op met iets anders dan wat u zag.

De facturen uit het bestand staan daarna in de lijst [Aankoopfacturen](purchase-invoices.md) met **In betaalbestand**, en op hun fiche
met het nummer van het bestand. Op de pagina Betalen staan ze niet meer, zodat u ze geen twee keer betaalt.

## De betaalbestanden

Onder de facturen staan de bestanden die u al maakte, het nieuwste bovenaan: **Nummer**, **Gemaakt op**, **Uitvoeringsdatum**,
**Van rekening**, **Aantal**, **Totaal** en **Status**.

| Status | Wat het betekent |
|---|---|
| **Open** | Minstens één factuur uit het bestand is nog niet betaald |
| **Afgehandeld** | Elke factuur uit het bestand is betaald |
| **Ingetrokken** | U trok het bestand in |

- **Downloaden** haalt het bestand opnieuw op, bijvoorbeeld als het opladen in de bank mislukte.
- **Als betaald markeren** staat bij een open bestand. Elke factuur uit het bestand die nog openstaat, wordt geboekt als betaald op de
  uitvoeringsdatum, met het bedrag uit het bestand. Doe dit enkel als de bank het bestand uitvoerde en uw bank niet met Nimble
  gekoppeld is.
- **Intrekken** staat bij een open bestand. De facturen die nog niet betaald zijn, staan daarna weer op de pagina Betalen. Doe dit
  enkel als de bank het bestand weigerde of als u het niet oplaadde.

Bij **Als betaald markeren** en **Intrekken** vraagt Nimble een bevestiging. Het maken, downloaden, intrekken en als betaald markeren
staat in het [actielogboek](../administration/audit-log.md).

### Met een gekoppelde bank

Is uw bank gekoppeld, dan markeert u een bestand niet zelf als betaald. De overschrijvingen komen binnen als bankverrichtingen, en u
punt ze af op [Afpunten](../finance/reconciliation.md#betalingen-aan-leveranciers), tabblad **Betalingen**. Elke overschrijving staat er
apart, met haar mededeling. Is elke factuur uit een bestand betaald, dan staat het bestand op **Afgehandeld**.

## De rekening van een leverancier

Op de [relatiefiche](../relations.md#blok-betalen) van een leverancier staat het blok **Betalen**, met **IBAN** en **BIC**. Naar die
rekening gaan de overschrijvingen.

- Komt er een factuur via Peppol binnen met een rekening, en staat er nog geen op de fiche, dan neemt Nimble ze over.
- Vraagt een factuur een andere rekening dan de fiche, dan verandert de fiche niet vanzelf. De factuur toont dan **Andere rekening dan
  op de relatie**, en de pagina Betalen een waarschuwing. Wie de fiche aanpast, beslist.
- De **BIC** is enkel nodig voor een rekening buiten de Europese Economische Ruimte.
- Elke wijziging van de rekening staat in het actielogboek, met de oude en de nieuwe rekening.

## Wat u hier niet doet

- Het geld overmaken: dat doet uw bank, nadat u de overschrijvingen daar goedkeurt.
- Een klant terugbetalen of een domiciliëring opzetten. Betalen is voor aankoopfacturen.

!!! info "Rechten per handeling"
    Met de functie **Rechten per handeling** aan vraagt versturen het recht **Documenten versturen** en goedkeuren het recht **Goedkeuren
    en definitief maken**, bovenop het bewerkrecht. Zonder dat recht ziet u de knop niet. Zie
    [Versturen en goedkeuren](../administration/roles.md#versturen-en-goedkeuren).

## Zie ook

- [Aankoopfacturen](purchase-invoices.md)
- [Afpunten](../finance/reconciliation.md)
- [Relaties](../relations.md)
- [Functies](../administration/features.md)
- [Bedrijfsfiche](../settings/company-profile.md)
