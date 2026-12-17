# Statut de production

Le **statut de production** indique où en est le travail dans l'exécution : en préparation, en attente de
matériel, en cours, réceptionné … Vous déterminez vous-même les étapes de votre entreprise et leur nom.

## Ouvrir l'écran

1. Cliquez en bas de la barre latérale sur **Administration**.
2. Cliquez dans le groupe **Projets** sur la tuile **Statuts de production**.

![La liste des statuts de production, avec un carré coloré et son code de couleur par étape, et à droite la colonne Délai (jours), remplie ici pour aucune étape.](../images/productiestatus-lijst-fr.png)

## Où le statut est utilisé

- Sur la **fiche projet**, dans la colonne de droite sous Statut.
- Comme **colonne dans la liste des projets**, où vous pouvez trier et filtrer dessus.
- Comme **colonne sur le tableau des projets**, avec le délai sur la carte si l'étape en a un.

## Ajouter ou modifier une étape

Cliquez sur **Nouvelle valeur**, ou double-cliquez sur une ligne existante. Une fenêtre s'ouvre avec les champs ci-dessous et les boutons **Enregistrer** et **Annuler** ; pour une valeur existante, **Supprimer** figure aussi à droite. **Exporter**, au-dessus de la liste, récupère la liste dans un fichier.

| Champ | Remarque |
|---|---|
| **Ordre** | Détermine la place dans la liste de choix ; le plus petit nombre en haut |
| **Code** | Votre propre clé courte — obligatoire et unique. Pour une nouvelle valeur, Nimble le remplit pendant que vous tapez le nom, voir [Données de base](master-data.md#creer-ou-modifier-une-valeur) |
| **Nom (NL)** et **Nom (FR)** | Le nom dans la langue de base de votre entreprise est obligatoire ; l'autre langue porte la mention *optionnel*. Si elle reste vide, le nom dans la langue de base s'affiche |
| **Couleur** | Facultatif ; choisissez une case de la palette ou cliquez sur **Aucune couleur** en bas de la palette |
| **Délai (jours)** | Combien de jours un projet peut rester dans cette étape. Vide = pas de délai. Voir ci-dessous |

## Le délai d'une étape

Si vous donnez un **Délai (jours)** à une étape, le [tableau des projets](../work/projects.md#le-tableau) affiche sur la carte depuis
combien de temps le projet se trouve dans cette étape, par exemple *6 j sur 10*, et la fiche projet aussi, sous le statut de production :

- **vert** tant que moins de la moitié du délai est écoulée ;
- **orange** à partir de la moitié ;
- **rouge** lorsque le délai est dépassé. Le lendemain matin, le responsable du projet reçoit une tâche *Phase dépassée*, avec la
  priorité Haute. Une seule fois chaque fois que le projet arrive dans cette étape : si vous clôturez la tâche et que le projet reste
  où il est, il n'y en a pas de nouvelle.

Le délai se compte en jours calendrier à partir du jour où le projet est arrivé dans l'étape : à sa création, à l'enregistrement avec
un autre statut de production ou par un glisser-déposer sur le tableau. Si vous enregistrez le projet avec la même étape, le compteur
continue. Si Nimble ne sait pas depuis quand un projet se trouve dans son étape, il n'affiche pas de couleur et ne crée pas de tâche.

Le délai figure aussi comme colonne **Délai (jours)** dans la liste.

!!! tip "Classez les étapes dans l'ordre du travail"
    Utilisez l'ordre du déroulement — préparation, exécution, réception. La liste de choix se lit alors
    comme une progression et non comme une énumération alphabétique.

## La couleur

![La fenêtre de modification de Préparation avec la palette de couleurs, et en dessous le champ Délai (jours) vide avec son explication.](../images/productiestatus-bewerken-fr.png)

La couleur apparaît sous forme de carré coloré devant le statut dans la **liste des projets**. Vous voyez
ainsi d'un coup d'œil où en est chaque projet, sans lire chaque ligne.

Une échelle fonctionne le mieux : une couleur d'alerte pour les étapes qui demandent de l'attention, une
couleur neutre pour le travail en cours, et du vert à mesure qu'un projet se termine.

!!! info "La couleur est facultative"
    Si vous ne choisissez pas de couleur, aucun carré n'apparaît. Le statut lui-même fonctionne
    normalement.

## Et si vous n'utilisez pas cette liste ?

Si vous laissez la liste vide, le **champ Statut de production disparaît** de la fiche projet et de la
liste des projets. Il n'y a rien à désactiver : c'est la liste elle-même qui détermine si le champ est là.

L'inverse est vrai aussi. Si vous ajoutez plus tard une première étape, le champ réapparaît
automatiquement.

## Supprimer une étape

**Supprimer** archive l'étape : elle disparaît de la liste de choix, mais les projets qui la portent déjà
la conservent. Les informations anciennes restent ainsi lisibles. La récupération se fait via la [corbeille](recycle-bin.md).
