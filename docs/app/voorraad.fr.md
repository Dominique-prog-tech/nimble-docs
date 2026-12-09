# Stock dans l'app

Combien reste-t-il d'un article, qu'est-ce qui est commandé, et que faut-il recommander ? Sous **Stock** dans le menu se
trouvent les articles et l'état du stock.

![Un article dans l'app : Matériel et Sous le minimum, le stock avec en stock, en route, minimum, cible et à recommander, les données, ce qui est commandé et les derniers mouvements.](../images/app-artikel-fr.png){ width="320" }

## Qui voit quoi

| Quoi | Droit |
|---|---|
| **Articles** et **État du stock** | *Voir les articles et le stock* |
| Le prix d'achat d'un article | aussi *Voir les marges et prix de revient* |
| Ce qui est commandé pour un article | aussi *Voir les commandes* |
| **Ma camionnette** | Aucun droit requis : le collaborateur attitré d'une camionnette |

## Articles

Cherchez par code, nom, EAN, fabricant ou famille, ou touchez l'**icône de scan** dans le champ de recherche et scannez
le code-barres : s'il y a exactement un article avec ce code, la fiche s'ouvre aussitôt. La liste s'ouvre sur **Actifs** ; avec **Tous**, vous voyez aussi
les articles qui ne sont plus actifs. Pour chaque article, vous voyez le nom, le code, la famille, le prix de vente et
la quantité en stock.

Un service ou un article de devis n'a pas de stock : la quantité reste vide, et l'article porte son type.

## La fiche article

- **Stock** : en stock, en route (commandé et pas encore livré), le minimum, le stock cible et ce qu'il faut
  recommander. S'il y a moins que le minimum, **Sous le minimum** s'affiche ; si assez est déjà commandé,
  **déjà commandé**.
- Si l'article n'a pas de minimum, la fiche indique qu'il n'y a pas de signal de commande : l'article n'est pas suivi.
- Les **données** : famille, unité, fabricant, EAN, prix de vente et, avec le droit, le prix d'achat.
- **Commandé** : les commandes en cours avec cet article, et ce qui est encore attendu. Un appui ouvre la commande.
- **Derniers mouvements** : les dix dernières réceptions, consommations et corrections, avec leur origine (par exemple
  *Consommation bon de travail 22/10/2026*).

## État du stock

La même liste que l'[état du stock](../inventory/stock-level.md) du back-office : les articles suivis qui passent sous
leur minimum. Elle s'ouvre sur **À recommander** ; avec **Tous**, vous voyez aussi ce qui est déjà commandé et attend la
livraison. Pour chaque article figurent le stock, le minimum et ce qui est en route, et à droite la quantité à
recommander. Un appui ouvre l'article.

## Avec la réservation de stock

Cette partie ne vaut que si la fonction **Réservation de stock** est activée sur la page
[Fonctions](../administration/features.md). L'app montre alors aussi ce que les projets mettent de côté. La réservation
elle-même se fait au bureau, dans l'onglet [Matériel](../work/projects.md#onglet-materiel) d'un projet.

- Sur la **fiche article**, sous **En stock**, figurent aussi **Réservé**, ce que les projets en cours doivent encore
  prendre au magasin, et **Libre**, ce qui reste alors libre. Libre sous zéro s'affiche en rouge : le stock ne couvre pas
  les réservations.
- Le signal de commande compte sur ce qui est libre, comme l'[état du stock](../inventory/stock-level.md#avec-la-reservation-de-stock)
  du back-office. **Sous le minimum** signifie que ce qui est libre passe sous le minimum.
- Si l'article n'a pas de minimum, la fiche indique *Aucun minimum défini : seules les réservations des projets sont
  surveillées.* Si ces réservations ne sont pas couvertes, l'article porte **Stock insuffisant**, et **À recommander**
  indique ce qu'il faut pour les couvrir.
- Dans l'**état du stock**, chaque ligne indique aussi *libre* avec la quantité, par exemple
  *24 en stock · libre -9 · minimum — · en route 0*. Un article sans minimum y figure dès que ses réservations ne sont
  pas couvertes.

## Ma camionnette

Cette partie ne s'applique que si la fonction **Emplacements de stock** est activée sur la page
[Fonctions](../administration/features.md), et que le bureau vous a défini comme **collaborateur attitré** d'une
camionnette (voir [Emplacements de stock](../inventory/stock-locations.md#creer-ou-modifier-un-emplacement)). **Ma
camionnette** figure alors dans le menu, même si vous ne pouvez pas voir le reste du stock.

L'écran montre ce qui se trouve dans votre camionnette selon Nimble : pour chaque article, le nom, le code et la
quantité. Ce que vous enregistrez sur un bon de travail est déduit d'ici. Tirez l'écran vers le bas pour le recharger.
Sans connexion, vous voyez l'état de la dernière fois, avec en haut l'heure de sa mise à jour.

![Ma camionnette dans l'app : Bestelwagen sanitair avec les boutons Charger, Décharger et Compter, et pour chaque article ce qui s'y trouve : 62 m de tube multicouche, 40 raccords à sertir et 2 siphons.](../images/app-bestelwagen-fr.png){ width="320" }

- Une quantité négative s'affiche en rouge : on a déduit plus que ce qu'il y avait. Vous la corrigez vous-même en
  [comptant votre camionnette](#compter-votre-camionnette) ; le bureau peut aussi le faire, par un
  [inventaire](../inventory/stock-locations.md#compter-un-emplacement).
- Vous enregistrez vous-même le matériel chargé ou rapporté, avec **Charger** et **Décharger** (voir ci-dessous). Le
  bureau peut aussi le faire, par un [transfert](../inventory/stock-locations.md#transferer-du-materiel).

### Charger et décharger

Sous l'état figurent deux boutons : **Charger** amène du matériel d'un dépôt vers votre camionnette, **Décharger** le
ramène. Si votre camionnette est vide, seul **Charger** apparaît.

![Charger dans l'app : depuis Magazijn, recherche sur 16, pour chaque article ce qui se trouve au dépôt et dans la camionnette, et en bas À charger avec 20 m de tube multicouche et 10 raccords à sertir, et le bouton Charger dans la camionnette.](../images/app-laden-fr.png){ width="320" }

1. Touchez **Charger** ou **Décharger**.
2. Le dépôt figure en haut : par défaut l'entrepôt principal. Si votre entreprise n'a qu'un seul dépôt, il est
   seulement indiqué, par exemple *Depuis Entrepôt*. S'il y en a plusieurs, vous le choisissez dans la liste.
3. Cherchez un article par nom, code ou EAN, ou touchez l'**icône de scan** et scannez le code-barres. À côté de chaque
   article figure ce qui s'y trouve selon Nimble, par exemple *94 dans Entrepôt · -8 dans votre camionnette*. Si le
   code-barres correspond à un seul article, l'app demande tout de suite la quantité.
4. Touchez l'article, indiquez la quantité et touchez **Ajouter**. L'article passe sous **À charger** ou
   **À décharger**. Si vous choisissez encore le même article, l'app additionne les quantités. La croix retire une
   ligne.
5. Touchez **Charger dans la camionnette** ou **Décharger au dépôt**.

Si tout va bien, il est indiqué **Chargé.** ou **Déchargé.**, et la quantité dans votre camionnette s'adapte.

- Dès qu'un article figure dans le chargement, le dépôt est fixé : un chargement va toujours vers un seul dépôt.
- Si vous prenez plus que ce qui s'y trouve selon Nimble, vous recevez un avertissement, par exemple *Selon Nimble, il
  y a 62 m dans Camionnette sanitaire*. Vous pouvez quand même continuer : ce que vous avez en main compte. L'état
  passe alors sous zéro ; vous le corrigez en [comptant votre camionnette](#compter-votre-camionnette).
- Si Nimble refuse le chargement, par exemple parce qu'un article n'est entre-temps plus actif, la raison s'affiche
  en rouge sous le chargement. Adaptez le chargement et réessayez.

**Sans connexion**, vous pouvez aussi charger et décharger. Vous choisissez alors parmi ce qui se trouve dans votre
camionnette selon Nimble ; la recherche dans tous les articles n'est possible qu'avec une connexion. Après le bouton,
il est indiqué *Enregistré sur votre appareil. Nimble l'enregistre dès qu'il y a du réseau, à l'heure de maintenant.*
Le chargement attend dans [Pas encore envoyé](zonder-bereik.md#pas-encore-envoye) et est enregistré au moment où vous
avez touché le bouton, pas au moment où il part. Sans connexion, l'app ne sait pas ce qui se trouve au dépôt, et ne
vous avertit donc pas au chargement.

### Compter votre camionnette

Si l'état n'est plus correct, vous comptez vous-même votre camionnette. Sous **Charger** et **Décharger**, touchez
**Compter**. L'écran **Compter la camionnette** montre chaque article qui s'y trouve selon Nimble, avec à côté du code
par exemple *Selon Nimble 40 st*, et à droite une case **Compté**.

![Compter la camionnette dans l'app : pour chaque article ce qui s'y trouve selon Nimble et une case Compté ; pour les raccords à sertir, 38 st comptés, avec écart -2 en orange, et en bas 1 sur 3 compté(s) et le bouton Enregistrer le comptage.](../images/app-tellen-fr.png){ width="320" }

1. Pour chaque article compté, indiquez combien il y en a. S'il n'y en a plus, indiquez 0. Une case vide n'est pas
   comptée et ne change rien.
2. Si votre quantité diffère, l'écart s'affiche, par exemple *écart -2*. En bas, vous voyez combien d'articles vous avez
   déjà comptés, par exemple *1 sur 3 compté(s)*.
3. Si votre camionnette contient un article qui ne figure pas dans la liste, cherchez-le par nom, code ou EAN, ou
   scannez le code-barres. Ce que vous trouvez figure sous **Pas dans votre camionnette selon Nimble** ; un toucher le
   place en haut de la liste, prêt à être compté. Un scan d'un article déjà dans la liste place cet article en haut.
4. Touchez **Enregistrer le comptage**.

Pour chaque article compté, Nimble enregistre l'écart avec ce qui se trouve à ce moment dans votre camionnette, et Ma
camionnette montre aussitôt le nouvel état. En bas, il est indiqué combien d'écarts ont été comptabilisés, ou *Aucun
écart : le stock était correct.*

- Le comptage n'est possible **qu'avec une connexion** : Nimble calcule l'écart par rapport à ce qui se trouve dans
  votre camionnette au moment de l'enregistrement. Si l'app montre l'état de la dernière fois, **Enregistrer le
  comptage** est grisé et la raison s'affiche en dessous. Si la connexion tombe pendant l'enregistrement, l'écran reste
  ouvert avec ce que vous avez compté ; réessayez dès qu'il y a du réseau.
- Vous ne comptez que votre propre camionnette. Un dépôt est compté par le bureau, par un
  [inventaire](../inventory/stock-locations.md#compter-un-emplacement).
- Si Nimble refuse le comptage, la raison s'affiche en rouge au-dessus du bouton.

## Erreurs fréquentes

!!! warning "L'état du stock est vide"
    Seuls les articles avec un minimum sont suivis. Définissez un minimum sur la [fiche article](../inventory/articles.md)
    dans le back-office.

!!! warning "Le prix d'achat manque"
    Il ne s'affiche que pour qui a *Voir les marges et prix de revient*, comme dans le back-office.

!!! warning "Ma camionnette ne figure pas dans le menu"
    Vous n'êtes le collaborateur attitré d'aucune camionnette active, ou la fonction Emplacements de stock est désactivée.
    Le bureau définit le collaborateur attitré dans [Emplacements de stock](../inventory/stock-locations.md).

## Voir aussi

- [Articles](../inventory/articles.md) et [État du stock](../inventory/stock-level.md) dans le back-office
- [Achats](inkoop.md) : les commandes
- [Aperçu et planification](overzicht.md) : la carte Sous le stock minimum
