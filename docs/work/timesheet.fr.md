# Relevé des heures

Le **relevé des heures** montre les heures des bons de travail par collaborateur et par jour, sur une période que vous choisissez,
avec un total par collaborateur. Pratique pour la paie ou pour vérifier qui a travaillé où. Vous modifiez les heures sur le
[bon de travail](work-sheets.md).

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **Travail → Relevé des heures**. Vous avez besoin du droit de consulter les ordres et bons de
travail.

![Le relevé des heures avec en haut Du, Au, un choix Collaborateur vide et le choix Type de travail ; en dessous le bloc Total par collaborateur avec par collaborateur les heures Travail et le nombre de Jours, dont Damien Colin, Kevin Dubois et Samuel Renard ; et la liste avec Date, Collaborateur, Ordre de travail, Projet, Type, Heures, Signé, Note et Type de travail.](../images/urenstaat-fr.png)

## La période et le collaborateur

- **Du** et **Au** choisissent la période. Par défaut, c'est le mois en cours.
- **Collaborateur** affiche les heures d'un seul collaborateur ; vide, c'est **Tout le monde**.

## Total par collaborateur

Par collaborateur figurent les heures de **Travail** et le nombre de **Jours** travaillés. Un jour avec deux bons de travail compte une
fois. Si votre entreprise enregistre le temps de trajet sur la [fiche entreprise](../settings/company-profile.md), ou si la période
choisie contient tout de même des heures de déplacement, par exemple d'avant la désactivation, figurent aussi les heures de
**Déplacement** et la somme des deux (**Ensemble**).

## Heures sans collaborateur

Un bon de travail peut porter un total d'heures sans lignes d'heures, par exemple « 8 h » sans dire qui. Ces heures n'appartiennent à
personne et ne figurent donc pas dans le relevé. Un message apparaît alors en haut, avec le nombre de bons et leurs heures. Ouvrez ces
bons et attribuez les heures à un collaborateur ; elles comptent ensuite.

## La liste

Chaque ligne est une ligne d'heures d'un bon de travail : le jour, le collaborateur, l'ordre de travail, le projet, le type (travail
ou déplacement), les heures, si le client a signé le bon et la note de ces heures. Vous cherchez, triez et filtrez comme dans toute
[liste](../lijsten-filteren.md), et avec **Exporter** vous emportez la liste vers Excel ou CSV.

Un bon de travail supprimé ne compte pas.

## Le type de travail

Si la fonction **Types de travail** est activée sur la page [Fonctions](../administration/features.md), la liste a une
colonne **Type de travail**, entre le type et les heures : le [type de travail](../administration/work-types.md) de cette
ligne d'heures, tel qu'il figure sur le bon de travail. Un déplacement ne reçoit jamais de type de travail ; les heures de
travail sans type de travail laissent la colonne vide.

À côté de **Collaborateur** figure alors aussi le choix **Type de travail** ; vide, c'est **Tous les types de travail**. Si
vous choisissez un type de travail, la liste et le **Total par collaborateur** n'affichent que les heures de ce type. Vous
voyez ainsi, par exemple, qui a presté combien d'heures de sanitaire ce mois-ci.

Si la fonction est désactivée, la colonne et le choix n'apparaissent pas.

## Erreurs fréquentes

!!! warning
    - **Chercher des heures qui ne sont pas sur un bon de travail.** Le relevé ne lit que les bons de travail. Les heures pas encore
      saisies n'apparaissent pas ici.
    - **Vouloir corriger une heure dans le relevé.** Ce n'est pas possible : ouvrez le bon de travail et corrigez-la là.

## Voir aussi

- [Bons de travail](work-sheets.md)
- [Collaborateurs](staff.md)
