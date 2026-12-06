# Demandes de prix

Avec une **demande de prix**, vous demandez les mêmes postes à plusieurs fournisseurs ou sous-traitants, vous enregistrez la réponse
de chacun, vous comparez les réponses et vous choisissez. Vous reprenez ensuite les prix dans votre devis ou vous créez directement une
commande.

!!! info "Une fonction"
    Les demandes de prix sont une [fonction](../administration/features.md) : votre administrateur l'active sous
    **Administration → Fonctions**. Si elle est désactivée, **Demandes de prix** n'apparaît pas dans la barre latérale et vous envoyez
    depuis un devis une simple [demande de prix à un fournisseur](../sales/quotes.md#une-demande-de-prix-a-un-fournisseur).

## Ouvrir l'écran

Cliquez dans la barre latérale sur **Achats → Demandes de prix**. Il vous faut le droit de consulter les devis ou les achats. Les
montants sont visibles avec le droit **Voir les marges et prix de revient**.

![La liste Demandes de prix avec deux demandes. PA-2026-0002 est En cours : Sanitaire salle de bain premier étage, sur le projet P2026-001, 1 sur 2 ont répondu. PA-2026-0001 est Choisie : Chaudière, pompes et thermostat, sur le devis OFF-2026-0011, 2 sur 3 ont répondu.](../images/prijsaanvragen-fr.png)

## La liste

Pour chaque demande figurent le **Numéro**, le **Statut**, la **Description**, le **Devis** ou le **Projet** auquel elle appartient,
**Réponse avant le**, combien de participants ont répondu (**Réponses**) et si une réponse est **En retard**.

En haut figurent les demandes en brouillon et en cours, la date de réponse la plus proche d'abord. En dessous, les demandes choisies.
Les demandes annulées s'affichent avec la case **Également les annulées**.

## Créer une demande de prix

### Depuis un devis

1. Ouvrez le devis et enregistrez-le : la demande part du devis enregistré. Il vous faut le droit de modifier le devis.
2. Choisissez sous **Plus…** l'action **Demande de prix…**.
3. Remplissez **Que demandez-vous ?**, **Réponse souhaitée avant le** et éventuellement déjà un premier fournisseur ou sous-traitant.
4. Choisissez sous **Quels blocs partent ?** les blocs du devis. Leurs lignes deviennent les postes, sans prix.
5. Cliquez sur **Créer la demande de prix**. La fiche de la demande s'ouvre, en brouillon.

### Depuis un projet

Après l'acceptation, le travail doit encore être commandé, et le prix du devis était une estimation. Dans l'onglet **Matériel** du
[projet](../work/projects.md), cliquez sur **Demande de prix**. Vous voyez le bouton si vous pouvez modifier le projet et les
achats.

- Choisissez sous **À partir d'un devis accepté** un devis du projet et les blocs qui partent. Chaque devis y figure avec son numéro,
  sa date et son total.
- Ou laissez le champ vide et ajoutez ensuite vous-même les postes sur la fiche.

Cliquez sur **Créer la demande de prix**. La demande est liée au projet.

## La fiche

En haut figurent le numéro, la description, le statut et le nombre de participants qui ont déjà répondu. Si un choix est fait, on y
voit qui a été choisi et par qui.

Dans l'onglet **Général** :

- **Description** et **Réponse avant le**.
- Le **Devis** ou le **Projet**, et les **Commandes** issues de la demande.
- **Note interne** : n'est pas envoyée aux fournisseurs.

![La fiche de PA-2026-0001 au statut Choisie, avec en haut que Sanitaire Dépôt Belgique SRL a été choisi et par qui. Sous Participants, trois fournisseurs avec leur statut, l'envoi et leur réponse. Sous Comparaison, par poste le prix unitaire de Thermotech Distribution SA, dans le total chez Sanitaire Dépôt, et en bas les totaux, avec le total le plus bas avec frais supplémentaires en vert. En bas les boutons Reprendre dans le devis, Créer une commande, Retirer le choix et Supprimer.](../images/prijsaanvraag-fiche-fr.png)

### Les postes

Les postes sont ce que chaque participant reçoit : description, quantité et unité, sans prix. En brouillon, vous ajoutez ou retirez un
poste. Dès le premier envoi, les postes sont figés : pour d'autres postes, créez une nouvelle demande.

### Les participants

Choisissez un fournisseur ou un sous-traitant et cliquez sur **Ajouter**. Chaque participant a un statut : **À envoyer**, **Envoyée**,
**A répondu** ou **A décliné**.

- **Envoyer** envoie la demande à ce participant, avec le modèle **Demande de prix à un fournisseur** de vos
  [modèles d'e-mail](../settings/mail-templates.md). L'e-mail figure ensuite sous **E-mails** de la demande.
- **Marquer comme envoyée** sert quand le participant a reçu la demande par un autre moyen, par exemple par téléphone.
- **Décline** : le participant ne fait pas de prix.
- Un participant qui n'a encore rien reçu se retire à nouveau.

Si la date **Réponse avant le** est passée et qu'un participant contacté n'a pas encore répondu, il est **En retard**.

## Enregistrer une réponse

Cliquez chez le participant sur **Enregistrer la réponse** (ou **Modifier la réponse**).

- Indiquez pour chaque poste un **Prix unitaire** : Nimble calcule alors lui-même le **Total HTVA**. Ou indiquez seulement le total.
- **Frais supplémentaires**, **Délai de livraison**, **Valable jusqu'au** et une **Remarque** ne sont pas obligatoires.
- Si votre entreprise peut utiliser l'IA, glissez l'offre du participant (pdf ou photo) dans la fenêtre. Nimble remplit le total, et
  les prix par poste si son offre correspond ligne par ligne aux postes. Vérifiez-les et cliquez sur **Enregistrer**. Le fichier
  rejoint les **Pièces jointes** de la demande.

![La fenêtre Réponse de Sanitaire Dépôt Belgique SRL : par poste la quantité, l'unité, un prix unitaire et une remarque. En dessous le Total HTVA, calculé à partir des prix par poste, et les champs Frais supplémentaires, Délai de livraison, Valable jusqu'au et Remarque.](../images/prijsaanvraag-antwoord-fr.png)

## Comparer et choisir

La **Comparaison** met les réponses côte à côte : par poste le prix unitaire de chaque participant, et en bas le total, les frais
supplémentaires, le total avec frais supplémentaires, le délai de livraison et la validité. Le prix le plus bas par poste et le total le
plus bas avec frais supplémentaires sont en vert. Si un participant n'a donné qu'un total, les postes indiquent **dans le total**.

Cliquez au-dessus d'un participant qui a répondu sur **Choisir**. Les participants et leurs réponses sont ensuite figés. Si vous
choisissez plus tard un autre participant avec **Choisir** au-dessus de sa colonne, il remplace le choix. **Retirer le choix** remet la
demande en cours.

## Reprendre dans le devis

Sur une demande choisie issue d'un devis, **Reprendre dans le devis** place les prix du participant choisi comme prix de revient sur
les lignes du devis. Il vous faut le droit **Voir les marges et prix de revient**.

1. Le devis s'ouvre, dans sa version la plus récente, avec la fenêtre de reprise des prix.
2. Pour chaque poste figure la **Ligne du devis** correspondante, avec le prix de revient actuel et le nouveau. Si Nimble n'a pas
   trouvé la ligne, choisissez-la vous-même. Si la quantité du devis a changé, c'est indiqué : vérifiez si le prix vaut encore.
3. Une ligne sans prix de vente en reçoit un avec la **Marge** que vous indiquez. Nimble propose la **Marge verte à partir de (%)** de
   la [fiche de votre entreprise](../settings/company-profile.md). C'est la marge sur le prix de vente, comme avec **Afficher les
   marges**.
4. Si le participant n'a donné qu'un total, ou compte des frais supplémentaires, une partie est répartie selon la valeur de vente des
   lignes. C'est une estimation, indiquée comme telle.
5. Cliquez sur **Reprendre** et enregistrez le devis.

Si le devis est déjà envoyé et que seuls des prix de revient ont changé, Nimble l'enregistre sans demander de nouvelle version : le
client ne voit pas les prix de revient. Un devis accepté ou clôturé ne change plus ; commandez alors chez le participant choisi.

![La fenêtre pour reprendre les prix de Sanitaire Dépôt Belgique SRL depuis PA-2026-0001. En haut le message qu'une partie des prix est répartie, parce que le participant n'a donné qu'un total. Par poste la ligne du devis, le prix de revient actuel et le nouveau avec la mention réparti, et le prix de vente.](../images/prijsaanvraag-overnemen-fr.png)

## Créer une commande

Sur une demande choisie, **Créer une commande** crée une commande chez le participant choisi.

1. Chaque poste coché devient une ligne de commande au prix de la réponse. Si le participant n'a donné qu'un total, le prix par poste
   est réparti : vérifiez-les dans la commande. Les frais supplémentaires ne sont pas sur les lignes ; ajoutez-les si le fournisseur
   les facture.
2. Une ligne de commande demande un article. Si un poste n'en a pas, choisissez un article, ou cliquez sur **Nouvel article** : avec le
   code, le nom, la famille, l'unité et éventuellement **Service**, vous le créez tout de suite. L'article n'a pas de prix d'achat : un
   prix issu d'une seule demande n'est pas un prix catalogue. Il vous faut pour cela le droit de modifier les articles.
3. Cliquez sur **Vers la commande**. Une nouvelle [commande](purchase-orders.md) s'ouvre, remplie. Saisissez le **Numéro** et cliquez
   sur **Enregistrer**.

Le prix sur la fiche article ne change pas. La commande figure ensuite sous **Commandes** sur la demande.

![La fenêtre Commander chez Sanitaire Dépôt Belgique SRL avec le message que le prix par poste est réparti. Trois postes cochés avec leur quantité, le prix unitaire réparti et l'article. En bas Vers la commande et Annuler.](../images/prijsaanvraag-bestellen-fr.png)

## Suivi

Si un participant contacté ne répond pas avant la date **Réponse avant le**, la tournée du matin crée le lendemain une tâche pour la
personne qui a envoyé la demande. La tâche se coche d'elle-même à la réponse ou au refus de ce participant, à un choix et à une
annulation. Nimble n'envoie rien au fournisseur.

Votre administrateur active ou désactive ces tâches avec **Suivre les demandes de prix sans réponse** sous
[Administration → Suivi](../administration/lead-follow-up.md). Par défaut, c'est activé.

## Annuler, rouvrir et supprimer

- **Annuler la demande** : une demande en cours qui n'est plus nécessaire. Rien n'est envoyé aux participants. **Rouvrir** la remet en
  cours. Une demande choisie ne s'annule qu'après **Retirer le choix**.
- **Supprimer** met la demande à la [corbeille](../administration/recycle-bin.md). Un brouillon se supprime au lieu de s'annuler. Si une
  commande est issue de la demande, supprimez d'abord la commande.

## Le journal

Sous **Journal** figurent les **Tâches**, **Notes**, **Pièces jointes** et **E-mails** de la demande, et l'**Historique** : qui a
modifié la demande, et par fournisseur quand elle a été envoyée et répondue, avec le total.

Sur un devis et un projet, l'onglet **Demandes de prix** sous **Journal** montre leurs demandes.

## Erreurs fréquentes

!!! warning
    - **Modifier un poste après l'envoi.** Ce n'est pas possible : les participants ont déjà reçu ces postes. Créez une nouvelle
      demande.
    - **Ne pas voir les montants.** Il faut pour cela le droit Voir les marges et prix de revient.
    - **Annuler un brouillon.** Rien n'est encore parti : supprimez le brouillon.
    - **Reprendre dans un devis accepté.** Les prix de revient d'un devis accepté sont figés. Créez une commande chez le participant
      choisi.

!!! info "Droits par action"
    Avec la fonction **Droits par action** activée, l'envoi demande le droit **Envoyer des documents** et l'approbation le droit
    **Approuver et finaliser**, en plus du droit de modification. Sans ce droit, vous ne voyez pas le bouton. Voir
    [Envoyer et approuver](../administration/roles.md#envoyer-et-approuver).

## Voir aussi

- [Devis](../sales/quotes.md)
- [Projets](../work/projects.md)
- [Commandes](purchase-orders.md)
- [Fonctions](../administration/features.md)
