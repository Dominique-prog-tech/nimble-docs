# Types de matériel

Les **types de matériel** vous permettent de classer votre [matériel](../work/equipment.md) : échafaudage, échafaudage roulant,
échelle, machine, instrument de mesure, véhicule … Vous choisissez vous-même les types dont vous avez besoin.

!!! info "Une fonction que vous activez"
    La tuile n'apparaît que si la fonction **Matériel** est activée sur la page [Fonctions](features.md). Lorsque vous l'activez,
    Nimble prépare huit types courants : Échafaudage, Échafaudage roulant, Échelle, Outillage électrique, Machine, Instrument de
    mesure, Nacelle et Véhicule. Adaptez-les ou ajoutez-en.

## Ouvrir l'écran

1. Cliquez en bas de la barre latérale sur **Administration**.
2. Cliquez dans le groupe **Projets** sur la tuile **Types de matériel**.

Sur la fiche d'une pièce de matériel, **Gérer les types de matériel** ouvre le même écran. Vous avez besoin du droit de modifier les
collaborateurs.

![La liste Types de matériel avec huit types, chacun avec son ordre, son code et son nom en néerlandais et en français : Échafaudage, Échafaudage roulant, Échelle, Outillage électrique, Machine, Instrument de mesure, Nacelle et Véhicule.](../images/materieel-soorten-fr.png)

## Où le type est utilisé

- Sur la **fiche d'une pièce de matériel**, dans le champ **Type**.
- Comme **colonne** dans la liste [Matériel](../work/equipment.md), où vous triez dessus, et dans le filtre **Tous les types** en haut.

Si vous importez du matériel depuis Excel avec un type qui n'existe pas encore, Nimble le crée. Vérifiez ensuite la liste.

## Ajouter ou modifier un type

Cliquez sur **Nouvelle valeur**, ou double-cliquez sur une ligne existante. Une fenêtre s'ouvre avec les champs ci-dessous et les
boutons **Enregistrer** et **Annuler** ; pour une valeur existante, **Supprimer** figure aussi à droite.

| Champ | Remarque |
|---|---|
| **Ordre** | Détermine la place dans la liste de choix ; le plus petit nombre en haut |
| **Code** | Votre propre clé courte, obligatoire et unique. Pour une nouvelle valeur, Nimble le remplit pendant que vous tapez le nom, voir [Données de base](master-data.md#creer-ou-modifier-une-valeur) |
| **Nom (NL)** et **Nom (FR)** | Le nom dans la langue de base de votre entreprise est obligatoire. Si l'autre langue reste vide, le nom apparaît dans la langue de base |

## Supprimer un type

**Supprimer** archive le type : il disparaît de la liste de choix, mais le matériel qui le porte déjà le garde. Vous pouvez le récupérer via la
[corbeille](recycle-bin.md).

## Voir aussi

- [Matériel](../work/equipment.md)
- [Fonctions](features.md)
