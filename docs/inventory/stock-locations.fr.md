# Emplacements de stock

Vous travaillez avec plusieurs entrepôts, ou vos techniciens roulent avec du matériel dans leur camionnette ? Vous
voulez alors savoir ce qui se trouve où. Avec les **Emplacements de stock**, Nimble suit le stock par entrepôt et par
camionnette. Vous transférez du matériel d'un endroit à l'autre, et un bon de travail prend le matériel dans la
camionnette du technicien.

Cet écran n'existe que si la fonction **Emplacements de stock** est activée sur la page
[Fonctions](../administration/features.md).

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **Stock**, puis sur **Emplacements de stock**.

## L'entrepôt principal

Lorsque vous activez la fonction, Nimble crée aussitôt un emplacement : l'**entrepôt principal**, nommé *Entrepôt*.
Vous pouvez le renommer, mais pas le supprimer.

Tout le stock d'avant la fonction se trouve dans l'entrepôt principal. Vous n'avez donc rien à transférer : le stock
que vous connaissiez y est simplement. Une réception, une consommation ou un bon de livraison sans emplacement va
aussi dans l'entrepôt principal.

## La liste

| Colonne | Ce qu'elle indique |
|---|---|
| **Nom** | Le nom de l'emplacement. L'entrepôt principal porte la mention *Entrepôt principal* |
| **Type** | **Entrepôt** ou **Véhicule** |
| **Collaborateur attitré** | Pour un véhicule : qui le conduit |
| **Articles** | Combien d'articles ont un stock à cet emplacement, même négatif |
| **Actif** | Un emplacement inactif continue d'exister, mais n'est plus proposé sur un bon de travail, un bon de livraison ou une commande |

Cliquez sur le **nom** d'un emplacement pour voir ce qui s'y trouve. Cliquez sur le reste de la ligne pour modifier
l'emplacement.

## Créer ou modifier un emplacement

1. Cliquez sur **Nouvel emplacement**.
2. Remplissez le **Nom**, par exemple *Camionnette Jonas* ou *Entrepôt Gand*.
3. Choisissez le **Type** : **Entrepôt** ou **Véhicule**.
4. Pour un véhicule, choisissez le **Collaborateur attitré**. Un bon de travail de ce collaborateur prend le matériel
   dans ce véhicule (voir [Sur le bon de travail](#sur-le-bon-de-travail)).
5. Cliquez sur **Enregistrer**.

Vous ne voyez **Nouvel emplacement**, **Transférer** et **Compter** que si vous pouvez modifier les articles et le stock.

## Ce qui se trouve à un emplacement

Cliquez sur le nom d'un emplacement. Vous voyez par article :

| Colonne | Ce qu'elle indique |
|---|---|
| **Ici** | Ce qui se trouve à cet emplacement. En dessous de zéro, le chiffre est en rouge |
| **Total** | Le stock de l'article sur tous les emplacements ensemble |

Un chiffre négatif signifie qu'on a sorti de cet emplacement plus que ce qui s'y trouvait selon Nimble. Le plus
souvent, du matériel a été déplacé sans transfert. Corrigez-le par un transfert, ou comptez l'emplacement.

## Transférer du matériel

Un technicien emporte du matériel de l'entrepôt vers sa camionnette, ou le ramène ? Vous le transférez. S'il est le
collaborateur attitré de cette camionnette, il peut aussi le faire lui-même, avec
[Charger et Décharger](../app/voorraad.md#charger-et-decharger) dans l'app.

1. Cliquez sur **Transférer**, sur la liste ou sur la page d'un emplacement. Sur cette page, l'emplacement figure
   déjà sous **De**.
2. Choisissez **De** et **Vers** : deux emplacements différents.
3. À gauche, cherchez un article par code ou description et cliquez dessus. Il arrive à droite sous **À déplacer**.
4. Remplissez la **Quantité** de chaque article. À côté, vous voyez ce qui se trouve à l'emplacement de départ.
5. Ajoutez éventuellement une **Note**, par exemple *réassort lundi*.
6. Cliquez sur **Transférer**.

Si vous déplacez plus que ce qui s'y trouve selon Nimble, vous recevez un avertissement. Vous pouvez quand même
transférer ; le stock de l'emplacement de départ devient alors négatif.

!!! info "Le stock total ne change pas"
    Un transfert retire le matériel d'un emplacement et le place sur l'autre. Le total de l'article reste le même.
    L'onglet **Stock** de l'article montre les deux mouvements, chacun avec son emplacement.

## Compter un emplacement

Comptez régulièrement ce qui se trouve réellement dans un entrepôt ou une camionnette. Nimble corrige alors le stock.

1. Ouvrez l'emplacement et cliquez sur **Compter**.
2. Vous voyez chaque article qui s'y trouve selon Nimble, avec la colonne **Selon Nimble**. Indiquez sous **Compté** ce
   que vous comptez. Une case vide signifie *non compté* : rien n'y change.
3. Quelque chose ne figure pas dans la liste ? Cliquez sur **Ajouter un article**, cherchez l'article dans la fenêtre et
   cliquez dessus. Il s'ajoute en bas.
4. La colonne **Écart** montre ce qui sera corrigé, et le nombre d'écarts figure en bas.
5. Ajoutez éventuellement une **Note**, par exemple *camionnette Jonas, vendredi*.
6. Cliquez sur **Enregistrer**.

Nimble ne comptabilise que les écarts, comme **Correction** sur cet emplacement, avec la note *Inventaire* et la date.
Un article où vous comptez la même quantité que Nimble ne reçoit aucun mouvement.

!!! info "Nimble calcule l'écart à l'enregistrement"
    Si un collègue enregistre entre-temps un mouvement sur cet emplacement, Nimble calcule avec le stock du moment où
    vous enregistrez. Ce que vous avez compté devient le nouveau stock.

Si vous quittez l'écran alors que vous avez déjà compté quelque chose, avec **Annuler**, le bouton de retour ou le menu,
Nimble vous demande d'abord si vous voulez partir sans enregistrer. Avec **Rester**, vous gardez votre comptage.

## Sur le bon de travail

Sur un nouveau bon de travail, le champ **Matériel depuis** figure avec le matériel. Si vous le laissez sur
**Automatique**, Nimble choisit lui-même :

- si un collaborateur du bon est le collaborateur attitré d'un véhicule actif, le matériel vient de ce véhicule ;
- sinon de l'entrepôt principal.

Un collaborateur figure sur le bon s'il y inscrit des heures. Si un technicien crée le bon dans l'application, il
compte lui-même. Si plusieurs véhicules conviennent, Nimble prend le premier par ordre alphabétique.

Vous pouvez aussi choisir vous-même un emplacement. Après la création, l'emplacement est fixe : le matériel a déjà
été sorti de cet emplacement.

Pour chaque article, la colonne **En stock actuellement** montre ce qui se trouve à l'emplacement d'où le bon prélève. Le
nom de cet emplacement figure sous l'en-tête, et sous le nombre figure ce qui se trouve au total, tous emplacements
confondus. Quand vous choisissez un article, le champ indique par exemple *Actuellement dans Camionnette sanitaire : 62 ·
86 au total*.

Si vous demandez plus que ce qui se trouve à cet emplacement, la mention **insuffisant** apparaît, même s'il y en a
assez ailleurs. Nimble avertit, mais ne refuse pas : vous pouvez enregistrer le bon normalement. Apportez ce qui manque
à cet emplacement par un [transfert](#transferer-du-materiel). Le technicien voit la même chose dans l'app : voir
[Le bon de travail](../app/werkbon.md#materiel-consomme).

## Sur le bon de livraison et la commande

- Sur un **bon de livraison**, vous choisissez sous **Part de** l'emplacement d'où part le matériel. Vide, c'est
  l'entrepôt principal.
- Sur une **commande**, vous choisissez sous **Réceptionné dans** où les articles réceptionnés entrent en stock. Vide,
  c'est l'entrepôt principal.

## Lors d'un retour de chantier

Si la fonction **Retour de chantier** est aussi activée, vous choisissez lors d'un [retour de chantier](../work/projects.md#retour-de-chantier)
sous **Retour dans** où le matériel arrive. Vide, c'est l'entrepôt principal.

## Sur la fiche article

Sur l'onglet **Stock** d'un article, sous le stock actuel, figure ce qui se trouve à chaque emplacement. Chaque
mouvement indique son emplacement.

Si vous y enregistrez un mouvement à la main, vous choisissez aussi l'**Emplacement**. Par défaut, c'est l'entrepôt
principal.

## Supprimer un emplacement

Cliquez sur la ligne de l'emplacement, puis sur **Supprimer**. Il va dans la corbeille. Ce n'est pas possible :

- pour l'entrepôt principal ;
- tant qu'il reste quelque chose à l'emplacement. Transférez d'abord tout vers un autre emplacement.

Si vous ne voulez simplement plus utiliser un emplacement, rendez-le inactif.

## Quand la fonction est désactivée

Si vous désactivez **Emplacements de stock**, l'écran, les champs sur le bon de travail, le bon de livraison et la
commande, et les emplacements sur l'onglet **Stock** disparaissent. Le stock total reste le même. Les emplacements et
les mouvements sont conservés : si vous réactivez la fonction, tout revient.

## Erreurs fréquentes

!!! warning "Du matériel déplacé sans transfert"
    Si un technicien charge du matériel dans sa camionnette sans transfert, il reste dans l'entrepôt selon Nimble.
    S'il le consomme ensuite sur un bon de travail, le stock de sa camionnette passe sous zéro. Transférez au moment
    où le matériel déménage, pas après coup.

!!! warning "Un véhicule sans collaborateur attitré"
    Un bon de travail ne choisit lui-même qu'un véhicule avec un collaborateur attitré. S'il n'y en a pas, le
    matériel vient de l'entrepôt principal.

## Voir aussi

- [Articles](articles.md)
- [Bons de livraison](delivery-notes.md)
- [Bons de travail](../work/work-sheets.md)
- [Commandes](../purchasing/purchase-orders.md)
- [Fonctions](../administration/features.md)
