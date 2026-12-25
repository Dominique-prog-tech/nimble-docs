# Articles

L'écran **Articles** contient tout ce que vous livrez ou posez : la description, les prix et la famille à
laquelle l'article appartient. C'est la liste à partir de laquelle vous composez vos devis et vos commandes.

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **Stock → Articles**.

## La liste

| Colonne | Ce que c'est |
|---|---|
| **Numéro** | Votre propre numéro d'article |
| **Nom** | Dénomination courte |
| **Famille** | Le groupe auquel l'article appartient |
| **Type** | Matériel, service ou article de devis — voir [Le type d'un article](#le-type-dun-article) |
| **Fournisseur préféré** | Chez qui vous achetez habituellement l'article : le fournisseur coché **Préféré** dans l'onglet [Fournisseurs](#fournisseurs-dun-article). Vide si l'article n'a pas de fournisseur |
| **Unité** | Pièce, mètre, heure … |
| **Stock** | Le stock actuel — voir la remarque ci-dessous. Vide pour un service et pour un article de devis |
| **Prix d'achat** | Le prix de revient par unité : le prix du fournisseur préféré, ou ce que vous avez saisi vous-même si l'article n'a pas de fournisseur. Visible seulement si vous pouvez voir les marges et les prix de revient |
| **Prix de vente** | Prix par unité. Vide si aucun prix n'est renseigné |
| **Actif** | Une coche pour les articles que vous utilisez encore |
| **Créé le** | Le jour où l'article a été créé |

![La liste des articles avec les colonnes Numéro, Nom, Famille, Type, Fournisseur préféré, Unité, Stock, Prix d'achat, Prix de vente, Actif, Créé le, Type de travail et Libre, et en haut les listes de choix Toutes les familles, Tous les types, Tous les types de travail et Tous les fournisseurs et le bouton Importer. En haut figurent les services : leur colonne Stock est vide.](../images/artikelen-lijst-fr.png)

Les listes de choix **Toutes les familles** et **Tous les types** en haut limitent la liste aux articles
d'une seule famille ou d'un seul type. **Tous les fournisseurs** affiche chaque article qu'un fournisseur livre,
même si un autre fournisseur en est le préféré. Vous pouvez aussi rechercher, trier, filtrer et exporter comme dans
les autres listes ; la recherche trouve aussi le nom du fournisseur préféré. Double-cliquez une ligne
pour ouvrir l'article.

Deux colonnes n'apparaissent que si une fonction est activée sur la page [Fonctions](../administration/features.md) :

- **Type de travail**, à côté de **Type**, avec la fonction **Types de travail** activée : le type de travail d'un service.
  Avec la liste de choix **Tous les types de travail**, vous n'affichez que les services d'un seul type de travail. Voir
  [Type de travail et heures par unité](#type-de-travail-et-heures-par-unite).
- **Libre**, à côté de **Stock**, avec la fonction **Réservation de stock** activée : le stock moins ce qui est mis de côté
  pour des projets en cours. Sous zéro, le nombre s'affiche en rouge : le stock ne couvre pas les réservations. Voir
  [Réservé et libre](#reserve-et-libre).

Sous le bouton **Importer** figurent **Importer une liste d'articles**, **Importer une liste de prix**, **Importer des
compositions** et **Vérifier les types**. Vous n'y voyez que ce que vous pouvez faire. **Importer une liste d'articles** importe vos
propres articles, avec leur stock, et n'apparaît que si la fonction [Importer des données](../administration/data-import.md) est
activée.

## Créer ou modifier un article

Cliquez sur **Nouvel article**, ou double-cliquez une ligne existante.

![La fiche de l'article SAN-1001 sur l'onglet Général, à côté de Fournisseurs (2) et Prix, avec les cartes Général (dont Fabricant et Code EAN) et Prix et stock. Le prix d'achat est verrouillé et indique qu'il suit le fournisseur préféré, avec en dessous Marge 77,00 € (40,7 %) sur le prix de vente.](../images/artikel-fiche-fr.png)

À gauche figurent les onglets propres de la fiche : **Général**, et à côté **Fournisseurs** pour le matériel et
pour un service, ou **Composition** pour un article de devis, et **Prix** sur un article enregistré (voir [Planifier des prix](#planifier-des-prix)). L'onglet **Général** contient trois cartes.

**Général**

| Champ | Remarque |
|---|---|
| **Numéro** | Obligatoire et unique — voir ci-dessous |
| **Nom** | Obligatoire |
| **Famille** | Obligatoire — gérée via [Familles d'articles](../administration/article-families.md) |
| **Type** | Matériel, service ou article de devis — voir [Le type d'un article](#le-type-dun-article) |
| **Unité** | Obligatoire — gérée via [Unités](../administration/units.md) |
| **Fabricant** | La marque ou le fabricant de l'article |
| **Code EAN** | Le code-barres de l'article |
| **Actif** | Décochez pour les articles que vous n'utilisez plus ; ils restent visibles sur les anciens documents |

**Prix et stock**

| Champ | Remarque |
|---|---|
| **Prix de vente** | Ce que paie le client. Le lien **Prix dégressifs** en dessous vous permet d'enregistrer un prix plus bas à partir d'une certaine quantité : voir [Prix de vente dégressifs](#prix-de-vente-degressifs) |
| **Prix d'achat** | Le prix de revient de l'article : c'est avec lui que calculent le pré- et le post-calcul d'un projet et la marge du tableau de bord. Si l'article a des fournisseurs, c'est le prix du **fournisseur préféré** et vous le modifiez dans l'onglet **Fournisseurs** — le champ indique alors de quel fournisseur il s'agit. Sans fournisseur, vous le saisissez vous-même ici. En dessous figure la marge, par exemple *Marge 610,00 € (55,7 %) sur le prix de vente* : le prix de vente moins le prix de revient, en euros et en part du prix de vente |
| **Stock minimum** | En dessous de cette quantité, l'article apparaît dans l'[état du stock](stock-level.md) comme à recommander. Laissez vide pour ne pas suivre l'article — vide n'est pas zéro |
| **Stock cible** | Niveau jusqu'auquel réapprovisionner. Laissez vide pour compléter jusqu'au minimum |

**Description** — texte plus long, par exemple pour un devis.

Cliquez sur **Enregistrer**. S'il manque un champ obligatoire, le message en haut le cite par son nom. Après
l'enregistrement, vous restez sur la fiche.

!!! info "La famille et l'unité sont obligatoires"
    Un article sans famille est introuvable dans toute liste, et sans unité personne ne sait si « 10 »
    signifie dix pièces ou dix mètres. D'où l'obligation des deux. Si la famille ou l'unité dont vous avez
    besoin n'existe pas, créez-la d'abord via l'administration.

!!! info "Le numéro est unique"
    Deux articles avec le même numéro, c'est impossible : Nimble refuse d'enregistrer et en donne la raison.
    Cela vaut aussi pour le numéro d'un article qui se trouve dans la corbeille.

À droite de la fiche figurent **Stock** et **Journal**, avec les onglets **Tâches**, **Notes**, **Pièces jointes** et
**Historique** : les mêmes que dans le journal à côté de la liste.

## Planifier des prix

Sur un article enregistré figure à gauche l'onglet **Prix**. Vous y enregistrez un nouveau prix qui ne vaut que plus tard,
par exemple lorsqu'un fournisseur augmente ses prix au 1er janvier.

1. Sous **Prix**, choisissez le **Prix de vente** ou le **Prix d'achat**.
2. Remplissez le **Nouveau prix** et choisissez **Valable à partir du** : au plus tôt demain.
3. Cliquez sur **Planifier**.

Ce jour-là, le tour du matin place le prix sur l'article. Si l'article a un fournisseur préféré, un prix d'achat planifié
va chez ce fournisseur. Les articles de devis dont l'article est un composant recalculent avec lui leur prix de revient.
Les devis et les commandes qui existent déjà gardent leur prix.

Un prix pour aujourd'hui, vous le modifiez simplement dans l'onglet **Général**. Si vous planifiez le même jour deux fois un
prix du même type, c'est le dernier qui vaut.

Le tableau **Prix planifiés** indique pour chaque prix l'**État** :

| État | Signification |
|---|---|
| **Planifié** | Le prix attend son jour. Avec **Supprimer**, vous le retirez |
| **Appliqué le …** | Le tour du matin a placé le prix sur l'article |
| **Remplacé par un prix ultérieur** | Un prix plus récent attendait pour le même matin |
| **Non appliqué : …** | Le tour n'a pas pu placer le prix ; la raison figure à côté |

En dessous figure l'**Historique des prix** : chaque modification du prix de vente ou du prix d'achat, avec quand, de quel
prix vers quel prix et par qui. Ce qui a changé via une liste de prix d'un fournisseur, une composition ou un prix planifié
y figure aussi. Un prix planifié y figure comme *automatique*.

!!! info "Le prix d'achat demande le droit sur les marges"
    Planifier le prix d'achat et le voir dans l'historique n'est possible qu'avec le droit *Voir les marges et prix de
    revient*. Un article de devis avec une composition n'a pas de prix d'achat planifié : son prix de revient découle de
    ses composants.

## Prix de vente dégressifs

Si vous vendez un article moins cher à partir d'une certaine quantité, vous l'enregistrez dans ses **prix de vente
dégressifs**. Sous le **Prix de vente** de la carte **Prix et stock** figure le lien **Prix dégressifs** ; pour un service ou
un article de devis, la carte s'appelle **Prix**. Cliquez sur le lien pour ouvrir les paliers. À l'ouverture de la fiche, ils
sont repliés. S'il y a déjà des paliers, leur nombre figure sur le lien : **Prix dégressifs (2)**.

![La carte Prix et stock de l'article DIV-8001 Petit matériel de montage avec un prix de vente de 0,95 € et le lien Prix dégressifs (2) ouvert en dessous : à partir de 10 à 0,80 € et à partir de 50 à 0,70 €, chacun avec Supprimer la ligne, et en dessous le bouton Ajouter un palier.](../images/artikel-verkoopstaffel-fr.png)

| Champ | Ce que c'est |
|---|---|
| **À partir de** | La quantité à partir de laquelle le prix s'applique, dans l'unité de l'article. L'unité figure entre parenthèses dans l'en-tête |
| **Prix par unité** | Le prix de vente par unité à partir de cette quantité, HTVA |

**Ajouter un palier** ajoute une ligne ; **Supprimer la ligne** la retire. Les paliers sont enregistrés lorsque vous
enregistrez la fiche. Sans palier, vous lisez *Pas de prix dégressifs : toujours le prix ci-dessus.*

Voici comment Nimble utilise les prix de vente dégressifs :

- Une nouvelle ligne de devis ou de facture avec cet article reçoit le prix du palier le plus élevé atteint par la quantité.
  Pour DIV-8001, une quantité de 30 reçoit le prix de 0,80 €, une quantité de 60 le prix de 0,70 €.
- En dessous du premier palier, le **Prix de vente** s'applique.
- Si un [accord de prix](../sales/price-agreements.md) s'applique au client pour cet article, il prime.
- Sur une ligne de devis, le prix suit les paliers quand vous modifiez la quantité, jusqu'à ce que vous tapiez vous-même le
  prix. Une telle ligne porte la mention **Prix dégressif** : voir [Devis](../sales/quotes.md#un-prix-degressif).
- **Créer une facture** sur un [bon de livraison](delivery-notes.md#creer-une-facture) utilise aussi les paliers.
- Une ligne issue d'un [modèle de devis](../sales/quotes.md#utiliser-un-modele) reçoit aussi le prix du palier de sa quantité.
- Si vous modifiez les paliers, les lignes qui figurent déjà sur un devis ou une facture restent telles quelles.

!!! info "Ce dont un palier a besoin"
    Chaque palier a une quantité supérieure à 0 et un prix, un prix n'est jamais négatif, et une quantité ne figure qu'une
    seule fois dans les paliers. Si quelque chose ne va pas, le message en haut le signale lorsque vous enregistrez.

## La photo d'un article

Sur la fiche d'un article enregistré figure le bloc **Photo**. Choisissez-y une image parmi les pièces jointes de l'article ; Nimble
enregistre le choix tout de suite. Avec **Pas de photo**, vous la retirez.

- Une nouvelle image s'ajoute via **Journal** › **Pièces jointes** de l'article. Vous la choisissez ensuite ici.
- La photo figure sur un devis qui a coché **Photos des articles sur le devis**, à chaque ligne avec cet article. Voir
  [Imprimer le devis](../sales/quotes.md#imprimer-le-devis).
- Une image de plus de 2 Mo ne figure pas sur le devis : un PDF avec de grandes photos s'envoie mal.

## Une fiche technique pour un article

Une fiche technique est le PDF du fabricant. Avec la fonction **Fiches techniques avec le devis** activée, vous la joignez à votre
devis. Un administrateur active la fonction sous [Fonctions](../administration/features.md).

1. Ouvrez l'article et allez à **Journal** › **Pièces jointes**.
2. Ajoutez le PDF avec **+ Pièce jointe**, s'il n'y figure pas encore.
3. Cochez la case dans la colonne **Fiche technique**. Nimble l'enregistre tout de suite.

![L'onglet Pièces jointes d'un article avec un PDF coché comme fiche technique, et à côté le lien Aussi pour 1 autre article.](../images/artikel-technische-fiche-fr.png)

Une photo ou un fichier Word n'a pas de case : seul un PDF peut être une fiche technique. Un article peut en avoir plusieurs.

### Une fiche pour plusieurs articles

Si la même fiche vaut pour toute une gamme, vous ne l'ajoutez qu'une seule fois. Cliquez à côté de la case sur **Vaut aussi
pour…**, choisissez les **Autres articles** et cliquez sur **Enregistrer**. Chez ces articles, la fiche figure en haut de l'onglet
Pièces jointes, avec l'article auquel le fichier appartient.

Si vous décochez une fiche qui vaut aussi pour d'autres articles, Nimble demande d'abord confirmation : ces articles la perdent
également.

### Remplacer une fiche

Si le fabricant publie une nouvelle fiche, ajoutez-la à l'article où se trouve l'ancienne et cochez-la. Cliquez sur **Vaut aussi
pour…** et choisissez l'ancienne sous **Remplace une fiche antérieure**. La nouvelle reprend tous ses articles. L'ancien fichier
reste comme simple pièce jointe.

Pour savoir comment les fiches parviennent à votre client, voir [Envoyer le devis par
e-mail](../sales/quotes.md#joindre-des-fiches-techniques).

## Le type d'un article

Chaque article a un **Type**. Il détermine où vous pouvez utiliser l'article.

| Type | Ce que c'est |
|---|---|
| **Matériel** | Ce que vous achetez, tenez en stock et consommez sur chantier. Un nouvel article est du matériel |
| **Service** | Ce qui est exécuté : une heure de travail, un déplacement, un entretien, un conteneur. Un service n'a pas de stock ; il peut être commandé, par exemple chez un sous-traitant |
| **Article de devis** | Ce que le client achète : une ligne du devis, comme *WC suspendu posé* (un WC suspendu, posé). Il n'a pas de stock et ne se commande pas. Ce qu'il contient, vous le définissez dans sa [composition](#la-composition-dun-article-de-devis) |

| Où | Matériel | Service | Article de devis |
|---|---|---|---|
| Une ligne d'un [devis](../sales/quotes.md) ou d'une [facture](../sales/invoices.md) | oui | oui | oui |
| Une ligne d'une [commande](../purchasing/purchase-orders.md) | oui | oui | non |
| Le matériel consommé sur un [bon de travail](../work/work-sheets.md) | oui | non | non |
| Le stock et l'[état du stock](stock-level.md) | oui | non | non |
| Les articles d'un [projet](../work/projects.md#articles-du-projet) | oui | oui | non |
| Un composant d'une [composition](#la-composition-dun-article-de-devis) | oui | oui | non |

Là où un type n'est pas possible, il ne figure pas dans la liste de choix. Dans la fenêtre de recherche,
**Service** ou **Article de devis** figure après l'article ; pour le matériel, rien.

### La fiche d'un service

![La fiche du service DIE-9001, Heure de travail installateur : dans la carte Général, le Type est Service avec l'explication en dessous, et la carte Prix contient le Prix de vente et le Prix d'achat, avec sous le prix d'achat la marge sur le prix de vente. À gauche, les onglets Général, Fournisseurs et Prix.](../images/artikel-dienst-fr.png)

La fiche d'un service n'affiche ni **Stock minimum** ni **Stock cible** : un service n'a pas de stock. La carte
des prix s'appelle **Prix**, et l'onglet **Stock** indique qu'un service n'a pas de stock. L'onglet
**Fournisseurs** reste : si vous commandez un service chez un sous-traitant ou un loueur, vous l'y indiquez,
comme pour le matériel.

#### Type de travail et heures par unité

Si la fonction **Types de travail** est activée sur la page [Fonctions](../administration/features.md), la fiche d'un
service affiche deux champs de plus. Si la fonction est désactivée, ils n'apparaissent pas ; ce qui y était saisi reste
enregistré.

| Champ | Ce qu'il fait |
|---|---|
| **Type de travail** | Le métier pour lequel ce service compte des heures, choisi dans la liste [Types de travail](../administration/work-types.md). Sans type de travail, le service ne compte pour rien |
| **Heures par unité** | Le nombre d'heures que compte une unité de ce service, par exemple 8 pour un service à la journée. L'unité figure à côté du champ, par exemple *h par jour*. Vide compte pour 1 heure ; l'écran refuse 0 ou moins |

Avec ces deux champs, un devis compte les heures par type de travail : une ligne avec ce service compte pour *quantité ×
heures par unité*. Le projet reçoit ainsi ses heures prévues par type de travail (voir
[Projets](../work/projects.md#heures-par-type-de-travail)).

Si le service compte déjà dans le budget d'un projet, la fiche l'indique, par exemple *Ce service compte dans le budget
d'heures de 2 projets : P2026-001, P2026-004.* Si vous modifiez le type, le type de travail ou les heures par unité, un
cadre orange précise que ce budget change aussi après l'enregistrement, y compris dans le post-calcul.

### La fiche d'un article de devis

![La fiche de l'article de devis PLA-6001, WC suspendu posé : dans la carte Général, le Type est Article de devis avec l'explication en dessous, et la carte Prix contient le Prix de vente et le Prix d'achat, avec sous le prix d'achat Calculé à partir de la composition.](../images/artikel-offerteartikel-fr.png)

La fiche d'un article de devis n'affiche ni **Stock minimum** ni **Stock cible**, et n'a pas d'onglet
**Fournisseurs** mais un onglet **Composition**. La carte des prix s'appelle **Prix**. L'onglet **Stock**
indique qu'un article de devis n'a pas de stock.

Le **Prix d'achat** est le prix de revient de l'article de devis : ce qu'il vous coûte de le livrer et de le
poser. S'il a une composition, Nimble le calcule et indique en dessous *Calculé à partir de la composition* ;
vous ne le saisissez alors pas vous-même. Sans composition, vous le saisissez vous-même.

### Changer le type

Sur la fiche, choisissez un autre **Type** et cliquez sur **Enregistrer**.

- **Vers article de devis** : uniquement pour un article sans fournisseur et sans mouvement de stock. S'il en
  a, Nimble n'enregistre pas et le message indique ce qui l'en empêche. Retirez d'abord le fournisseur dans
  l'onglet **Fournisseurs**. Un article pour lequel du stock a déjà été enregistré reste du matériel. Un article
  qui est un composant d'une composition ne peut pas non plus devenir un article de devis.
- **Vers service** : pour un article sans mouvement de stock. Un fournisseur ne l'en empêche pas.
- **Vers matériel** : toujours possible.

Un article de devis qui a une composition reste un article de devis : retirez d'abord les composants dans
l'onglet **Composition**.

Un article de devis ne peut pas recevoir de fournisseur. Si vous l'achetez malgré tout, mettez d'abord son type
sur matériel.

Si vous passez en service ou en article de devis un article qui a un stock minimum ou un stock cible, ces deux
champs sont vidés.

### Vérifier les types

Si beaucoup d'articles de devis sont encore en matériel, vous les convertissez en une fois avec **Vérifier les types**.
Ce choix se trouve sous le bouton **Importer**, au-dessus de la liste des articles ; vous le voyez si vous pouvez modifier
les articles.

L'écran affiche les articles jamais utilisés comme matériel : sans fournisseur, sans mouvement de stock et pas en
commande. Ce qui a un fournisseur ou un mouvement est du matériel et n'y figure pas. Un article d'heure ou de
déplacement n'y figure pas non plus.

| Colonne | Quoi |
|---|---|
| **Numéro**, **Nom**, **Famille** | Comme dans la liste des articles |
| **Unité** | Une heure ou un jour indique le plus souvent un service, pas un article de devis |
| **Sur devis** | Sur combien de lignes de devis l'article figure |
| **Proposition** | *Article de devis* s'il figure sur au moins un devis, sinon *À décider* |

1. Choisissez éventuellement une proposition en haut, par exemple uniquement *Article de devis*.
2. Cochez les articles qui sont des articles de devis. La case dans l'en-tête de la liste coche toutes les lignes qui
   répondent à la recherche et au filtre, y compris sur les pages suivantes.
3. Cliquez sur **Définir comme Article de devis**. Le chiffre entre parenthèses indique combien d'articles vous
   convertissez.

Nimble ne demande pas de confirmation : le bouton dit ce qui se passe, et vous pouvez revenir en arrière sur la fiche
de l'article. Chaque modification figure dans l'**Historique** de l'article. S'il n'y a plus rien à vérifier, l'écran
l'indique.

## La composition d'un article de devis

Derrière un article de devis se trouvent de vrais articles. Derrière *WC suspendu posé* se trouvent un WC
suspendu, un réservoir encastré et trois heures de travail. Vous l'indiquez dans l'onglet **Composition** de la
fiche. Nimble en calcule le prix de revient de l'article de devis, et
[Reprendre du devis](../work/projects.md#reprendre-du-devis) s'en sert ensuite pour placer les vrais articles
dans les articles du projet.

![L'onglet Composition de PLA-6001, WC suspendu posé : trois composants, SAN-1010 WC suspendu sans bride (1 pièce, 198,00 €), SAN-1011 Bâti-support 1120 mm (1 pièce, 164,00 €) et DIE-9001 Heure de travail installateur avec le libellé Service (3 heures, 123,00 €), chacun avec une perte de 0 %. En dessous, Prix de revient par pièce : 485,00 €, avec prix de vente 1 095,00 € et marge 610,00 € (55,7 %), et le bouton Ajouter un composant.](../images/artikel-samenstelling-fr.png)

| Colonne | Ce que c'est |
|---|---|
| **Composant** | Un article de type matériel ou service. Un article de devis ne peut pas être un composant |
| **Quantité** | Combien de ce composant contient **une** unité de l'article de devis, dans l'unité du **composant** : 0,4 pot de colle par m² |
| **Unité** | L'unité du composant |
| **Perte (%)** | Le pourcentage perdu, par exemple en chutes ou en pertes. Avec 8 %, Nimble compte 8 % de plus que la quantité |
| **Coût** | La quantité, plus la perte, multipliée par le prix d'achat du composant |

Pour l'utiliser :

1. Enregistrez d'abord un nouvel article de devis ; vous pourrez ensuite en établir la composition.
2. Cliquez sur **Ajouter un composant**, recherchez-le par numéro ou description et choisissez-le. La fenêtre de
   recherche n'affiche que du matériel et des services.
3. Indiquez la **Quantité** et, si nécessaire, la **Perte (%)**.
4. Cliquez sur **Enregistrer**. La composition est enregistrée avec le reste de la fiche ; avec **Annuler**,
   tout reste comme avant.

Sous la liste figure le **prix de revient** par unité de l'article de devis, avec le prix de vente et la marge.
Le nom de l'onglet indique le nombre de composants : **Composition (3)**. **Supprimer la ligne** retire
un composant.

Si le prix d'achat d'un composant change par la suite — sur sa fiche, chez son fournisseur préféré ou par une
liste de prix importée — le prix de revient de chaque article de devis qui le contient suit automatiquement.

!!! info "S'il manque le prix d'achat d'un composant, il n'y a pas de prix de revient"
    Nimble n'additionne pas alors le reste : un prix de revient sans un composant est trop bas et embellit la
    marge. L'onglet indique quel composant n'a pas de prix ; indiquez-le sur la fiche de cet article. En
    attendant, le prix d'achat de l'article de devis reste vide.

!!! info "Ce qu'une composition exige"
    Chaque composant a une quantité supérieure à 0, la perte est comprise entre 0 et 100 %, et un article ne
    figure qu'une fois dans la composition — regroupez les quantités sur une seule ligne. Un article ne peut
    pas être un composant de lui-même. Si quelque chose ne va pas, le message en haut le signale à
    l'enregistrement.

Le prix d'achat et le coût par composant ne sont visibles qu'avec le droit *Voir les marges et prix de revient*.
Sans ce droit, vous voyez les composants, leur quantité et leur perte.

### Copier depuis un autre article de devis

Si un article de devis ressemble fortement à un autre — même construction, autre qualité — reprenez sa composition
et adaptez uniquement ce qui diffère. Dans l'onglet **Composition**, cliquez sur **Copier depuis…** et choisissez
l'article de devis. La fenêtre n'affiche que les articles de devis qui ont déjà une composition.

![L'onglet Composition de PLA-6003, WC suspendu posé — design, après Copier depuis PLA-6001 : en haut le message Copié depuis PLA-6001 — WC suspendu posé, rien n'est encore enregistré ; en dessous les trois composants repris avec leur quantité et leur perte, le prix de revient, et les boutons Ajouter un composant et Copier depuis….](../images/artikel-samenstelling-kopie-fr.png)

Les composants arrivent dans l'onglet avec leur quantité et leur perte. **Rien n'est encore enregistré** : adaptez
ce qui est nécessaire et cliquez sur **Enregistrer**. Si l'onglet contient déjà des composants, Nimble demande
d'abord s'ils peuvent être remplacés.

### Importer des compositions depuis Excel

Si vous avez beaucoup d'articles de devis, importez leurs compositions depuis un fichier Excel au lieu de les saisir
une par une. Au-dessus de la liste des articles, cliquez sur **Importer** → **Importer des compositions**.

1. Cliquez sur **Télécharger le modèle**. Vous recevez un fichier Excel avec tous vos articles de devis et leur
   composition actuelle ; un article de devis sans composition y figure comme une ligne avec seulement son numéro.
2. Complétez-le : une ligne par composant.
3. Glissez le fichier dans la zone, ou cliquez dessus pour le choisir. Vous voyez d'abord un aperçu.
4. Si l'aperçu est correct, cliquez sur **Importer** et confirmez.

| Colonne | Ce que vous indiquez |
|---|---|
| **Article de devis** | Le numéro de l'article de devis |
| **Composant** | Le numéro du composant : du matériel ou un service |
| **Quantité** | Combien en contient une unité de l'article de devis, dans l'unité du composant |
| **Perte (%)** | Peut rester vide. *8* et *8 %* signifient tous deux 8 % |
| **Unité** | Peut rester vide. Si vous la remplissez, Nimble vérifie que c'est celle du composant — une confusion entre *m* et *m²* saute ainsi aux yeux |

Les colonnes **Nom de l'article de devis** et **Nom du composant** du modèle servent uniquement à rendre le fichier
lisible ; Nimble ne les lit pas. Indiquez toujours des numéros d'article, pas des noms. L'ordre des colonnes n'a pas
d'importance : Nimble les reconnaît à la ligne d'en-tête, en néerlandais ou en français.

![L'aperçu d'Importer des compositions avec le modèle de la démo : en haut les compteurs Nouveau, Modifié, Inchangé, Non rempli et Ignoré, en dessous par article de devis le numéro de ligne, le numéro, le nom, le nombre de composants, le prix de revient actuel et après, ce qui se passe et une explication.](../images/samenstellingen-inlezen-fr.png)

L'aperçu indique pour chaque article de devis ce qui se passe :

| Ce qui se passe | Signification |
|---|---|
| **Nouveau** | Il n'avait pas encore de composition et reçoit celle du fichier |
| **Modifié** | La composition du fichier **remplace** ce qui existait : ce qui ne figure pas dans le fichier disparaît |
| **Inchangé** | Le fichier dit la même chose que ce qui existe, éventuellement dans un autre ordre |
| **Non rempli** | L'article de devis figure dans le fichier sans composants. Rien ne change : vous n'effacez ainsi aucune composition par mégarde |
| **Ignoré** | Quelque chose ne va pas ; l'explication dit quoi, avec le numéro de ligne dans le fichier |

Un article de devis qui ne figure pas dans le fichier reste inchangé.

!!! info "Une seule ligne erronée fait ignorer tout l'article de devis"
    Nimble n'importe jamais une composition à moitié : un prix de revient sans un composant est trop bas. Si une
    seule ligne d'un article de devis est erronée, cet article de devis reste tel quel. Une ligne est erronée si le
    numéro d'article n'existe pas, si le composant est lui-même un article de devis, si la quantité manque ou vaut 0,
    si la perte n'est pas comprise entre 0 et 100, si un composant figure deux fois pour le même article de devis, ou
    si l'unité ne correspond pas.

!!! info "Le type n'est pas modifié"
    Si la colonne **Article de devis** contient un article qui est du matériel ou un service, il est ignoré. Changez
    d'abord le type sur la fiche de l'article — voir [Changer le type](#changer-le-type).

Vous avez besoin du droit de modifier les articles et de celui de voir les marges et prix de revient.

## Fournisseurs d'un article

Vous pouvez acheter un article chez plus d'un fournisseur, chacun avec son propre numéro d'article et son
propre prix. Vous l'enregistrez dans l'onglet **Fournisseurs** de la fiche. Pour un nouvel article,
enregistrez d'abord la fiche ; l'onglet apparaît ensuite.

![L'onglet Fournisseurs de l'article SAN-1001 avec deux fournisseurs : Sanitaire Dépôt Belgique SRL avec le code SD-1001 à 112,00 € comme préféré et avec l'étiquette Moins cher, et Thermotech Distribution SA avec le code TT-1001 à 118,50 €. Derrière chaque fournisseur figurent Prix dégressifs et Supprimer.](../images/artikel-leveranciers-fr.png)

| Colonne | Ce que c'est |
|---|---|
| **Fournisseur** | Une relation marquée comme fournisseur |
| **Code chez le fournisseur** | Le numéro d'article qu'utilise ce fournisseur. Il figure à côté de l'article lorsque vous créez une commande |
| **Prix d'achat** | Ce que coûte cet article chez ce fournisseur, hors TVA |
| **Préféré** | Le fournisseur chez qui vous achetez habituellement. Son prix est le prix d'achat de l'article |

Voici comment procéder :

1. Choisissez un fournisseur en bas dans **— cherchez un fournisseur —** et cliquez sur **Ajouter**. Le
   premier fournisseur devient aussitôt le préféré et reprend le prix d'achat de l'article.
2. Saisissez le **code** et vérifiez le **prix d'achat**.
3. Pour acheter chez un autre fournisseur, cochez **Préféré** chez ce fournisseur. Le prix d'achat de
   l'onglet Général suit.
4. Cliquez sur **Enregistrer**. Les fournisseurs sont enregistrés avec le reste de la fiche ; avec
   **Annuler**, tout reste tel quel.

**Supprimer la ligne** retire un fournisseur. Si vous retirez tous les fournisseurs, le dernier prix
d'achat reste en place et vous le saisissez à nouveau vous-même dans l'onglet Général.

Si le fournisseur préféré n'a pas encore de prix, le prix d'achat de l'article devient vide à l'enregistrement. Une phrase sous la liste
l'indique au préalable, même si vous ne pouvez pas voir les prix.

!!! info "Exactement un fournisseur préféré"
    Si un article a des fournisseurs, exactement un doit être le préféré : son prix est le prix de revient.
    Si vous supprimez le fournisseur préféré, Nimble n'en choisit pas un autre lui-même — le message en haut
    vous demande d'indiquer un **Fournisseur préféré** avant d'enregistrer.

### Le fournisseur le moins cher

Si un article a au moins deux fournisseurs avec un prix d'achat, l'étiquette **Moins cher** figure à côté de la case
**Préféré** du fournisseur au prix le plus bas. Si deux fournisseurs coûtent autant, elle figure chez les deux.

Si le fournisseur préféré n'est pas le moins cher, une phrase sous la liste indique la différence, par exemple
*Sanitaire Dépôt Belgique SRL est 6,50 € moins cher que le fournisseur préféré Thermotech Distribution SA.* Nimble ne change rien
lui-même : le préféré continue de déterminer ce que coûte l'article. Pour acheter chez le moins cher, cochez **Préféré** chez
ce fournisseur et cliquez sur **Enregistrer**.

Nimble compare le prix d'achat de chaque fournisseur, pas ses prix dégressifs. Un fournisseur sans prix n'est pas pris en
compte. Qui ne peut pas voir les prix d'achat ne voit ni l'étiquette ni la phrase.

### Prix dégressifs

Si un fournisseur accorde un prix plus bas à partir d'une certaine quantité, vous l'enregistrez dans ses
**prix dégressifs**. Cliquez sur **Prix dégressifs** derrière le fournisseur. S'il y a déjà des paliers, leur
nombre figure sur le bouton : **Prix dégressifs (2)**.

![L'onglet Fournisseurs de l'article SAN-1001 avec les prix dégressifs de Sanitaire Dépôt Belgique SRL ouverts : à partir de 10 pièces 106,40 € et à partir de 25 pièces 100,80 €, avec en dessous le bouton Ajouter un palier.](../images/artikel-staffel-fr.png)

| Champ | Ce que c'est |
|---|---|
| **À partir de** | La quantité à partir de laquelle le prix s'applique, dans l'unité de l'article |
| **Prix par unité** | Le prix par unité à partir de cette quantité, hors TVA |

**Ajouter un palier** ajoute une ligne ; **Supprimer la ligne** la retire. Les prix dégressifs sont
enregistrés lorsque vous enregistrez la fiche.

Une commande chez ce fournisseur prend le prix du palier le plus élevé atteint par la quantité commandée. En
dessous de la plus petite quantité, c'est le **Prix d'achat** du fournisseur qui s'applique. Ce prix d'achat
reste aussi le prix de revient de l'article : le pré- et le post-calcul et la marge ne tiennent pas compte
d'un prix dégressif.

Le prix d'achat et **Prix dégressifs** ne sont visibles qu'avec le droit *Voir les marges et prix de revient*.

!!! info "Ce dont un palier a besoin"
    Chaque palier a une quantité supérieure à 0 et un prix, et une quantité ne figure qu'une seule fois dans
    les prix dégressifs d'un fournisseur. Si quelque chose ne va pas, le message en haut le signale lorsque
    vous enregistrez.

### Importer une liste de prix

Si un fournisseur livre sa liste de prix en Excel, vous l'importez en une fois, au lieu de créer chaque article
séparément. Au-dessus de la liste des articles, cliquez sur **Importer** → **Importer une liste de prix**. Vous voyez ce choix si vous
pouvez modifier les articles et avez le droit *Voir les marges et prix de revient*.

L'écran comporte quatre étapes. Rien n'est enregistré avant que vous cliquiez en bas sur **Importer**.

1. **Fournisseur et fichier** — choisissez le **Fournisseur** et glissez le fichier Excel dans la zone (.xlsx,
   5 Mo maximum ; la première feuille est lue).
2. **Colonnes** — quelle colonne porte le **Numéro d'article**, la **Description** et le **Prix** ; ces trois-là sont
   obligatoires. En plus, éventuellement l'**Unité** et la **Quantité liée au prix**. Nimble propose les colonnes sur
   la base de la ligne d'en-tête ; adaptez si nécessaire.
3. **Unités et famille** — associez chaque unité du fichier à l'une de vos unités, et choisissez la
   **Famille des nouveaux articles**. Avec **Ajouter une ligne**, vous choisissez une famille selon le début du numéro
   d'article (p. ex. *06.* pour la couverture de toiture) ; le plus long début correspondant l'emporte.
4. **Aperçu** — pour chaque article, ce qui va se passer.

| Ce qui se passe | Signification |
|---|---|
| **Nouveau** | L'article n'existe pas encore chez ce fournisseur et est créé |
| **Prix modifié** | Il existe déjà ; le prix ou les paliers de ce fournisseur sont mis à jour |
| **Numéro ajouté** | Il existe déjà chez ce fournisseur et le prix est identique ; seul son numéro d'article est complété |
| **Associer** | Il existe déjà sans ce fournisseur, et vous avez coché qu'il s'agit du même article |
| **Inchangé** | Il existe déjà et tout est identique |
| **Ignoré** | Il ne peut pas être importé — l'**Explication** dit pourquoi |

Si l'aperçu est correct, cliquez sur **Importer** et confirmez.

Les articles sont importés ainsi :

- Le numéro d'article dans Nimble est celui du fournisseur. Une nouvelle importation reconnaît l'article à son
  fournisseur et à son numéro d'article, et met le prix à jour : il n'y a pas de doublons. Si l'article figure déjà chez ce
  fournisseur mais sans son numéro d'article, Nimble le reconnaît à votre propre numéro d'article et complète le sien.
- Un nouvel article reçoit ce fournisseur comme **fournisseur préféré** ; son prix devient le prix de revient. Nimble ne
  remplit pas de prix de vente.
- Une ligne sans prix ou à 0 € n'est pas reprise.
- Avec une **Quantité liée au prix**, les prix deviennent des [prix dégressifs](#prix-degressifs). Si
  **La plus petite quantité est le prix de base** est activé, la ligne avec la plus petite quantité donne le prix de
  base (avec une seule ligne, cette quantité est le conditionnement) ; sinon, une quantité 0 ou vide est le prix de
  base.
- Un article dont l'unité n'est pas associée, sans famille, ou dont le numéro appartient déjà à un autre article est
  ignoré — jamais importé au hasard.

#### Un numéro qui existe déjà sans ce fournisseur

Si vous avez déjà un article portant le même numéro, mais sans ce fournisseur, Nimble ignore la ligne : il peut s'agir d'un autre
article. L'**Explication** affiche le nom de l'article existant.

1. Comparez ce nom avec la description de la liste.
2. S'il s'agit du même article, cochez **Associer à ce fournisseur**. Avec **Tout associer** au-dessus du tableau, vous le faites
   pour tous les numéros à la fois.
3. Cliquez sur **Importer**. Ce fournisseur est ajouté à l'article, avec son numéro d'article et son prix.

Si l'article n'avait pas encore de fournisseur, celui-ci devient le fournisseur préféré et son prix devient le prix de revient.
S'il en avait déjà un, la préférence et le prix de revient ne changent pas.

#### La liste suivante du même fournisseur

Nimble retient par fournisseur ce que vous avez choisi : les colonnes, les unités et les familles. Si vous importez plus
tard une nouvelle liste du même fournisseur, *Les réglages de la dernière fois (date) ont été appliqués* s'affiche.
Vérifiez-les avant d'importer.

Les colonnes sont retrouvées grâce à leur **en-tête** : si le fournisseur ajoute ou déplace une colonne, Nimble retrouve
la bonne. Si une colonne est introuvable, l'écran indique laquelle, et Nimble la propose à nouveau.

## Supprimer un article

Cliquez sur **Supprimer** sur la fiche et confirmez. L'article disparaît de la liste et arrive dans la
[corbeille](../administration/recycle-bin.md). De là, **Restaurer** le remet en place.

Si vous n'utilisez simplement plus un article, mettez-le plutôt sur **non actif**.

Un article qui est un composant d'une composition ne peut pas être supprimé. Le message indique dans quelle
composition il se trouve ; retirez-le d'abord de celle-ci.

## Le journal à côté de la liste

Cliquez sur le rail **Journal** à droite et choisissez un article dans la liste. Le panneau affiche alors le
dossier de cet article, réparti sur cinq onglets :

- **Stock** — le solde actuel et tous les mouvements de cet article, avec l'unité de l'article : par exemple
  *458 m* et *+400 m*. Pour un service ou un article de devis, l'onglet indique qu'il n'a pas de stock.
- **Tâches** — ce qu'il reste à faire pour cet article.
- **Notes** — des notes libres sur cet article. Voir [Notes](../notities.md).
- **Pièces jointes** — documents et photos liés à cet article, par exemple une fiche technique. Voir
  [Pièces jointes](../bijlagen.md).
- **Historique** — qui a modifié quel champ de cet article, et quand. En lecture seule.

Vous consultez ainsi le stock article après article sans ouvrir chaque fiche.

![Le journal ouvert à côté de la liste des articles, sur l'onglet Stock avec le stock actuel et les mouvements.](../images/artikel-journaal-fr.png)

!!! info "D'où viennent les mouvements"
    Nimble tient le stock. Une **commande réceptionnée** s'ajoute ; le matériel utilisé sur un **bon de
    travail** est déduit. Le stock actuel est la somme de tous les mouvements de l'article.

### Les trois types de mouvement

| Type | Ce qu'il signifie |
|---|---|
| **Réception** | Des marchandises entrent — par exemple une commande réceptionnée. La quantité est positive |
| **Consommation** | Des marchandises sortent — utilisées sur un bon de travail ou un projet. La quantité est négative |
| **Correction** | Une rectification manuelle après un inventaire. Le signe dépend du sens |

Chaque mouvement indique son type, la quantité avec l'unité, la date et l'heure, et une éventuelle note. Une commande
réceptionnée y figure par exemple comme *Ontvangst bestelling* suivi du numéro de commande.

Le registre n'est **jamais modifié** : une erreur se corrige par un nouveau mouvement, pas en retouchant
l'ancien. Ce qui s'est passé, et quand, reste ainsi visible. Les mouvements se suivent, le plus récent en
haut ; un plus signifie une entrée, un moins une sortie. Si un article compte plus de 50 mouvements, vous voyez
d'abord les 50 plus récents, avec en dessous leur nombre total et le bouton **Tout afficher**. Le stock actuel tient
toujours compte de tous les mouvements.

### Enregistrer un mouvement à la main

Sous le stock actuel figure **Enregistrer un mouvement**. Vous rectifiez ainsi le stock après un inventaire, ou vous
enregistrez ce qui n'est pas passé par une commande ou un bon de travail.

1. Choisissez le **Type** : **Réception**, **Consommation** ou **Correction**.
2. Indiquez la **Quantité**, dans l'unité de l'article. Une quantité positive s'ajoute, un signe moins déduit du
   stock : par exemple *-5* pour une correction ou une consommation.
3. Indiquez sous **Note** pourquoi, par exemple *inventaire 25/11*. Un collègue comprend ainsi le mouvement plus tard.
4. Cliquez sur **Enregistrer**. Le mouvement figure aussitôt en haut, et le stock actuel suit.

Vous ne modifiez ni ne supprimez un mouvement enregistré : une erreur se corrige par un nouveau mouvement dans
l'autre sens. Vous ne voyez **Enregistrer un mouvement** que si vous pouvez modifier les articles et le stock. Pour
un service ou un article de devis, il n'y figure pas : ils n'ont pas de stock.

### Réservé et libre

Si la fonction **Réservation de stock** est activée sur la page [Fonctions](../administration/features.md), et qu'un projet
met de côté une partie de cet article, l'onglet **Stock** affiche sous le stock actuel :

- **Réservé** : ce que les projets en cours doivent encore prendre au magasin ;
- **Libre** : le stock actuel moins ce qui est réservé. Sous zéro, le nombre s'affiche en rouge : le stock ne couvre pas
  les réservations ;
- en dessous, les projets qui réservent, chacun avec ce qu'il garde encore de côté et quand il commence, par exemple
  *début le 15/12/2026*, *en cours* ou *pas de début connu*. Un projet en attente porte *en attente*. Ils figurent dans
  l'ordre de leur début : ce qui est en cours en haut, un projet sans début en bas.

Cliquez sur un projet pour l'ouvrir sur l'onglet **Matériel**. La réservation elle-même se fait sur le projet : voir
[Réserver du matériel](../work/projects.md#reserver-du-materiel). Si la fonction est désactivée, l'onglet n'affiche que le
stock et les mouvements.

### Par emplacement

Si la fonction **Emplacements de stock** est activée sur la page [Fonctions](../administration/features.md), l'onglet
**Stock** montre, sous le stock actuel, ce qui se trouve dans chaque entrepôt et chaque camionnette. Chaque mouvement indique son
emplacement, et sous **Enregistrer un mouvement** vous choisissez aussi l'**Emplacement**. Voir [Emplacements de stock](stock-locations.md).

## Erreurs fréquentes

!!! warning
    - **Croire que le stock est erroné** parce qu'il affiche 0 — le stock est la somme des mouvements. À 0,
      rien n'a encore été réceptionné ni consommé pour cet article.
    - **Supprimer un article que vous n'utilisez simplement plus** — mettez-le sur **non actif**. Il reste
      alors lisible sur l'existant.
    - **Indiquer un minimum de 0 pour ne pas suivre un article** — laissez alors le champ vide. Avec 0,
      Nimble suit bien l'article.
    - **Chercher le prix d'achat dans l'onglet Général** alors que l'article a des fournisseurs — vous le
      modifiez alors chez le fournisseur préféré dans l'onglet **Fournisseurs**.
    - **Chercher un article de devis dans la liste de choix d'une commande ou d'un bon de travail** — il n'y
      figure pas. Choisissez le matériel ou le service que vous achetez ou consommez réellement.
    - **Mettre des heures de travail comme matériel sur un bon de travail** — un service ne figure pas dans la
      liste de choix du matériel consommé. Les heures s'encodent sur le bon de travail comme heures.
    - **Vouloir saisir le prix d'achat d'un article de devis qui a une composition** — il est calculé.
      Modifiez les composants, leur quantité ou leur prix d'achat.

## Voir aussi

- [État du stock](stock-level.md)
- [Commandes](../purchasing/purchase-orders.md) — le prix d'une ligne de commande vient du fournisseur, avec ses prix dégressifs
- [Relations](../relations.md) — un fournisseur est une relation cochée Fournisseur
- [Familles d'articles](../administration/article-families.md)
- [Unités](../administration/units.md)
- [Filtrer les listes](../lijsten-filteren.md) — le bouton entonnoir, le générateur de filtres et la barre de filtre
- [Travailler avec une fiche](../fiches.md) — adresse propre, onglets, enregistrer et archiver
