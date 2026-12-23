# Platformbeheer

Op het scherm **Platformbeheer** vindt u de gedeelde instellingen en stamgegevens van uw bedrijf, gegroepeerd in tegels: de bedrijfsfiche, artikelfamilies, eenheden, de keuzelijsten voor projecten, relaties, verkoop en leads, het beheer van rollen en verwijderde gegevens, en wie zonder medewerkersfiche de mobiele app gebruikt.

## Het scherm openen

Klik onderaan in de zijbalk op **Platformbeheer**.

![De hub Platformbeheer met de tegelgroepen Bedrijf, Artikelen, Projecten, Relaties, Verkoop en Leads; in die laatste groep staan Leadbronnen, Verliesredenen, Types aanvraag, Leadfases en Opvolging. De groep Gegevens en toegang volgt lager op de pagina.](../images/platformbeheer-hub.png)

!!! info "Rechten"
    U ziet enkel de tegels waarvoor u rechten hebt. Ziet u een tegel niet, vraag dan uw beheerder om het bijbehorende recht toe te kennen via **Platformbeheer → Rollen**.

## De groepen

| Groep | Tegels |
|---|---|
| **Bedrijf** | [Bedrijfsfiche](../settings/company-profile.md), [Functies](features.md), [Gegevens inlezen](data-import.md), [Alle gegevens exporteren](data-export.md) |
| **Artikelen** | [Artikelfamilies](article-families.md), [Eenheden](units.md) |
| **Projecten** | [Productiestatus](production-statuses.md), [Verkoopfase](pipeline-statuses.md), [Projecttypes](project-types.md), [Soorten installatie](installation-types.md), [Soorten afwezigheid](absence-types.md), [Soorten onkosten](expense-types.md), [Werksoorten](work-types.md), [Soorten materieel](equipment-types.md), [Soorten bijlagen](attachment-types.md), [Rollen op een project](project-party-roles.md), [Oorzaken van een margeverschil](margin-causes.md), [Werfvoorbereiding](site-preparation.md), [Standaardmappen](default-folders.md) |
| **Relaties** | [Klantcategorieën](account-categories.md), [Contactfuncties](contact-functions.md), [Aansprekingen](contact-salutations.md) |
| **Verkoop** | [Offertestatus](quote-status.md), [Factuurstatus](invoice-status.md), [Btw-codes](vat-codes.md), [Documentsjablonen](../settings/document-templates.md), [Mailsjablonen](../settings/mail-templates.md), [Mailafzenders](../settings/mail-senders.md) |
| **Leads** | [Leadbronnen](lead-sources.md), [Verliesredenen](loss-reasons.md), [Soorten afspraken](appointment-types.md), [Types aanvraag](lead-request-types.md), [Leadfases](lead-status.md), [Opvolging van leads en offertes](lead-follow-up.md) |
| **Gegevens en toegang** | [Rollen](roles.md), [Leidinggevenden](supervisors.md), [AI-assistenten](ai-assistants.md), [App-toegang](app-access.md), [Prullenbak](recycle-bin.md), [Actielogboek](audit-log.md) |
| **ADM-beheer** | [Tenants](tenants.md), [Gebruikers](users.md), [Conversie](conversion.md) — enkel voor ADM-operators; u ziet deze groep niet |

Elke tegel opent een beheerscherm. Bovenaan elk scherm brengt **← Terug naar platformbeheer** u terug naar deze hub.

Een tegel die bij een functie hoort, staat er enkel als die functie aan staat op de pagina [Functies](features.md).

Onder **Platformbeheer** staat in de zijbalk ook **Klantenportaal**. Dat is geen tegel maar een aparte ingang; zie [Klantenportaal](../getting-started/customer-portal.md).

## Een rode melding bovenaan

Bij het starten werkt Nimble de structuur van elke databank bij. Lukt dat voor één databank niet, dan staat
bovenaan deze pagina een rode melding **Databank-migraties niet doorgelopen**, met de databank, het onderdeel
en de reden.

Schermen die op die structuur rekenen, kunnen dan stuklopen — soms pas dagen later, wanneer iemand toevallig
het juiste scherm opent. Geef de tekst van de melding door aan uw beheerder; die bevat de oorzaak. Zelf hoeft
u niets te doen.

Staat er geen melding, dan zijn alle databanken bij.

## Veelgemaakte fouten

!!! warning
    - **Geen tenant gekozen** (enkel operators) — kies eerst een tenant via **Platformbeheer → Tenants → Gebruiken**; zonder actieve tenant kunt u geen stamgegevens beheren.
    - **Tegel ontbreekt** — u mist het recht voor dat onderdeel; dit is geen fout in de toepassing.

## Zie ook

- [Bedrijfsfiche](../settings/company-profile.md)
- [Stamgegevens (keuzelijsten)](master-data.md)
- [Klantenportaal](../getting-started/customer-portal.md)
