# Motifs de perte

Les **motifs de perte** indiquent pourquoi un [lead](../crm/leads.md) a été perdu ou un [devis](../sales/quotes.md) refusé : trop
cher, un autre fournisseur, le projet ne se fait pas … Comme il s'agit d'une liste de choix, vous pouvez ensuite compter les motifs
au lieu de lire des phrases libres. Vous gérez la liste vous-même.

## Ouvrir l'écran

1. Cliquez en bas de la barre latérale sur **Administration**.
2. Dans le groupe **Leads**, cliquez sur la tuile **Motifs de perte**.

Vous avez besoin du même droit que pour les sources de leads.

Chaque entreprise commence avec sept motifs : *Trop cher*, *Autre fournisseur choisi*, *Le projet ne se fait pas*, *Hors de notre
région*, *Budget insuffisant*, *Injoignable* et *Purement informatif*.

## Où le motif est utilisé

- Sur un **lead** que vous mettez dans une phase de type **Perdu**, sur la fiche ou en glissant la carte sur le tableau. Le motif
  est alors **obligatoire** ; le champ **Précision sur la perte** à côté est libre.
- Au **refus d'un devis**, dans le champ **Motif**. Il n'y est pas obligatoire.

!!! note
    Si votre entreprise n'a plus aucun motif actif, un lead perdu demande une précision au lieu d'un motif.

## Ajouter ou modifier un motif

Cliquez sur **Nouvelle valeur**, ou double-cliquez sur une ligne existante. Une fenêtre s'ouvre avec les champs ci-dessous et les
boutons **Enregistrer** et **Annuler** ; pour une valeur existante, **Supprimer** se trouve aussi à droite.

| Champ | Remarque |
|---|---|
| **Ordre** | Détermine la place dans la liste ; le plus petit nombre en haut |
| **Code** | Votre propre clé courte, obligatoire et unique. Pour une nouvelle valeur, Nimble le remplit pendant que vous tapez le nom, voir [Données de base](master-data.md#creer-ou-modifier-une-valeur) |
| **Nom (NL)** et **Nom (FR)** | Le nom dans la langue de base de votre entreprise est obligatoire. Si l'autre langue reste vide, le nom apparaît dans la langue de base |

## Supprimer un motif

**Supprimer** archive le motif : il disparaît de la liste, mais les leads et devis qui le portent déjà le gardent. Vous le
récupérez via la [corbeille](recycle-bin.md).

## Voir aussi

- [Leads](../crm/leads.md)
- [Devis](../sales/quotes.md)
- [Sources de leads](lead-sources.md)
