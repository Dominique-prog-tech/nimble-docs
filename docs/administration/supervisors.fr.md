# Responsables hiérarchiques

Avec les **responsables hiérarchiques**, vous définissez qui est le responsable de qui. Quand quelque chose tourne mal chez un
collègue, par exemple un lead perdu ou un devis que le client refuse, son responsable hiérarchique reçoit une tâche **Pour info**.
Le gérant ou le chef d'équipe l'apprend ainsi tout de suite, sans que personne ne doive y penser.

!!! info "Une fonction que vous activez"
    La tuile n'apparaît que si la fonction **Prévenir le responsable hiérarchique** est activée sur la page [Fonctions](features.md).

## Ouvrir l'écran

1. Cliquez en bas de la barre latérale sur **Administration**.
2. Cliquez dans le groupe **Données et accès** sur la tuile **Responsables hiérarchiques**.

Vous avez besoin du droit de gérer les rôles.

![L'écran Responsables hiérarchiques : en haut, sous Prévenir lorsque, les quatre événements avec leur interrupteur, dont Un lead est perdu, Un devis est refusé et Un projet dépasse le délai de sa phase sont activés et Un lead est à l'arrêt désactivé ; en dessous, sous Qui est le responsable hiérarchique de qui, les utilisateurs Élodie Warnier, Pierre Jadot et Sophie Marchal, avec pour Sophie Marchal le responsable hiérarchique Pierre Jadot.](../images/leidinggevenden-fr.png)

## Quand le responsable hiérarchique est prévenu

En haut, chaque événement a un interrupteur. Chaque clic est enregistré immédiatement.

| Événement | Par défaut | Quand |
|---|---|---|
| **Un lead est perdu** | Activé | Le lead passe dans une phase de type Perdu, ou à la corbeille alors qu'il était encore ouvert ou en pause. Ranger un lead perdu ou gagné ne compte pas : cette perte a déjà été signalée, ou il n'y en avait pas |
| **Un devis est refusé** | Activé | Quelqu'un met le devis sur Refusé, ou le client le refuse lui-même en ligne |
| **Un projet dépasse le délai de sa phase** | Activé | Le même jour que le responsable du projet reçoit sa tâche |
| **Un lead est à l'arrêt** | Désactivé | Le responsable reçoit déjà une tâche de suivi ; coché, le responsable hiérarchique en reçoit une aussi |

## Qui est le responsable hiérarchique de qui

En dessous figure chaque utilisateur de votre entreprise, avec une liste **Responsable hiérarchique**. Choisissez-y un autre
utilisateur, ou videz le champ. Cela aussi est enregistré immédiatement.

Une entreprise avec un seul gérant choisit partout la même personne. Une entreprise plus grande choisit le chef d'équipe pour chaque
équipe, et le gérant pour les chefs d'équipe.

## Qui reçoit la tâche

La tâche va au responsable hiérarchique du **responsable** de l'enregistrement, pas de la personne qui a cliqué :

- pour un lead : le responsable du lead (ou sinon le vendeur) ;
- pour un devis : le vendeur du devis (ou sinon la personne qui l'a envoyé) ;
- pour un projet : le responsable du projet.

Il n'y a **pas** de tâche s'il n'y a pas de responsable, si celui-ci n'a pas de responsable hiérarchique, ou si le responsable
hiérarchique l'a fait lui-même. Si la même chose se produit deux fois le même jour, il n'y a qu'une seule tâche.

## La tâche Pour info

La tâche apparaît dans la **cloche** et dans la [liste de tâches](../crm/tasks.md) du responsable hiérarchique. Elle indique ce qui
s'est passé, qui l'a fait, le motif (pour un lead perdu ou un devis refusé) et qui est responsable. Cliquez sur le lead, le devis ou
le projet pour l'ouvrir. Cochez la tâche quand vous l'avez lue.

## Désactiver la fonction

Si vous désactivez la fonction, la tuile disparaît et plus aucune tâche Pour info n'est créée. Qui est le responsable de qui et les
interrupteurs restent enregistrés : si vous réactivez la fonction, tout est de nouveau là.

## Voir aussi

- [Fonctions](features.md)
- [Rôles](roles.md)
