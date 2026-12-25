# Statistiques

Les **statistiques** montrent votre chiffre d'affaires par client et par article, vos achats par fournisseur, votre marge brute par
mois, le chiffre d'affaires et la marge par vendeur, responsable ou catégorie de client, les heures budgétées et prestées par type de
travail et ce que rapportent vos sources de leads, sur une période que vous choisissez.
Avec la fonction **Aperçu des ventes par vendeur** activée, vous y suivez aussi par vendeur les ventes, le taux de réussite et les devis
en cours.

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **Ventes → Statistiques**. Vous avez besoin du droit de consulter les factures.
Si vous ne pouvez pas consulter les factures mais bien les devis, et que la fonction **Aperçu des ventes par vendeur** est activée,
vous ouvrez aussi la page : vous ne voyez alors que l'onglet **Aperçu des ventes**. L'onglet
**Achats** n'apparaît qu'avec le droit de consulter les achats, les onglets **Bénéfice** et **Marges** qu'avec le droit de voir les
marges et les prix de revient, l'onglet **Types de travail** qu'avec la fonction [Types de travail](../administration/work-types.md) activée, l'onglet **Causes** qu'avec la fonction
[Cause d'un écart de marge](../administration/margin-causes.md) activée et avec le droit de voir les marges et les prix de revient, et l'onglet **Conversion** qu'avec le droit de consulter les leads. L'onglet **Aperçu des ventes**
n'apparaît qu'avec la fonction [Aperçu des ventes par vendeur](../administration/features.md) activée, et avec le droit de consulter les
devis.

![Les statistiques dans l'onglet Ventes avec la période Du et Au, la phrase avec le chiffre d'affaires hors TVA de la période, et côte à côte CA par client (client, factures, CA hors TVA) et CA par article (article, quantité, CA hors TVA), chacun avec Exporter.](../images/statistieken-fr.png)

## La période

**Du** et **Au** choisissent la période, sur la date de facture. Par défaut, c'est cette année jusqu'à aujourd'hui.

## Ventes

En haut figure le chiffre d'affaires hors TVA de la période et le nombre de factures. En dessous :

- **CA par client** : le chiffre d'affaires hors TVA et le nombre de factures par client, le plus élevé d'abord.
- **CA par article** : la quantité et le chiffre d'affaires hors TVA par article, le plus élevé d'abord. Seules les
  lignes avec un article comptent ; une ligne de texte libre non. Une ligne avec une quantité négative,
  par exemple du matériel repris, est déduite.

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

## Marges

L'onglet **Marges** met en regard les devis et le travail. Au-dessus de la liste, vous choisissez votre angle : **Par vendeur**, **Par
responsable** ou **Par catégorie de client**.

### Par vendeur

**Chiffre d'affaires et marge par vendeur** met en regard, par vendeur, les devis et le travail. Le vendeur figure sur le devis et sur
le projet (voir [Devis](quotes.md) et [Projets](../work/projects.md)).

- **Devis** : les devis dont la date de devis tombe dans la période. Un devis avec plusieurs versions ou variantes compte une fois.
- **Accepté** et **Montant accepté** : combien d'entre eux ont été acceptés, et pour quel montant HTVA.
- **Marge estimée** : la marge des devis acceptés sur le prix de revient de leurs lignes, le même calcul qu'en bas d'un devis.
- **CA hors TVA**, **Marge brute** et **Marge réelle** : le travail sur les projets du vendeur pendant la période, avec les mêmes
  règles que l'onglet **Bénéfice**. Ensemble, tous les vendeurs donnent le total de cet onglet.

![L'onglet Marges avec le choix Par vendeur, Par responsable et Par catégorie de client, l'explication, le message sur les heures sans tarif et le matériel sans prix d'achat, et la liste Chiffre d'affaires et marge par vendeur avec par vendeur les devis, acceptés, montant accepté, marge estimée, CA hors TVA, marge brute et marge réelle, et une ligne sans vendeur.](../images/statistieken-verkopers-fr.png)

Un devis ou un projet sans vendeur figure sur la ligne **sans vendeur** : le responsable n'est jamais compté ici comme vendeur. S'il
manque un prix de revient, un message apparaît au-dessus de la liste. Une ligne de devis acceptée sans prix de revient ne compte pas
dans la marge estimée, et pour les heures et le matériel sans prix, les mêmes messages que dans l'onglet **Bénéfice** s'appliquent.

### Par responsable

Les mêmes chiffres par responsable du projet. Un devis n'a pas de responsable. C'est pourquoi seuls les devis **acceptés** liés à un projet
comptent ici. Un projet sans responsable figure sur la ligne **sans responsable**.

### Par catégorie de client

Les mêmes chiffres par catégorie du client, comme particulier, PME ou architecte. La catégorie figure sur la fiche du client. Vous les gérez
sous [Catégories client](../administration/account-categories.md).

## Types de travail

Comptez-vous assez d'heures par métier ? L'onglet **Types de travail** compare les heures budgétées aux heures prestées, sur les projets
**terminés** de la période. Un chantier en cours ne compte pas : on y a toujours presté moins que prévu.

- **Projets** : sur combien de projets ce type de travail était budgété.
- **Heures budgétées** et **Heures prestées** : le budget en regard des heures des bons de travail de ces mêmes projets.
- **Écart (heures)** et **Écart en %** : avec un plus, il a fallu plus d'heures que prévu ; avec un moins, moins d'heures.
- **Heures sans budget** : les heures d'un type de travail non budgété sur ce projet, par exemple du travail en régie. Elles figurent à part,
  pour ne pas fausser la comparaison.

![L'onglet Types de travail avec l'explication, le nombre de projets terminés dans la période, les messages, et par type de travail les projets, les heures budgétées, les heures prestées, l'écart, l'écart en % et les heures sans budget.](../images/statistieken-werksoorten-fr.png)

Un projet compte à sa date de réception. À défaut, c'est le jour du dernier bon de travail qui compte. Un message au-dessus de la liste indique
combien de projets n'ont pas d'heures budgétées, et combien n'ont aucune de ces deux dates : ceux-là ne figurent dans aucune période. L'origine
des heures budgétées est expliquée sous [Heures par type de travail](../work/projects.md#heures-par-type-de-travail).

## Causes

Pourquoi vos projets coûtent-ils plus que l'estimation ? L'onglet **Causes** compte les projets **terminés** dont le post-calcul a été
[enregistré](../work/projects.md#enregistrer-le-post-calcul) dans la période, selon la cause choisie à ce moment.

- **Projets** : pour combien de projets cette cause a été choisie.
- **Écart avec l'estimation** : le coût réel moins le coût estimé de ces projets ensemble. Un montant positif signifie plus cher que l'estimation.

Cliquez sur une cause pour voir ses projets à droite, avec le coût estimé, le coût réel, l'écart et la remarque. Double-cliquez sur un projet pour
l'ouvrir. Les projets sans cause figurent en bas, sous **Sans cause**.

![L'onglet Causes avec l'explication et, à gauche, par cause le nombre de projets et l'écart avec l'estimation, et à droite les projets de la cause choisie avec le coût estimé, le coût réel, l'écart et la remarque.](../images/statistieken-oorzaken-fr.png)

Un projet sans coût estimé compte comme projet, mais pas dans le montant. Un message au-dessus de la liste indique combien de projets sont concernés.
Le coût estimé vient des lignes du devis accepté. Si un post-calcul a été enregistré plusieurs fois, seul le dernier compte.

## Conversion

L'onglet **Conversion** montre ce que rapportent vos sources de leads et vos catégories de clients, et pourquoi vous perdez.

- **Par source de lead** : les leads arrivés pendant la période, par source. Par source, le nombre de **leads**, combien ont reçu un
  devis (**Avec devis**), combien ont un devis accepté (**Accepté**), la **Conversion** (les acceptés par rapport au nombre de leads)
  et le **Montant accepté** HTVA.
- **Par catégorie de client** : cliquez dessus au-dessus de la liste pour les mêmes chiffres par catégorie, comme particulier ou PME. La
  catégorie est celle du lead ; les leads sans catégorie figurent sous **(pas de catégorie)**.
- **Motifs de perte** : par motif, le nombre de leads perdus et de devis refusés. Les motifs proviennent de la liste
  [Motifs de perte](../administration/loss-reasons.md).

![L'onglet Conversion avec le choix Par source de lead et Par catégorie de client, à gauche la liste Par source de lead (source, leads, avec devis, accepté, conversion et montant accepté) et à droite Motifs de perte (motif, leads perdus, devis refusés).](../images/statistieken-conversie-fr.png)

La période se base sur le jour d'arrivée d'un lead : un devis accepté un mois plus tard compte dans le mois du lead. Un lead compte
une fois, même avec plusieurs devis. Seul un devis créé à partir du lead (le bouton **Créer un devis** sur le lead) compte comme devis
de ce lead. Un devis refusé compte à sa date de devis.

Si vous ouvrez cet onglet avec **Tout voir** depuis le [tableau de bord](../getting-started/dashboard.md#organiser-vous-meme-le-tableau-de-bord)
avec un responsable choisi, *Uniquement les leads et devis de* cette personne figure en haut. **Afficher tout le monde** retire ce
filtre.

## Aperçu des ventes

L'onglet **Aperçu des ventes** suit par vendeur ce qu'il a vendu et ce qui est encore en cours. Choisissez en haut, sous **Vendeur**,
qui vous voulez voir ; par défaut, **Tous les vendeurs** sont regroupés. Qui n'est vendeur d'aucun devis n'est pas dans la liste.
Les devis sans vendeur se choisissent avec **Sans vendeur**.

Avec la fonction [Un vendeur ne voit que ses propres ventes](../administration/roles.md#uniquement-ses-propres-ventes) activée, un
vendeur sans le droit **Voir toutes les ventes** ne voit que ses propres chiffres, sans le choix **Vendeur**.

![L'onglet Aperçu des ventes avec le choix Vendeur, les cinq chiffres Vendu, Taux de réussite, Valeur moyenne d'une commande, Devis en cours et Échus sans décision, le graphique Vendu par mois, l'anneau du taux de réussite en vert et rouge avec en dessous accepté et non accepté, et en bas le début du tableau Par mois.](../images/statistieken-verkoopoverzicht-fr.png)

### Comment on compte

- **Un devis compte une seule fois.** Un devis avec plusieurs versions ou variantes est une seule offre au client. Si le client
  accepte deux variantes, leur montant compte ensemble.
- **Vendu, c'est ce que le client a accepté**, hors TVA, le jour où il a décidé. Pas le jour du devis : un devis de novembre
  accepté en janvier compte en janvier.
- **Le taux de réussite ne compte que les devis décidés** : acceptés par rapport aux acceptés plus les refusés. Un devis sur lequel
  le client n'a pas encore décidé ne compte pas, un brouillon non plus. Ainsi, le taux ne baisse pas parce qu'un vendeur envoie
  beaucoup de devis encore en cours.
- **En cours**, c'est chaque devis envoyé sans décision et encore valable, maintenant, indépendamment de la période. Si une ancienne
  version est dépassée par une nouvelle version envoyée, seule la nouvelle compte.
- **Échu sans décision**, c'est un devis envoyé sans décision dont la validité est dépassée, lui aussi indépendamment de la période.
  Il n'attend plus le client mais quelqu'un qui le clôture, et compte donc à part. Si une version ou une variante est encore valable,
  le devis est en cours.
- **Le vendeur** est le vendeur sur le devis (voir [Devis](quotes.md)). Il n'est jamais déduit du responsable.

Un devis accepté ou refusé sans date de décision ne compte dans aucune période. Un message au-dessus des graphiques indique combien il
y en a. Nimble n'invente pas de date.

### Les chiffres

- **Vendu, hors TVA** : ce que le client a accepté sur la période, avec le nombre de devis acceptés.
- **Taux de réussite** : combien de devis décidés ont été acceptés, par exemple *5 sur 8 devis décidés acceptés*.
- **Valeur moyenne d'une commande, hors TVA** : ce qu'un devis accepté a rapporté en moyenne.
- **Devis en cours** : combien de devis encore valables sont chez le client, et pour quel montant. Pour des variantes, la plus chère
  compte.
- **Échus sans décision** (en rouge) : combien de devis envoyés ont dépassé leur validité sans décision du client, et pour quel
  montant. Cliquez dessus pour les voir dans la liste des devis et les passer en accepté ou refusé.

Un tiret signifie qu'il n'y a rien à mesurer, par exemple aucune décision sur la période. Nimble n'affiche alors pas 0 %.

### Les graphiques

- **Vendu par mois** montre chaque mois de la période, même un mois sans vente.
- **Taux de réussite** met les devis acceptés (vert) en regard des non acceptés (rouge). En dessous figurent le nombre et le montant
  de chacun, et le taux de réussite en montant.
- **Taux de réussite par source de lead** montre par source combien de devis décidés ont été acceptés. La source vient du lead à
  partir duquel le devis a été créé. Ce bloc n'apparaît qu'avec le droit de consulter les leads.

### Par mois

Le tableau **Par mois** indique sur une ligne, pour chaque mois de la période, ce qui a été vendu, combien de devis ont été acceptés et
non acceptés, et le taux de réussite de ce mois. Tout est compté le jour où le client a décidé. Sans décision ce mois-là, le taux de
réussite affiche un tiret.

Avec la fonction **Décision attendue sur les devis** activée, les **décisions attendues** y figurent aussi : combien de devis le client
devrait encore décider ce mois-là, et pour quel montant. Le tableau se prolonge alors dans les mois à venir. Un devis dont la date
attendue est dépassée ne figure pas dans le tableau mais sous **Dépassée** dans le bloc [Décisions attendues](#decisions-attendues).

![Le tableau Par mois : une ligne par mois avec le montant vendu, accepté, non accepté, le taux de réussite, les décisions attendues et le montant attendu. Les derniers mois sont encore à venir et n'affichent que les décisions attendues.](../images/statistieken-per-maand-fr.png)

Cliquez sur un nombre souligné pour voir ces devis dans la liste des devis.

### Devis en cours

En bas figurent les devis en cours du vendeur choisi, les plus anciens en haut. Les devis échus n'y figurent pas : le numéro, le client, la date du devis, le montant
hors TVA, le **dernier contact** et **valable jusqu'au**. Le dernier contact est le dernier moment où le devis a été envoyé ou où un
moment de suivi y a été noté. Avec la fonction **Moments de suivi sur les devis** activée, la **prochaine étape** du dernier moment de
suivi s'affiche aussi (voir [Noter un moment de suivi](quotes.md#noter-un-moment-de-suivi)). **Double-cliquez** une ligne pour ouvrir
le devis.

### Décisions attendues

Avec la fonction **Décision attendue sur les devis** activée, le vendeur note sur un devis quand le client devrait décider (voir
[Devis](quotes.md)). Le bloc **Décisions attendues**, au-dessus des devis en cours, compte alors les devis sans décision, en cours ou
échus, par mois où le client devrait décider : le nombre et le montant hors TVA, pour les variantes la plus chère.

![Le bloc Décisions attendues : en haut Dépassée en rouge, en dessous trois mois et en bas Sans date, chacun avec le nombre de devis et le montant.](../images/statistieken-verwachte-beslissingen-fr.png)

- **Dépassée** (en rouge) figure en haut : les devis dont la décision attendue est déjà passée. Le moment d'appeler le client.
- Ensuite les mois, le plus proche d'abord. Une date d'aujourd'hui compte dans ce mois.
- **Sans date** figure en bas : les devis sur lesquels personne n'a noté de date.

Si une nouvelle version n'a pas de date, la date de la version précédente compte. Cliquez sur une ligne pour voir ces devis dans la
liste des devis.

### Cliquer sur un chiffre

Cliquez sur **Vendu**, **Valeur moyenne d'une commande**, **Devis en cours** ou **Échus sans décision**, sur **Accepté** ou **Non accepté** sous l'anneau ou
sur une ligne d'une source de lead, et la
[liste des devis](quotes.md#liste) s'ouvre avec exactement ces devis. Une barre en haut indique ce que vous voyez, par exemple *les devis
en cours de Sofie Maes*. **Effacer le filtre** affiche à nouveau toute la liste.

![La liste des devis après un clic : en haut la barre Depuis l'aperçu des ventes avec Effacer le filtre, et la liste avec les devis en cours et la colonne Vendeur.](../images/offertes-doorklik-fr.png)

## Exporter

Chaque liste a **Exporter**, vers Excel ou CSV.

## Voir aussi

- [Factures](invoices.md)
- [Factures d'achat](../purchasing/purchase-invoices.md)
- [Carnet de commandes](order-book.md)
- [Leads](../crm/leads.md) : la source du lead et le motif de perte
- [Projets](../work/projects.md) : le post-calcul par projet
