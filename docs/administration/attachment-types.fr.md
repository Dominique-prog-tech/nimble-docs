# Types de pièces jointes

Les **types de pièces jointes** vous permettent de donner un type aux pièces jointes et aux photos : situation existante, détail,
risque, prise de mesures, plan, réception … Sur un projet avec cent photos, vous retrouvez ainsi vite les photos de la situation
existante. Vous choisissez vous-même les types dont vous avez besoin.

!!! info "Une fonction que vous activez"
    La tuile n'apparaît que si la fonction **Type de pièce jointe** est activée sur la page [Fonctions](features.md). Lorsque vous
    l'activez, Nimble prépare six types : Situation existante, Détail, Risque, Prise de mesures, Plan et Réception. Adaptez-les ou
    ajoutez-en.

## Ouvrir l'écran

1. Cliquez en bas de la barre latérale sur **Administration**.
2. Cliquez dans le groupe **Projets** sur la tuile **Types de pièces jointes**.

Vous avez besoin du droit de gérer les types de projet.

## Où le type est utilisé

Sur chaque onglet **Pièces jointes**, et dans les documents d'un projet :

- Au **chargement**, vous choisissez le type des fichiers que vous ajoutez.
- Sur une pièce jointe existante, vous **modifiez** le type, en même temps que la description.
- Dans la liste, vous voyez le type de chaque pièce jointe dans la colonne **Type**. Dans les documents d'un projet, cette colonne
  s'appelle **Portail · Type** : la case du portail et le type y figurent ensemble.
- En haut de la liste, vous **filtrez** sur un type.

Sous les types de votre entreprise figure le groupe **Par Nimble** : les marques que Nimble pose lui-même, comme une copie envoyée ou
un devis signé. Vous ne les choisissez normalement pas vous-même, mais elles restent ainsi conservées lorsque vous modifiez la
description d'une telle pièce jointe.

Dans l'application mobile, vous ne choisissez pas (encore) de type : une photo de l'application en reçoit un lorsque quelqu'un le
choisit au bureau.

## Ajouter ou modifier un type

Cliquez sur **Nouvelle valeur**, ou double-cliquez sur une ligne existante. Une fenêtre s'ouvre avec les champs ci-dessous et les
boutons **Enregistrer** et **Annuler** ; pour une valeur existante, **Supprimer** figure aussi à droite.

| Champ | Remarque |
|---|---|
| **Ordre** | Détermine la place dans la liste ; le plus petit chiffre en haut |
| **Code** | Votre propre clé courte, obligatoire et unique. Dès que le type existe, le code est figé : les pièces jointes s'y réfèrent. Le nom, vous l'adaptez librement. Pour une nouvelle valeur, Nimble le remplit pendant que vous tapez le nom, voir [Données de base](master-data.md#creer-ou-modifier-une-valeur) |
| **Nom (NL)** et **Nom (FR)** | Le nom dans la langue de base de votre entreprise est obligatoire. Si l'autre langue reste vide, le nom apparaît dans la langue de base |

## Supprimer un type

**Supprimer** archive le type : une pièce jointe qui le porte déjà le garde, même si vous modifiez ensuite sa description. Au
chargement et à la modification, le type figure alors en bas, dans le groupe **Archivé**. Vous pouvez le récupérer via la
[corbeille](recycle-bin.md).

## Désactiver la fonction

Si vous désactivez la fonction, la tuile, le choix au chargement et le filtre disparaissent. Le type reste conservé sur chaque pièce
jointe : si vous réactivez la fonction, tout réapparaît.

## Voir aussi

- [Fonctions](features.md)
