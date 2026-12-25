# Materieel

Het materieel van uw bedrijf: stellingen, rolsteigers, ladders, machines, meettoestellen, voertuigen. Per stuk ziet u bij wie het is,
op welk project en sinds wanneer, en wanneer het gekeurd moet worden. Zo weet u bij een vraag van de werf meteen waar de
hoogwerker staat, en vertrekt er geen ladder met een verlopen keuring zonder dat iemand het weet.

!!! info "Een functie die u aanzet"
    Dit scherm staat er enkel als de functie **Materieel** aan staat op de pagina [Functies](../administration/features.md).
    Zet u ze aan, dan maakt Nimble acht gangbare [soorten materieel](../administration/equipment-types.md) klaar.

## Het scherm openen

Klik in de zijbalk op **Werk → Materieel**.

Het materieel van één project of één medewerker vindt u ook in hun **Journaal**, op het tabblad **Materieel**: zie
[Materieel op een project of bij een medewerker](#materieel-op-een-project-of-bij-een-medewerker).

U ziet het scherm wanneer u het werk mag bekijken. Uitgeven, terugnemen, wijzigen en inlezen doet wie het werk mag bewerken.

## De lijst

![De lijst Materieel met de kolommen Code, Naam, Soort, Bij, Op, Sinds, Toestand en Volgende keuring: rolsteigers en een gevelstelling op een project, een ladder en een boorhamer bij een medewerker, een persmachine en een bestelwagen bij een ploeg, een bouwdroger in herstelling en een rookgasanalyser in het magazijn met een verlopen keuring in het rood. De diamantboormachine staat op Defect.](../images/materieel-lijst.png)

| Kolom | Wat het is |
|---|---|
| **Code** | Het nummer van het stuk, bijvoorbeeld M0007. Nimble geeft het volgende nummer als u geen code invult |
| **Naam** | Wat het stuk is: *Rolsteiger 6 m*, *Diamantboormachine* |
| **Soort** | Uit de keuzelijst [Soorten materieel](../administration/equipment-types.md) |
| **Bij** | De medewerker of de ploeg die het stuk heeft. Leeg als het op een project of in het magazijn staat |
| **Op** | Het project, **Magazijn**, of **Herstelling:** met de naam van de hersteller |
| **Sinds** | De dag van de laatste beweging |
| **Toestand** | **In orde**, **Defect**, **Afgekeurd** of **Buiten gebruik** |
| **Volgende keuring** | De eerstvolgende vervaldag van een keuring. In het rood als ze verlopen is |

Bovenaan de lijst filtert u:

- **Alle stukken**: of enkel **In het magazijn**, **Uitgegeven**, **Defect of afgekeurd** of **Keuring verlopen**. Achter elke keuze staat
  hoeveel stukken erbij horen.
- **Alle soorten**: of enkel één soort.

De knoppen:

- **Nieuw materieel** opent een lege fiche.
- **Inlezen** leest een lijst in uit Excel, zie [Materieel inlezen](#materieel-inlezen).
- Vink rechts in de rij de stukken aan die samen vertrekken of terugkomen. Dan verschijnen **Uitgeven** en **Terugnemen**, met het aantal
  gekozen stukken. Zo geeft u een ploeg in één keer tien stuks mee. Zie [Uitgeven en terugnemen](#uitgeven-en-terugnemen).

Dubbelklik op een rij om de fiche te openen. Rechts zit de lade **Journaal** van het stuk waarop uw cursor staat.

## De fiche

Bovenaan staan de code, de naam en de toestand van het stuk. Op het tabblad **Algemeen** zegt een zin waar het stuk nu is, bijvoorbeeld
*Bij Kris Van Damme, sinds 27/10/2026.* of *In het magazijn sinds 07/12/2023.*

![De fiche van de rookgasanalyser M0008 op het tabblad Algemeen: bovenaan In het magazijn sinds een dag in 2023, links code, naam, soort Meettoestel, merk Testo, model en serienummer, rechts eigendom Eigen materieel, aankoopdatum, aankoopprijs, toestand In orde en notitie. Onderaan de knoppen Bewaren, Uitgeven, Naar herstelling, Annuleren en Verwijderen.](../images/materieel-fiche.png)

| Veld | Wat het is |
|---|---|
| **Code** | Leeg laten mag: Nimble geeft het volgende nummer bij het bewaren. Een code komt maar één keer voor |
| **Naam** | Verplicht |
| **Soort** | Uit de keuzelijst. **Soorten materieel beheren** opent die lijst |
| **Merk**, **Model**, **Serienummer** | Wat er op het typeplaatje staat |
| **Eigendom** | **Eigen materieel** of **Gehuurd**. Bij gehuurd materieel vult u de **Verhuurder** (een relatie) en **Gehuurd tot** in |
| **Aankoopdatum**, **Aankoopprijs** | De aankoopprijs ziet enkel wie de financiële gegevens mag zien |
| **Toestand** | Staat er niet bij een nieuw stuk: dat begint **In orde**. **Buiten gebruik** vraagt een **Reden**: verkocht, afgeschreven, verloren of gestolen |
| **Notitie** | Vrije tekst |

Een nieuw stuk komt in het magazijn. De geschiedenis begint met de beweging **Opgenomen in het register**.

### Geschiedenis

Het tabblad **Geschiedenis** toont twee kaarten:

- **Bewegingen**: elke keer dat het stuk vertrok, terugkwam, overgedragen werd of naar herstelling ging, de nieuwste eerst, met het
  moment, wie het deed en de opmerking. Werd het defect teruggebracht, dan staat dat erbij.
- **Keuringsuitslagen**: elke uitslag met de dag, de uitkomst, wie keurde en het attest.

![Het tabblad Geschiedenis van de diamantboormachine M0007: de beweging Teruggenomen met de toestand Defect, de opmerking Motor slaat af onder belasting en de link Ongedaan maken, daaronder Uitgegeven aan een medewerker en Opgenomen in het register. Het blok Keuringsuitslagen is nog leeg.](../images/materieel-geschiedenis.png)

**Ongedaan maken** staat bij de laatste beweging. U geeft een reden; de beweging blijft doorstreept in de geschiedenis staan, met
wie ze ongedaan maakte en waarom. Het stuk staat daarna weer waar het voordien stond, in de toestand van voordien.

### Keuringen

Op het tabblad **Keuringen** staan de keuringen en het onderhoud van het stuk: de naam, de soort, het interval, de volgende vervaldag en
de laatste uitslag. Een verlopen keuring staat in het rood met het label **Verlopen**.

![Het tabblad Keuringen van de rookgasanalyser: de keuring Kalibratie om de 12 maanden, met de volgende vervaldag in het rood en het label Verlopen, de laatste uitslag van een jaar eerder en de link Uitslag invoeren.](../images/materieel-keuringen.png)

**Keuring toevoegen** opent een venster:

| Veld | Wat het is |
|---|---|
| **Naam** | Bijvoorbeeld *Jaarlijkse keuring*, *Kalibratie* of *Jaarlijks onderhoud* |
| **Soort** | **Keuring** of **Onderhoud**. Zie hieronder wat het verschil is |
| **Om de** | Een getal en dagen, weken, maanden of jaar: *om de 12 maanden* |
| **Volgende vervaldag** | De dag waarop de volgende keuring moet gebeuren |

Nimble kent de wettelijke termijnen niet: u stelt het interval zelf in.

- Een **keuring** die verlopen is, vraagt een bevestiging wanneer iemand het stuk uitgeeft. Het stuk kan wel mee, maar de beweging
  onthoudt dat de keuring verlopen was.
- **Onderhoud** krijgt een taak vóór de vervaldag, maar houdt het uitgeven niet tegen.

Na de keuring klikt u op **Uitslag invoeren**:

| Veld | Wat het is |
|---|---|
| **Datum** | De dag van de keuring |
| **Uitkomst** | **Goedgekeurd**, **Met opmerkingen** of **Afgekeurd** |
| **Door wie** | Een keuringsorganisme of een medewerker |
| **Attest** | Sleep de pdf of een foto in het vak, hoogstens 20 MB. Het attest staat daarna ook onder **Bijlagen** in het journaal |
| **Opmerking** | Vrije tekst |

Na een goedkeuring schuift de volgende vervaldag op met het interval, gerekend vanaf de datum van de uitslag; het venster zegt welke
dag het wordt.

- **Afgekeurd** zet het stuk op **Afgekeurd**: het kan niet meer mee tot een nieuwe keuring het goedkeurt. De vervaldag blijft dan
  staan, zodat Nimble een herkeuring blijft vragen met een taak voor de verantwoordelijke materieel. De herkeuring voert u in met
  **Uitslag invoeren** op dezelfde keuring.
- Een **goedkeuring** van een afgekeurd stuk zet het weer op **In orde**.

## Uitgeven en terugnemen

Op de fiche staan, naast **Bewaren**, de knoppen voor een beweging. Welke er staan, hangt af van waar het stuk is:

- **Uitgeven** (het stuk is in het magazijn) of **Overdragen** (het stuk is al uitgegeven): aan een **Medewerker** of een **Ploeg**, op een
  **Project**, of beide. Een medewerker en een ploeg samen kan niet.
- **Terugnemen**: het stuk komt terug in het magazijn. U kiest de **Toestand bij het terugnemen**: **In orde** of **Defect**.
- **Naar herstelling**: kies de **Hersteller** uit uw relaties, of vul een naam in als de hersteller geen relatie is.
- **Weer in orde**: staat er bij een defect stuk, wanneer het hersteld is.

Elk venster vraagt een **Datum** en een **Uur** (standaard nu) en een **Opmerking**. Een beweging kan niet in de toekomst liggen, en niet
vroeger dan de laatste beweging van het stuk.

Een stuk dat **Defect**, **Afgekeurd** of **Buiten gebruik** is, kan niet mee. Terugnemen en naar herstelling sturen kan wel.

Is de keuring van een stuk verlopen, dan zegt het venster sinds wanneer, en vinkt u **Toch meegeven, ondanks de verlopen keuring** aan om
het toch mee te geven.

## Materieel op een project of bij een medewerker

In het **Journaal** van een project en van een medewerker staat het tabblad **Materieel**:

- **Nu op dit project** of **Nu bij deze medewerker**: wat er nu is, met sinds wanneer en bij wie. Een stuk dat niet in orde is, krijgt
  zijn toestand erbij.
- **Bewegingen**: wat er in de loop van de tijd kwam en ging.
- **Materieel uitgeven** opent het venster met het project of de medewerker al ingevuld.
- **Alles terugnemen** neemt in één keer terug wat er nu is, met het aantal stuks op de knop.

## De opvolging

Elke ochtend kijkt Nimble het materieel na en maakt het een taak waar iets moet gebeuren:

- een **keuring of onderhoud** die binnen 30 dagen vervalt. Is een keuring al verlopen, dan krijgt de taak de prioriteit **Hoog**;
- een **gehuurd** stuk, de dag vóór het terug moet;
- materieel dat nog op een project staat dat **opgeleverd of afgewerkt** is: één taak per project, voor de verantwoordelijke van het
  project;
- een stuk dat **defect** teruggebracht werd.

Elke taak vinkt vanzelf af wanneer de reden weg is: de uitslag is ingevoerd, het gehuurde stuk is terug, alles is van het project
gehaald, het defecte stuk is weer in orde of naar herstelling. Welke signalen u wilt en wie de taken krijgt, stelt u in bij
[Opvolging](../administration/lead-follow-up.md#materieel).

## Materieel inlezen

Hebt u uw materieel al in een Excel-lijst, lees het dan in. Klik in de lijst op **Inlezen**.

![Het scherm Materieel inlezen met stap 1 Bestand, de knop Sjabloon downloaden en het vak om een Excel-bestand te kiezen, en stap 2 Voorbeeld dat nog wacht op een bestand.](../images/materieel-inlezen.png)

1. **Bestand**: klik op **Sjabloon downloaden** voor een leeg Excel-bestand met de juiste kolommen, vul het in en kies het.
2. **Voorbeeld**: per regel ziet u wat er zal gebeuren: nieuw, bestaat al, of overgeslagen met de reden. Er is nog niets bewaard.
3. Klik op **Inlezen**. Daarna ziet u een samenvatting en de regels die niet ingelezen werden, met hun reden.

| Kolom | Wat erin hoort |
|---|---|
| **Naam** | Verplicht |
| **Code** | Leeg: het stuk krijgt het volgende nummer |
| **Soort** | Een soort die nog niet bestaat, maakt Nimble aan |
| **Merk**, **Model**, **Serienummer** | Wat er op het typeplaatje staat |
| **Eigendom** | **Eigen** of **Gehuurd**. Leeg: eigen materieel, of gehuurd als er een verhuurder of een einddatum staat |
| **Verhuurder**, **Gehuurd tot** | Bij gehuurd materieel: het relatienummer of de naam van de verhuurder, en de einddatum |
| **Aankoopdatum**, **Aankoopprijs** | De aankoopprijs leest Nimble enkel als u de financiële gegevens mag zien; het voorbeeld toont hem. Een prijs als *1.250* leest Nimble niet: typ 1250 of 1250,00 |
| **Keuring**, **Ritme (maanden)**, **Volgende keuring** | Met een datum in **Volgende keuring** komt er een keuring bij. Zonder naam heet ze *Keuring*, zonder ritme is ze om de 12 maanden |
| **Notitie** | Vrije tekst |

Elk ingelezen stuk komt in het magazijn.

!!! info "Een stuk dat al bestaat"
    Staat er al een stuk met dezelfde code of hetzelfde serienummer, dan slaat Nimble de regel over. U kunt hetzelfde bestand dus
    gerust opnieuw inlezen. Bijwerken gebeurt op de fiche.

## Veelgemaakte fouten

!!! warning "Uitgeven lukt niet: het kan niet mee"
    Het stuk is defect, afgekeurd of buiten gebruik. Stuur het naar herstelling of voer een nieuwe keuring in; daarna kan het weer mee.

!!! warning "Een beweging wordt geweigerd: de laatste beweging is van later"
    Een nieuwe beweging kan niet vroeger liggen dan de laatste. Was die laatste een vergissing, maak ze dan eerst ongedaan in de
    **Geschiedenis**.

!!! warning "Een regel wordt overgeslagen met Meer dan één relatie heet …"
    Twee relaties dragen de naam van de verhuurder. Vul in de kolom **Verhuurder** het relatienummer in.

## Zie ook

- [Soorten materieel](../administration/equipment-types.md)
- [Opvolging](../administration/lead-follow-up.md#materieel)
- [Projecten](projects.md)
- [Medewerkers](staff.md)
- [Functies](../administration/features.md)
