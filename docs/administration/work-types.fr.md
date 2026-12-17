# Types de travail

Les **types de travail** vous permettent de classer le travail par métier : montage, sanitaire, électricité,
carrelage … Chaque type de travail reçoit une couleur. Le type de travail relie le devis, le planning et le bon de
travail : un service compte des heures pour un type de travail, chaque collaborateur a ses spécialités, et le planning
montre par type de travail ce qui a été vendu, planifié et presté.

!!! info "Uniquement avec la fonction Types de travail"
    Cette liste, et tout ce qui concerne le type de travail sur les autres écrans, n'apparaît que si la fonction
    **Types de travail** est activée sur la page [Fonctions](features.md). Si elle est désactivée, la tuile n'apparaît
    pas, et qui ouvre l'adresse de la liste lit *Cette fonction est désactivée.* Désactiver ne supprime rien : en
    réactivant la fonction, vous retrouvez tout tel quel.

## Ouvrir l'écran

1. Cliquez en bas de la barre latérale sur **Administration**.
2. Cliquez dans le groupe **Projets** sur la tuile **Types de travail**.

Vous avez besoin du droit de modifier les collaborateurs.

![La liste Types de travail avec cinq types, chacun avec son ordre, son code, son nom en néerlandais et en français et sa couleur sous forme de carré coloré avec le code de couleur : Montage, Sanitaire (Sanitair), Électricité (Elektriciteit), Mise en service (Inregeling) et Menuiserie (Schrijnwerk).](../images/werksoorten-lijst-fr.png)

## Où le type de travail est utilisé

- Sur la fiche d'un **service**, dans les [articles](../inventory/articles.md) : les champs **Type de travail** et
  **Heures par unité**. Nimble sait ainsi combien d'heures de quel type une ligne de devis vend.
- Sur la **fiche du collaborateur** : **Type de travail principal** et **Peut aussi intervenir en**, voir
  [Collaborateurs](../work/staff.md#types-de-travail).
- Sur le **devis** : le bloc [Heures par type de travail](../sales/quotes.md#heures-par-type-de-travail).
- Dans l'onglet [Planning](../work/projects.md#onglet-planning) d'un projet : par type de travail, les heures prévues,
  planifiées, restantes et prestées.
- Dans le **planning** : un trait de la couleur du type de travail sur chaque carte, une légende qui sert aussi de
  filtre, et les heures restantes sous **À planifier**. Voir
  [Les types de travail dans le planning](../work/planning.md#les-types-de-travail-dans-le-planning).
- Sur le [bon de travail](../work/work-sheets.md) et dans le [relevé des heures](../work/timesheet.md#le-type-de-travail) :
  le type de travail par ligne d'heures.
- Dans la vue [Capacité](../work/planning.md#capacite) du planning, si cette fonction est aussi activée.
- Dans l'app : dans [Aujourd'hui](../app/vandaag.md#le-type-de-travail), sur le bon de travail, au chronomètre et dans
  [Mes heures](../app/taken-en-uren.md#par-type-de-travail).

## Ajouter ou modifier un type de travail

Cliquez sur **Nouvelle valeur**, ou double-cliquez sur une ligne existante. Une fenêtre s'ouvre avec les champs
ci-dessous et les boutons **Enregistrer** et **Annuler** ; pour une valeur existante, **Supprimer** figure aussi à
droite.

| Champ | Remarque |
|---|---|
| **Ordre** | Détermine la place dans la liste de choix ; le plus petit nombre en haut. Les types de travail suivent aussi cet ordre sur le devis et dans la légende du planning |
| **Code** | Votre propre clé courte, obligatoire et unique. Pour une nouvelle valeur, Nimble le remplit pendant que vous tapez le nom, voir [Données de base](master-data.md#creer-ou-modifier-une-valeur) |
| **Nom (NL)** et **Nom (FR)** | Le nom dans la langue de base de votre entreprise est obligatoire. Si l'autre langue reste vide, le nom apparaît dans la langue de base |
| **Couleur** | Choisissez une case de la palette. À côté de la palette figure la couleur choisie avec son code |

Vous retrouvez la couleur sous forme de trait sur les cartes du planning, dans la légende, dans la chronologie d'un
projet, à côté du type de travail sur le devis et dans la vue Capacité, ainsi que dans l'app. Si un type de travail n'a
pas de couleur, le trait dans le planning est gris et une barre de la chronologie prend la couleur de l'équipe.

## Supprimer un type de travail

**Supprimer** archive le type de travail : il disparaît des listes de choix, mais ce qui le porte déjà (un service, un
collaborateur, un bloc de planning, une heure d'un bon de travail) le garde. Vous pouvez le récupérer via la
[corbeille](recycle-bin.md).

## Voir aussi

- [Fonctions](features.md)
- [Collaborateurs](../work/staff.md)
- [Devis](../sales/quotes.md)
- [Planning](../work/planning.md)
- [Relevé des heures](../work/timesheet.md)
