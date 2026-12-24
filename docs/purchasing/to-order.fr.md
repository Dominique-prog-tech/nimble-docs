# À commander

**À commander** reprend les articles de vos projets en cours qui ne sont pas encore commandés, par fournisseur. En un clic, vous en
faites une commande.

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **Achats → À commander**. Vous avez besoin du droit de consulter les achats ; pour créer une
commande, du droit de les modifier.

![À commander avec le bloc du fournisseur Électro Partenaire Distribution SA et le bouton Créer la commande ; on y voit l'article coché SAN-1011 — Bâti-support 1120 mm, quantité 2 st avec en dessous 3 sur 5 déjà commandés, pour le projet P2026-001 Construction neuve sanitaire et chauffage — 12 appartements. En dessous figure Pour le stock, avec les articles à recommander chez le fournisseur Sanitaire Dépôt Belgique SRL.](../images/te-bestellen-fr.png)

## Ce qui y figure

Un article de l'onglet **Matériel** d'un [projet](../work/projects.md) figure ici tant que :

- il n'est pas coché comme commandé ;
- il ne vient pas de votre propre stock ;
- le projet n'est ni terminé ni supprimé.

Si une partie d'un article figure déjà sur une commande pour le même projet, seul le reste figure ici, avec en dessous par
exemple *3 sur 5 déjà commandés*. Toute commande qui n'est ni annulée ni supprimée compte, aussi une commande en brouillon.

Chaque fournisseur a un bloc, par nom. Les articles sans fournisseur figurent en bas, sous **Sans fournisseur** : choisissez d'abord un
fournisseur dans l'onglet Matériel de leur projet. Les lignes de matériel libres, sans article, n'apparaissent pas ici.

## Créer une commande

1. Dans le bloc d'un fournisseur, cochez les articles à commander. Par défaut, ils sont tous cochés.
2. Cliquez sur **Créer la commande**. Une nouvelle [commande](purchase-orders.md) s'ouvre avec le fournisseur, les lignes, le projet par
   ligne et le prix de ce fournisseur.
3. Vérifiez les lignes et cliquez sur **Enregistrer**. Si votre entreprise n'a pas choisi de forme pour les numéros de commande
   sur la [fiche d'entreprise](../settings/company-profile.md#numerotation-des-documents), saisissez d'abord le **Numéro**.

Ce n'est qu'après l'enregistrement que les articles passent à commandé et disparaissent de cette liste. Si vous quittez sans
enregistrer, ils restent. Si vous n'en avez commandé qu'une partie, le reste reste.

## Commander pour le stock

Si votre entreprise active la [fonction](../administration/features.md) **Proposition de commande depuis le stock**, une deuxième partie
figure sous les projets : **Pour le stock**. Il vous faut aussi le droit de consulter le stock.

Elle montre les articles à recommander selon l'[état du stock](../inventory/stock-level.md), par fournisseur préféré, avec la quantité
nécessaire pour revenir à niveau. Ce qui est déjà en route est déduit. Ce qui figure sur une commande en brouillon aussi : vous lisez
alors par exemple *60 déjà en brouillon*.

1. Cochez par fournisseur ce que vous voulez commander. Par défaut, tout est coché.
2. Cliquez sur **Créer la commande**. Une nouvelle [commande](purchase-orders.md) s'ouvre, avec livraison à votre entrepôt et les prix de
   ce fournisseur.
3. Vérifiez les quantités et cliquez sur **Enregistrer**.
4. Une fois la commande envoyée, passez-la à **Commandé**. Ce n'est qu'alors qu'elle compte comme en route dans l'état du stock.

Un article qui figure déjà entièrement sur une commande en brouillon n'est plus dans la liste. En bas, vous lisez combien d'articles sont
dans ce cas, avec un lien vers les commandes. Les articles sans fournisseur préféré figurent sous **Sans fournisseur** : choisissez-en un
sur la [fiche article](../inventory/articles.md).

## Erreurs fréquentes

!!! warning
    - **Chercher un article qui n'est pas dans la liste.** Vérifiez s'il est coché comme commandé sur le projet, ou s'il vient de votre
      stock.
    - **Créer une commande pour des articles sans fournisseur.** Ce n'est pas possible depuis cette liste ; choisissez d'abord un
      fournisseur sur le projet.

## Voir aussi

- [Commandes](purchase-orders.md)
- [État du stock](../inventory/stock-level.md)
- [Projets](../work/projects.md)
