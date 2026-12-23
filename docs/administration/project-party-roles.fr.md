# Rôles sur un projet

Un projet réunit souvent plus d'intervenants que le client : un architecte, un bureau d'études, un coordinateur de sécurité, un syndic.
Les **rôles sur un projet** déterminent quels rôles vous donnez à ces parties.

!!! info "Une fonction que vous activez"
    La tuile n'apparaît que si la fonction **Parties d'un projet** est activée sur la page [Fonctions](features.md). Lorsque vous
    l'activez, Nimble prépare six rôles : Maître d'ouvrage, Architecte, Bureau d'études, Coordinateur de sécurité, Entrepreneur général
    et Syndic. Adaptez-les ou ajoutez-en.

## Ouvrir l'écran

1. Cliquez en bas de la barre latérale sur **Administration**.
2. Cliquez dans le groupe **Projets** sur la tuile **Rôles sur un projet**.

Vous avez besoin du droit de gérer les types de projet.

## Où le rôle est utilisé

- Sur la fiche du projet, dans la carte [Parties](../work/projects.md#les-parties-dun-projet) : chaque partie a un seul rôle.
- Sur la fiche d'une relation, dans le bloc [Participe aux projets](../relations.md#bloc-participe-aux-projets) : quel rôle cette relation
  a sur quel projet.

## Ajouter ou modifier un rôle

Cliquez sur **Nouvelle valeur**, ou double-cliquez sur une ligne existante. Une fenêtre s'ouvre avec les champs ci-dessous et les
boutons **Enregistrer** et **Annuler** ; pour une valeur existante, **Supprimer** figure aussi à droite.

| Champ | Remarque |
|---|---|
| **Ordre** | Détermine la place dans la liste ; le plus petit chiffre en haut |
| **Code** | Votre propre clé courte, obligatoire et unique. Pour une nouvelle valeur, Nimble la remplit pendant que vous tapez le nom, voir [Données de base](master-data.md#creer-ou-modifier-une-valeur) |
| **Nom (NL)** et **Nom (FR)** | Le nom dans la langue de base de votre entreprise est obligatoire. Si l'autre langue reste vide, le nom apparaît dans la langue de base |

## Supprimer un rôle

**Supprimer** archive le rôle : une partie qui le porte déjà le garde. Vous pouvez le récupérer via la [corbeille](recycle-bin.md).

## Désactiver la fonction

Si vous désactivez la fonction, la tuile, la carte **Parties** et le bloc sur la fiche de la relation disparaissent. Les parties et les
rôles restent enregistrés : si vous réactivez la fonction, tout réapparaît.

## Voir aussi

- [Projets](../work/projects.md#les-parties-dun-projet)
- [Fonctions](features.md)
