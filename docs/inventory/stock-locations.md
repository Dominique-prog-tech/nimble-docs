# Voorraadlocaties

Werkt u met meer dan één magazijn, of rijden uw monteurs met materiaal in de bestelwagen, dan wilt u weten wat
waar ligt. Met **Voorraadlocaties** houdt Nimble de voorraad bij per magazijn en per bestelwagen. U boekt materiaal
over van de ene plaats naar de andere, en een werkbon neemt het materiaal uit de bestelwagen van de monteur.

Dit scherm bestaat enkel als de functie **Voorraadlocaties** aan staat op de pagina
[Functies](../administration/features.md).

## Het scherm openen

Klik in de zijbalk op **Voorraad** en daarna op **Voorraadlocaties**.

## Het hoofdmagazijn

Zet u de functie aan, dan maakt Nimble meteen één locatie aan: het **hoofdmagazijn**, met de naam *Magazijn*. U
mag het hernoemen, maar niet verwijderen.

Alle voorraad van vóór de functie ligt in het hoofdmagazijn. U hoeft dus niets over te zetten: de voorraad die u
kende, staat er gewoon. Een ontvangst, een verbruik of een leverbon zonder locatie gaat ook naar het hoofdmagazijn.

## De lijst

| Kolom | Wat het zegt |
|---|---|
| **Naam** | De naam van de locatie. Bij het hoofdmagazijn staat *Hoofdmagazijn* |
| **Soort** | **Magazijn** of **Voertuig** |
| **Vaste medewerker** | Bij een voertuig: wie ermee rijdt |
| **Artikelen** | Hoeveel artikelen er op deze locatie een stand hebben, ook een negatieve |
| **Actief** | Een inactieve locatie blijft bestaan, maar is geen nieuwe keuze meer op een werkbon, leverbon of bestelling |

Klik op de **naam** van een locatie om te zien wat er ligt. Klik op de rest van de rij om de locatie te bewerken.

## Een locatie aanmaken of bewerken

1. Klik op **Nieuwe locatie**.
2. Vul de **Naam** in, bijvoorbeeld *Bestelwagen Jonas* of *Magazijn Gent*.
3. Kies de **Soort**: **Magazijn** of **Voertuig**.
4. Bij een voertuig kiest u de **Vaste medewerker**. Een werkbon van die medewerker neemt het materiaal uit dit
   voertuig (zie [Op de werkbon](#op-de-werkbon)).
5. Klik op **Bewaren**.

U ziet **Nieuwe locatie**, **Overboeken** en **Tellen** enkel als u artikelen en voorraad mag bewerken.

## Wat er op een locatie ligt

Klik op de naam van een locatie. U ziet per artikel:

| Kolom | Wat het zegt |
|---|---|
| **Hier** | Wat er op deze locatie ligt. Onder nul staat het getal in het rood |
| **Totaal** | De voorraad van het artikel over alle locaties samen |

Een negatief getal betekent dat er meer van deze locatie is afgeboekt dan er volgens Nimble lag. Meestal is er
materiaal verplaatst zonder overboeking. Zet het recht met een overboeking, of tel de locatie.

## Materiaal overboeken

Brengt een monteur materiaal van het magazijn naar zijn bestelwagen, of terug, dan boekt u het over. Is hij de vaste
medewerker van die bestelwagen, dan kan hij het ook zelf, met [Laden en Lossen](../app/voorraad.md#laden-en-lossen) in
de app.

1. Klik op **Overboeken**, op de lijst of op de pagina van een locatie. Op die pagina staat die locatie al bij
   **Van**.
2. Kies **Van** en **Naar**: twee verschillende locaties.
3. Zoek links een artikel op code of omschrijving en klik erop. Het komt rechts bij **Te verplaatsen**.
4. Vul per artikel het **Aantal** in. Ernaast ziet u wat er op de vertreklocatie ligt.
5. Schrijf eventueel een **Notitie**, bijvoorbeeld *aanvulling maandag*.
6. Klik op **Overboeken**.

Verplaatst u meer dan er volgens Nimble ligt, dan krijgt u een waarschuwing. U kunt toch overboeken; de stand op de
vertreklocatie wordt dan negatief.

!!! info "De totale voorraad verandert niet"
    Een overboeking haalt het materiaal weg op de ene locatie en zet het op de andere. Het totaal van het artikel
    blijft gelijk. Op het tabblad **Voorraad** van het artikel staan beide bewegingen, elk met hun locatie.

## Een locatie tellen

Tel geregeld wat er werkelijk in een magazijn of een bestelwagen ligt. Nimble zet de stand dan recht.

1. Open de locatie en klik op **Tellen**.
2. U ziet elk artikel dat er volgens Nimble ligt, met de kolom **Volgens Nimble**. Vul bij **Geteld** in wat u telt.
   Een leeg vak betekent *niet geteld*: daar verandert niets.
3. Ligt er iets dat niet in de lijst staat? Klik op **Artikel toevoegen**, zoek het artikel in het venster en klik erop. Het
   komt onderaan bij.
4. De kolom **Verschil** toont wat er rechtgezet wordt, en onderaan staat hoeveel verschillen er zijn.
5. Schrijf eventueel een **Notitie**, bijvoorbeeld *wagen Jonas, vrijdag*.
6. Klik op **Bewaren**.

Nimble boekt enkel de verschillen, als **Correctie** op deze locatie, met de notitie *Telling* en de datum. Een artikel
waar u hetzelfde telt als Nimble, krijgt geen boeking.

!!! info "Nimble rekent het verschil uit bij het bewaren"
    Boekt een collega intussen iets op deze locatie, dan rekent Nimble met de stand van het moment waarop u bewaart.
    Wat u telde, wordt de nieuwe stand.

Klikt u weg terwijl u al iets telde, met **Annuleren**, de terugknop of het menu, dan vraagt Nimble eerst of u wilt
weggaan zonder bewaren. Met **Blijven** houdt u uw telling.

## Op de werkbon

Op een nieuwe werkbon staat bij het materiaal het veld **Materiaal uit**. Laat u het op **Automatisch** staan, dan kiest Nimble
zelf:

- staat er op de werkbon een medewerker die de vaste medewerker van een actief voertuig is, dan komt het materiaal
  uit dat voertuig;
- anders uit het hoofdmagazijn.

Een medewerker staat op de werkbon als hij er uren op schrijft. Maakt een monteur de werkbon in de app, dan telt
hij zelf mee. Passen er meer voertuigen, dan neemt Nimble het eerste op naam.

U kunt ook zelf een locatie kiezen. Na het aanmaken ligt de locatie vast: het materiaal is dan al uit die locatie
afgeboekt.

Bij elk artikel toont de kolom **Nu in voorraad** wat er ligt op de plaats waaruit de werkbon afboekt. De naam van die
plaats staat onder de kop, en onder het getal staat wat er in totaal ligt, alle plaatsen samen. Kiest u een artikel, dan
staat onder het veld bijvoorbeeld *Nu in Bestelwagen sanitair: 62 · 86 in totaal*.

Vraagt u meer dan er op die plaats ligt, dan staat er **te weinig** bij, ook als er elders genoeg ligt. Nimble
waarschuwt, maar weigert niet: u kunt de werkbon gewoon bewaren. Breng wat ontbreekt naar die plaats met een
[overboeking](#materiaal-overboeken). De monteur ziet hetzelfde in de app: zie [De werkbon](../app/werkbon.md#verbruikt-materiaal).

## Op de leverbon en de bestelling

- Op een **leverbon** kiest u bij **Vertrekt uit** van welke locatie het materiaal vertrekt. Leeg is het
  hoofdmagazijn.
- Op een **bestelling** kiest u bij **Ontvangen in** waar de ontvangen artikelen in de voorraad komen. Leeg is het
  hoofdmagazijn.

## Bij een retour van de werf

Staat ook de functie **Retour van de werf** aan, dan kiest u bij een [retour van de werf](../work/projects.md#retour-van-de-werf)
onder **Terug in** waar het materiaal terechtkomt. Leeg is het hoofdmagazijn.

## Op de artikelfiche

Op het tabblad **Voorraad** van een artikel staat onder de huidige voorraad wat er op elke locatie ligt. Elke
beweging toont haar locatie.

Boekt u daar een beweging met de hand, dan kiest u ook de **Locatie**. Standaard is dat het hoofdmagazijn.

## Een locatie verwijderen

Klik op de rij van de locatie en daarna op **Verwijderen**. Ze gaat naar de prullenbak. Dat kan niet:

- bij het hoofdmagazijn;
- zolang er nog iets op de locatie ligt. Boek eerst alles over naar een andere locatie.

Wilt u een locatie enkel niet meer gebruiken, zet ze dan op niet actief.

## Wanneer de functie uit staat

Zet u **Voorraadlocaties** uit, dan verdwijnen het scherm, de velden op werkbon, leverbon en bestelling, en de
locaties op het tabblad **Voorraad**. De totale voorraad blijft dezelfde. De locaties en de bewegingen blijven
bewaard: zet u de functie weer aan, dan staat alles er terug.

## Veelgemaakte fouten

!!! warning "Materiaal verplaatst zonder overboeking"
    Laadt een monteur materiaal in zijn bestelwagen zonder overboeking, dan blijft het in Nimble in het magazijn
    liggen. Verbruikt hij het daarna op een werkbon, dan zakt de stand van zijn bestelwagen onder nul. Boek over
    wanneer het materiaal verhuist, niet achteraf.

!!! warning "Een voertuig zonder vaste medewerker"
    Een werkbon kiest enkel vanzelf een voertuig met een vaste medewerker. Staat er geen medewerker bij, dan komt het
    materiaal uit het hoofdmagazijn.

## Zie ook

- [Artikelen](articles.md)
- [Leveringsbonnen](delivery-notes.md)
- [Werkbonnen](../work/work-sheets.md)
- [Bestellingen](../purchasing/purchase-orders.md)
- [Functies](../administration/features.md)
