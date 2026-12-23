# Données de base (listes de choix)

Sous **Administration**, vous gérez aussi les listes de choix triables qui apparaissent partout dans Nimble dans les listes déroulantes. Cette page en donne un aperçu ; chaque liste a aussi sa propre page.

| Liste | Groupe | Utilisée pour |
|---|---|---|
| [Statuts de production](production-statuses.md) | Projets | L'avancement du travail d'un projet |
| [Phases commerciales](pipeline-statuses.md) | Projets | L'avancement de la vente d'un projet |
| [Types de projet](project-types.md) | Projets | Classification des projets (rénovation, neuf …) |
| [Types d'installation](installation-types.md) | Projets | Le type d'une installation, avec ses points de contrôle fixes |
| [Types d'absence](absence-types.md) | Projets | Le type d'une absence (congé, maladie …) |
| [Types de dépenses](expense-types.md) | Projets | Le type d'une dépense |
| [Types de travail](work-types.md) | Projets | Les métiers, pour les services et les spécialités de vos collaborateurs |
| [Types de matériel](equipment-types.md) | Projets | Classification du registre de votre matériel |
| [Types de pièces jointes](attachment-types.md) | Projets | Le type d'une pièce jointe ou d'une photo, pour filtrer dessus |
| [Rôles sur un projet](project-party-roles.md) | Projets | Le rôle d'une partie sur un projet (architecte, bureau d'études …) |
| [Causes d'un écart de marge](margin-causes.md) | Projets | Pourquoi un projet a coûté plus ou moins que l'estimation |
| [Catégories client](account-categories.md) | Relations | Classification des clients (particulier, architecte …) |
| [Fonctions de contact](contact-functions.md) | Relations | Titres de fonction sur les personnes de contact |
| [Formules d'appel](contact-salutations.md) | Relations | Formules d'appel sur les personnes de contact |
| [Sources de leads](lead-sources.md) | Leads | L'origine d'un lead |
| [Motifs de perte](loss-reasons.md) | Leads | Pourquoi un lead a été perdu ou un devis refusé |
| [Types de rendez-vous](appointment-types.md) | Leads | Le type d'un rendez-vous, visible dans l'agenda |

Toutes ces listes fonctionnent de la même manière. Certaines ont une colonne en plus ; elles sont indiquées plus bas, sous [La liste](#la-liste).

Cinq listes appartiennent à une fonction et n'apparaissent que si cette fonction est activée sur la page [Fonctions](features.md) :
**Types de travail** (fonction Types de travail), **Types de matériel** (fonction Matériel), **Types de pièces jointes** (fonction
Type de pièce jointe), **Rôles sur un projet** (fonction Parties d'un projet) et **Types de rendez-vous** (fonction Type de rendez-vous).

## Ouvrir l'écran

1. Cliquez sur **Administration** en bas de la barre latérale.
2. Dans le groupe **Projets**, **Relations** ou **Leads**, cliquez sur la tuile souhaitée.

![La liste triable Statut de production, avec l'ordre par ligne, un carré de couleur avec son code et à droite la colonne Délai (jours), vide ici.](../images/productiestatus-lijst-fr.png)

## La liste

| Colonne | Signification |
|---|---|
| **Ordre** | Détermine l'ordre dans les listes de choix (petit = en haut) |
| **Code** | Code court et unique. Pour une nouvelle valeur, Nimble le remplit pendant que vous tapez le nom, voir [plus bas](#creer-ou-modifier-une-valeur) |
| **Nom (NL)** | Nom néerlandais |
| **Nom (FR)** | Nom français |
| **Couleur** | Pour les statuts de production et les types de travail : un carré coloré avec son code, p. ex. `#28AB45` |
| **Délai (jours)** | Uniquement pour les statuts de production : combien de jours un projet peut rester à cette étape. Voir [Le délai d'une étape](production-statuses.md#le-delai-dune-etape) |
| **Points de contrôle** | Uniquement pour les types d'installation : combien de points de contrôle fixes le type compte. Voir [Points de contrôle](installation-types.md#points-de-controle) |

Double-cliquez sur une ligne pour la modifier, ou cliquez sur **Nouvelle valeur**. **Exporter** récupère la liste dans un fichier.

## Créer ou modifier une valeur

Une fenêtre **Nouvelle valeur** ou **Modifier** s'ouvre.

1. L'**Ordre** est proposé automatiquement (le plus élevé + 10) ; adaptez-le pour déplacer la valeur.
2. Le **Code** est obligatoire et unique. Pour une nouvelle valeur, Nimble le remplit pendant que vous tapez le nom (étape 3) : en
   majuscules, sans accents et avec un tiret bas entre les mots, par exemple `AUTRE_FOURNISSEUR`. Si ce code est déjà pris, même par une
   valeur dans la [corbeille](recycle-bin.md), `_2` s'y ajoute. Vous pouvez modifier le code ; il ne suit alors plus le nom, jusqu'à ce
   que vous vidiez le champ. Si vous tapez un code qui existe déjà, la valeur à laquelle il appartient s'affiche aussitôt sous le champ.
3. Remplissez le nom dans la **langue de base de votre entreprise** — obligatoire. L'autre langue porte la mention **optionnel**, par exemple **Nom (FR, optionnel)**.
4. Pour les statuts de production et les types de travail : choisissez une **Couleur** dans la palette, ou **Aucune couleur**. Pour les statuts de production, indiquez au besoin un **Délai (jours)** ; pour les types d'installation, les **Points de contrôle**, un point par ligne.
5. Cliquez sur **Enregistrer**, ou sur **Annuler** pour fermer la fenêtre sans enregistrer.

Pour une valeur existante, le code ne change pas quand vous modifiez le nom : d'autres données peuvent y faire référence.

S'il manque quelque chose, un message en haut de la fenêtre indique quels champs sont encore vides.

!!! tip "Pas de 10"
    L'ordre avance par défaut de 10 (10, 20, 30 …). Vous pouvez ainsi insérer facilement une valeur plus tard sans tout renuméroter.

## Supprimer

Ouvrez la valeur et cliquez à droite dans la fenêtre sur **Supprimer**. Après confirmation, la valeur va dans la [corbeille](recycle-bin.md) ; les enregistrements existants qui l'utilisent sont conservés. Vous pouvez la récupérer via la corbeille.

## Erreurs fréquentes

!!! warning
    - **Nom dans l'autre langue oublié** — les utilisateurs de cette langue voient alors le nom dans la langue de base.
    - **Supprimer des valeurs encore utilisées** — les enregistrements gardent leur valeur, mais les nouveaux ne peuvent plus la choisir.

## Voir aussi

- [Administration](platform-management.md)
- [Types de demande](lead-request-types.md) et [Phases de lead](lead-status.md) — listes de choix pour les leads, avec leur propre écran
- [Codes TVA](vat-codes.md), [Statut de devis](quote-status.md) et [Statut de facture](invoice-status.md) — listes de choix pour les ventes
