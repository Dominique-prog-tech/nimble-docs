# Statistiques

Les **statistiques** montrent votre chiffre d'affaires par client et par article, vos achats par fournisseur, votre marge brute par
mois, le chiffre d'affaires et la marge par vendeur et ce que rapportent vos sources de leads, sur une période que vous choisissez.

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **Ventes → Statistiques**. Vous avez besoin du droit de consulter les factures. L'onglet
**Achats** n'apparaît qu'avec le droit de consulter les achats, les onglets **Bénéfice** et **Vendeurs** qu'avec le droit de voir les
marges et les prix de revient, et l'onglet **Conversion** qu'avec le droit de consulter les leads.

![Les statistiques dans l'onglet Ventes avec la période Du et Au, la phrase avec le chiffre d'affaires hors TVA de la période, et côte à côte Chiffre d'affaires par client (client, factures, chiffre d'affaires) et Chiffre d'affaires par article (article, quantité, chiffre d'affaires), chacun avec Exporter.](../images/statistieken-fr.png)

## La période

**Du** et **Au** choisissent la période, sur la date de facture. Par défaut, c'est cette année jusqu'à aujourd'hui.

## Ventes

En haut figure le chiffre d'affaires hors TVA de la période et le nombre de factures. En dessous :

- **Chiffre d'affaires par client** : le chiffre d'affaires hors TVA et le nombre de factures par client, le plus élevé d'abord.
- **Chiffre d'affaires par article** : la quantité et le chiffre d'affaires hors TVA par article, le plus élevé d'abord. Seules les
  lignes avec un article comptent ; une ligne de texte libre non.

Une facture en brouillon et une facture annulée ne comptent pas. Une note de crédit compte en négatif. C'est la même règle que sur le
[tableau de bord](../getting-started/dashboard.md).

## Achats

**Achats par fournisseur** montre par fournisseur le nombre de factures d'achat et leur total **TVA comprise**, le plus élevé d'abord.
TVA comprise, parce que pour une facture papier la ventilation hors TVA n'est pas toujours connue. Une note de crédit compte en négatif.

Par article n'est pas possible ici : une facture d'achat ne connaît pas ses articles.

## Bénéfice

**Marge brute par mois** met en regard, par mois, le chiffre d'affaires sur des projets et ce que le travail a coûté ce mois-là :

- **CA hors TVA** : ce qui a été facturé ce mois-là sur des projets, selon la date de facture.
- **Coût salarial** : les heures des bons de travail de ce mois, au tarif du collaborateur.
- **Coût matériel** : le matériel des bons de travail de ce mois et des bons de livraison avec un projet livrés ce mois,
  au prix d'achat de l'article. Ce qui est revenu par un retour de chantier est déduit.
- **Achats** : ce qui, dans les factures d'achat de ce mois, a été imputé à un projet.
- **Marge brute** et **Marge** : ce qui reste, et quelle part du chiffre d'affaires cela représente.

![L'onglet Bénéfice avec la période Du et Au, le total sur toute la période, les avertissements sur les heures sans tarif et le matériel sans prix d'achat, et Marge brute par mois avec par mois le CA hors TVA, le coût salarial, le coût matériel, les achats, la marge brute et la marge.](../images/statistieken-winst-fr.png)

En haut figure le total sur toute la période. Le travail et la facture ne tombent pas toujours le même mois : un mois avec beaucoup de
travail et peu de factures peut donc afficher une perte. Sur une période plus longue, cela s'équilibre. Les frais généraux ne sont pas
pris en compte.

Un mois sans chiffre d'affaires, sans aucun coût enregistré ou avec uniquement une note de crédit n'a pas de marge : ce chiffre ne
voudrait rien dire.

S'il manque quelque chose, un message apparaît au-dessus de la liste : des heures d'un collaborateur sans tarif, du matériel sans prix
d'achat, ou des factures sans projet. Ces dernières ne comptent pas dans la marge, car aucun coût ne leur fait face. Tant qu'un message
sur des heures ou du matériel est affiché, la marge est trop élevée.

## Vendeurs

**Chiffre d'affaires et marge par vendeur** met en regard, par vendeur, les devis et le travail. Le vendeur figure sur le devis et sur
le projet (voir [Devis](quotes.md) et [Projets](../work/projects.md)).

- **Devis** : les devis dont la date de devis tombe dans la période. Un devis avec plusieurs versions ou variantes compte une fois.
- **Accepté** et **Montant accepté** : combien d'entre eux ont été acceptés, et pour quel montant HTVA.
- **Marge estimée** : la marge des devis acceptés sur le prix de revient de leurs lignes, le même calcul qu'en bas d'un devis.
- **CA hors TVA**, **Marge brute** et **Marge réelle** : le travail sur les projets du vendeur pendant la période, avec les mêmes
  règles que l'onglet **Bénéfice**. Ensemble, tous les vendeurs donnent le total de cet onglet.

![L'onglet Vendeurs avec l'explication, les messages sur les lignes sans prix de revient et sur les heures et le matériel sans prix, et la liste Chiffre d'affaires et marge par vendeur avec par vendeur les devis, acceptés, montant accepté, marge estimée, CA hors TVA, marge brute et marge réelle, et une ligne sans vendeur.](../images/statistieken-verkopers-fr.png)

Un devis ou un projet sans vendeur figure sur la ligne **sans vendeur** : le responsable n'est jamais compté ici comme vendeur. S'il
manque un prix de revient, un message apparaît au-dessus de la liste. Une ligne de devis acceptée sans prix de revient ne compte pas
dans la marge estimée, et pour les heures et le matériel sans prix, les mêmes messages que dans l'onglet **Bénéfice** s'appliquent.

## Conversion

L'onglet **Conversion** montre ce que rapportent vos sources de leads, et pourquoi vous perdez.

- **Par source de lead** : les leads arrivés pendant la période, par source. Par source, le nombre de **leads**, combien ont reçu un
  devis (**Avec devis**), combien ont un devis accepté (**Accepté**), la **Conversion** (les acceptés par rapport au nombre de leads)
  et le **Montant accepté** HTVA.
- **Motifs de perte** : par motif, le nombre de leads perdus et de devis refusés. Les motifs proviennent de la liste
  [Motifs de perte](../administration/loss-reasons.md).

![L'onglet Conversion avec à gauche Par source de lead (source, leads, avec devis, accepté, conversion et montant accepté) et à droite Motifs de perte (motif, leads perdus, devis refusés).](../images/statistieken-conversie-fr.png)

La période se base sur le jour d'arrivée d'un lead : un devis accepté un mois plus tard compte dans le mois du lead. Un lead compte
une fois, même avec plusieurs devis. Seul un devis créé à partir du lead (le bouton **Créer un devis** sur le lead) compte comme devis
de ce lead. Un devis refusé compte à sa date de devis.

Si vous ouvrez cet onglet avec **Tout voir** depuis le [tableau de bord](../getting-started/dashboard.md#organiser-vous-meme-le-tableau-de-bord)
avec un responsable choisi, *Uniquement les leads et devis de* cette personne figure en haut. **Afficher tout le monde** retire ce
filtre.

## Exporter

Chaque liste a **Exporter**, vers Excel ou CSV.

## Voir aussi

- [Factures](invoices.md)
- [Factures d'achat](../purchasing/purchase-invoices.md)
- [Carnet de commandes](order-book.md)
- [Leads](../crm/leads.md) : la source du lead et le motif de perte
- [Projets](../work/projects.md) : le post-calcul par projet
