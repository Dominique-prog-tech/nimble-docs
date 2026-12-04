# Tâches et Mes heures dans l'app

Deux écrans du menu : **Tâches** — ce que vous devez faire et ce que vous avez demandé à d'autres — et
**Mes heures** — vos heures par semaine, telles qu'elles figurent sur les bons de travail.

## Tâches

Ouvrez ☰ et touchez **Tâches**. Une pastille sur ☰ indique combien de vos tâches arrivent à échéance aujourd'hui ou
plus tôt.

Les tâches sont réparties en trois parties :

| Partie | Quoi |
|---|---|
| **À faire** | Les tâches qui vous sont destinées. Une tâche échue apparaît en rouge |
| **Demandées à d'autres** | Les tâches que vous avez créées pour quelqu'un d'autre |
| **Terminées récemment** | Ce qui est terminé depuis peu |

- Cochez une tâche quand elle est terminée. Vous ne cochez que les tâches qui vous sont destinées.
- Touchez une tâche pour les détails : le **Statut**, pour qui elle est et qui l'a créée.

Ce sont les mêmes tâches que celles du bureau dans [Tâches](../crm/tasks.md).

### Ajouter une tâche

Une tâche est toujours liée à un projet. Vous la créez donc sur le [projet](project.md) :

1. Ouvrez le projet et, sous **Tâches**, touchez **Ajouter une tâche**.
2. Indiquez le **Sujet**, par exemple *commander encore 4 boîtes de carrelage*, et éventuellement une
   **Description**.
3. Choisissez **Pour qui** : **Moi-même** ou quelqu'un du bureau.
4. Choisissez éventuellement une **Échéance**.
5. Touchez **Enregistrer**.

## Mes heures

Ouvrez ☰ et touchez **Mes heures**. Vous voyez vos heures d'une semaine, jour par jour, avec en haut le **Total**.

![Mes heures sur une tablette : la semaine 42 du 12 au 18 octobre, un total de 34 h, et par jour l'ordre de travail avec le nombre d'heures, du lundi au vendredi. En haut à droite le bouton Cette semaine.](../images/app-mijn-uren-fr.png){ width="560" }

- Avec **‹** et **›**, vous passez à la semaine précédente ou suivante ; **Cette semaine** vous ramène.
- Chaque jour affiche chaque ordre de travail avec vos heures. Si votre entreprise enregistre les trajets, les heures
  de trajet y figurent aussi.
- **signé** signifie que le client a déjà signé le bon de travail de ce jour-là.
- Touchez une ligne pour ouvrir le bon de travail de ce jour-là.

Ce qui figure ici figure sur vos bons de travail — via le chronomètre ou saisi. Si quelque chose ne va pas,
corrigez-le sur le bon de travail de ce jour-là. S'il est déjà signé, demandez au bureau de le corriger.

**Mes heures** n'apparaît que pour les collaborateurs. Qui utilise l'app avec un
[Accès à l'app](../administration/app-access.md) ne saisit pas d'heures.

### Par type de travail

Si votre entreprise utilise les types de travail (la fonction **Types de travail** est activée sur la page
[Fonctions](../administration/features.md)), la partie **Par type de travail** figure sous le **Total** : vos heures de
travail de la semaine par [type de travail](../administration/work-types.md), avec la couleur du planning, les plus
nombreuses d'abord. Les heures de travail sans type figurent en bas sous **Sans type de travail**. Les trajets ne comptent
pas ici.

### D'où vient le type de travail

Si votre entreprise n'utilise pas les types de travail, rien n'en apparaît sur le bon de travail, au chronomètre ou dans
Mes heures.

**Sur le bon de travail.** Sous le nom de chaque membre de l'équipe, dans **Heures par collaborateur**, figure son type de
travail : un seul type par personne, pour toutes ses heures de travail de la journée sur cet ordre de travail.

- S'il n'en a pas encore, Nimble en propose un, avec *(proposé)* après le nom : le type de travail avec lequel l'équipe est
  planifiée ce jour-là sur ce projet, ou à défaut son type de travail principal. S'il n'y a pas de proposition,
  **Choisir le type de travail** s'affiche.
- Touchez le type de travail pour en choisir un autre dans **Quel type de travail ?**, puis touchez **Enregistrer**. Si vous
  êtes chef d'équipe, vous le faites pour toute l'équipe ; sinon, uniquement pour vous.
- Si le bureau a réparti les heures de quelqu'un sur plusieurs types de travail, **Plusieurs types de travail** s'affiche.
  Si vous en choisissez un, toutes ses heures passent sous ce type. Avec **Garder la répartition du bureau**, la
  répartition du bureau reste en place.

Sur un bon de travail signé, vous voyez le type de travail, mais vous ne le modifiez pas.

**Avec le chronomètre.** Si vous êtes chef d'équipe, le chronomètre affiche avant le démarrage le type de travail avec
lequel il tournera : la proposition, ou **Choisir le type de travail** s'il n'y en a pas. Touchez-le pour en choisir un
autre, puis démarrez le chronomètre. Ce choix vaut aussi si vous commencez par **Démarrer le déplacement** : après
**Arrivé : démarrer le travail**, le chronomètre continue avec ce type de travail.

- Pendant que le chronomètre tourne, son type de travail y figure.
- Avec **Autre type de travail**, vous changez de type pendant que l'équipe travaille : les heures jusqu'ici comptent sous
  l'ancien type, et le chronomètre continue avec le nouveau. Pendant un déplacement, ce bouton n'apparaît pas : un trajet
  n'a pas de type de travail.
- Quand vous touchez **Arrêter**, les heures de l'équipe vont sur le bon de travail sous le type de travail du
  chronomètre.

## Erreurs fréquentes

!!! warning "Un jour sans heures"
    Si *Aucune heure* s'affiche, le bon de travail de ce jour-là ne contient pas d'heures pour vous. Si le chronomètre
    tournait pour l'équipe, vérifiez que le chef d'équipe l'a arrêté ; sinon, saisissez-les sur le
    [bon de travail](werkbon.md).

!!! warning "Impossible de cocher une tâche"
    Vous ne cochez que les tâches qui vous sont destinées. Une tâche que vous avez créée pour quelqu'un d'autre, c'est
    cette personne qui la coche.

## Voir aussi

- [Le projet](project.md) — c'est là que vous ajoutez une tâche
- [Le bon de travail](werkbon.md) — d'où viennent vos heures
- [Tâches](../crm/tasks.md) — les tâches telles que le bureau les voit
