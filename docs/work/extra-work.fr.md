# Travaux supplémentaires

Un **travail supplémentaire** est du travail qui ne figurait pas dans le devis et qui s'avère malgré tout
nécessaire sur le chantier. Votre équipe le signale sur un bon de travail ; cet écran rassemble tout ce qui
a été signalé ainsi, tous projets confondus.

Il existe pour une seule raison : **un travail supplémentaire qui traîne est exécuté sans être facturé.**

## Ouvrir l'écran

Cliquez dans la barre latérale sur **Travail → Travaux supplémentaires**.

![L'écran des travaux supplémentaires avec en haut les quatre tuiles, en dessous l'avertissement sur le plus ancien travail non décidé, et la liste avec les colonnes Date, Projet, Ordre de travail, Quoi, Statut, Jours ouverts, Estimé et Figure sur.](../images/meerwerken-fr.png)

## Les quatre états

| État | Signification |
|---|---|
| **Signalé** | L'équipe l'a constaté. Rien n'est encore décidé — c'est le cas qui demande de l'attention |
| **Approuvé** | Le client est d'accord. Cela peut être exécuté et facturé |
| **Refusé** | Le client n'est pas d'accord. Le travail n'est pas facturé |
| **Facturé** | Repris sur une facture. La boucle est bouclée |

Chaque état a sa propre tuile en haut avec le nombre, même lorsqu'il est à zéro :

- **Signalé · à décider**
- **Approuvé**, avec le montant estimé qui peut encore être facturé
- **Facturé · repris sur une facture**
- **Refusé · client pas d'accord — ne pas facturer**

Si un travail approuvé ne porte pas de montant, une ligne sous les tuiles indique que le montant est donc
sous-évalué.

## Les travaux supplémentaires dans le montant convenu

Les travaux supplémentaires approuvés et facturés qui portent un montant comptent dans le montant **Convenu** du
projet : sur la [fiche de projet](projects.md#le-bloc-financier), à l'émission d'une facture et dans le
[carnet de commandes](../sales/order-book.md). Un projet avec des travaux supplémentaires facturés ne dépasse donc
pas l'accord. Cela vaut uniquement pour un projet avec un devis accepté.

!!! warning "Vous faites un devis séparé pour un travail supplémentaire ?"
    Laissez alors le montant vide sur le bon de travail. Si le même travail figure dans un devis accepté et avec un
    montant sur le bon de travail, il compte deux fois. Sur la fiche de projet, les devis et les travaux
    supplémentaires figurent séparément sous le montant convenu, pour que vous le voyiez.

## L'avertissement en haut

Si un travail signalé n'est pas encore décidé, une bande indique depuis combien de jours le plus ancien
attend. Ce n'est pas un message d'erreur mais un pense-bête : tant que rien n'est décidé, le travail se
poursuit peut-être sans que personne ne le facture.

## Les colonnes

| Colonne | Ce qu'elle indique |
|---|---|
| **Date** | Quand cela a été signalé sur le bon de travail |
| **Projet** et **Ordre de travail** | D'où cela provient |
| **Quoi** | La description donnée par l'équipe |
| **Statut** | L'état : Signalé, Approuvé, Refusé ou Facturé |
| **Jours ouverts** | Depuis combien de temps c'est sans décision |
| **Estimé** | Le montant évalué par l'équipe ou le chef de chantier |

La colonne **Jours ouverts** ne compte que pour **Signalé**. Dès qu'une décision est prise — approuvé,
refusé ou facturé — le compteur s'arrête et un tiret apparaît. Au-delà de 14 jours, le nombre de jours
s'affiche en rouge.

!!! warning "Estimé n'est pas un montant de facture"
    Le montant dans cette liste est une estimation du chantier. Ce que vous facturez réellement, vous le
    déterminez lors de l'établissement de la facture. Les deux peuvent différer, et c'est normal.

## Facturer les travaux supplémentaires

Si la fonction **Facturer les travaux supplémentaires** est activée sur la page [Fonctions](../administration/features.md), vous
portez les travaux approuvés directement sur une facture. Il y a deux façons de faire.

**Une nouvelle facture depuis le projet**

1. Ouvrez le projet et cliquez en bas sur **Facturer les travaux supplémentaires**.
2. La fenêtre montre les travaux approuvés de ce projet qui ne sont encore facturés nulle part. Tout est coché ; décochez ce que
   vous ne voulez pas encore facturer.
3. Cliquez sur **Créer un brouillon de facture**. Vous arrivez sur un brouillon avec une ligne par travail supplémentaire, au
   montant estimé. Adaptez le texte, le prix et la TVA si nécessaire.

**Sur une facture encore en brouillon**

1. Ouvrez la facture. Un projet doit y être choisi.
2. Cliquez sous les lignes sur **Ajouter des travaux supplémentaires**, cochez ce qui doit s'y ajouter et cliquez sur **Ajouter**.
3. Enregistrez la facture.

Il vous faut le droit de modifier les factures. Les travaux approuvés **sans montant** figurent à part dans la fenêtre, avec un
lien vers le bon de travail : indiquez-y d'abord le montant.

L'état suit la facture automatiquement :

| Ce qui se passe | Ce que vous voyez |
|---|---|
| Le travail figure sur un brouillon de facture | L'état reste **Approuvé**, et le travail ne peut plus être choisi ailleurs |
| La facture est rendue définitive | L'état devient **Facturé** |
| Tout ce qui figure sur les [états d'avancement](../sales/progress-reports.md) est facturé définitivement | L'état devient **Facturé** |
| Le brouillon est supprimé, ou la facture est entièrement créditée | Le travail est de nouveau **Approuvé** et peut être facturé à nouveau |

La colonne **Figure sur** de la liste montre sur quelle facture ou quel état d'avancement figure un travail. Sur le bon de
travail, l'état et le montant sont figés tant que le travail figure sur une facture, et le bon ne peut pas être supprimé.

!!! warning "Vous facturez aussi en régie ?"
    [Facturer en régie](projects.md#facturer-en-regie) reprend les heures prestées d'un bon de travail, y compris d'un bon avec
    des travaux supplémentaires. Si ces heures sont déjà comprises dans le montant du travail supplémentaire, décochez-les dans
    la fenêtre de régie. Sinon, vous les facturez deux fois.

## La décision se prend sur le bon de travail

Cet écran est un **aperçu** : il montre ce qui attend et depuis combien de temps. Double-cliquez sur une
ligne pour ouvrir le bon de travail. C'est là que vous mettez l'état sur **Approuvé** ou **Refusé**, et que
vous indiquez quand et par qui la décision a été prise. Voir
[Bons de travail](work-sheets.md).

Si les travaux figurent déjà sur un état d'avancement, le bon de travail l'indique dès que vous choisissez **Refusé**. Refuser ne les
retire pas de l'état : voir [Modifier ou supprimer un poste](../sales/progress-reports.md#modifier-ou-supprimer-un-poste).

Il reste ainsi un seul endroit où un travail supplémentaire est décrit et décidé, et un seul endroit où
vous voyez ce qui reste ouvert.
