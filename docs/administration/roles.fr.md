# Rôles

Un rôle est un ensemble de droits. Vous attribuez un rôle à un utilisateur plutôt que d'accorder chaque droit séparément — ainsi, pour un nouveau collègue, vous ne faites qu'un seul choix.

## Ouvrir l'écran

1. Cliquez sur **Administration** en bas de la barre latérale.
2. Dans le groupe **Données et accès**, cliquez sur la tuile **Rôles**.

L'écran s'appelle **Rôles & droits**. Il est divisé en trois colonnes : **Rôles**, **Droits** et
**Utilisateurs avec ce rôle**.

!!! info "Pour les opérateurs ADM : choisir d'abord un tenant"
    Un opérateur voit en haut la liste **Tenant**. Tant que **— choisir un tenant —** est affiché, les colonnes
    n'apparaissent pas. En tant qu'administrateur de votre propre entreprise, vous ne voyez pas cette liste ;
    vous travaillez directement dans votre propre environnement.

## Créer un rôle

Saisissez le nom dans le champ **Nouveau rôle** sous la liste **Rôles** et cliquez sur **Ajouter**. Le nouveau
rôle apparaît dans la liste.

## Le rôle système

Un rôle porte un cadenas (🔒) : le rôle système pour l'administration de votre environnement. Ce rôle possède
**automatiquement tous les droits** attribuables. Vous ne pouvez pas modifier ses droits ni supprimer le rôle ;
les nouveaux droits s'y ajoutent d'office.

Le dernier utilisateur ayant le rôle système ne peut pas se retirer ce rôle lui-même : l'écran refuse, explique
pourquoi et laisse la case cochée. Attention : l'écran compte qui porte le rôle, pas qui est encore actif. Si le seul
autre administrateur est désactivé, donnez d'abord le rôle à quelqu'un d'autre.

Pour ne donner qu'une partie de l'administration à quelqu'un, créez un rôle distinct.

## Attribuer des droits

Cliquez sur un rôle dans la liste. Au milieu apparaît **Droits — {nom du rôle}** : des cases à cocher, groupées
par partie de Nimble. Cochez ce que ce rôle peut faire et cliquez sur **Enregistrer les droits**. En cas de
succès, la mention **✓ enregistré** s'affiche.

## Ce que fait un droit

Un droit que vous **décochez** masque l'écran **et** le bloque. L'entrée de menu disparaît, et celui qui saisit l'adresse directement n'entre pas davantage. Vous ne devez donc pas raisonner séparément en « visible » et « accessible » : c'est un seul et même réglage.

## Consulter ou modifier

Chaque domaine de Nimble possède **deux** droits, et la différence compte :

| Droit | Ce qu'il donne |
|---|---|
| **Consulter** | L'écran s'ouvre et tout est lisible. Aucun bouton pour ajouter, enregistrer ou supprimer |
| **Modifier** | En plus : créer de nouveaux enregistrements, enregistrer des modifications, supprimer |

Dans le groupe **Achats**, les deux droits valent ensemble pour les commandes, les factures d'achat et les paiements sortants. Qui a **Modifier les achats** approuve donc aussi les factures d'achat et fait le lettrage des paiements sortants.

**Modifier ne remplace pas consulter — il s'y ajoute.** Qui peut modifier a aussi besoin du droit de consultation, sinon l'écran ne s'ouvre pas.

Vous composez ainsi les rôles que vous avez en tête : un commercial qui rédige des devis mais consulte seulement le planning, un chef d'équipe qui remplit des bons de travail sans toucher à la facturation, un comptable qui lit partout.

Un droit du groupe **Travail** porte sur une action et non sur un domaine : **Approuver les heures**. Il donne les boutons pour
approuver des heures et retirer une approbation, sur le [relevé des heures](../work/timesheet.md#approuver-les-heures) et sur le bon de
travail. Il s'ajoute à **Voir les ordres et bons de travail**, et ne compte qu'avec la fonction **Approbation des heures**
activée sur la page [Fonctions](features.md).

**Voir le type et la remarque des absences** ne porte pas non plus sur un domaine : il détermine si quelqu'un voit qu'un collègue
est malade, ou seulement qu'il est absent. Le rôle intégré **Utilisateur** ne l'a pas ; qui peut modifier les collaborateurs voit
toujours le type. Plus d'explications dans [Absences](../work/absences.md#qui-voit-le-type-et-la-remarque).

!!! tip "Quelqu'un ne voit plus de boutons ?"
    C'est que son rôle porte le droit de consultation mais pas celui de modification pour ce domaine. Cochez-le sous **Droits** et demandez à la personne de se reconnecter.

## Envoyer et approuver

Avec la fonction **Droits par action** activée sur la page [Fonctions](features.md), deux actions demandent un droit propre, dans le
groupe **Général**. Un collaborateur prépare ainsi un devis ou une facture, et un collègue qui a le droit l'envoie ou l'approuve.

| Droit | Ce qu'il demande |
|---|---|
| **Envoyer des documents** | Envoyer par e-mail un devis, un bon de commande, un bon de livraison, une facture, un état d'avancement ou une demande de prix, envoyer un devis pour signature, envoyer une facture via Peppol, envoyer ou enregistrer un rappel, marquer un document comme envoyé, soumettre un état d'avancement, mettre une commande sur **Commandé**, et envoyer au client le début de chantier ou le procès-verbal de réception |
| **Approuver et finaliser** | Accepter, refuser ou rouvrir un devis, finaliser une facture ou une note de crédit, la remettre en brouillon ou l'annuler, approuver un état d'avancement ou retirer l'approbation, approuver ou refuser des travaux supplémentaires sur le bon de travail, approuver une facture d'achat pour paiement, et créer ou retirer un fichier de paiement |

Les deux s'ajoutent **au droit de modification** du domaine : qui ne peut pas modifier les factures n'envoie pas de facture, même avec
**Envoyer des documents**. Qui n'a pas le droit ne voit pas les boutons de cette action. Il en va de même dans l'application mobile :
approuver une facture d'achat et décider de travaux supplémentaires y demandent aussi **Approuver et finaliser**.

**Approuver les heures** garde son propre droit, et supprimer ne demande pas de droit à part : cela reste lié au droit de modification.

Lorsque vous activez la fonction **pour la première fois**, chaque rôle qui peut envoyer ou approuver à ce moment reçoit le droit. Rien ne
change donc pour vos utilisateurs : vous décochez ensuite dans les rôles ce qui n'est pas permis. Si vous désactivez puis réactivez la
fonction plus tard, vos choix restent. Fonction désactivée, les deux droits ne comptent pas, et le droit de modification du domaine suffit.

!!! info "Les devis dont la marge est trop basse"
    Avec la fonction **Approbation sous la marge minimale** activée, le droit **Approuver les devis sous la marge minimale** compte, dans le
    groupe **Ventes**. Par défaut, seul l'administrateur le possède. Voir
    [Approbation sous la marge minimale](../sales/quotes.md#approbation-sous-la-marge-minimale).

## Uniquement ses propres ventes

Avec la fonction **Un vendeur ne voit que ses propres ventes** activée sur la page [Fonctions](features.md), un utilisateur sans le droit
**Voir toutes les ventes (leads, devis, projets de tous)**, dans le groupe **Ventes**, ne voit que :

- les leads dont il est le vendeur, et les leads sans vendeur ;
- les devis dont il est le vendeur. Un devis avec des versions ou des variantes reste un tout ;
- les projets dont il est le vendeur, aussi dans le planning, les ordres de travail et les bons de travail ;
- ce qui appartient à ces devis et projets : documents, photos, mails, demandes de prix, travaux supplémentaires et entretien. Pour
  les tâches, il voit les siennes, celles qu'il a créées et celles d'un dossier qu'il peut voir.

S'il crée un devis ou un projet sans vendeur, il en devient le vendeur.

La recherche ne trouve que ceux-là. Dans l'application mobile et dans [Outlook](../getting-started/outlook.md) aussi, il ne voit que ceux-là. S'il ouvre malgré tout la fiche d'un collègue par un lien, il lit *Pas d'accès : ceci est au nom
d'un autre vendeur.* Dans **Statistiques** ne reste que l'onglet **Aperçu des ventes**, avec ses propres chiffres, et sur le tableau de
bord les chiffres de toute l'entreprise disparaissent.

Qui ne peut pas consulter les leads, les devis et les projets, comme un collaborateur de terrain ou un maître d'ouvrage, ne remarque
rien.

Quand vous activez la fonction pour la première fois, chaque rôle propre qui peut consulter les leads, les devis ou les projets reçoit
le droit **Voir toutes les ventes**. Ainsi rien ne change tant que vous ne retirez pas le droit d'un rôle. Donnez donc à un nouveau
vendeur un rôle sans ce droit.

## Attribuer des utilisateurs

À droite, sous **Utilisateurs avec ce rôle**, figurent tous les utilisateurs de votre environnement avec une
case à cocher. Après chaque nom, des libellés indiquent les rôles que cette personne porte actuellement.

Cochez un utilisateur pour lui donner ce rôle, ou décochez-le pour le lui retirer. Si **Aucun utilisateur pour
l'instant.** s'affiche, votre environnement n'a pas encore d'utilisateurs.

## Supprimer un rôle

Sélectionnez le rôle et cliquez sous la liste sur **Supprimer le rôle**. Ce bouton n'apparaît pas pour le rôle
système. Donnez d'abord un autre rôle aux utilisateurs qui portent ce rôle.

## Erreurs fréquentes

!!! warning
    **Ne retirez pas votre propre dernier droit d'administration.** Si vous portez un rôle personnalisé avec le droit de gérer les rôles et que vous décochez ce droit, vous ne pourrez plus le rétablir vous-même. Faites-le alors par quelqu'un qui porte le rôle système.

!!! info
    **Le moment où une modification prend effet dépend de ce que vous modifiez.**

    - **Si vous cochez ou décochez un droit sur un rôle**, cela s'applique immédiatement. Qui travaille à ce moment-là le voit après avoir rafraîchi son écran — inutile de se déconnecter.
    - **Si vous attribuez un autre rôle à quelqu'un**, cela ne s'applique qu'à sa prochaine connexion. Demandez à la personne de se déconnecter et de se reconnecter si c'est urgent.

## Voir aussi

- [Utilisateurs](users.md) — créer des utilisateurs (pour les opérateurs ADM)
- [Administration](platform-management.md)
