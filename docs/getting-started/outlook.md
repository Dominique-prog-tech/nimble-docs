# Mails uit Outlook

Met de invoegtoepassing **Nimble** in Outlook zet u een mail, of enkel haar bijlagen, bij een project of een relatie in Nimble,
zonder ze eerst te downloaden en opnieuw op te laden. U opent de mail in Outlook, kiest het project of de relatie, en klikt
**Koppelen**.

<!-- Bron: adm-nimble src/Host/Nimble.Host.Web/Outlook/NimbleOutlookDoelen.cs en OutlookAanmelding.cs, en het paneel van
     Adm.AppKit.Outlook (AppKit 0.527.0, NB-237). De geciteerde zinnen van het paneel komen uit paneel-logica.js van die versie,
     gelezen uit de draaiende app op 14/12/2026. Citeer je een nieuwe zin, lees ze daar na. -->

!!! info "Een functie die uw bedrijf aanzet"
    Dit werkt enkel als de functie **Mails uit Outlook** aan staat op de pagina [Functies](../administration/features.md).
    Staat ze uit, dan kunt u wel aanmelden in het paneel, maar vindt het geen projecten of relaties: het zegt *Niets gevonden.*

## Voor wie

De invoegtoepassing is er voor wie op **kantoor** met Nimble werkt. U meldt zich aan met uw **gewone Nimble-account**, hetzelfde
als op de computer. U hebt er geen app-toegang op een medewerkersfiche voor nodig. Een account met enkel de mobiele app
(veldmedewerker) en een account van het klantenportaal kunnen niet aanmelden in de invoegtoepassing.

## De invoegtoepassing toevoegen

Dit doet u één keer. Daarna staat **Nimble** bij de apps in Outlook, op elke computer waarop u met hetzelfde Microsoft 365-account
werkt.

Nimble staat nog niet in de winkel van Outlook (**Apps** → **Invoegtoepassingen ophalen**). Tot het daar staat, voegt u het zo toe:

1. **Bewaar het bestand van de invoegtoepassing** op uw computer. Klik met de rechtermuisknop op dit adres en kies **Link opslaan
   als…** (de naam van die keuze verschilt wat per browser):
   [https://nimble.digitalcloud.be/outlook/manifest.xml](https://nimble.digitalcloud.be/outlook/manifest.xml)
2. Open in uw browser het adres [https://aka.ms/olksideload](https://aka.ms/olksideload). Meld u aan met uw Microsoft 365-account als dat gevraagd wordt.
   Het venster **Invoegtoepassingen voor Outlook** opent.
3. Kies links **Mijn invoegtoepassingen**. Onderaan, bij **Aangepaste invoegtoepassingen**, klikt u **Aangepaste
   invoegtoepassing toevoegen** → **Toevoegen uit bestand…** en kiest u het bestand uit stap 1.
4. Sluit het venster. Open een mail en klik **Apps**: **Nimble** staat er nu bij.

!!! warning "Twee wegen die niet werken"
    **Toevoegen van URL…** staat in dat venster grijs: Microsoft laat die keuze niet meer toe. En **Apps** →
    **Invoegtoepassingen ophalen** in Outlook zelf biedt geen eigen invoegtoepassing aan. Gebruik daarom het adres uit stap 2.

<!-- Gemeten op 15/12/2026 door Dominique, in Outlook van ADM-Concept: de menunamen van stap 2 en 3, "Toevoegen van URL…" grijs en
     "Toevoegen uit bestand…" werkend, en het gekoppelde bestand van productie. De menunamen zijn die van Microsoft; Microsoft
     verandert ze soms. Staat Nimble in de winkel, dan komt die weg hier bovenaan (docs/outlook-marketplace-indiening.md §6 in
     adm-nimble). -->

Uw beheerder van Microsoft 365 kan de invoegtoepassing ook in één keer voor het hele bedrijf toevoegen, in het beheercentrum van
Microsoft 365, met het bestand of het adres uit stap 1.

De invoegtoepassing werkt in Outlook op het web, de nieuwe Outlook voor Windows, de klassieke Outlook voor Windows (Microsoft 365)
en Outlook voor Mac.

## Aanmelden

De eerste keer dat u **Nimble** opent in Outlook, vraagt het paneel bij **Gebruikersnaam of e-mail** uw gebruikersnaam of
uw e-mailadres van Nimble, en uw **Wachtwoord**. Klik **Aanmelden**.

Hebt u [tweestapsverificatie](tweestapsverificatie.md) aangezet, dan vraagt het paneel daarna een **code**: die uit uw
authenticator-app, of de code die Nimble per mail stuurt (met **Stuur een nieuwe code** vraagt u een nieuwe). Klik
**Bevestigen**. Hebt u de app of uw mail niet bij de hand, klik dan **Ik gebruik een herstelcode** en vul een van uw
herstelcodes in.

U blijft daarna aangemeld. Het paneel toont met welk account u aangemeld bent; met **Afmelden** meldt u af.

## Een mail koppelen

1. Open de mail in Outlook.
2. Klik **Apps** → **Nimble**. Het paneel opent rechts.
3. Kies bij **Wat wilt u koppelen?**:
    - **De hele mail**: de mail komt op het tabblad **Mails** van het project of de relatie, met het onderwerp, de afzender, de
      ontvangers, de datum en de tekst. Het originele bestand van de mail komt erbij op het tabblad **Bijlagen**, met de
      omschrijving *Mail uit Outlook*: zo blijven de bijlagen in de mail bewaard.
    - **Enkel de bijlagen**: de bestanden die u aanvinkt, komen op het tabblad [Bijlagen](../bijlagen.md).
    - **De mail en de bijlagen**: allebei.
4. Kies bij **Waar hoort ze?** het project of de relatie. Bovenaan staan de **voorgestelde**: de lopende projecten van de klant
   met het e-mailadres van de afzender, de nieuwste eerst, en daaronder die klant of leverancier zelf. Nimble herkent het adres op
   de fiche van de relatie, bij het e-mailadres voor facturen, bij een van haar adressen en bij haar contactpersonen.
   Staat het juiste er niet bij, zoek dan op projectnummer, projectnaam, klantnaam of de naam van een relatie. Afgewerkte
   projecten vindt u ook, onderaan.
5. Klik **Koppelen**.

Het paneel zegt daarna wat er gebeurde, bijvoorbeeld *Gekoppeld aan …* of *2 bijlagen gekoppeld aan …*. Met de link eronder
opent u het project of de relatie in Nimble.

Op het tabblad **Mails** staat een mail van uw bedrijf als verstuurd en een mail van iemand anders als ontvangen. Van uw bedrijf
is een mail van een gebruiker van uw bedrijf of van het e-mailadres op de [bedrijfsfiche](../settings/company-profile.md).

Wat uit Outlook komt, staat op een project bij **Zonder map** en is niet zichtbaar in het
[portaal voor uw klanten](../crm/portaal-voor-klanten.md#documenten-delen). Een document delen met de klant doet u zelf, zoals bij
elke bijlage.

### Al gekoppeld

Opent u een mail die al gekoppeld is, dan toont het paneel bij **Al gekoppeld:** waar ze staat. Koppelt u dezelfde mail nog eens
aan hetzelfde project of dezelfde relatie, dan zegt het *Deze mail stond al bij …* en wordt ze niet een tweede keer toegevoegd.
Bijlagen worden wel opnieuw toegevoegd als u ze nog eens koppelt.

## Wie wat ziet en mag

| Om… | hebt u nodig… |
|---|---|
| projecten te zien en te zoeken | **Projecten bekijken** |
| relaties te zien en te zoeken | **Relaties bekijken** |
| iets aan een project te koppelen | **Projecten bekijken** en **Projecten bewerken** |
| iets aan een relatie te koppelen | **Relaties bekijken** en **Relaties bewerken** |

De ingebouwde rol **Gebruiker** mag enkel kijken: daarmee zoekt u wel, maar koppelt u niets. Geef wie mails wil koppelen een rol
met **Projecten bewerken** of **Relaties bewerken**, of de rol **Beheerder**. Na een rolwijziging klikt u in het paneel onderaan op
**Afmelden** en meldt u zich opnieuw aan.

Mag u een project of relatie zien, maar niets toevoegen, dan zegt het paneel *U mag hier niets aan toevoegen.* De rechten kent u
toe bij [Rollen](../administration/roles.md). Het [actielogboek](../administration/audit-log.md) noteert elke koppeling, met
*gekoppeld via Outlook*.

## Veelgemaakte fouten

!!! warning "De mail is te groot"
    Een bijlage mag hoogstens **25 MB** zijn. Voor **de hele mail** telt de mail met al haar bijlagen samen, en een mail wordt
    onderweg ongeveer een derde groter. Kies dan **Enkel de bijlagen**.

!!! warning "Niets gevonden, ook niet op een projectnummer dat bestaat"
    Staat de functie **Mails uit Outlook** aan op de pagina [Functies](../administration/features.md)? En mag u projecten en
    relaties bekijken?
    Ziet u [enkel uw eigen verkoop](../administration/roles.md#enkel-de-eigen-verkoop), dan vindt u ook hier enkel de projecten
    waarop u de verkoper bent.

!!! warning "Aanmelden lukte niet, met het juiste wachtwoord"
    Een account met enkel de mobiele app of een account van het klantenportaal kan niet aanmelden in Outlook. Een gedeactiveerd
    account ook niet.

## Zie ook

- [Bijlagen](../bijlagen.md)
- [Het tabblad Mails](../fiches.md#het-tabblad-mails)
- [Functies](../administration/features.md)
