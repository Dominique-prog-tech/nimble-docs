# Opvolging

Elke ochtend kijkt Nimble na welke leads blijven liggen en welke verstuurde offertes nog geen antwoord hebben, en
maakt daar een taak van. Dezelfde ronde zet het volgende onderhoudsbezoek klaar. Op dit scherm bepaalt u wanneer dat
gebeurt, en hoe serviceverzoeken binnenkomen.

## Het scherm openen

1. Klik onderaan in de zijbalk op **Platformbeheer**.
2. Klik in de groep **Leads** op de tegel **Opvolging**.

![Het instellingenscherm Opvolging met het vinkje Automatische opvolging aan, het veld Stil na (dagen), het blok Verstuurde offertes met Offertes zonder antwoord opvolgen en Opvolgen na (dagen), het blok Prijsaanvragen met het vinkje Prijsaanvragen zonder antwoord opvolgen, het blok Inkoop met de vinkjes Leveringen te laat opvolgen en Materiaal bestellen opvolgen en het veld Verantwoordelijke voor bestellingen, het blok Materieel met de vinkjes Keuringen en onderhoud opvolgen, Gehuurd materieel opvolgen, Materieel op afgewerkte projecten opvolgen en Defect materieel opvolgen en het veld Verantwoordelijke materieel, het blok Te weinig capaciteit met Planner en Aantal weken vooruit, het blok Grote offertes persoonlijk toelichten met Vanaf (excl. btw) op € 10.000,00, het blok Herinnering aan de klant bij een offerte zonder antwoord met Na (dagen) op 7, het blok Leads automatisch toewijzen met per leadbron een keuzelijst op Niemand, het blok De leadfase volgt met Na een afspraak naar, Na een verstuurde offerte naar en Na een nieuwe offerte naar, alle drie op niet automatisch, en het vinkje Lead op Verloren als al zijn offertes geweigerd zijn uit, het blok De projectfase volgt met Voorbereiding na de aanvaarding van een offerte, Wacht op materiaal na de eerste bestelling, In uitvoering bij de start van de werf en Opgeleverd na de oplevering, de andere gebeurtenissen op niet automatisch, en het vinkje Project op Afgewerkt na de eindfactuur aan, en onderaan de knoppen Bewaren, Opvolging nu draaien en Annuleren.](../images/leadopvolging-scherm.png)

## De drie regels

Nimble maakt een opvolgtaak in drie gevallen. Twee daarvan liggen vast, één stelt u zelf in.

| Regel | Instelbaar? |
|---|---|
| De **volgende actie** van een lead staat op een datum die voorbij is | Nee |
| Een lead in een **gepauzeerde** fase heeft zijn **heractivatiedatum** bereikt | Nee |
| Een **lopende** lead zonder geplande volgende actie ligt te lang stil | **Ja** — zie hieronder |

De eerste twee hebben geen instelling nodig: daar heeft iemand zelf een datum gezet. Dan is er niets te
kiezen — die datum ís de afspraak.

## Stil na (dagen)

Hoe lang een lead zonder geplande volgende actie mag blijven liggen voor hij een taak krijgt. Standaard
**14 dagen**; toegelaten van 1 tot 365. Het veld is enkel invulbaar wanneer **Automatische opvolging aan**
aangevinkt is.

!!! info "Een lead met een volgende actie telt niet mee"
    Staat er een volgende actie gepland — ook een in de toekomst — dan is de lead ingepland en niet
    vergeten. Deze regel geldt alleen voor leads waar niemand iets voor plande. Dat is precies de lead die
    anders stil uit beeld verdwijnt.

Welk getal past, hangt af van uw werk. Verkoopt u iets waarover mensen weken nadenken, dan is 14 dagen
kort en krijgt u taken die niemand leest. Gaat het om aanvragen die snel beslist worden, dan is 30 dagen
te laat. Begin bij 14 en pas aan wat u in de praktijk ziet.

## Automatische opvolging aan of uit

Vink **Automatische opvolging aan** aan of uit en klik op **Bewaren**. Zet u de opvolging **uit**, dan maakt Nimble geen nieuwe taken meer aan. Taken die er al staan, blijven
gewoon staan — uitzetten mag geen werk laten verdwijnen dat al aan iemand toegewezen is.

## Opvolging nu draaien

De knop **Opvolging nu draaien** staat naast **Bewaren**. Hiermee draait u meteen alle rondes van de ochtend in plaats van tot
morgenochtend te wachten. Handig net nadat u de termijn gewijzigd hebt: u ziet direct wat dat oplevert.

De melding telt wat de rondes samen deden, bijvoorbeeld *De rondes zijn gedraaid: 3 taken, bezoeken, mails of facturen.* Wat
elke ronde deed, staat in [het logboek](#het-logboek-van-de-rondes) onderaan. Vertrok er een bevestiging van de dag voor een
serviceverzoek, dan ziet u ook bijvoorbeeld *Serviceverzoeken bevestigd: 1. Zonder e-mailadres: 0. Niet verstuurd: 0.* Liep een
ronde mis, dan noemt de melding welke.

!!! info "Bewaar eerst"
    De knop draait met wat er in de databank staat, niet met wat er op het scherm staat. Wijzigt u de
    termijn en klikt u meteen op **Opvolging nu draaien**, dan draait hij nog met de vorige waarde. Klik
    eerst op **Bewaren**.

!!! info "U krijgt nooit twee keer dezelfde herinnering"
    Staat een taak al open voor een lead, dan komt er geen tweede bij — ook niet als u de ronde tien keer
    draait. Werkt u de taak af en blijft de lead daarna opnieuw liggen, dan volgt er wél een nieuwe.

## Het logboek van de rondes

Onderaan het scherm staat **Wat de automatische rondes deden**. Per ronde ziet u de **Laatste keer** dat ze draaide en de
**Uitkomst**, bijvoorbeeld hoeveel taken ze maakte. Liep ze mis, dan staat er **Mislukt** met de reden in het rood.

| Ronde | Wat ze doet |
|---|---|
| **Bank ophalen** | Haalt de verrichtingen van uw bank op, zoals **Ophalen bij de bank** op [Bankverrichtingen](../finance/bank.md). Ze boekt niets. Enkel met de functie **Aanmaningen automatisch versturen** aan |
| **Geplande artikelprijzen** | Zet een [geplande prijs](../inventory/articles.md#prijzen-plannen) op zijn dag op het artikel |
| **Opvolging van leads** | Een taak voor een lead die stil ligt |
| **Werfopvolging** | Taken voor de voorbereiding van een werkorder, en voor de nacalculatie van een opgeleverd project |
| **Opvolging van offertes** | Een taak voor een verstuurde offerte zonder antwoord |
| **Opvolging van prijsaanvragen** | Een taak voor een leverancier die niet antwoordde op een [prijsaanvraag](../purchasing/price-requests.md#opvolging). Enkel met de functie **Prijsaanvragen** aan |
| **Inkoopopvolging** | Een taak bij een [levering die te laat is](../purchasing/purchase-orders.md#leveringen-te-laat), en een taak om materiaal te bestellen bij het [materiaalsignaal](../work/projects.md#de-projectfiche) *niet alles besteld*. Enkel met de functie **Inkoopopvolging** aan |
| **Termijn per projectfase** | Een taak voor een project dat over de [termijn van zijn productiestatus](production-statuses.md) gaat |
| **Uren overschreden per werksoort** | Een taak voor een project waarvan een werksoort over haar [begrote uren](../work/projects.md#uren-per-werksoort) gaat. Enkel met de functie **Werksoorten** aan |
| **Materiaal overschreden per artikelgroep** | Een taak voor een project waarvan een artikelgroep over haar [begrote materiaal](../work/projects.md#nacalculatie-per-artikelgroep) gaat. Enkel met de functie **Nacalculatie per artikelgroep** aan |
| **Leverbon na de eerste werkdag** | De ochtend na de eerste werkdag van een project een [leverbon](../inventory/delivery-notes.md#de-leverbon-na-de-eerste-werkdag) op **Te leveren** met de voorraadartikelen die nog niet naar de werf gingen, en een taak voor de verantwoordelijke. Ze levert niets. Enkel met de functie **Leverbon na de eerste werkdag** aan |
| **Facturatieschema van offertes** | De facturen van het [facturatieschema](../sales/quotes.md#een-facturatieschema). Enkel met de functie **Facturatieschema** aan |
| **Facturen naar de boekhouding** | Elke uitgereikte factuur en creditnota naar het [boekhoudadres](../settings/company-profile.md#boekhoudadres). Enkel met de functie **Boekhoudadres** aan |
| **Aanmaningen automatisch versturen** | 's Ochtends wat er die dag automatisch vertrekt en wat tegengehouden wordt, en waarom. Vertrekken doen ze elk kwartier na het uur: dan komt er een regel bij zodra er een aanmaning vertrok of mislukte. Zie [Automatisch versturen](../sales/reminders.md#automatisch-versturen). Enkel met de functie **Aanmaningen automatisch versturen** aan |
| **Onderhoud klaarzetten** | De onderhoudsbezoeken van de contracten |
| **Klanten verwittigen over hun onderhoud** | De mails over een onderhoudsbezoek |
| **Klanten verwittigen over hun afspraak** | De mails van [Klant verwittigen](../crm/agenda.md#de-klant-verwittigen) |
| **Werfstart aan de klant** | Een taak voor de verantwoordelijke wanneer een werf een start krijgt die de klant niet kent: zie [De werfstart aan de klant](../work/projects.md#de-werfstart-aan-de-klant). Draait ook elk kwartier. Enkel met de functie **Werfstart aan de klant** aan |
| **Facturen van onderhoudscontracten** | De facturen van de onderhoudscontracten |

Met **Nu draaien** naast een ronde draait u enkel die ronde. Onder **Geschiedenis** staan de vorige keren, met erbij of het
de **ochtend** was, **overdag** (de automatische aanmaningen) of **met de hand**.

## Verstuurde offertes

Een offerte die op **Verstuurd** blijft staan zonder antwoord, krijgt één taak **Offerte opvolgen** voor wie de offerte
mailde of op Verstuurd zette. Nimble stuurt de klant zelf niets; de herinnering verstuurt u vanuit de offerte met **Meer…** → **Herinnering sturen** (zie
[Offertes](../sales/quotes.md#een-opvolgtaak-en-een-herinnering)).

- **Offertes zonder antwoord opvolgen** zet dit aan of uit. **Standaard staat het uit.** Taken die er al staan, blijven staan.
- **Opvolgen na (dagen)**: standaard **7**, geteld vanaf de dag dat de offerte verstuurd werd. Mailt u ze opnieuw, dan begint de
  telling opnieuw en kan er een nieuwe taak komen.
- Een offerte die al meer dan 30 dagen over die termijn is, krijgt geen taak meer: dat is geen opvolging meer maar een vergeten
  offerte. Kijk die na in de [offertelijst](../sales/quotes.md).
- Per verzending komt er één taak, ook als u ze afwerkt zonder dat de klant antwoordt.
- Aanvaardde de klant al een andere variant van dezelfde offerte, dan komt er geen taak meer.

Klik op **Bewaren** na een wijziging.

## Grote offertes persoonlijk toelichten

Dit blok staat er enkel als de functie **Grote offertes persoonlijk toelichten** aan staat op [Functies](features.md).

Vertrekt er een offerte vanaf het bedrag bij **Vanaf (excl. btw)**, dan krijgt de verkoper een taak om ze binnen twee werkdagen
persoonlijk toe te lichten. Zonder verkoper gaat de taak naar wie de offerte verstuurde. Mailen, online voorleggen, **Markeren als
verstuurd** en een kaart naar **Verstuurd** slepen tellen allemaal; een offerte krijgt nooit twee van die taken.

- **Vanaf (excl. btw)**: standaard **€ 10.000**. Zet u **0**, dan komt er nooit een taak.

Klik op **Bewaren** na een wijziging.

## Herinnering aan de klant bij een offerte zonder antwoord

Dit blok staat er enkel als de functie **Herinnering aan de klant bij een offerte zonder antwoord** aan staat op [Functies](features.md).

Antwoordt de klant niet op een verstuurde offerte, dan krijgt hij na het aantal dagen bij **Na (dagen)** één herinnering per e-mail,
in zijn eigen taal en met de offerte als pdf in bijlage. Het is dezelfde mail als **Meer…** → **Herinnering sturen** op de offerte; de
tekst staat bij [Mailsjablonen](../settings/mail-templates.md), onder *Herinnering bij een offerte*.

- **Na (dagen)**: standaard **7**, geteld vanaf het versturen.
- De mail vertrekt enkel op een werkdag tussen 9 en 18 uur, en niet voor een vervallen offerte.
- Aanvaardde de klant al een andere variant van dezelfde offerte, dan krijgt hij geen herinnering.
- Stuurde u zelf al een herinnering, dan telt die mee: de klant krijgt er geen tweede.
- Een offerte die al lang over de termijn is wanneer u de functie aanzet, krijgt geen herinnering meer.

Klik op **Bewaren** na een wijziging.

## Leads automatisch toewijzen

Dit blok staat er enkel als de functie **Leads automatisch toewijzen** aan staat op [Functies](features.md).

Per [leadbron](lead-sources.md) kiest u een vaste verkoper. Een nieuwe lead uit die bron krijgt hem als verantwoordelijke en
verkoper, ook als de lead via uw website of een online afspraak binnenkomt. Koos iemand bij het aanmaken al een verantwoordelijke of
verkoper, dan blijft die. Kiest u **Niemand**, dan verandert er niets voor die bron.

Klik op **Bewaren** na een wijziging.

## Prijsaanvragen

Dit blok staat er enkel als de functie **Prijsaanvragen** aan staat op [Functies](features.md).

Antwoordt een leverancier of onderaannemer niet vóór de datum **Antwoord vóór** van een
[prijsaanvraag](../purchasing/price-requests.md), dan krijgt wie de aanvraag verstuurde de dag erna één taak, bijvoorbeeld
*Prijsaanvraag PA-2026-0001 zonder antwoord van Ventura Air Systems BV*. De taak vinkt vanzelf af bij het antwoord of de afzegging van die
partij, bij een keuze en bij annuleren. Nimble mailt de leverancier zelf niet.

- **Prijsaanvragen zonder antwoord opvolgen** zet dit aan of uit. **Standaard staat het aan.** Taken die er al staan, blijven
  staan.

Klik op **Bewaren** na een wijziging.

## Inkoop

Dit blok staat er enkel als de functie **Inkoopopvolging** aan staat op [Functies](features.md).

- **Leveringen te laat opvolgen**: een bestelling die de dag na haar verwachte leverdatum nog niet volledig binnen is, geeft één
  taak. Zie [Leveringen te laat](../purchasing/purchase-orders.md#leveringen-te-laat). **Standaard staat het aan.**
- **Materiaal bestellen opvolgen**: zodra een project het signaal *Materiaal: niet alles besteld* krijgt (zie [Materiaal](#materiaal)),
  krijgt de verantwoordelijke van het project één taak **Materiaal bestellen**. Ze vinkt vanzelf af wanneer alles besteld is.
  **Standaard staat het aan.**
- **Verantwoordelijke voor bestellingen**: krijgt de taak bij een levering te laat van een bestelling zonder project. Leeg = een
  taak zonder verantwoordelijke.

Taken die er al staan, blijven staan als u een vinkje uitzet. Klik op **Bewaren** na een wijziging.

## Materieel

Dit blok staat er enkel als de functie **Materieel** aan staat op [Functies](features.md). Elke ochtend kijkt Nimble het
[materieel](../work/equipment.md#de-opvolging) na. Elk signaal staat standaard aan, en elke taak vinkt vanzelf af wanneer de reden
weg is.

- **Keuringen en onderhoud opvolgen**: een keuring of onderhoud die binnen 30 dagen vervalt, geeft één taak voor de verantwoordelijke
  materieel. Is een keuring al verlopen, dan krijgt de taak de prioriteit **Hoog**. De taak vinkt af wanneer de uitslag ingevoerd is.
- **Gehuurd materieel opvolgen**: de dag vóór een gehuurd stuk terug moet, krijgt de verantwoordelijke materieel één taak. Ze vinkt af
  wanneer het stuk niet meer gehuurd is of een latere datum krijgt.
- **Materieel op afgewerkte projecten opvolgen**: staat er nog materieel op een project dat opgeleverd of afgewerkt is, dan krijgt de
  verantwoordelijke van het project één taak om het op te halen. Ze vinkt af wanneer alles terug is.
- **Defect materieel opvolgen**: een stuk dat defect teruggebracht wordt, geeft één taak voor de verantwoordelijke materieel. Ze vinkt
  af wanneer het stuk weer in orde is of naar herstelling gaat.
- **Verantwoordelijke materieel**: krijgt de taken van keuringen, gehuurd en defect materieel. Leeg = een taak die in de takenlijst
  bij **Niemand** staat.

Taken die er al staan, blijven staan als u een vinkje uitzet. Klik op **Bewaren** na een wijziging.

## Te weinig capaciteit

Dit blok staat er enkel als de functie **Waarschuwen bij te weinig capaciteit** aan staat op [Functies](features.md). Elke
ochtend kijkt Nimble de komende weken na, met dezelfde cijfers als de weergave **Capaciteit** van de
[planning](../work/planning.md). Een week is te krap wanneer er meer uren gepland staan dan er beschikbaar zijn: de rode cel
van die weergave.

- **Planner**: krijgt elke ochtend één taak **Te weinig capaciteit** per krappe week, met wat er gepland en beschikbaar is en
  hoeveel uur te veel. Staat de functie **Werksoorten** aan, dan komt er één taak per week en werksoort; anders één per week
  voor alle ploegen samen. Is de week weer in orde, dan vinkt Nimble de taak af. Vinkt de planner een taak zelf af terwijl de
  week nog krap is, dan komt er voor die week geen nieuwe.
- **Aantal weken vooruit**: hoeveel weken Nimble vooruit kijkt, deze week inbegrepen. Van 1 tot 12; standaard 4.

De waarschuwing werkt ook als de functie **Capaciteit** uit staat, maar de taak verwijst naar die weergave: zet ze dus best
allebei aan.

Zolang er geen planner gekozen is, maakt Nimble geen taken; het blok zegt dat in het oranje. Klik op **Bewaren** na een
wijziging.

## Onderhoudscontracten

Dezelfde ronde zet de bezoeken van uw [onderhoudscontracten](../work/maintenance.md) klaar.

- **Klaarzetten (dagen vooraf)**: zoveel dagen vóór het volgende bezoek zet Nimble 's ochtends een werkorder klaar bij **Nog in
  te plannen** op het planbord, met een taak voor de verantwoordelijke van het project. Standaard **30 dagen**.
- **De klant verwittigen over zijn onderhoudsbezoek**: een mail wanneer het bezoek klaargezet wordt (*wij nemen contact op*), en
  een bevestiging zodra het een dag heeft op het planbord. **Standaard staat het uit.** Per contract zet u het nog uit op het
  tabblad Onderhoud van het project; de teksten staan bij **Mailsjablonen**.

Klik op **Bewaren** na een wijziging.

## Serviceverzoeken

Vijf instellingen voor de [serviceverzoeken](../work/service-requests.md):

- **Projecttype voor een nieuw project**: krijgt een serviceverzoek een werkorder en heeft de klant geen lopend project, dan maakt
  Nimble een project van dit type. Leeg: het nieuwe project krijgt geen type, tenzij u er een kiest in het venster.
- **De klant verwittigen over zijn serviceverzoek**: een ontvangstbevestiging bij een nieuw verzoek (in het venster met een vinkje),
  en een bevestiging zodra de werkorder een dag heeft op het planbord. **Standaard staat het aan.** De teksten staan bij
  **Mailsjablonen**.
- **Klanten kunnen een storing melden in het portaal**: een klant met toegang tot het
  [portaal voor uw klanten](../crm/portaal-voor-klanten.md#storing-melden) meldt zelf een storing voor een van zijn installaties,
  met foto's, en volgt de status bij **Mijn meldingen**. Het verzoek komt binnen zoals een verzoek van kantoor. **Standaard staat het
  uit.**
- **Iedereen met de sticker kan een storing melden**: wie de [QR-sticker](../work/installations.md#de-qr-sticker) op een installatie
  scant, meldt een storing zonder aan te melden: naam, telefoon, wat er is en foto's. Het verzoek komt binnen met het kanaal
  **QR-sticker**; bel de melder na voor u een bezoek plant. Zie [Een melding via de QR-sticker](../work/service-requests.md#een-melding-via-de-qr-sticker).
  **Standaard staat het uit.**
- **Verantwoordelijke voor verzoeken uit het portaal en via de sticker**: wie een verzoek uit het portaal of via de sticker krijgt als
  de klant zelf geen verantwoordelijke heeft. Leeg: de taak **Serviceverzoek behandelen** staat bij **Niemand**.

De bevestiging van de dag vertrekt niet enkel 's ochtends: Nimble kijkt elk kwartier na of een werkorder van een verzoek een dag
kreeg.

Klik op **Bewaren** na een wijziging.

## De leadfase volgt

Een lead kan vanzelf naar een volgende fase gaan:

- **Na een afspraak naar**: de fase voor een lead met een afspraak in de agenda.
- **Na een verstuurde offerte naar**: de fase voor een lead waarvan een offerte verstuurd is.

Met de functie **De lead volgt de offerte** aan op de pagina [Functies](features.md) komen er twee keuzes bij:

- **Na een nieuwe offerte naar**: de fase voor een lead waaruit een offerte gemaakt is.
- **Lead op Verloren als al zijn offertes geweigerd zijn**: zodra de laatste offerte van een open lead geweigerd is, met de hand of
  online door de klant, gaat de lead naar de fase Verloren. Staat er nog een offerte in klad, verstuurd of aanvaard, dan blijft hij
  staan. De verliesreden wordt *Offerte geweigerd* met het nummer van de offerte; u kunt ze daarna aanpassen.

Kies **niet automatisch** om de fase met de hand te laten. Een lead gaat enkel vooruit: staat hij al verder, of is hij
gewonnen, verloren of gepauzeerd, dan blijft hij staan. Een aanvaarde offerte zet de lead altijd op Gewonnen, ook zonder deze keuzes.
De wijziging staat in het logboek van de lead. Zie ook
[De fase volgt de afspraak en de offerte](../crm/leads.md#de-fase-volgt-de-afspraak-en-de-offerte).

## De projectfase volgt

Dit blok staat er enkel wanneer de functie **De projectfase volgt** aan staat (zie [Functies](features.md)). Een project gaat dan
vanzelf naar een volgende **productiestatus** wanneer er iets gebeurt. Per gebeurtenis kiest u de status, of **niet automatisch**:

| Gebeurtenis | Wanneer |
|---|---|
| **Na de aanvaarding van een offerte naar** | Een offerte van het project is aanvaard |
| **Na de eerste bestelling bij een leverancier naar** | De eerste bestelling met een regel voor het project |
| **Als alle bestellingen ontvangen zijn naar** | Alles wat voor het project besteld is, is ontvangen |
| **Na de inplanning op het planbord naar** | Het project staat op het [planbord](../work/planning.md) |
| **Bij de start van de werf naar** | De eerste geplande dag is bereikt, of er is al een werkbon |
| **Als de start aan de klant bevestigd is naar** | Enkel met de functie **Werfstart aan de klant**: **Klant verwittigen** of **Niet nodig** op het project. Zie [De werfstart aan de klant](../work/projects.md#de-werfstart-aan-de-klant) |
| **Na de oplevering naar** | De datum bij **Opgeleverd op** is bereikt |
| **Na de eindfactuur naar** | De uitgereikte factuur waarna het gefactureerde het afgesproken bedrag bereikt: de aanvaarde offertes plus het meerwerk, zoals op de projectfiche |

Enkel een **actief** project schuift, en enkel **vooruit**: verder in de volgorde van **Platformbeheer** › **Projecten** ›
**Productiestatus**. Staat het project al verder, dan blijft het staan. Gebeuren er twee dingen tegelijk, dan gaat het project naar
de status die het verst in de lijst staat.

Elke gebeurtenis telt **één keer** per project. Zet u een project zelf terug, dan verzet dezelfde gebeurtenis het niet opnieuw.
Een project **in wacht** schuift pas wanneer het weer actief is.

Bij elke wissel staat er een notitie op het project, onder **Journaal** › **Notities**, met de reden, bijvoorbeeld *Naar Opgeleverd
na de oplevering op 06/12/2026*. De wissel zelf staat in het **Logboek**. Lukt een wissel niet, omdat de gekozen status
verwijderd is of iemand het project net verzette, dan zegt een notitie dat ook. Een verwijderde status blijft in de keuzelijst
staan met *(verwijderd)* erachter, tot u een andere kiest.

**Project op Afgewerkt na de eindfactuur** (standaard uit) zet na de eindfactuur ook de **Status** van het project op
**Afgewerkt**, zodra er geen werkorder meer open staat en er vanaf vandaag niets meer gepland is. Tot dan staat er één notitie op
het project, en probeert Nimble het elke ochtend opnieuw.

Bij het aanzetten van de functie geldt wat elk project al bereikte als gezien: er verschuift niets. Enkel wat daarna gebeurt,
verzet een project.

Staat ook de functie **Startklaar vóór de start** aan en brengt de opvolging een project naar de status van de start terwijl het
niet startklaar is, dan zegt de notitie van die wissel dat ook, met de punten die nog open stonden.

!!! tip "Kies de statussen in de volgorde van het werk"
    Omdat een project enkel vooruit gaat, werkt dit het best wanneer de volgorde bij **Productiestatus** de volgorde van het werk
    volgt. Kiest u na de oplevering een status die hoger in de lijst staat dan die na de start, dan gebeurt er na de oplevering
    niets.

## Startklaar vóór de start

Dit blok staat er enkel wanneer de functie **Startklaar vóór de start** of **Checklist per projectfase** aan staat (zie [Functies](features.md)). Bij
**Productiestatus die de start betekent** kiest u de productiestatus waarmee voor uw bedrijf de werf begint, bijvoorbeeld
**In uitvoering**.

Brengt iemand met de functie **Startklaar vóór de start** aan een project naar die status terwijl het niet startklaar is, op de fiche of op het bord, dan vraagt Nimble
een reden. Dat gebeurt ook altijd wanneer iemand een werkorder op **Bezig** zet. Kiest u **Geen: enkel de werkorder**, dan
vraagt Nimble het enkel bij de werkorder. De reden komt als notitie bij het project. Niets wordt geblokkeerd. Zie
[Toch starten](../work/projects.md#toch-starten).

Met de functie **Checklist per projectfase** zegt dezelfde keuze ook welke punten van de checklist pas ná de start nodig zijn. Zie
[Punten voor een latere fase](../work/projects.md#punten-voor-een-latere-fase).

## Werfopvolging

Nimble zet voor elke geplande werf op tijd een taak in de takenlijst. Hier kiest u hoeveel dagen vóór de start van de werf dat gebeurt.

| Veld | De taak | Standaard |
|---|---|---|
| **Klant contacteren (dagen)** | De klant bellen of mailen over de start | 7 |
| **Voorbereiding afronden (dagen)** | De voorbereiding van de werf afwerken | 3 |
| **Startklaar-check (dagen)** | Nakijken of de werf kan starten | 1 |

U kiest een getal van 0 tot 60. Maak een veld leeg om die taak niet meer te krijgen. De drie taken zijn onafhankelijk van elkaar.

De **Startklaar-check** bepaalt ook vanaf welke dag een werf die niet klaar is bij **Niet startklaar** staat, op het
[planbord](../work/planning.md) en op het dashboard.

## Afspraken met klanten

**Herinnering de dag vooraf (uur)** is het uur waarop een klant de dag vóór zijn afspraak een herinnering per mail krijgt,
bij een afspraak met [Klant verwittigen per mail](../crm/agenda.md#de-klant-verwittigen). Standaard is dat 17 uur. Leeg =
geen herinnering; de bevestiging en de mails bij een wijziging of annulering blijven.

## Materiaal

**Signaal (weken vóór de start)**: zoveel weken vóór de eerste geplande dag toont Nimble op het
[project](../work/projects.md#de-projectfiche) en het [planbord](../work/planning.md#het-bord) *Materiaal: niet alles
besteld* of *Materiaal: niet alles binnen* als er nog materiaal ontbreekt. Standaard is dat 2. Met 0 staat het signaal uit.

## Waar de taken terechtkomen

- In het scherm **Taken** (**CRM → Taken**). Een lead zonder verantwoordelijke levert een taak zonder
  verantwoordelijke; in de filter op verantwoordelijke vindt u die taken onder **Niemand**.
- Op de leadfiche zelf, onder **Journaal** › **Taken**.

!!! tip "Zorg dat elke lead een verantwoordelijke heeft"
    Een taak zonder verantwoordelijke staat bij niemand op naam. Wie in het scherm **Taken** filtert op zijn
    eigen naam, ziet hem niet. De opvolging is dan wel gelopen, maar de lead blijft even onzichtbaar als
    daarvoor.

    U dwingt dit af bij [Leadfases](lead-status.md): zet **Verantwoordelijke** als verplicht veld op de fase
    waar het ertoe begint te doen — bijvoorbeeld vanaf *Gekwalificeerd*. Vanaf dan kan geen enkele lead verder
    zonder dat iemand hem opvolgt.

## Zie ook

- [Leads](../crm/leads.md)
- [Taken](../crm/tasks.md)
- [Offertes](../sales/quotes.md)
- [Projecten](../work/projects.md)
