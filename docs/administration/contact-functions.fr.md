# Fonctions de contact

Les **fonctions de contact** sont les titres de fonction que vous pouvez attribuer à une personne de contact : gérant, chef de chantier, comptable, architecte … Cette liste alimente le champ **Fonction** sur la fiche de contact.

!!! note "Fonction n'est pas rôle"
    La **fonction** est ce que la personne *est* et figure sur la personne elle-même. Le **rôle** est ce qu'elle fait dans une entreprise précise et figure sur le lien entre la personne et l'entreprise. Un même comptable peut être « comptable » chez un client et « contact facturation » chez un autre. Voir [Personnes de contact](../crm/contactpersonen.fr.md).

## Ouvrir l'écran

1. Cliquez sur **Administration** en bas de la barre latérale.
2. Dans le groupe **Relations**, cliquez sur la tuile **Fonctions de contact**.

## La liste

| Colonne | Signification |
|---|---|
| **Ordre** | Détermine l'ordre dans les listes de choix (petit = en haut) |
| **Code** | Code court et unique. Pour une nouvelle valeur, Nimble le remplit pendant que vous tapez le nom, voir [Données de base](master-data.md#creer-ou-modifier-une-valeur) |
| **Nom (NL)** | Nom néerlandais |
| **Nom (FR)** | Nom français |

![La liste des fonctions de contact, avec code, nom dans les deux langues et ordre.](../images/contactfuncties-lijst-fr.png)

Double-cliquez sur une ligne pour la modifier, ou cliquez sur **Nouvelle valeur**. **Exporter** récupère la liste dans un fichier.

## Créer ou modifier une fonction

Une fenêtre **Nouvelle valeur** ou **Modifier** s'ouvre.

1. L'**Ordre** est proposé automatiquement (le plus élevé + 10) ; ajustez-le pour déplacer la valeur.
2. Le **Code** est obligatoire et unique. Pour une nouvelle valeur, Nimble le remplit pendant que vous tapez le nom (étape 3) : en
   majuscules, sans accents et avec un tiret bas entre les mots, par exemple `AUTRE_FOURNISSEUR`. Si ce code est déjà pris, même par une
   valeur dans la [corbeille](recycle-bin.md), `_2` s'y ajoute. Vous pouvez modifier le code ; il ne suit alors plus le nom, jusqu'à ce
   que vous vidiez le champ. Si vous tapez un code qui existe déjà, la valeur à laquelle il appartient s'affiche aussitôt sous le champ.
3. Remplissez le nom dans la **langue de base de votre entreprise** — obligatoire. L'autre langue porte la mention **optionnel**.
4. Cliquez sur **Enregistrer**, ou sur **Annuler** pour fermer la fenêtre sans enregistrer.

Pour une valeur existante, le code ne change pas quand vous modifiez le nom : d'autres données peuvent y faire référence.

!!! tip "Pas de 10"
    L'ordre progresse par défaut de 10 en 10 (10, 20, 30 …). Vous pouvez ainsi insérer facilement une valeur plus tard sans tout renuméroter.

## Supprimer

Ouvrez la fonction et cliquez à droite dans la fenêtre sur **Supprimer**. Après confirmation, la fonction va dans la [corbeille](recycle-bin.md) ; les personnes de contact existantes conservent leur fonction. Vous pouvez la récupérer via la corbeille.

## Erreurs fréquentes

!!! warning
    - **Nom français oublié** — les utilisateurs francophones voient alors le nom dans la langue de base.
    - **Créer une fonction par client** — cela n'a pas sa place ici mais dans le champ **Rôle** sur le lien avec cette entreprise. Cette liste reste ainsi courte et utilisable.
    - **Supprimer une fonction encore utilisée** — les personnes de contact existantes conservent leur fonction, mais les nouvelles ne peuvent plus la choisir.

## Voir aussi

- [Administration](platform-management.md)
- [Personnes de contact](../crm/contactpersonen.fr.md) — où ces fonctions sont utilisées
- [Données de base](master-data.md) — les autres listes triables
