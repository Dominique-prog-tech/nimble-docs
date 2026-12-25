# Aanmaningen

Welke openstaande facturen een aanmaning verdienen. Drie aanmaningen, en daarna de aankondiging van een
incasso.

## Het scherm openen

Klik in de zijbalk op **Financieel → Aanmaningen**. Het scherm vraagt het recht om facturen te bewerken.

![Het scherm Aanmaningen met bovenaan de zin dat de eerste en de tweede aanmaning vanzelf vertrekken op werkdagen vanaf 9u voor facturen die vervallen vanaf 01/10/2026, daaronder de melding dat er niets klaarstaat dat u zelf moet versturen en de zin over de termijnen, en twee facturen: F-2026-0001 van De Wilde Interieur BV met het label Tweede aanmaning, de eerste al verstuurd op 01/12/2026, de regel dat er een betaling op afpunten wacht en de klant misschien al betaald heeft, en de knoppen Versturen…, Alleen optekenen en Uitsluiten van aanmaningen; en F-2026-0003 met de regel dat de eerste aanmaning niet automatisch vertrekt omdat er een creditnota op staat die nog niet verrekend is, en Volgende vanaf.](../images/rappels-overzicht.png)

!!! warning "Er vertrekt niets vanzelf, tenzij u het aanzet"
    Zonder de functie **Aanmaningen automatisch versturen** verstuurt Nimble **geen enkele** aanmaning zelf. Bovenaan
    het scherm staat hoeveel er klaarstaan, en datzelfde getal staat in het menu naast **Financieel**. Zo ziet u het ook
    zonder dit scherm te openen, want wat niemand ziet, gebeurt niet. Met de functie aan vertrekken de niveaus die u
    kiest vanzelf: zie [Automatisch versturen](#automatisch-versturen).

Onder die melding staat hoe uw termijnen ingesteld zijn, bijvoorbeeld *De eerste aanmaning volgt 14 dagen na
de vervaldag; elke volgende 14 dagen na de vorige.*

## Wat een kaart toont

Elke openstaande factuur heeft een eigen kaart. Een klad, een creditnota en een volledig betaalde factuur
staan er niet bij.

- Het **factuurnummer** en de klant. Klik het nummer om de factuur te openen.
- De **vervaldatum**, en hoeveel dagen de factuur al vervallen is.
- **Al verstuurd:** met de laatste aanmaning die vertrok en de dag. Vertrok ze automatisch, dan staat er het label
  **Automatisch** bij.
- Rechts het **openstaande bedrag**, en het label van de aanmaning die nu klaarstaat.

Staat er niets klaar, dan zegt de kaart waarom:

| Tekst | Betekenis |
|---|---|
| **Volgende vanaf** met een datum | Nog niet aan de beurt; vanaf die dag staat de volgende aanmaning klaar |
| **Uitgesloten van aanmaningen** | U hebt de factuur opzijgezet |
| **Geen vervaldag** | Er is niets om vanaf te tellen. Vul de vervaldag aan op de factuur |
| **Alles verstuurd, tot en met de incasso** | De keten is doorlopen |

## De vier stappen

| Stap | Toon |
|---|---|
| **Eerste aanmaning** | Vriendelijk: wellicht is de factuur aan uw aandacht ontsnapt |
| **Tweede aanmaning** | Met het aantal dagen erbij, en de vraag of er iets niet in orde is |
| **Laatste aanmaning** | Kondigt aan dat het dossier anders voor invordering overgaat |
| **Ingebrekestelling — overdracht incasso** | De overdracht zelf, met de kosten ten laste van de schuldenaar |

Er staat er altijd maar **één** klaar. De volgende wordt pas verschuldigd nadat het interval verstreken is,
en dat telt vanaf de vorige aanmaning — niet vanaf de vervaldag. Een klant die drie maanden niet betaalde,
krijgt dus geen drie mails op één dag.

## De twee termijnen instellen

Op de **Bedrijfsfiche** (Platformbeheer → Bedrijfsfiche) staan twee getallen naast elkaar:

| Veld | Wat het bepaalt |
|---|---|
| **Eerste aanmaning na (dagen)** | Hoelang u een klant na de vervaldag met rust laat |
| **Daarna elke (dagen)** | Het tempo daarna: tussen de eerste en de tweede aanmaning, en tussen elke volgende |

Dat zijn twee verschillende beslissingen. Met één getal zou u coulance en tempo tegen elkaar moeten
afwegen: kort betekent dan meteen ook opjagen, lang betekent dat de tweede aanmaning weken op zich laat
wachten.

Laat u een veld leeg, dan geldt daar veertien dagen. Leeg betekent dus niet: geen aanmaningen.

## Versturen

**Versturen…** opent het venster **Aanmaning versturen** met de mail uit het [mailsjabloon](../settings/mail-templates.md)
van die stap — elke stap heeft een eigen sjabloon:

- **Van** — de afzender van dat sjabloon, of uw standaardafzender;
- **Aan** — het e-mailadres van de klant, of zijn [e-mailadres voor facturen](../relations.md#het-e-mailadres-voor-facturen) als hij er een heeft;
- **Onderwerp** — uit het sjabloon, met het factuurnummer;
- **Tekst** — de mail zoals ze vertrekt, in de taal van de klant.

![Het venster Aanmaning versturen voor factuur F-2026-0001: Van met de bedrijfsnaam en noreply@adm-concept.be, Aan het e-mailadres voor facturen van De Wilde Interieur BV, het onderwerp met het factuurnummer, de tekst van de tweede aanmaning met het openstaande bedrag van € 2.474,55, de knop Tekst aanpassen, de zin dat de factuur als pdf meegaat: factuur-F-2026-0001.pdf, en onderaan Versturen en optekenen en Annuleren.](../images/rappel-versturen-venster.png)

Wie zijn klant kent, schrijft de eerste aanmaning anders. Met **Tekst aanpassen** zet u de mail in een
editor; wat u daar wijzigt, geldt enkel voor deze aanmaning. Wilt u het voor elke aanmaning anders, pas dan
het sjabloon aan. Klik op **Versturen en optekenen**. Nimble verstuurt de mail en tekent op dát de aanmaning
vertrokken is, met de datum. Dat is wat de volgende stap uitstelt. De mail staat daarna bij **Mails** op de
factuur.

De factuur gaat mee als pdf. Onderaan het venster staat welke, bijvoorbeeld *De factuur gaat mee als pdf:
factuur-F-2026-0001.pdf.* Lukt het maken van de pdf niet, dan zegt het venster dat de factuur niet meegaat; verwijs dan in
uw tekst naar het factuurnummer (het staat standaard al in de tekst).

Heeft de klant geen e-mailadres, dan staat **Versturen…** grijs en leest u: *Deze klant heeft geen
e-mailadres. Verstuur de aanmaning buiten Nimble en teken ze hier op.*

**Alleen optekenen** gebruikt u wanneer u de klant buiten Nimble aansprak — per telefoon of per post. De
keten schuift dan gewoon door. Nimble vraagt eerst een bevestiging, want er vertrekt niets naar de klant.

!!! info "Verstuurd maar niet opgetekend"
    Vertrekt de mail maar lukt het optekenen niet, dan zegt Nimble dat. De aanmaning staat dan straks
    opnieuw in de lijst. Verstuur ze in dat geval geen tweede keer.

## Een creditnota eerst verrekenen

Staat er op een factuur een uitgereikte creditnota die nog niet verrekend is, dan kan de aanmaning niet
vertrekken. Op de kaart staat in het rood:

> *Op deze factuur staat een creditnota van … die nog niet verrekend is. Tot ze verrekend is, kan deze
> aanmaning niet vertrekken.*

**Versturen…** en **Alleen optekenen** staan dan grijs. Een creditnota wordt namelijk niet vanzelf van de
factuur afgetrokken: zonder verrekening zou de aanmaning geld vragen dat de klant niet meer verschuldigd is.

Klik op **Creditnota verrekenen** onder die zin. Nimble registreert dan op de factuur én op de creditnota een
betaling met betaalwijze **Verrekend**, zoals de knop **Verrekenen** op de factuur. Nooit meer dan er op de
factuur openstaat. Een melding zegt welke creditnota verrekend is en voor welk bedrag. Klopt het niet, dan
verwijdert u die twee betalingen op de factuur en op de creditnota.

Daarna toont de kaart het verminderde openstaande bedrag, en kunt u de aanmaning versturen. Meer uitleg staat
bij [Facturen](invoices.md).

## Er wacht een betaling op afpunten

Kwam er op de bank een betaling binnen die Nimble aan een factuur koppelt, maar is ze nog niet
[afgepunt](../finance/reconciliation.md), dan heeft de klant misschien al betaald. Op de kaart staat dan:

> *Er wacht een betaling van … op afpunten voor deze factuur: de klant heeft misschien al betaald.*

Zo'n factuur telt niet mee in de melding bovenaan en in de teller in het menu, ook als de aanmaningen niet automatisch
vertrekken. Punt de betaling eerst af: dan verdwijnt de aanmaning vanzelf of daalt het openstaande bedrag.

Hoort de betaling toch bij een andere factuur, dan kunt u de aanmaning nog versturen. Het venster **Aanmaning versturen** toont
dezelfde waarschuwing, en de mail vertrekt pas als u aanvinkt dat u het nagekeken hebt.

## Een factuur uitsluiten van aanmaningen

Loopt er een betwisting of een afbetalingsplan, dan zet **Uitsluiten van aanmaningen** die factuur
opzij. Ze telt niet meer mee en verschijnt niet in de teller. **Terug opnemen in de aanmaningen** draait
dat om.

!!! warning "Een factuur zonder vervaldag krijgt nooit een aanmaning"
    Er is dan niets om vanaf te tellen, en Nimble verzint geen termijn. Zo'n factuur staat wél in de lijst,
    met die reden erbij — zodat u de vervaldag kunt aanvullen op de factuur zelf.

## Automatisch versturen

Staat de functie **Aanmaningen automatisch versturen** aan op de pagina [Functies](../administration/features.md), dan
vertrekken de aanmaningen die u kiest vanzelf. Al de rest blijft zoals hierboven: elke kaart houdt haar knoppen, ook om een
aanmaning vroeger te versturen.

### Wat u instelt

Op de [bedrijfsfiche](../settings/company-profile.md#aanmaningen-automatisch-versturen), in de kaart **Financiële instellingen**:

- **Automatisch vanaf**: enkel facturen die op of na deze dag vervallen, krijgen hun aanmaning automatisch. De oudere blijven
  handwerk. Telkens u de functie aanzet, vult Nimble de dag van vandaag in, zodat er voor wat al vervallen was niets vanzelf
  vertrekt, ook niet voor wat verviel terwijl de functie uit stond.
- **Automatisch versturen**: welke niveaus: de **eerste**, de **tweede** en de **laatste aanmaning**. Bij het aanzetten staan de
  eerste en de tweede aangevinkt. De ingebrekestelling vertrekt nooit automatisch: daar hoort een mens bij.
- **Uur van vertrek**: vanaf welk uur ze op een werkdag vertrekken. Leeg is 9u.

Onder de velden staat hoeveel aanmaningen er met die instellingen de volgende werkdag automatisch vertrekken. Dat getal volgt
elke wijziging, nog vóór u bewaart.

Bij een klant die u nooit automatisch wilt aanmanen, zoals een overheid of een syndicus met een vaste betaalcyclus, vinkt u op de
[relatiefiche](../relations.md#geen-automatische-aanmaningen) **Geen automatische aanmaningen** aan.

!!! warning "Lees uw sjablonen na voor u de functie aanzet"
    Een automatische aanmaning vertrekt met de tekst van het [mailsjabloon](../settings/mail-templates.md) van die stap, zonder dat
    iemand ze nog leest.

### Wanneer er een vertrekt

Elk kwartier kijkt Nimble welke aanmaningen kunnen vertrekken. Alles moet kloppen:

- het is een **werkdag** volgens uw werkweek op de bedrijfsfiche (geen weekend en geen feestdag), en het **uur** is voorbij;
- de aanmaning was **de vorige werkdag al verschuldigd**: zo heeft een betaling die onderweg is, een werkdag de tijd;
- het niveau staat aangevinkt, de factuur verviel op of na **Automatisch vanaf**, ze staat niet buiten de aanmaningen, de klant
  staat niet op **Geen automatische aanmaningen**, er staat geen creditnota op die nog niet verrekend is, en de klant heeft een
  geldig e-mailadres;
- de factuur **kwam aan**: mislukte haar laatste verzending via Peppol, dan vertrekt er niets. Verstuur ze dan eerst opnieuw. Maakt u
  zelf een aanmaning voor zo'n factuur, dan waarschuwt Nimble;
- de **bank is vandaag opgehaald** en er wacht **geen betaling op afpunten** voor deze factuur.

Die laatste voorwaarde is er om een klant die al betaalde, geen aanmaning te sturen. Zonder bankkoppeling weet Nimble dat niet,
en vertrekt er dus niets automatisch. Nimble haalt de bank daarom zelf op, elke ochtend en vlak voor de aanmaningen. Ophalen
boekt niets: [afpunten](../finance/reconciliation.md) blijft uw werk.

De mail is dezelfde als met de hand: het sjabloon van die stap, in de taal van de klant, met de factuur als pdf. Ze staat daarna
bij **Mails** op de factuur, en het actielogboek noemt ze *Aanmaning automatisch gemaild*.

### Wat het scherm dan toont

- Bovenaan welke niveaus automatisch vertrekken, vanaf welk uur en voor facturen die vervallen vanaf welke dag.
- De melding eronder en de teller in het menu tellen enkel nog wat **u zelf** moet versturen.
- Bij elke kaart wanneer de aanmaning automatisch vertrekt, bijvoorbeeld *Tweede aanmaning vertrekt automatisch op 07/12/2026
  om 9u.*, of waarom niet, bijvoorbeeld *Tweede aanmaning vertrekt niet automatisch: er wacht een betaling op afpunten voor deze
  factuur.* Zo'n aanmaning verstuurt u zelf, of u lost de reden op.

In een proefomgeving en in de demo vertrekt er nooit iets automatisch. Bovenaan staat dat dan; de kaarten tonen wat er in gebruik
zou gebeuren.

### Als er een niet vertrekt

Vertrekt de mail niet, dan wordt de aanmaning niet opgetekend en probeert Nimble het het volgende kwartier opnieuw. Lukt het drie
werkdagen niet, dan krijgt de verantwoordelijke van de klant één taak *Aanmaning niet vertrokken*, met de reden.

Elke ochtend en telkens als er een aanmaning vertrok of mislukte, staat er een regel in het rondelogboek op
[Opvolging](../administration/lead-follow-up.md): hoeveel er vertrokken, hoeveel later vertrekken, en hoeveel er om welke reden
niet automatisch gingen.

## Een ingehouden borg

Hield de klant een borg in, dan telt die borg niet mee tot de datum waarop hij vrijkomt. Staat er naast de
borg nog iets open, dan vermeldt de aanmaning enkel dat deel. Staat er enkel nog de borg open, dan staat de
factuur niet in de lijst. Na de vrijgavedatum telt de borg weer gewoon mee. Zie
[Een ingehouden borg](invoices.md#een-ingehouden-borg).

!!! info "Rechten per handeling"
    Met de functie **Rechten per handeling** aan vraagt versturen het recht **Documenten versturen** en goedkeuren het recht **Goedkeuren
    en definitief maken**, bovenop het bewerkrecht. Zonder dat recht ziet u de knop niet. Zie
    [Versturen en goedkeuren](../administration/roles.md#versturen-en-goedkeuren).

## Zie ook

- [Facturen](invoices.md) — betalingen registreren en creditnota's verrekenen
- [Bedrijfsfiche](../settings/company-profile.md) — de twee termijnen en de automatische aanmaningen
- [Functies](../administration/features.md) — Aanmaningen automatisch versturen aanzetten
- [Wanneer uw account beperkt is](../getting-started/account-restricted.md) — wanneer een aanmaning versturen niet kan
