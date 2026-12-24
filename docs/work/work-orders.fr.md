# Ordres de travail

Un ordre de travail est **ce qui doit être fait sur un chantier**, sous un projet. Les bons de travail qui
en dépendent sont les journées durant lesquelles on y a effectivement travaillé. Tout s'articule ainsi :

**Projet → ordre de travail → bon de travail.** Le projet est la mission du client, l'ordre de travail est
une partie du travail sur ce projet, et chaque bon de travail est une journée de chantier.

## Ouvrir l'écran

Cliquez dans la barre latérale sur **Travail → Ordres de travail**.

S'il n'existe encore aucun projet, l'écran vous demande d'abord d'en ajouter un : un ordre de travail
relève toujours d'un projet.

## La liste

![La liste Ordres de travail avec les colonnes Numéro, Projet, Client, Description, Équipe, Statut et Planifié ; en haut les trois ordres de travail de l'équipe Atelier pour les meubles de salle de bain de P2026-011, en dessous entre autres l'ordre de travail que le suivi a préparé pour l'entretien de P2026-006, et à droite le tiroir Journal replié.](../images/werkorders-lijst-fr.png)

| Colonne | Ce que c'est |
|---|---|
| **Numéro** | La référence de l'ordre de travail, par exemple WO-2026-004 |
| **Projet** | Le projet dont relève l'ordre de travail, avec son numéro et son nom |
| **Description** | Ce qui doit être fait — c'est ce qui distingue deux ordres de travail sur un même projet |
| **Équipe** | L'équipe qui exécute le chantier |
| **Statut** | À démarrer · En cours · Terminé |
| **Planifié** | Le jour prévu pour le travail |

- **Nouvel ordre de travail** ouvre une fiche vierge.
- Les trois boutons à côté de Rechercher sont le filtre, le sélecteur de colonnes et **Exporter**.

À droite se trouve le tiroir **Journal**. Il correspond à l'ordre de travail sur lequel se trouve votre
curseur : cliquez sur une ligne et dépliez le tiroir avec la flèche. Vous y trouvez les tâches, notes,
pièces jointes et l'historique de cet ordre de travail, sans ouvrir la fiche.

## La fiche

Vous ouvrez une fiche en double-cliquant sur une ligne.

![La fiche de l'ordre de travail WO-2026-004 avec en haut le numéro et le statut En cours, le bloc La mission avec sous le projet le client Famille Simon-Wautier et l'adresse du chantier Rue du Sablon 33, 6220 Fleurus, et en dessous le bloc Exécution avec 36 heures prestées, 3 bons de travail, la tuile Bons avec travaux supplémentaires et la liste des bons avec date, heures et fin de journée.](../images/werkorder-fiche-fr.png)

En haut figurent le numéro de l'ordre de travail et son statut. Si l'ordre de travail vient d'une
[demande d'intervention](service-requests.md), le lien **Créé pour la demande d'intervention** avec le numéro de la demande figure à
côté. À gauche se trouvent les onglets **La
mission** et **Préparation du chantier**, à droite **Tâches**, **Notes**, **Pièces jointes** et
**Historique**.

En bas se trouve la barre de boutons : **Enregistrer**, **Ajouter un bon de travail**, **Annuler** et, à
part à droite, **Supprimer**. Si vous ne pouvez pas modifier l'ordre de travail, il n'y a aucun bouton en
bas : vous revenez avec **Vers la liste** en haut.

### La mission

| Champ | Remarque |
|---|---|
| **Numéro** | Si vous le laissez vide, l'ordre de travail reçoit le numéro suivant à l'enregistrement, comme *WO-2026-0001*. Si vous saisissez vous-même un numéro, il est conservé |
| **Projet** | Obligatoire. Le projet dont relève l'ordre de travail |
| **Client** · **Adresse du chantier** | Ceux du projet choisi, en lecture seule. Si vous choisissez un autre projet, ils suivent. Vous les modifiez sur le [projet](projects.md). Sans adresse de chantier, vous voyez *—* |
| **Description** | Ce qui doit être fait. C'est ce qui distingue l'ordre de travail du projet |
| **Équipe** | Qui exécute le chantier. Vous choisissez parmi les équipes actives |
| **Planifié le** | Le jour prévu |
| **Statut** | À démarrer · En cours · Terminé |

Si vous cliquez sur **Enregistrer** alors que **Numéro** ou **Projet** est vide, la fiche indique en haut ce
qui manque.

### Installations

Sur un ordre de travail enregistré figure la carte **Installations** : les installations sur lesquelles porte cet ordre de travail, avec leur
type, leur numéro de série et leur emplacement. Si l'ordre de travail vient d'une [visite d'entretien](maintenance.md), il reprend
les installations de cette visite. Pour une réparation, vous les choisissez vous-même avec **Choisir les installations** : la fenêtre montre
d'abord les installations du projet, puis les autres du même client.

![La carte Installations sur l'ordre de travail WO-2026-005 avec le groupe de ventilation de Dewez Intérieur SRL, avec son type, sa marque, son modèle, son numéro de série et son emplacement, et à droite le bouton Choisir les installations.](../images/werkorder-toestellen-fr.png)

Sur les bons de travail de cet ordre, le technicien coche pour chaque installation ce qu'il a contrôlé, voir
[Bons de travail](work-sheets.md#installations).

### Exécution

Ce bloc figure sur un ordre de travail enregistré. Vous ne le remplissez **pas** — il se base sur les bons
de travail rattachés à cet ordre.

| Tuile | Ce qu'elle montre |
|---|---|
| **Heures prestées** | La somme de toutes les heures de tous les bons |
| **Bons de travail** | Le nombre de bons de travail |
| **Bons avec travaux supplémentaires** | Combien de travaux supplémentaires doivent encore être décidés. N'apparaît que s'il y en a |
| **Travaux supplémentaires approuvés** | Combien de travaux supplémentaires sont approuvés, avec le montant estimé. N'apparaît que s'il y en a |

En dessous figure chaque bon avec sa date, ses heures, sa fin de journée et sa description. Si un bon porte
des travaux supplémentaires, une étiquette en indique l'état, par exemple *Suppl. · Facturé*. Cliquez sur
une ligne pour ouvrir ce bon.

**Ajouter un bon de travail** crée un nouveau bon déjà rattaché à cet ordre de travail.

## Préparation du chantier

La préparation appartient au **projet**, pas à l'ordre de travail : vous cochez les points sur la fiche du
projet, onglet **Préparation** (voir [Projets](projects.md)). Si un projet a deux ordres de travail, ils
partagent cette même préparation.

Le deuxième onglet de l'ordre de travail affiche ces points, avec leur état. S'il manque quelque chose, le cadre
indique **quel** point manque — et pas seulement qu'il manque quelque chose. Le lien en bas vous mène à la
préparation du projet.

Si un nouvel ordre de travail n'a pas encore de projet, vous lisez *Choisissez d'abord un projet : la préparation
fait partie du projet.*

![L'onglet Préparation du chantier de l'ordre de travail WO-2026-003, statut À démarrer : les huit points obligatoires du projet, trois cochés et cinq ouverts, un cadre orange avec les quatre points qui manquent encore pour démarrer, et en bas le lien Vers la préparation du projet. Les points gardent la langue du tenant — ici le néerlandais.](../images/werkorder-werfvoorbereiding-fr.png)

Lorsque tous les points obligatoires du projet sont cochés, l'ordre de travail porte en haut la mention
**Prêt à démarrer** et l'écran indique que le chantier peut démarrer. Si le projet n'a pas encore de
préparation, le chantier n'est pas prêt.

!!! note "Uniquement tant que le chantier doit encore démarrer"
    La mention **Prêt à démarrer** et le message qui l'accompagne n'apparaissent que lorsque le statut est
    **À démarrer** — c'est alors la question que vous vous posez. Dès que le chantier est **En cours** ou
    **Terminé**, les points restent affichés comme référence de ce qui était en ordre avant le démarrage.

Avec la fonction **Prêt avant de démarrer** activée, Nimble demande un motif lorsque vous passez un ordre de travail sur
**En cours** alors que le projet n'est pas prêt. Vous choisissez **Annuler**, ou vous indiquez un motif et choisissez
**Démarrer quand même** : l'ordre de travail passe sur **En cours** et le motif est ajouté en note au projet. Voir
[Démarrer quand même](projects.md#demarrer-quand-meme).

## Supprimer un ordre de travail

Ce n'est possible **que si aucun bon de travail n'y est rattaché**. S'il y en a, Nimble refuse et indique
combien :

> **Attention** — Cet ordre de travail ne peut pas être supprimé : 3 bons de travail y sont encore
> rattachés, avec des heures prestées. Supprimez d'abord ces bons.

Si aucun bon n'y est rattaché, Nimble demande d'abord une confirmation.

La raison de ce refus est qu'un bon de travail porte des heures prestées. Si l'ordre de travail disparaît,
ces heures subsistent sans que personne ne voie encore à quelle mission elles se rapportent — et c'est
là-dessus que reposent le post-calcul et la facturation des travaux supplémentaires.

!!! note "La corbeille compte également"
    Un bon que vous avez supprimé se trouve dans la corbeille et peut en ressortir. Nimble le compte donc :
    sinon, vous pourriez supprimer l'ordre de travail puis restaurer le bon, avec une mission qui n'existe
    plus.

Vous souhaitez retirer un chantier terminé de votre liste quotidienne ? Mettez le statut sur **Terminé**
plutôt que de supprimer l'ordre de travail.

## Voir aussi

- [Projets](projects.md) — le projet dont relève un ordre de travail
- [Bons de travail](work-sheets.md) — les journées de travail sous un ordre de travail
- [Équipes](teams.md) — l'équipe qui exécute le chantier
