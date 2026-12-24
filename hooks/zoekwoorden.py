"""Zoeken op het enkelvoud geeft de pagina zelf bovenaan (NB-328, 24/12/2026).

De pagina's heten naar het scherm, dus meestal in het meervoud: "Vorderingsstaten", "Facturen". Het zoekvak vergelijkt
woorden letterlijk vanaf het begin. "vorderingsstaat" vindt dus niet de titel "Vorderingsstaten", maar wel elke andere
pagina die het woord in een tussenkop heeft; de juiste pagina stond pas als zesde.

Deze hook geeft zulke pagina's het enkelvoud mee als trefwoord. Het gewicht van trefwoorden staat in mkdocs.yml
(plugins → search → fields → tags → boost). Gemeten op 113 paginanamen en ruim 80 tussenkoppen per taal:

* 300: elk enkelvoud staat in de eerste drie, en paginanamen blijven even goed vindbaar;
* 600 en hoger: tussenkoppen als "Een factuur maken" zakken weg achter de pagina Facturen;
* de standaard van Material (1.000.000) doet dat nog sterker.
De stammer van het zoekvak aanzetten hielp niet: paginanamen op de eerste plaats gingen van 100 naar 44.

Waarom hier en niet bovenaan elke pagina: de pagina's gaan ook als hulp mee in de app (dev/sync-handleiding.sh in
adm-nimble), en die toont wat er in het bestand staat. Enkel de pagina's waar het nodig was; voeg er een toe wanneer
een enkelvoud niet in de eerste drie resultaten staat.
"""
from __future__ import annotations

import pathlib

from mkdocs.exceptions import PluginError

ZOEKWOORDEN: dict[str, str] = {
    "fiches.md": "fiche",
    "administration/roles.md": "rol",
    "administration/units.md": "eenheid",
    "crm/contactpersonen.md": "contactpersoon",
    "crm/leads.md": "lead",
    "inventory/articles.md": "artikel",
    "purchasing/price-requests.md": "prijsaanvraag",
    "purchasing/purchase-invoices.md": "aankoopfactuur",
    "sales/invoices.md": "factuur",
    "sales/price-agreements.md": "prijsafspraak",
    "sales/progress-reports.md": "vorderingsstaat",
    "sales/quotes.md": "offerte",
    "settings/document-templates.md": "documentsjabloon",
    "settings/mail-templates.md": "mailsjabloon",
    "work/absences.md": "afwezigheid",
    "work/projects.md": "project",
    "administration/roles.fr.md": "rôle",
    "crm/leads.fr.md": "lead",
    "crm/tasks.fr.md": "tâche",
    "inventory/articles.fr.md": "article",
    "purchasing/purchase-orders.fr.md": "commande",
    "sales/invoices.fr.md": "facture",
    "work/absences.fr.md": "absence",
    "work/expenses.fr.md": "dépense",
}


def on_page_markdown(markdown, page, config, files):
    if (woord := ZOEKWOORDEN.get(page.file.src_uri)) is not None:
        page.meta["tags"] = [woord]
    return markdown


def on_post_build(config):
    """Een hernoemde of verwijderde pagina mag haar trefwoord niet stil verliezen."""
    weg = [p for p in ZOEKWOORDEN if not (pathlib.Path(config["docs_dir"]) / p).is_file()]
    if weg:
        raise PluginError(f"zoekwoorden.py noemt pagina's die niet bestaan: {', '.join(weg)}")
