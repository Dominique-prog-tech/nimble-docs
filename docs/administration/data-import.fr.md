# Importer des données

Avec **Importer des données**, vous transférez en une fois vos relations, personnes de contact, articles et projets vers Nimble,
depuis Excel ou depuis un fichier CSV. C'est pratique lors du passage depuis un autre logiciel, ou quand votre liste de clients ou
d'articles se trouve déjà dans Excel. Vous voyez d'abord ce qui va se passer. Nimble n'enregistre rien avant que vous cliquiez sur
**Importer**, et alors tout en une fois, ou rien. Un import qui s'est mal passé s'annule après coup.

!!! info "Une fonction que vous activez"
    Cet écran n'apparaît que si la fonction **Importer des données** est activée sur la page [Fonctions](features.md), dans le
    groupe **Général**.

## Ouvrir l'écran

1. Cliquez sur **Administration** en bas de la barre latérale.
2. Dans le groupe **Entreprise**, cliquez sur la tuile **Importer des données**.

Vous y arrivez aussi directement depuis les listes :

| Liste | Bouton |
|---|---|
| [Relations](../relations.md) | **Importer** |
| [Personnes de contact](../crm/contactpersonen.md) | **Importer** |
| [Articles](../inventory/articles.md) | dans le menu **Importer** : **Importer une liste d'articles** |
| [Projets](../work/projects.md) | **Importer** |

Ce que vous pouvez importer dépend de vos droits :

- **Relations** et **Personnes de contact** : qui peut modifier les relations.
- **Articles** : qui peut modifier le stock et voir les données financières, car une liste d'articles contient des prix.
- **Projets** : qui peut modifier les projets.

Pour un type que vous ne pouvez pas importer, la page affiche *Vous n'avez pas le droit d'importer : …*

## La page Importer des données

En haut figurent quatre cartes, dans cet ordre : **Relations**, **Personnes de contact**, **Articles** et **Projets**. Respectez
cet ordre : une personne de contact et un projet recherchent leur relation, et un article recherche son fournisseur. Si cette
relation n'existe pas encore, la personne de contact ou le projet est refusé, et pour un article le fournisseur reste vide.

![La page Importer des données avec quatre cartes côte à côte : Relations, Personnes de contact, Articles et Projets, chacune avec une courte explication et les boutons Importer et Modèle. En dessous, la carte Autres écrans d'import avec Importer une liste de prix, Importer des compositions, Importer des installations et Importer du matériel, et en bas la liste Imports précédents, encore vide.](../images/gegevens-inlezen-fr.png)

Sur chaque carte :

- **Importer** ouvre l'écran d'import de ce type.
- **Modèle** donne un fichier Excel vide avec les colonnes que Nimble connaît. Si vous le remplissez, Nimble reconnaît chaque
  colonne d'emblée. Votre propre fichier convient aussi : vous associez alors vous-même les colonnes à l'étape 2.

Sous les cartes figure **Autres écrans d'import**. Pour la liste de prix d'un fournisseur, les compositions, les installations et le
matériel, les écrans propres restent disponibles, et vous les retrouvez ici. Le matériel n'y figure que si la fonction **Matériel**
est activée.

En bas figure **Imports précédents** : chaque import avec la date et l'heure, le type, le fichier, qui l'a fait, et combien de
lignes étaient **Nouveaux**, **Existaient** et **Refusés**. **État** indique si l'import est **Importé**, s'il a été **Annulé le**
une date, ou s'il est **Non terminé : rien n'a été enregistré**. Cliquez sur le nom du fichier pour le télécharger à nouveau, voir
[Le fichier](#le-fichier).

## Importer un fichier

L'écran d'import compte quatre étapes. Tant que vous n'avez pas cliqué sur **Importer**, rien n'est enregistré : vous pouvez
quitter l'écran sans crainte.

### 1. Fichier

Glissez le fichier dans la zone, ou cliquez dessus pour le choisir.

- Un fichier Excel (**.xlsx**) ou **CSV**, de 5 Mo au maximum. Pour Excel, Nimble ne lit que la première feuille.
- La première ligne est l'en-tête. Nimble ignore les lignes vides.
- Un seul type de données par fichier : les relations et leurs personnes de contact s'importent donc en deux fois.

Pour un fichier CSV, Nimble affiche ce qu'il a reconnu, par exemple *clients.csv : CSV, 120 lignes.*, avec le **Séparateur**
(point-virgule, virgule ou tabulation) et le **Jeu de caractères** (UTF-8, ou Windows (Europe occidentale), tel qu'Excel enregistre
un CSV en Belgique). Si des caractères étranges apparaissent à la place de é ou ë, choisissez l'autre jeu de caractères.

### 2. Colonnes

Pour chaque champ, vous choisissez quelle colonne de votre fichier le contient. Nimble propose une colonne d'après l'en-tête, en
néerlandais, en français ou en anglais : *Postcode*, *Code postal* et *Zip* sont reconnus tous les trois. Corrigez si nécessaire.

![Étape 2 Colonnes lors de l'import de relations : pour chaque champ, une liste avec la colonne du fichier. Nom, Type de relation, Numéro TVA, Rue, Numéro, Code postal, Localité, Pays, E-mail, Téléphone et Langue sont reconnus, et les autres champs sont sur aucune. Nom porte un astérisque : ce champ est obligatoire.](../images/gegevens-inlezen-kolommen-fr.png)

- Un champ avec un astérisque est obligatoire.
- Un champ sans colonne reste vide.
- Si la même colonne est associée à deux champs, Nimble le signale.

Nimble retient vos choix par type. La fois suivante, vous lisez en haut *Les choix de la dernière fois (date) ont été appliqués.*
Si Nimble ne retrouve plus une colonne de la dernière fois, il indique laquelle et propose à nouveau une colonne.

Les champs par type (obligatoires en gras) :

| Type | Champs |
|---|---|
| **Relations** | Numéro client, **Nom**, Type de relation (client, fournisseur ou les deux), Numéro TVA, Forme juridique, Rue, Numéro, Code postal, Localité, Pays, E-mail, Téléphone, GSM, Site web, Langue, Délai de paiement, IBAN, BIC, Source, Responsable |
| **Personnes de contact** | **Société**, Prénom, **Nom**, Civilité, Fonction, E-mail, Téléphone, GSM, Langue |
| **Articles** | **Code article**, **Désignation**, Description longue, **Famille**, **Unité**, Type article, Prix de vente, Prix d'achat, Stock, Stock minimum, Stock maximum, Fabricant, Code EAN, Fournisseur, Numéro d'article du fournisseur |
| **Projets** | Numéro de projet, **Nom du projet**, **Client**, Statut, Type de projet, Responsable, Nom du chantier, Adresse du chantier, Code postal du chantier, Localité du chantier, Pays du chantier, Date de début, Date de fin, Description, Budget |

Nimble recherche la **Société** d'une personne de contact, le **Client** d'un projet et le **Fournisseur** d'un article par le
numéro client, le numéro de TVA ou le nom.

### 3. Valeurs

Pour un champ avec une liste de choix, comme le pays, la langue, la famille, l'unité ou le type de projet, Nimble affiche les
différentes valeurs de votre fichier, avec leur nombre d'occurrences. Pour chaque valeur, vous choisissez la valeur dans Nimble.
Nimble propose la valeur du même nom ; s'il n'en trouve pas, il propose **Nouveau** pour une liste que votre entreprise gère
elle-même, et sinon **laisser vide**.

![Étape 3 Valeurs lors de l'import de relations. Pour Type de relation, Client (6) et Fournisseur (2) du fichier en regard de Client et Fournisseur dans Nimble, pour Pays Belgique (7) et Pays-Bas (1) avec Belgique si la cellule est vide, et pour Langue Français (7) et Néerlandais (1). En dessous, les champs sans colonne dans le fichier, Forme juridique, Source et Responsable, sur laisser vide.](../images/gegevens-inlezen-waarden-fr.png)

- **Nouveau : …** crée la valeur dans votre liste de choix. Ce n'est possible que pour les listes que votre entreprise gère
  elle-même, comme les familles, les unités, les sources, les civilités, les fonctions et les types de projet. Nimble ne crée jamais
  un pays, une langue, un statut ou un utilisateur. Le statut de projet **Annulé** n'y figure que si la fonction **Annuler des projets**
  est activée.
- **laisser vide** laisse le champ vide pour ces lignes.
- **Si la cellule est vide** choisit la valeur pour les lignes où cette cellule est vide.

Si un champ avec une liste de choix n'a pas de colonne dans votre fichier, vous choisissez une valeur pour chaque ligne, ou vous le
laissez vide.

Nimble retient aussi ces choix pour la fois suivante.

### 4. Essai

L'essai montre ce qui va se passer, ligne par ligne, sans rien enregistrer :

- en haut, le décompte, par exemple *118 nouveaux · 2 existent déjà · 3 refusés · 1 avec un avertissement* ;
- pour chaque ligne **Nouveau**, **Existe déjà** ou **Refusé**, avec la raison ;
- avec **Ce qui se passe** au-dessus de la liste, vous n'affichez que les lignes nouvelles, existantes ou refusées.

![Étape 4 Essai avec en haut le décompte 6 nouveaux · 1 existe déjà · 1 refusé · 1 avec un avertissement, et le filtre Ce qui se passe. Pour chaque ligne la relation et ce qui se passe : Entreprise Collard SRL est Nouveau, Lambert Construction SRL Existe déjà comme K0001, Bureau d'études Masson est Nouveau avec l'explication que l'adresse e-mail n'est pas valide et que ce champ reste vide, et la ligne 7 est Refusé parce que le nom est vide.](../images/gegevens-inlezen-proefloop-fr.png)

Cliquez en bas sur **Importer dans** suivi du nom de votre entreprise. Nimble demande une confirmation avec l'entreprise et le nombre, puis
enregistre toutes les nouvelles lignes en une fois. Si cela échoue, rien n'est enregistré.

Après l'import, vous voyez ce qui s'est passé : combien d'éléments sont nouveaux, ce qui était déjà présent, quelles valeurs sont
arrivées dans une liste de choix, et quelles lignes ont été importées avec un champ laissé vide.

## Quand un élément existe-t-il déjà ?

| Type | Existe déjà si |
|---|---|
| **Relation** | le même numéro client existe ; sinon le même numéro de TVA ; sinon le même nom avec le même code postal |
| **Personne de contact** | pour la même relation, la même adresse e-mail, ou le même prénom et le même nom |
| **Article** | le même code article |
| **Projet** | le même numéro de projet |

Nimble ne touche pas à ce qui existe déjà : il n'est ni réimporté, ni mis à jour. Ainsi, importer deux fois le même fichier
n'ajoute rien en double, et un fichier corrigé n'importe que ce qui n'était pas entré la fois précédente.

## Refusé ou laissé vide

- **Un champ obligatoire vide ou invalide** : la ligne est refusée.
- **Une valeur invalide dans un champ facultatif**, comme un numéro de TVA, une adresse e-mail, un site web, un IBAN, un BIC, une
  date ou un nombre : Nimble importe la ligne, laisse ce champ vide et affiche un avertissement à la ligne.
- **Un numéro client ou un numéro de projet vide** : Nimble attribue le numéro suivant de la série, comme à l'écran. Un article sans
  code article est refusé.
- **Un numéro déjà utilisé par un enregistrement d'un autre nom** : la ligne est refusée, avec le nom de cet enregistrement. Si le
  numéro se trouve dans la [corbeille](recycle-bin.md), restaurez-le depuis la corbeille.
- **Deux lignes avec la même clé dans le fichier** : la seconde est refusée, avec le numéro de la première ligne.
- **Une relation introuvable** : une personne de contact ou un projet est refusé. Pour un article, le fournisseur reste vide, avec
  un avertissement. Un fournisseur doit avoir **Fournisseur** coché sur sa fiche relation. Si le nom figure bien parmi vos
  relations, mais pas comme fournisseur, le message le dit.
- **Les nombres dans un fichier CSV** : Nimble détermine par colonne si la virgule ou le point est le séparateur décimal. Si ce
  n'est pas possible, par exemple pour *1.250*, ce champ reste vide, avec un avertissement. Écrivez alors le nombre sans séparateur
  de milliers.
- **Les dates** : *31/12/2026*, *31-12-2026* ou *2026-12-31*. Nimble lit une cellule de date Excel telle quelle.

## Articles : fournisseur et stock

- **Fournisseur** : l'article reçoit ce fournisseur comme fournisseur préféré, avec le prix d'achat.
- **Numéro d'article du fournisseur** : le numéro que le fournisseur utilise lui-même. Nimble y reconnaît l'article lorsque vous
  [importez plus tard sa liste de prix](../inventory/articles.md#importer-une-liste-de-prix). Sans fournisseur sur la ligne, Nimble
  n'importe pas ce numéro et affiche un avertissement.
- **Stock** : pour chaque nouvel article, Nimble enregistre le stock du jour en un seul mouvement avec la note *Stock initial
  (importé)*. Pour un article sans stock, comme un service, Nimble n'importe pas le stock et affiche un avertissement.

!!! warning "À partir du stock initial, Nimble tient le stock"
    N'importez le stock que si Nimble tient le stock de votre entreprise à partir de ce moment. Si un autre logiciel enregistre
    encore le stock, laissez la colonne **Stock** vide : deux logiciels qui tiennent le même stock divergent à coup sûr. Un mouvement
    reste toujours en place, même si vous annulez l'import.

## Annuler un import

Si quelque chose s'est mal passé, par exemple parce que les colonnes code postal et localité étaient inversées, cliquez sur
**Annuler l'import** à côté de cet import sous **Imports précédents**. Il vous faut pour cela le même droit que pour importer ce
type.

Nimble montre d'abord ce qui va se passer, et demande une confirmation avec le nom de votre entreprise :

- Ce que l'import a créé va dans la [corbeille](recycle-bin.md). Vous l'y récupérez si nécessaire.
- Ce qui a été utilisé entre-temps reste en place, et Nimble le cite par son nom. Utilisé signifie : un devis, une facture, une
  commande, un projet, une tâche, une pièce jointe, un e-mail ou un mouvement de stock y est lié (sans compter le stock initial de
  l'import lui-même).
- Un mouvement de stock reste toujours en place.

Pour les relations, annulez d'abord les personnes de contact. Une personne de contact ne compte pas comme utilisation : une
relation avec des personnes de contact va donc dans la corbeille, et ses personnes de contact restent en place, liées à une
relation dans la corbeille.

Ensuite, l'import affiche **Annulé le** avec la date, et combien d'éléments sont restés en place.

## Le fichier

Nimble conserve le fichier avec l'import, pour que vous puissiez vérifier après coup ce qui a été importé : cliquez sur le nom du
fichier sous **Imports précédents**. Après 90 jours, Nimble supprime le fichier de lui-même, car il contient des données
personnelles. L'import lui-même reste en place.

## Erreurs fréquentes

!!! warning
    - **Importer des personnes de contact ou des projets avant les relations.** Chaque ligne est alors refusée, car la relation
      n'existe pas encore. Importez d'abord les relations, puis à nouveau le même fichier : ce qui est déjà entré n'est pas ajouté
      en double.
    - **Relations et personnes de contact en un seul import.** Si la société et la personne de contact figurent sur une même ligne,
      importez le fichier deux fois : d'abord comme relations, puis comme personnes de contact, avec le nom de la société ou le
      numéro client comme colonne **Société**.
    - **Importer le stock alors qu'un autre logiciel le tient encore.** Voir [Articles : fournisseur et
      stock](#articles-fournisseur-et-stock).

## Voir aussi

- [Fonctions](features.md)
- [Relations](../relations.md)
- [Personnes de contact](../crm/contactpersonen.md)
- [Articles](../inventory/articles.md)
- [Projets](../work/projects.md)
- [Corbeille](recycle-bin.md)
