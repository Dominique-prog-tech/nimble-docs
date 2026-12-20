# Relevé des heures

Le **relevé des heures** montre les heures des bons de travail par collaborateur et par jour, sur une période que vous choisissez,
avec un total par collaborateur. Pratique pour la paie ou pour vérifier qui a travaillé où. Vous modifiez les heures sur le
[bon de travail](work-sheets.md).

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **Travail → Relevé des heures**. Vous avez besoin du droit de consulter les ordres et bons de
travail.

![Le relevé des heures avec en haut Du, Au, un choix Collaborateur vide, le choix Type de travail et la case Seulement à approuver, avec en dessous la phrase indiquant que les heures avant une date sont considérées comme approuvées ; en dessous le bloc Total par collaborateur avec par collaborateur les heures Travail, les Jours et Approuvé, avec le bouton Approuver ou Tout est approuvé ; et la liste Relevé des heures avec Date, Collaborateur, Ordre de travail, Projet, Type, Type de travail, Heures et Statut, où chaque ligne visible est Approuvé et les lignes à partir du 23/11 portent le bouton Retirer.](../images/urenstaat-fr.png)

## La période et le collaborateur

- **Du** et **Au** choisissent la période. Par défaut, c'est le mois en cours.
- **Collaborateur** affiche les heures d'un seul collaborateur ; vide, c'est **Tout le monde**.

## Total par collaborateur

Par collaborateur figurent les heures de **Travail** et le nombre de **Jours** travaillés. Un jour avec deux bons de travail compte une
fois. Si votre entreprise enregistre le temps de trajet sur la [fiche entreprise](../settings/company-profile.md), ou si la période
choisie contient tout de même des heures de déplacement, par exemple d'avant la désactivation, figurent aussi les heures de
**Déplacement** et la somme des deux (**Ensemble**).

Le bloc affiche les six premiers collaborateurs. S'il y en a plus, **+ … de plus** apparaît en dessous : vous les voyez alors tous,
et **Afficher moins** referme le bloc. La liste en dessous garde ainsi sa place.

## Heures sans collaborateur

Un bon de travail plus ancien peut porter un total d'heures sans lignes d'heures, par exemple « 8 h » sans dire qui. Un nouveau bon ne le peut plus : le total est toujours la somme des lignes d'heures. Ces heures n'appartiennent à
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

## Approuver les heures

Si la fonction **Approbation des heures** est activée sur la page [Fonctions](../administration/features.md), un responsable approuve
ici les heures avant qu'elles partent vers la paie ou sur une [facture en régie](projects.md#facturer-en-regie).

![Le relevé des heures avec la case Seulement à approuver cochée : dans le bloc Total par collaborateur, le bouton Approuver figure chez qui a encore des heures à approuver, comme Damien Colin et Électricité Leroy SRL, et chez les autres Tout est approuvé ; la liste ne montre que les lignes avec le Statut À approuver, sur l'ordre de travail WO-2026-004, chacune avec un bouton Approuver.](../images/urenstaat-goedkeuren-fr.png)

- Dans **Total par collaborateur** figure la colonne **Approuvé**, par exemple *22 sur 26 h*. Avec **Approuver**, vous approuvez en
  une fois toutes les heures à approuver de ce collaborateur sur la période choisie. Si elles sont toutes approuvées, il est indiqué
  *Tout est approuvé*.
- Dans la liste, chaque ligne porte son **Statut** : *Approuvé* ou *À approuver*. Avec **Approuver** sur une ligne, vous approuvez
  uniquement les heures de ce collaborateur sur ce bon de travail. Avec **Retirer**, vous retirez une approbation.
- Cochez **Seulement à approuver** pour ne voir que les lignes qui doivent encore être approuvées.

Vous approuvez par bon de travail, par collaborateur et par type : le travail et le déplacement sont deux approbations distinctes.
Deux lignes du même collaborateur sur le même bon de travail s'approuvent ensemble et se retirent ensemble.

Si le [chronomètre](work-sheets.md#le-chronometre-de-lequipe) d'un ordre de travail tourne encore ce jour-là, vous ne pouvez approuver
les heures de ce jour qu'une fois le chronomètre arrêté.

### Ce que signifie approuvé

Les heures approuvées sont figées. Sur le [bon de travail](work-sheets.md#heures-approuvees), ces lignes portent *Approuvé*. Modifier
le nombre d'heures, l'heure de début et de fin ou le collaborateur, supprimer la ligne ou supprimer le bon de travail n'est possible
qu'après le retrait de l'approbation. L'application mobile le refuse aussi. Vous pouvez encore modifier une note ou un type de
travail : ils ne touchent pas aux heures.

Si l'approbation a été retirée, ou si les heures ont tout de même changé, par exemple pendant que la fonction était désactivée, elles
repassent à *À approuver*.

Il n'y a pas de *Refusé*. Si une heure n'est pas correcte, corrigez-la sur le bon de travail et approuvez-la ensuite.

### Les heures d'avant le début

En haut figure par exemple *Les heures avant le 23/11/2026 sont considérées comme approuvées.* Cette date est **Approbation des
heures à partir du** sur la [fiche entreprise](../settings/company-profile.md#approbation-des-heures). Nimble y met le jour où vous
activez la fonction, pour que les heures d'avant ne doivent pas toutes encore être approuvées. Ces heures sont *Approuvé*, mais elles
ne sont pas figées et n'ont pas de **Retirer**.

### Signaux

Sous un collaborateur dans le total peut figurer une ligne supplémentaire avec ce qu'il vaut mieux vérifier avant d'approuver :

- une semaine avec plus d'heures que les **Heures par semaine** de sa [fiche du personnel](staff.md) ;
- des heures un jour où il est [absent](absences.md) ;
- un chronomètre d'un jour précédent qui tourne encore.

Un signal ne bloque rien : vous décidez vous-même.

### Qui peut approuver

Approuver et retirer demandent le droit **Approuver les heures**, en plus du droit de consulter les ordres et bons de travail. Le rôle
système l'a automatiquement ; un autre rôle le reçoit sous [Rôles](../administration/roles.md). Sans ce droit, vous voyez le statut,
mais pas les boutons.

Si la fonction est désactivée, les colonnes **Approuvé** et **Statut**, les boutons, la case et les signaux disparaissent, et tout
fonctionne comme avant. Les approbations restent enregistrées et comptent à nouveau dès que vous activez la fonction.

## Erreurs fréquentes

!!! warning
    - **Chercher des heures qui ne sont pas sur un bon de travail.** Le relevé ne lit que les bons de travail. Les heures pas encore
      saisies n'apparaissent pas ici.
    - **Vouloir corriger une heure dans le relevé.** Ce n'est pas possible : ouvrez le bon de travail et corrigez-la là.
    - **Vouloir modifier une heure approuvée.** Retirez d'abord l'approbation, ici ou sur le bon de travail. L'heure repasse ensuite
      à *À approuver*.

## Voir aussi

- [Bons de travail](work-sheets.md)
- [Collaborateurs](staff.md)
- [Facturer en régie](projects.md#facturer-en-regie)
