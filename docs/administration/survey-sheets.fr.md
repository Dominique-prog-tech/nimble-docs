# Fiches de relevé

Une **fiche de relevé** détermine quelles mesures et données vous notez sur place, par type de travail. Un couvreur crée par exemple une fiche
*Toit plat* avec la superficie, la rive et les évacuations, un installateur une fiche *Salle de bain* avec le carrelage et les évacuations.

Vous voyez cet écran lorsque **Relevé de mesures** est activé dans [Fonctions](features.md).

## Ouvrir l'écran

1. Cliquez sur **Administration** en bas de la barre latérale.
2. Dans le groupe **Leads**, cliquez sur la tuile **Fiches de relevé**.

Double-cliquez sur une ligne pour ouvrir une fiche, ou cliquez sur **Nouvelle fiche**.

![La liste Fiches de relevé avec une fiche, Salle de bain, pour le type de demande Rénovation salle de bain, avec ses champs à droite.](../images/opmetingsbladen-lijst-fr.png)

## Créer une fiche

| Champ | Ce que vous saisissez |
|---|---|
| **Nom (NL)** et **Nom (FR)** | Le nom dans la langue de base de votre entreprise est obligatoire |
| **Type de demande** | Pour un lead de ce [type](lead-request-types.md), cette fiche est proposée d'office. Laissez vide pour tous les types |
| **Ordre** | La place dans la liste de choix |

### Les champs

Cliquez sur **Ajouter un champ** pour chaque mesure ou donnée. Une fiche a au moins un champ. Avec les flèches, vous placez les champs dans l'ordre
où vous les remplissez sur place.

| Type | À quoi il sert | Ce que vous ajoutez |
|---|---|---|
| **Nombre** | Une mesure ou un nombre. Seul un nombre peut remplir une ligne de devis | L'unité, par exemple *m²*. Si elle est différente en français, remplissez aussi l'unité française |
| **Choix** | Une réponse dans une liste fixe, comme *bon* ou *mauvais* | Les choix, un par ligne |
| **Texte** | Une note libre, comme l'accès au chantier | Rien |

![La fiche de relevé Salle de bain : en haut le nom en néerlandais et en français, le type de demande et l'ordre, en dessous six champs. Carrelage sol, Carrelage mural, Conduite d'eau et Points d'évacuation sont des nombres avec une unité, État des murs est un choix avec trois réponses et Accès est un texte. Sous les champs figure le bouton Ajouter un champ.](../images/opmetingsblad-fiche-fr.png)

!!! note "Le type est fixé après l'enregistrement"
    Vous ne pouvez pas modifier le type d'un champ enregistré. Pour un autre type, ajoutez un nouveau champ et supprimez l'ancien.

Cliquez en bas sur **Enregistrer**.

## Modifier ou supprimer une fiche

Si vous supprimez un champ, les mesures des [relevés](../crm/opmeting.fr.md) existants sont conservées. Un nouveau relevé ne demande plus ce champ.
Un modèle de devis qui utilise ce champ donne la quantité 0 pour cette ligne, jusqu'à ce que vous choisissiez une autre mesure.

Avec **Supprimer**, toute la fiche va dans la [corbeille](recycle-bin.md). Les relevés existants sont conservés.

## Les mesures dans un modèle de devis

Vous choisissez par modèle quelle mesure remplit quelle ligne du devis. Voir
[Lier des mesures à un modèle](../sales/quotes.fr.md#lier-des-mesures-a-un-modele).

## Voir aussi

- [Relevé de mesures](../crm/opmeting.fr.md)
- [Types de demande](lead-request-types.md)
- [Fonctions](features.md)
- [Administration](platform-management.md)
