# Factures

Une facture de vente est ce que vous envoyez au client pour être payé. Nimble suit ce qui reste dû, quand la
facture est partie et avec quelle communication le client paie. Une note de crédit se traite sur le même
écran.

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **Ventes → Factures**.

## La liste

![La liste Factures de vente avec les colonnes Numéro, Type, Client, Date, Communication, Échéance, Solde ouvert et Statut ; on y voit un brouillon sans numéro, une note de crédit avec un montant négatif, une facture avec l'étiquette Garantie, une facture ouverte et une facture payée, et une facture échue avec la coche pour la marquer comme payée.](../images/facturen-lijst-fr.png)

| Colonne | Ce que vous voyez |
|---|---|
| **Numéro** | Le numéro de facture. Un brouillon n'en a pas encore ; une note de crédit commence par `CN-` |
| **Type** | **Facture**, **Note de crédit** ou **Acompte** (une facture d'acompte, voir [Devis](quotes.md)) |
| **Client** | Pour qui est la facture |
| **Date** | La date de facture |
| **Communication** | La communication structurée avec laquelle le client paie |
| **Échéance** | Quand vous attendez le paiement |
| **Solde ouvert** | Ce qui reste à payer, après déduction des paiements enregistrés |
| **Statut** | Brouillon, Émise ou Payée, avec une étiquette lorsque quelque chose demande votre attention |

Dans la colonne **Solde ouvert**, vous pouvez rencontrer :

- **—** pour un brouillon : il n'a pas encore été remis au client, rien n'est donc dû.
- **Payée** : tout est rentré.
- Un montant en **rouge** : la facture a dépassé sa date d'échéance.
- Un montant **négatif** pour une note de crédit : ce qui reste à compenser ou à rembourser.
- L'étiquette **Montant inconnu** pour une facture émise de 0,00 €. Survolez-la pour lire l'explication. Si une telle facture
  est réglée, voir [Clôturer une facture sans montant](#cloturer-une-facture-sans-montant).

Dans la colonne **Statut**, l'étiquette **Échue** s'ajoute à une facture émise dont la date d'échéance est
dépassée, et **Sans échéance** lorsqu'aucune date d'échéance n'est complétée. Une note de crédit ne reçoit
aucune des deux étiquettes : elle n'est jamais échue, et son montant ne figure jamais en rouge.

Si le client a retenu une garantie, l'étiquette **Garantie** apparaît. Survolez-la pour voir le montant et la date
de libération. Après cette date, l'étiquette devient **Garantie libérée**. Voir [Une garantie retenue](#une-garantie-retenue).

Si la facture est partie via Peppol, le statut de livraison figure aussi : **Livrée** (vert), **En cours** (bleu) ou **Non livrée**
(rouge). Survolez-le pour voir le statut tel qu'il figure sur la fiche. Voir [Envoyer via Peppol](#envoyer-via-peppol).

Au-dessus de la liste figurent :

- **Facturer un devis** — crée une facture sur la base d'un devis accepté.
- **Nouvelle facture** — ouvre une fiche vide. Sous **Type**, vous choisissez Facture ou Note de crédit.
- Une liste de choix à côté du titre : **Tous les types**, **Factures ouvertes**, **Factures uniquement**,
  **Notes de crédit uniquement**, **Factures avec garantie** ou **Garantie possible (5 % ouvert)**. **Factures ouvertes**
  affiche uniquement les factures sur lesquelles il reste quelque chose à payer, garantie retenue comprise. Les notes de
  crédit n'y figurent pas.
  Si votre entreprise envoie ses factures via Peppol, **Non livrées via Peppol** y figure aussi : les factures et notes de crédit
  dont le dernier envoi a échoué.
- **Exporter**, les boutons de filtre et le champ de recherche.

Pour une facture émise avec un solde ouvert, un bouton avec une coche figure à droite, **Marquer comme payée** (ce nom
apparaît quand vous survolez le bouton) : voir
[En un clic depuis la liste](#en-un-clic-depuis-la-liste).

**Double-cliquez** une ligne pour ouvrir la facture. À droite de la liste se trouve la barre étroite
**Journal** : dépliez-la pour voir les tâches, notes, pièces jointes, e-mails et l'historique de la facture
sélectionnée dans la liste.

### Les statuts

| Statut | Ce qu'il signifie |
|---|---|
| **Brouillon** | Pas encore émise. La facture n'a pas encore de numéro et vous pouvez tout modifier |
| **Émise** | Elle a reçu un numéro et est verrouillée |
| **Payée** | Le montant complet a été reçu |
| **Annulée** | Annulée par le passé. Une facture qui porte un numéro ne peut plus être annulée. Voir [Annuler une facture](#annuler-une-facture) |

Vous définissez vous-même le texte des statuts dans [Statuts de facture](../administration/invoice-status.md).

!!! warning "Un brouillon n'a volontairement pas encore de numéro"
    Le numéro de facture n'est attribué qu'au moment où vous finalisez la facture. Ainsi la série ne
    présente aucun trou : un brouillon que vous jetez n'a jamais eu de numéro. Un trou dans une série de
    factures est, sur le plan comptable, une facture que quelqu'un doit justifier.

## Facturer un devis

Cliquez sur **Facturer un devis**. Dans la fenêtre, choisissez sous **Devis** un devis accepté qui
n'a pas encore été facturé, puis cliquez sur **Créer**. Nimble crée un brouillon de facture avec les lignes
du devis et l'ouvre. Le projet et **Votre référence** du devis suivent.

Pour facturer d'abord un acompte, choisissez **Facture d'acompte** sous **Type** et cliquez sur **Continuer**. Le devis
s'ouvre avec la fenêtre d'acompte : voir [Facturer un acompte](quotes.md#facturer-un-acompte). Si le projet est facturé
par état d'avancement, aucun acompte n'est possible, et Nimble l'indique.

Si aucun devis n'est prêt, la fenêtre l'indique : seul un devis accepté qui n'a pas encore été facturé
figure dans la liste.

Vous pouvez aussi facturer un devis accepté depuis le devis lui-même, avec **Facturer** — voir
[Devis](quotes.md).

## Facture à partir de bons de livraison

Vous facturez des [bons de livraison](../inventory/delivery-notes.md) livrés depuis le bon lui-même, avec **Créer une
facture**. Vous choisissez les bons livrés du même client qui figurent ensemble sur la facture. Nimble crée un brouillon de
facture avec, pour chaque bon, une ligne de titre et ses lignes, aux prix d'un accord de prix, des prix de vente dégressifs
ou du prix de vente de l'article. Voir [Créer une facture](../inventory/delivery-notes.md#creer-une-facture).

## Des travaux supplémentaires sur une facture

Avec la fonction **Facturer les travaux supplémentaires** activée, vous portez les travaux approuvés sur une nouvelle facture depuis
le projet, ou vous les ajoutez à une facture encore en brouillon. Voir
[Facturer les travaux supplémentaires](../work/extra-work.md#facturer-les-travaux-supplementaires).

## La fiche de facture

![La fiche de F-2026-0003 : statut Émise et verrouillée, avec les blocs Données de la facture, Paiement et envoi et Lignes.](../images/factuur-fiche-fr.png)

En haut figurent le numéro, le client, la date et le statut, et à droite le **Total TVAC**. Après le statut, une
facture émise porte la mention **verrouillée**, une note de crédit l'étiquette **Note de crédit** et une facture
d'acompte l'étiquette **Acompte**.

La fiche comporte les onglets **Général** et **Journal**. Sous **Journal** se trouvent **Tâches**, **Notes**,
**Pièces jointes**, **E-mails** et **Historique** ; leur fonctionnement est décrit dans
[Travailler avec une fiche](../fiches.md). Sous **E-mails** figurent les e-mails par lesquels vous avez envoyé la
facture au client et les [rappels](reminders.md) pour cette facture.

### Le bloc Données de la facture

| Champ | Remarque |
|---|---|
| **Numéro** | Sur un brouillon figure *— recevra un numéro lors de la finalisation* |
| **Client** | Obligatoire. Pour qui est la facture. Sous le champ se trouve **Vers la fiche client** : vous y corrigez le client, par exemple son numéro de TVA. Si vous avez des modifications non enregistrées, Nimble vous demande d'abord si vous voulez quitter la page. Le bouton figure aussi sur une facture verrouillée |
| **Adresse** | Visible uniquement si le client a des [adresses](../relations.md#onglet-adresses) supplémentaires. Vide = l'adresse de facturation par défaut du client, ou son adresse principale s'il n'en a pas ; le texte gris indique de quelle adresse il s'agit. Ou choisissez une autre adresse du client. Le champ fonctionne de la même manière sur une note de crédit. Lorsque vous finalisez la facture, l'adresse est fixée : elle y figure alors comme texte, suivie de *enregistrée sur le document*. Une réimpression montre cette adresse, même si le client déménage ; si vous remettez la facture en brouillon, elle suit à nouveau la fiche de relation. Une facture électronique via Peppol porte cette adresse comme adresse de l'acheteur |
| **Projet** | Facultatif. Si la facture se rattache à un projet, elle compte dans la situation financière de ce projet |
| **Votre référence** | La référence du client : son numéro de bon de commande, son dossier ou son chantier. Elle est reprise du devis ou de l'état d'avancement ; une note de crédit la reprend de sa facture. Elle figure sur la facture près des dates, et la facture électronique la porte comme référence du client. Vous pouvez encore la compléter ou la modifier sur une facture émise — elle y est enregistrée aussitôt. Sur une facture verrouillée, c'est le seul champ qui n'est pas grisé, avec cette explication en dessous |
| **Date** | Obligatoire. La date de facture ; aujourd'hui pour une nouvelle facture |
| **Date de la prestation** | Quand le travail a été livré ou achevé. Vide = identique à la date de facture |
| **Date d'échéance** | Quand vous attendez le paiement. Lorsque vous choisissez un client, Nimble la propose |
| **Note** | Une note interne. Elle n'apparaît pas sur la facture |

!!! info "Comment la date d'échéance est proposée"
    Nimble compte à partir de la date de facture avec le délai de paiement du client. Si le client n'a pas
    de délai propre, celui de la [fiche d'entreprise](../settings/company-profile.md) s'applique. S'il n'y a
    de délai nulle part, le champ reste vide et un texte indique que vous devez compléter l'échéance
    vous-même. Sans échéance, la facture ne peut pas être finalisée.

    Si vous modifiez ensuite la date de facture, l'échéance suit tant qu'elle est encore la proposition. Si vous l'avez choisie
    vous-même ou vidée, elle reste telle quelle. Si elle précède la date de facture, une phrase rouge sous le champ l'indique.

!!! warning "La date de la prestation n'est pas un champ ordinaire"
    Si la date à laquelle vous avez livré diffère de la date de facture, cette date **doit** figurer sur
    la facture. Chez un entrepreneur qui pose en mars et facture en avril, c'est la règle et non
    l'exception — et cette date détermine dans quelle déclaration TVA l'opération se range.

### Le bloc Paiement et envoi

| Champ | Ce que c'est |
|---|---|
| **Solde ouvert** | Ce que le client doit encore payer, en rouge avec **Échue** si l'échéance est dépassée — pas sur une note de crédit. Si tout est rentré, il indique **Payée**. S'il y a des paiements, *Déjà payé* et le montant figurent en dessous ; sur une note de crédit, *Remboursé* ou *Compensé*. Si le client a retenu une garantie, *Dont garantie retenue* figure en dessous, avec le montant et la date de libération |
| **Communication structurée** | Le numéro avec lequel le client paie. Nimble l'attribue automatiquement à l'enregistrement ; il n'est pas modifiable |
| **Envoyée** | Quand, par quelle voie et à qui la facture est partie. Si le champ n'apparaît pas, elle n'a pas encore été marquée comme envoyée |
| **Vers la comptabilité** | Uniquement avec la fonction **Adresse comptable** activée, dès que la facture est partie vers l'adresse comptable : quand et vers quelle adresse. Voir [Vers la comptabilité](#vers-la-comptabilite) |
| **Notes de crédit** | Les notes de crédit rattachées à cette facture, avec leur montant. Cliquez un numéro pour l'ouvrir |
| **Relative à la facture** | Uniquement sur une note de crédit : la facture à laquelle elle renvoie |
| **État d'avancement** | Uniquement sur une note de crédit qui a libéré un état d'avancement : l'état que vous pouvez facturer à nouveau |

Le solde ouvert n'apparaît que sur une facture numérotée.

### Le bloc Lignes

Par ligne, vous voyez l'article ou la description, la quantité, l'unité, le code TVA, le prix unitaire et le
sous-total. Les lignes de titre reprises d'un devis n'ont pas de montant. En bas figurent le total hors TVA,
la TVA par taux et le total TVA comprise, avec la mention légale du code TVA en dessous.

!!! info "Comment la TVA est calculée"
    Nimble calcule la TVA une fois par taux : sur la somme des lignes à ce taux, arrondie au cent. C'est
    aussi le calcul de la norme européenne pour les factures électroniques. Les factures et devis établis
    auparavant calculaient la TVA par ligne et gardent leurs montants — une facture émise ne change jamais. Une
    note de crédit calcule comme la facture qu'elle corrige.

Sur un brouillon, vous pouvez encore adapter les lignes :

- Modifiez la **description** directement dans la ligne. Cliquez sur **+ précision** sous la description pour un texte
  plus long, sur plusieurs lignes. Cette précision figure sur la facture sous la description.
- Saisissez ou modifiez l'**unité** directement dans la ligne (m², pc, h, …).
- Modifiez la **quantité** et le **prix** directement dans la ligne. Ils ne sont fixes que pour un acompte déduit.
- Choisissez un autre code **TVA** par ligne, ou supprimez la ligne avec le ✕ rouge.
- Si toutes les lignes doivent changer de TVA, choisissez **Plus…** → **TVA pour toutes les lignes…**. Choisissez le
  code, cliquez sur **Appliquer** puis sur **Enregistrer**. Les lignes de titre restent inchangées.
- Ajoutez une ligne avec la rangée de saisie en bas : **Article**, **Description**, **Quantité**, **Unité**,
  **Prix** et **TVA**, puis cliquez sur **Ajouter une ligne**.

Lors de l'ajout :

- Un article n'est pas obligatoire. Un poste comme « Acompte » ou « Installation de chantier » se saisit
  simplement sous Description.
- Une **Quantité** négative est une déduction, par exemple « Déduction de l'acompte facture … » avec la quantité −1 et le
  montant comme prix. Seule la quantité 0 n'est pas possible.
- Si vous laissez Description vide, le nom de l'article est repris.
- Si vous laissez Prix vide, le prix de vente de l'article s'applique. Si vous laissez Unité vide, l'unité est
  reprise de l'article ; une ligne sans article reçoit l'unité que vous saisissez.
- Si vous ne choisissez pas de code TVA, la ligne reçoit celui de la dernière ligne de la facture. La première ligne reçoit le
  code TVA du client, si la fonction **TVA par client** est activée et qu'un code figure sur la
  [fiche client](../relations.md#bloc-tva-sur-les-devis-et-factures).
- Le bouton ne fonctionne pas tant que la quantité est 0.

Si un code TVA applique 0 % sans mention légale, un avertissement s'affiche sous les totaux.

Si des lignes ont un autre code TVA que celui du client, un message l'indique aussi sous les totaux, avec un bouton pour les
convertir en une fois. Lors de [Finaliser](#finaliser), la question le répète. Ce message n'apparaît pas sur une note de crédit :
elle suit la TVA de la facture qu'elle corrige.

#### Une remise sur la facture

Avec la fonction **Remises**, vous accordez aussi une remise sur une facture en brouillon : par ligne, dans la colonne
**Remise**, et sur l'ensemble, sous les lignes. Cela fonctionne comme [sur le devis](quotes.md#accorder-une-remise), et
une facture établie à partir d'un devis reprend les remises.

- Un pourcentage global s'applique à **toutes** les lignes de la facture, aussi à celles que vous ajoutez plus tard, comme
  un bon de livraison ou des travaux supplémentaires. Si elles ne doivent pas en bénéficier, accordez la remise par ligne
  ou en montant fixe.
- Un acompte déduit ne reçoit pas de remise : elle était déjà comprise dans l'acompte.
- Le client voit les remises sur la facture et dans la facture électronique. Une note de crédit les reprend.

Ce n'est pas l'[escompte pour paiement comptant](#escompte-pour-paiement-comptant). Vous n'enregistrez celui-ci qu'au
moment du paiement, et il ne modifie pas la facture.

### Le bloc Paiements

Dès qu'un paiement est enregistré, le bloc **Paiements** apparaît en bas : date, mode de paiement, note et
montant, avec le solde ouvert en dessous. Le ✕ rouge supprime un paiement, après confirmation.

## Les boutons du bas

Les boutons affichés dépendent du statut et de vos droits. De gauche à droite. Les actions moins utilisées se
trouvent sous **Plus…**.

![La facture F-2026-0001, émise et verrouillée, avec en bas les boutons Aperçu avant impression, Facture électronique
(Peppol), Envoyer au client, Enregistrer un paiement et Plus…, et le menu Plus… ouvert avec Envoyée à nouveau et Créer
une note de crédit.](../images/factuur-knoppen-meer-fr.png)

| Bouton | Quand | Ce qu'il fait |
|---|---|---|
| **Enregistrer** | Brouillon | Enregistre vos modifications |
| **Aperçu avant impression** | Toujours, même sur un brouillon | Affiche la facture en PDF, telle que le client la reçoit |
| **Facture électronique (Peppol)** | Dès que la facture a un numéro | Construit le fichier électronique |
| **Envoyer au client** | Émise ou payée | Envoie la facture en pdf au client par e-mail. Voir [Envoyer au client](#envoyer-au-client) |
| **Finaliser** | Brouillon | Attribue le numéro et met la facture sur Émise |
| **Enregistrer un paiement** | Émise | Comptabilise une recette |
| **Plus…** → **Marquer comme envoyée** | Émise | Note que la facture est partie par une autre voie, et laquelle. Ensuite, l'élément s'appelle **Envoyée à nouveau** |
| **Plus…** → **Créer une note de crédit** | Facture numérotée | Crée une note de crédit pour cette facture |
| **Plus…** → **TVA pour toutes les lignes…** | Brouillon | Applique un seul code TVA à toutes les lignes. Enregistrez ensuite pour le confirmer |
| **Plus…** → **Garantie retenue…** | Émise | Définit, modifie ou supprime la garantie retenue par le client. Voir [Une garantie retenue](#une-garantie-retenue) |
| **Plus…** → **Repasser en brouillon** | Émise cette année, jamais envoyée, sans paiements, pas partie vers la comptabilité | En refait un brouillon, avec le même numéro. Voir [Repasser une facture en brouillon](#repasser-une-facture-en-brouillon) |
| **Plus…** → **Annuler la facture** | Émise, jamais envoyée, sans paiements, pas partie vers la comptabilité | Indique qu'une facture numérotée ne s'annule pas et vous mène à la note de crédit. Voir [Annuler une facture](#annuler-une-facture) |
| **Plus…** → **Marquer comme payée** | Émise, total 0,00 €, sans paiements | Passe la facture à Payée. Voir [Clôturer une facture sans montant](#cloturer-une-facture-sans-montant) |
| **Remettre en ouverte** | Payée | Remet la facture sur Émise |
| **Annuler** | Brouillon | Abandonne vos modifications. Sur une facture émise ou payée, le bouton n'y figure pas : il n'y a rien à enregistrer, et vous revenez avec **Vers la liste** en haut |
| **Supprimer** | Brouillon sans numéro | Met le brouillon dans la corbeille, après confirmation. Vous pouvez l'y restaurer |

Toute personne autorisée à consulter les factures peut utiliser l'aperçu avant impression. Les autres
boutons demandent le droit de modifier les factures.

![La première page de la facture F-2026-0001 pour Dewez Intérieur SRL, telle que le client la reçoit — en français, la langue de ce client : vos coordonnées et celles du client avec son numéro de TVA, les dates, le projet, les lignes avec leur taux dans la colonne TVA, les totaux avec la TVA, et le bloc Paiement avec le compte, Déjà payé, Reste à payer, l'échéance, la communication structurée et à droite le code avec Scannez avec votre app bancaire.](../images/factuur-afdruk-fr.png)

!!! info "Un brouillon porte la marque BROUILLON"
    L'aperçu fonctionne aussi avant la finalisation. Vous contrôlez ainsi le document tant que vous pouvez
    encore le modifier. L'aperçu porte alors une marque de brouillon.

### TVA, projet et chantier sur le document

Deux [fonctions](../administration/features.md) ajoutent quelque chose au document. Elles valent pour la facture, la note de
crédit et le pdf qui accompagne la facture électronique.

- **TVA par ligne sur le document** : une colonne **TVA** entre le prix et le total, avec le code TVA de chaque ligne, comme
  *21%*, *6%* ou *MC*. Le client et son comptable voient ainsi par ligne quelle TVA vous appliquez, même sur une facture à
  plusieurs taux. L'[état d'avancement](progress-reports.md#imprimer) reçoit aussi cette colonne.
- **Projet et chantier sur la facture** : si la facture est liée à un projet, le **Projet** (code et nom) et le **Chantier**
  (l'adresse du chantier du projet) figurent sous les dates. Un projet sans adresse de chantier n'affiche que le projet.

Si les fonctions sont désactivées, le document est tel que ci-dessus.

### Le QR de paiement

À côté des données de paiement figure un **code QR**. Le client le scanne avec son app bancaire, qui remplit le virement :
votre nom, votre numéro de compte, le montant et la communication structurée (sans communication : le numéro de facture).
Le paiement arrive ainsi avec la bonne communication et Nimble le lettre de lui-même.

Le montant est **ce qui reste à payer**. Si une partie est déjà payée, le cadre de paiement indique **Déjà payé** et
**Reste à payer**, et le QR ne demande que ce dernier montant. Le total de la facture reste indiqué au-dessus. Si tout est
payé, il n'y a plus de QR.

Le QR ne figure **pas** sur un brouillon, une facture payée ou annulée, ni sur une note de crédit. Sur un brouillon ou une
facture payée, il inviterait à un paiement qui n'a pas lieu d'être. Sans numéro de compte dans la
[fiche société](../settings/company-profile.fr.md), il n'y a pas de QR. Si le numéro de compte n'est pas un IBAN valide, un
message figure sur le document à la place du QR : complétez la fiche société.

## Finaliser

**Finaliser** tire le numéro suivant de la série et met la facture sur **Émise**. Elle est alors
**verrouillée** : les champs et les lignes ne sont pas modifiables, et le numéro reste attaché à cette facture.
Si elle n'a pas encore été envoyée au client, elle peut [repasser en brouillon](#repasser-une-facture-en-brouillon)
pour être modifiée ; ensuite, une erreur se corrige par une note de crédit.

Finaliser fixe aussi **à qui** la facture est émise : le nom et le numéro de TVA du client, avec l'adresse. Si
vous modifiez ensuite la fiche de la relation, l'impression, la facture électronique et l'adresse Peppol gardent
l'acheteur du moment de l'émission. Si vous repassez la facture en brouillon, elle suit de nouveau la fiche de la
relation. Si vous utilisez votre propre [modèle de facture](../settings/document-templates.md#le-modele-de-facture), la
facture garde aussi ce texte.

**Enregistrez d'abord.** La finalisation reprend ce qui est enregistré. Si vous avez encore des modifications non
enregistrées, par exemple une ligne que vous venez d'ajouter, Nimble vous demande d'enregistrer d'abord. Attention :
l'**Aperçu avant impression** montre ce qui figure à l'écran, y compris ce qui n'est pas encore enregistré.

**Vos propres données.** Si votre numéro de TVA, votre adresse ou votre numéro de compte (IBAN) manque sur la
[fiche d'entreprise](../settings/company-profile.md), ou si l'IBAN n'est pas valide, cela figure en haut de la facture, avec un
bouton **Vers la fiche d'entreprise**. La question lors de la finalisation l'indique aussi. Vous pouvez quand même finaliser. Sur une
note de crédit, le numéro de compte ne compte pas.

Comme le numéro est définitif, Nimble demande d'abord une confirmation. La question indique le client et le
montant, et précise ce qui est figé. La facture ne reçoit son numéro que lorsque vous cliquez à nouveau sur
**Finaliser**. **Annuler** la laisse
en brouillon.

![La question Finaliser ? pour la facture de Famille Piret-Claude : elle est verrouillée, peut encore repasser en
brouillon tant qu'elle n'est pas envoyée, et reçoit le numéro suivant de la série, qui lui reste. En bas les boutons
Finaliser et Annuler.](../images/factuur-definitief-bevestiging-fr.png)

Si la facture porte une date antérieure à celle d'une facture déjà émise, la question l'indique : quelle
facture, et à quelle date. Les numéros de facture doivent suivre l'ordre chronologique. Adaptez d'abord la date de
facture, ou cliquez sur **Émettre quand même** si la date est correcte.

Si un code TVA applique 0 % sans mention légale sur le document, comme un taux zéro, un avertissement jaune figure déjà près des
totaux. Avec la fonction **Confirmer à 0 % de TVA sans mention**, la question le dit aussi : quel code, et qu'en cas
d'autoliquidation (cocontractant) il faut le code d'autoliquidation. Sinon la mention obligatoire manque sur la facture. Choisissez
le bon code, ou cliquez sur **Émettre quand même** si le taux zéro est correct.

Nimble refuse, en indiquant pourquoi, lorsque :

- la facture n'a aucune ligne, ou seulement des lignes de titre et des lignes vides ;
- une ligne n'a pas de prix unitaire — indiquez un prix, ou 0 si la ligne est réellement gratuite ;
- aucune date d'échéance n'est complétée ;
- la date d'échéance précède la date de facture ;
- le total d'une facture est négatif, par exemple parce que l'acompte déduit dépasse ce qui reste à facturer. Ce que le
  client récupère se met sur une note de crédit ;
- la facture n'a pas encore de numéro et sa date tombe dans une autre année qu'aujourd'hui — le numéro provient de la
  série de l'année en cours ;
- une note de crédit créditerait plus que ce qui reste à créditer sur la facture ;
- un brouillon issu d'un devis que vous avez restauré depuis la corbeille, alors que ce devis a entre-temps une autre
  facture, ou un acompte émis plus tard. Ce brouillon ne déduit pas cet acompte. Supprimez-le et facturez à nouveau le
  devis avec **Facturer** : la déduction y figurera.

## Envoyer une facture

Vous transmettez une facture ou une note de crédit de l'une de ces manières :

- **Envoyer au client :** Nimble envoie le pdf par e-mail et note lui-même qu'elle est partie. Voir ci-dessous.
- **Via Peppol**, vers une entreprise belge : voir [Envoyer via Peppol](#envoyer-via-peppol). Nimble le note alors aussi
  lui-même.
- **Par une autre voie**, par exemple imprimée et postée : notez ensuite qu'elle est partie, avec
  [Marquer comme envoyée](#marquer-comme-envoyee).

### Envoyer au client

Cliquez sur **Envoyer au client**, en bas de la fiche ou dans l'aperçu avant impression. Le bouton apparaît sur une
facture émise ou payée, pas sur un brouillon. Si vous avez modifié quelque chose sans enregistrer, Nimble vous demande
d'enregistrer d'abord : le client reçoit le document tel qu'il est enregistré.

Si la fonction **Pièces jointes à la facture électronique** est activée, les pièces jointes cochées pour la facture électronique
accompagnent aussi l'e-mail. La fenêtre les cite sous le pdf. Voir [Joindre des documents](#joindre-des-documents).

![La fenêtre Envoyer la facture pour la facture F-2026-0001 : en haut l'avertissement que le client a un numéro de TVA
belge et que la facture doit partir via Peppol, ensuite De, l'adresse e-mail pour les factures du client dans À, l'objet et le texte en
français, la langue des documents de ce client, avec le numéro de facture, le montant, l'échéance et la communication,
la pièce jointe factuur-F-2026-0001.pdf, et les boutons Envoyer et Annuler.](../images/factuur-mail-venster-fr.png)

| Champ | Contenu |
|---|---|
| **De** | L'adresse d'où part l'e-mail : l'expéditeur du modèle de mail |
| **À** | L'adresse e-mail du client, que vous pouvez modifier. Séparez plusieurs adresses par un point-virgule : à partir de la deuxième, elles sont mises en copie. Si le client a une [adresse e-mail pour les factures](../relations.md#ladresse-e-mail-pour-les-factures), c'est elle qui y figure |
| **Objet** et **Texte** | Du modèle de mail **Facture au client** ou **Note de crédit au client** (voir [Modèles de mail](../settings/mail-templates.md)), dans la **langue des documents** du client. Le numéro, le montant, l'échéance et la communication sont déjà remplis ; pour une note de crédit, la facture qu'elle corrige. Avec **Modifier le texte**, vous adaptez le texte pour cet e-mail seulement |
| **Pièce jointe** | La facture en pdf, la même que dans l'aperçu avant impression |

Si une partie est déjà payée, le texte indique ce qui a été payé et ne demande que le solde, comme le document et le code QR. Si tout est
payé, le texte dit que le client n'a plus rien à faire. Si votre propre modèle de mail demande encore le montant total, la fenêtre vous
avertit : vérifiez alors le texte avant l'envoi. Voir la variable `{{betaalzin}}` dans [Modèles de mail](../settings/mail-templates.md#variables).

Cliquez sur **Envoyer**. Ensuite :

- la fiche affiche sous **Envoyée** la date, *E-mail* et l'adresse. Si vous renvoyez la facture plus tard, c'est la
  dernière fois qui y figure ;
- l'e-mail figure sous **Journal** › **E-mails**, et une copie du pdf dans les **Pièces jointes** ;
- la facture ne peut plus repasser en brouillon : elle est partie. Pour la corriger, faites une note
  de crédit.

Si l'envoi échoue, par exemple à cause d'une adresse e-mail non valable, Nimble indique pourquoi et la fenêtre reste
ouverte.

!!! warning "Un client avec un numéro de TVA belge"
    Si le client a un numéro de TVA belge, un avertissement apparaît en haut de la fenêtre : une facture à une
    entreprise belge doit partir via Peppol, et un pdf envoyé par e-mail n'est pas une facture électronique valable.
    L'envoi reste possible, par exemple comme copie pour le client. Voir [Envoyer via Peppol](#envoyer-via-peppol).

### Marquer comme envoyée

Si la facture est partie par une autre voie, choisissez **Plus…** → **Marquer comme envoyée**. Dans la fenêtre, complétez :

![La fenêtre Marquer comme envoyée avec la liste Par quelle voie sur Imprimée et postée, le champ À avec une adresse
e-mail, l'explication que ceci enregistre seulement que la facture est partie, et les boutons Enregistrer et
Annuler.](../images/factuur-verstuurd-venster-fr.png)

| Champ | Contenu |
|---|---|
| **Par quelle voie** | **E-mail**, **Peppol** ou **Imprimée et postée** |
| **À** | L'adresse e-mail ou le nom du destinataire. Peut rester vide |

Cliquez sur **Enregistrer**. La fiche affiche **Envoyée** avec la date, la voie et le destinataire. C'est un
enregistrement, pas une preuve de réception.

Si vous transmettez la facture une nouvelle fois, utilisez **Envoyée à nouveau**.

### La facture électronique

**Facture électronique (Peppol)** construit la version électronique de la facture, au format exigé par Peppol
et les autorités. Cela prend quelques secondes : la facture y est aussi jointe en PDF, telle que le client la
reçoit.

Si la facture appartient à un projet avec une adresse de chantier, la facture électronique porte cette adresse comme
adresse de livraison, avec le nom du chantier. Le pays est celui du chantier ; si le chantier n'a pas de pays, celui
du client. Sans rue dans l'adresse du chantier, aucune adresse de livraison n'est jointe.

La fenêtre affiche en haut **Télécharger**, et en dessous les totaux du fichier. Ils sont toujours égaux à
ceux de la facture : s'il y a un cent d'écart, le fichier n'est pas construit. Déposez le fichier via votre
logiciel comptable ou un portail, ou envoyez-le directement via Peppol (ci-dessous).

#### Joindre des documents

Cette partie ne vaut que si la fonction **Pièces jointes à la facture électronique** est activée sur la page
[Fonctions](../administration/features.md).

Sous l'explication figure alors **Pièces jointes envoyées** : chaque pièce jointe de l'onglet **Pièces jointes** de la
facture, avec une case à cocher. Ce que vous cochez est aussitôt dans le fichier : la fenêtre le reconstruit, de sorte que
**Télécharger** donne toujours ce qui part. Le même choix vaut pour Peppol, pour l'[adresse comptable](#vers-la-comptabilite)
et pour [Envoyer au client](#envoyer-au-client). Nimble le retient avec la facture.

- Une facture issue d'un [état d'avancement](progress-reports.md#facturer) reçoit le pdf de l'état en pièce jointe, déjà
  coché.
- Peppol accepte les pdf, png, jpeg, csv, xlsx et ods. Un autre fichier, comme un document Word, apparaît en gris avec
  *Peppol n'accepte pas ce type de fichier* : convertissez-le en pdf et chargez-le à nouveau.
- La copie d'un e-mail envoyé et la preuve de livraison Peppol n'y figurent pas : la facture est déjà dans le fichier.
- Si le fichier avec ses pièces jointes est trop volumineux pour Peppol (25 Mo), ou si une pièce jointe porte le même nom que
  le pdf de la facture, la fenêtre l'indique en rouge. Décochez la pièce jointe ou renommez-la.

Sans droit de modification sur les factures, vous voyez les cases, mais vous ne pouvez pas les changer. Si la facture n'a pas
de pièces jointes, la fenêtre le dit.

#### Envoyer via Peppol

Si [Envoyer les factures de vente via Peppol](../settings/company-profile.fr.md#envoyer-les-factures-de-vente-via-peppol) est activé
dans la fiche société, Nimble vérifie à l'ouverture de la fenêtre si le client est sur Peppol, et le dit en toutes lettres :

- **Le client est sur Peppol** et peut recevoir des factures électroniques (ou des notes de crédit) : le bouton **Envoyer via
  Peppol** fonctionne. Après confirmation, la facture part vers le logiciel comptable du client. Cela ne peut pas être annulé.
- **Le client n'est pas sur Peppol**, ou ne peut pas y recevoir ce type de document : [envoyez la facture par e-mail](#envoyer-au-client).
- **Pas de numéro d'entreprise belge :** Nimble n'envoie via Peppol qu'à des entreprises belges.
- **Non vérifié :** ADM One n'a pas répondu. Ce n'est pas la même chose que « pas sur Peppol » ; réessayez plus tard.
- **Facture de l'application précédente :** le bouton habituel n'y est pas. Une telle facture y est peut-être déjà partie via
  Peppol, et Nimble ne sait pas lesquelles. N'est-elle pas arrivée à l'époque, ou le client la redemande-t-il ? Envoyez-la alors
  avec **Envoyer quand même via Peppol**. La confirmation prévient que le client la recevra une deuxième fois si elle était déjà
  partie, et qui l'a envoyée figure dans le journal des actions. Vous pouvez toujours télécharger le fichier.

Après l'envoi, la fiche indique sous **Envoyée** *Peppol* avec le statut de livraison : **Acceptée par le réseau**, puis en
général dans la minute **Livrée**. Le statut est mis à jour chaque fois que vous ouvrez la facture, et chaque nuit. Le fichier
envoyé figure sous **Journal** › **Pièces jointes**. Si la livraison échoue ou si le destinataire refuse, le motif est indiqué et vous pouvez renvoyer.
La personne qui a envoyé la facture reçoit alors aussi une [tâche](../crm/tasks.md) avec ce motif ; un nouvel envoi la coche. Tant
que le dernier envoi a échoué, aucun rappel automatique ne part pour cette facture.
Une même facture ne part jamais deux fois : si vous la proposez à nouveau pendant que le premier envoi est en cours, vous
récupérez ce premier envoi, et Nimble indique qu'elle était déjà partie.

Si la facture est livrée, le lien **Preuve de livraison** figure à côté de **Livrée**. Il montre la preuve du réseau Peppol que la
facture est arrivée chez le destinataire, en PDF dans votre langue, avec l'original signé en pièce jointe dans le PDF. C'est le
document que vous transmettez si un client affirme ne pas avoir reçu la facture. Nimble conserve aussi la preuve, une seule fois,
sous **Journal** › **Pièces jointes**, dans la langue du client.

Une preuve existe pour les factures livrées depuis le 23/11/2026. Pour une facture plus ancienne, le lien indique qu'il n'y a pas
(encore) de preuve. Si Nimble ne parvient pas à récupérer la preuve, vous le lisez aussi : réessayez plus tard. Cela ne signifie
pas qu'il n'y a pas de preuve.

Une facture électronique doit porter une référence du client. Nimble prend **Votre référence** ; si ce champ
est vide, le code du projet.

Le fichier n'est pas construit, et vous lisez pourquoi, lorsque :

- votre numéro d'entreprise, votre pays ou — pour une facture — votre IBAN manque dans la
  [fiche d'entreprise](../settings/company-profile.md) ;
- le client n'a pas de numéro de TVA ou d'entreprise — Peppol s'adresse aux entreprises ;
- la facture a été émise quand le client n'avait pas encore de numéro de TVA. [Finaliser](#finaliser) fixe le numéro
  de TVA de ce moment-là : un numéro que vous ajoutez plus tard sur la fiche client n'y est donc pas repris
  automatiquement. Choisissez **Plus…** → **Repasser en brouillon**, puis **Finaliser** : la facture garde son numéro
  et reprend le numéro de TVA de la fiche client. Si elle est déjà partie chez le client ou le comptable, elle ne peut
  plus repasser en brouillon : faites alors une note de crédit et une nouvelle facture. Une note de crédit suit
  toujours la facture qu'elle corrige ;
- le pays du client manque. Complétez-le sur la [fiche de relation](../relations.md) ;
- la facture n'a pas de **Votre référence** et n'est liée à aucun projet. Complétez **Votre référence** — c'est
  encore possible sur une facture émise ;
- des lignes n'ont pas de prix, ou ont un montant mais pas de code TVA. Pour une ligne sans code TVA, vous
  lisez de quel montant il s'agit. Une ligne de 0,00 € sans code TVA, comme un intitulé « Travaux de
  montage », ne bloque pas le fichier : elle ne figure pas parmi les lignes de facture, mais bien sur le PDF
  joint au fichier ;
- le client a un numéro de TVA étranger. Peppol ne l'atteint alors pas via un numéro d'entreprise belge, et
  Nimble ne connaît pas encore d'autre adresse Peppol ;
- la facture calcule encore la TVA par ligne (voir *Comment la TVA est calculée* plus haut) et la norme
  européenne donne donc un autre total. La facture elle-même reste valable ; transmettez-la alors en PDF.

!!! tip "La facture électronique refuse un régime de TVA deviné"
    Un régime de TVA deviné sur une facture électronique est une erreur qui n'apparaît que chez votre
    comptable. Complétez donc le code TVA sur la facture elle-même.

### Vers la comptabilité

Cette partie ne vaut que si la fonction **Adresse comptable** est activée sur la page
[Fonctions](../administration/features.md). Si une [adresse comptable](../settings/company-profile.md#adresse-comptable)
figure sur la fiche d'entreprise, chaque facture et note de crédit émise part automatiquement vers votre comptabilité la nuit
qui suit son émission, avec le pdf et la facture électronique. Vous n'avez rien à faire.

Ensuite, le bloc **Paiement et envoi** affiche la ligne **Vers la comptabilité**, avec la date et l'heure, l'adresse et
*retour en brouillon impossible : le comptable a le document*. Si seul le pdf est parti, vous lisez aussi
*uniquement le pdf (la facture électronique n'a pas pu être créée)*. Pendant que Nimble envoie le document, la ligne indique
*En cours d'envoi*. C'est aussi le cas quand la facture électronique avec ses [pièces jointes](#joindre-des-documents)
dépasse 10 Mo : un e-mail n'en porte pas davantage.

Une facture partie vers la comptabilité ne peut plus repasser en brouillon : **Repasser en brouillon** n'apparaît
plus sous **Plus…**. La correction se fait par une
[note de crédit](#notes-de-credit). Jusqu'à la nuit qui suit l'émission, la facture peut encore repasser en brouillon.

## Enregistrer des paiements

Cliquez sur **Enregistrer un paiement**. La fenêtre demande :

![La fenêtre Enregistrer un paiement avec le montant 2 474,55 € déjà complété, la date du jour, le mode de paiement
Virement, un champ Note vide, et les boutons Enregistrer et Annuler.](../images/factuur-betaling-registreren-fr.png)

| Champ | Contenu |
|---|---|
| **Montant** | Déjà rempli avec le solde ouvert, moins une note de crédit pas encore compensée. Adaptez-le pour un paiement partiel |
| **Date** | Le jour où l'argent est arrivé, pas celui où vous le saisissez |
| **Mode de paiement** | **Virement**, **Espèces**, **Carte / Bancontact**, **Compensé** ou **Escompte pour paiement comptant** |
| **Note** | Par exemple une référence bancaire ou « partie 1 sur 2 » |

Cliquez sur **Enregistrer**. Vous pouvez enregistrer plusieurs paiements ; le solde ouvert s'adapte. Lorsque
tout est payé, la facture passe d'elle-même à **Payée**.

Les paiements arrivés par la banque s'enregistrent le plus facilement sur l'écran
[Lettrage](../finance/reconciliation.md).

!!! tip "Paiement erroné ?"
    Supprimez le paiement dans le bloc Paiements ; le statut s'adapte au solde ouvert. Si une facture est
    malgré tout à tort sur Payée, **Remettre en ouverte** la remet sur Émise.

### Escompte pour paiement comptant

Si le client a payé rapidement en retenant quelques pour cent, vous comptabilisez cette différence comme escompte.
Indiquez dans **Montant** ce qui est réellement rentré. S'il est inférieur au solde ouvert, le champ
**La différence de** … apparaît, avec les choix **Reste ouverte**, **Comptabiliser comme escompte pour paiement
comptant** (avec le pourcentage) et **Garantie retenue**, et parfois un quatrième pour l'escompte et la garantie
ensemble (voir plus loin). Choisissez l'escompte et cliquez sur **Enregistrer**.

Nimble enregistre alors deux lignes à la même date : le paiement, et l'escompte avec le mode de paiement
**Escompte pour paiement comptant**. La facture passe à **Payée**.

Exemple : une facture de 1.947,18 €, payée avec 1.908,24 €. Le champ s'intitule *La différence de 38,94 €* et le
choix de l'escompte affiche *2,00 %*.

- L'escompte ne figure parmi les choix que si la différence représente au maximum 5 % du total de la facture.
  Au-delà, il s'agit d'un paiement partiel ordinaire et le reste reste ouvert.
- S'il restait déjà un petit montant ouvert, par exemple après le rapprochement bancaire, enregistrez un paiement
  avec le mode **Escompte pour paiement comptant** pour ce montant. La même limite de 5 % s'applique.
- La facture elle-même ne change pas : pas de note de crédit, pas d'autre total, pas d'autre TVA. La manière dont
  l'escompte entre en comptabilité relève de votre comptable.

### Une garantie retenue

Certains clients retiennent une partie du montant comme garantie, souvent 5 % jusqu'à la réception. Cette
garantie n'est ni un paiement ni un escompte : le client la doit toujours. Elle reste donc ouverte jusqu'à son
paiement.

Ce qui change : jusqu'à la date de libération, cette partie n'est pas exigible.

- La facture ne passe pas en rouge et ne reçoit pas l'étiquette **Échue** si seule la garantie reste ouverte.
- La garantie n'apparaît pas dans les [rappels](reminders.md).
- Dans la liste figure l'étiquette **Garantie**, sur la fiche *Dont garantie retenue*.

Après la date de libération, la garantie compte à nouveau normalement : en rouge après l'échéance, et dans les
rappels. Sans date, la garantie reste non exigible jusqu'à ce que vous en indiquiez une.

**Lors du paiement.** Indiquez dans **Montant** ce qui est rentré. S'il est inférieur au solde ouvert, choisissez
**Garantie retenue** dans **La différence de** …. Complétez éventuellement **À libérer le** et cliquez sur
**Enregistrer**. Si la réception du projet est complétée, Nimble propose cette date plus un an.

**Après coup.** Cliquez en bas de la facture sur **Plus…** → **Garantie retenue…**. Vous y définissez ou modifiez
le montant et la date, ou supprimez la garantie avec **Supprimer la garantie**. Le montant ne dépasse pas le solde
ouvert.

**Quand la garantie rentre**, enregistrez un paiement ordinaire. La facture passe à **Payée**.

**La liste des garanties en cours** : choisissez **Factures avec garantie** dans la liste de choix au-dessus de la
liste.

!!! tip "Factures dont il reste exactement 5 % ouvert"
    Choisissez **Garantie possible (5 % ouvert)** dans la liste de choix. Vous voyez les factures émises sans
    garantie dont il reste exactement 5 % du total ouvert, TVAC ou HTVA. Pour chaque facture qui est une
    garantie, cliquez sur le bouton avec le bouclier (**Garantie**) : le solde ouvert devient la garantie, encore sans date. Vous la complétez
    plus tard sur la fiche. Nimble ne marque rien de lui-même.

### Escompte et garantie sur un seul paiement

Si le client retient à la fois un escompte pour paiement comptant et une garantie, par exemple 2 % d'escompte et 5 %
de garantie, vous le traitez en une fois. Nimble connaît pour cela le pourcentage d'escompte habituel du client : sur
la [relation](../relations.md), sinon le pourcentage par défaut de la [fiche d'entreprise](../settings/company-profile.md).

Indiquez dans **Montant** ce qui est rentré. Dans **La différence de** … figure alors aussi le choix
**Escompte … % (… €) et garantie retenue … €**. Nimble calcule l'escompte avec le pourcentage du client sur le total
de la facture ; le reste de la différence est la garantie. Complétez éventuellement **À libérer le** et cliquez sur
**Enregistrer**.

![La fenêtre Enregistrer un paiement avec Montant 14 061,45 €, Mode de paiement Virement, dans La différence de
1 058,39 € le choix Escompte 2,00 % (302,40 €) et garantie retenue 755,99 €, en dessous le champ À libérer le, et
les boutons Enregistrer et Annuler.](../images/factuur-betaling-korting-borg-fr.png)

Nimble enregistre le paiement et l'escompte à la même date, et place le reste comme garantie sur la facture. La
facture reste ouverte pour le montant de la garantie, avec *Dont garantie retenue* sur la fiche.

Exemple : une facture de 15 119,84 €, payée avec 14 061,45 € (93 %). Avec 2 % comme pourcentage habituel, cela donne
302,40 € d'escompte et 755,99 € de garantie.

- Le choix n'apparaît que si un pourcentage est connu, s'il n'y a pas encore de garantie sur la facture, et s'il reste
  après l'escompte une garantie d'au maximum 10 % du total de la facture. Une faute de frappe ne reçoit ainsi pas une
  garantie de 90 %.
- Si le client porte **0**, ce client ne reçoit pas d'escompte, même si la fiche d'entreprise en prévoit un.
- Si le client a calculé autrement, par exemple avec un autre pourcentage, enregistrez le paiement, ensuite un paiement
  avec le mode **Escompte pour paiement comptant** pour l'escompte, et placez le reste comme garantie avec **Plus…** →
  **Garantie retenue…**.
- Le même choix figure sur l'écran [Lettrage](../finance/reconciliation.md), pour les paiements qui arrivent par la
  banque.

### En un clic depuis la liste

Si vous savez qu'une facture est entièrement payée, vous n'avez pas besoin de l'ouvrir. Cliquez dans la liste sur la coche
(**Marquer comme payée**) à côté de la facture. Nimble enregistre un seul paiement pour tout le solde ouvert, à la date du jour,
avec le mode de paiement **Virement** et la note *Marquée comme payée dans la liste des factures*. La facture passe
sur **Payée** et le bouton disparaît.

Le bouton ne figure que pour une facture émise avec un solde ouvert : pas pour un brouillon, pas pour une note de
crédit, et pas pour une facture déjà payée.

Si vous connaissez le jour où l'argent est arrivé, ou s'il s'agit d'un paiement partiel, utilisez **Enregistrer
un paiement** sur la fiche. Marquée par erreur ? Supprimez le paiement dans le bloc Paiements sur la fiche.

## Repasser une facture en brouillon

Faut-il encore modifier quelque chose après **Finaliser**, et la facture n'a-t-elle pas encore été envoyée au client ? Repassez-la
en brouillon.

Cliquez en bas de la facture sur **Plus…** → **Repasser en brouillon** et confirmez.

- La facture redevient un brouillon que vous pouvez modifier. Elle **garde son numéro**.
- À la finalisation, elle reçoit le même numéro. La numérotation ne présente pas de trou, et aucun numéro ne passe à une autre
  facture.
- Gardez la date de facture s'il existe déjà des factures avec un numéro plus élevé. Si elle porte une date ultérieure à celle d'une
  facture au numéro plus élevé, Nimble vous avertit lors de **Finaliser** : les numéros de facture doivent suivre l'ordre
  chronologique.
- La date de facture reste dans l'année de son numéro. Si vous repassez une facture en brouillon le 31 décembre, vous la
  finalisez en janvier avec son numéro et une date de décembre.

Le bouton n'apparaît que lorsque c'est permis :

- la facture a un numéro et est **Émise** ;
- c'est une facture de cette année : une facture de l'année précédente se corrige avec une note de crédit ;
- elle a été créée dans Nimble : une facture transférée a été envoyée au client à l'époque ;
- elle n'a jamais été envoyée : ni marquée comme envoyée, ni via Peppol ;
- elle ne porte aucun paiement et aucune note de crédit ne s'y rapporte ;
- elle n'a pas été déduite comme acompte sur une autre facture ;
- elle n'est pas partie vers la comptabilité (voir [Vers la comptabilité](#vers-la-comptabilite)).

Une note de crédit jamais envoyée se repasse en brouillon de la même manière, avec **Plus…** → **Repasser la note de crédit en
brouillon**. Si elle a libéré un état d'avancement, ce n'est plus possible : facturez alors cet état à nouveau.

## Annuler une facture

Une facture qui porte un numéro ne s'annule pas. La numérotation doit se suivre et ce numéro manquerait à votre comptable. Voici ce
que vous faites :

- **Il faut encore modifier quelque chose, et le client n'a pas reçu la facture.** Repassez-la
  [en brouillon](#repasser-une-facture-en-brouillon) et finalisez-la de nouveau. Elle garde son numéro.
- **La facture doit disparaître, ou elle a déjà été envoyée au client.** Créez une [note de crédit](#notes-de-credit), puis une
  nouvelle facture si nécessaire.
- **C'est encore un brouillon sans numéro.** Cliquez sur **Supprimer**.

Si vous choisissez **Plus…** → **Annuler la facture**, Nimble l'explique et **Créer une note de crédit** vous mène directement à la
note de crédit.

Les factures annulées par le passé restent dans la liste avec leur numéro et le statut **Annulée**. Elles ne comptent pas dans les
montants ouverts, les rappels et les statistiques.

## Clôturer une facture sans montant

Une facture ou une note de crédit transférée peut figurer dans Nimble à **0,00 €**, parce que son montant n'a pas été repris
lors du transfert. La liste indique alors **Montant inconnu**, et elle reste parmi les **Factures ouvertes**. Enregistrer un
paiement n'est pas possible : un paiement de 0,00 € n'existe pas.

Si votre comptabilité considère la pièce comme réglée, cliquez en bas sur **Plus…** → **Marquer comme payée** et confirmez.

- La pièce passe ensuite à **Payée** et ne compte plus dans les montants ouverts.
- Le journal des actions indique qui l'a marquée et quand.
- Une erreur ? Cliquez sur **Remettre en ouverte**.

Le bouton n'apparaît que pour une pièce émise d'un total de 0,00 € et sans paiements. Une facture avec un montant se clôture en
enregistrant le paiement.

## Notes de crédit

Une note de crédit corrige une facture qui a déjà un numéro. Cliquez en bas de la facture sur **Plus…** →
**Créer une note de crédit**. Nimble crée une note de crédit en brouillon et l'ouvre.

![La note de crédit CN-2026-0001, émise, avec une ligne négative et la mention Relative à la facture F-2026-0003.](../images/factuur-creditnota-fr.png)

Une note de crédit utilise le même écran qu'une facture, avec ces différences :

- En haut figure l'étiquette **Note de crédit**.
- À la finalisation, elle reçoit une série de numéros *propre*, qui commence par `CN-`.
- Ses lignes sont *négatives*, et son total l'est donc aussi.
- Sous **Relative à la facture** figure la facture à laquelle elle renvoie. La règle belge demande cette
  mention.
- Elle est au nom de celui qui a reçu la facture : à la finalisation, elle reprend le nom et le numéro de TVA de
  sa facture, même si la fiche de la relation a changé entre-temps.
- Le bouton **Créer une note de crédit** n'y figure pas : on ne crédite pas une note de crédit.

La note de crédit commence comme brouillon, afin que vous puissiez supprimer des lignes lorsque vous ne
créditez qu'une **partie**. Sur l'image ci-dessus, seules les heures de travail sont créditées. Si vous ne
créditez qu'une partie, vous pouvez créer plus tard une seconde note de crédit pour le reste — jusqu'au
total de la facture.

Si la facture portait une remise en montant fixe, la note de crédit n'en reprend que la part qui correspond aux lignes restantes.
Si vous indiquez vous-même une remise, Nimble la conserve.

Si la facture provient d'un [état d'avancement](progress-reports.md#refacturer-apres-une-note-de-credit) et que vous la créditez
entièrement, cet état redevient **Approuvé** dès que la note de crédit est finalisée. Vous pouvez alors le facturer à nouveau.

Nimble refuse une note de crédit sur un brouillon (modifiez-le simplement) et sur une facture déjà
entièrement créditée.

Si vous ajoutez une ligne sur une note de crédit, tapez la quantité en positif : Nimble ajoute le signe moins. Une
nouvelle ligne sur une note de crédit est toujours un crédit.

### Une note de crédit sans facture dans Nimble

Si la facture ne se trouve pas dans Nimble, ou si vous accordez une remise après coup, vous créez la note de crédit
vous-même :

1. Dans la liste des factures, cliquez sur **Nouvelle facture**.
2. Sous **Type**, choisissez **Note de crédit**.
3. Choisissez le client.
4. Sous **Relative à la facture**, indiquez la facture à laquelle elle renvoie :
    - une facture dans Nimble : choisissez-la dans la liste des factures émises de ce client ;
    - une facture hors Nimble : indiquez le **numéro** et la **date**, tels qu'ils figurent sur cette facture.
5. Ajoutez les lignes avec une quantité positive, et enregistrez.

![Le bloc Paiement et envoi d'une nouvelle note de crédit : Relative à la facture sur Aucune facture dans Nimble, avec en dessous le numéro 2025-114 et la date 12/03/2025 d'une facture hors Nimble et l'explication de la règle belge.](../images/creditnota-zonder-factuur-fr.png)

La référence n'est pas nécessaire pour émettre la note de crédit, mais la règle belge demande le numéro et la date
de la facture que vous créditez. Ils figurent sur le document (*Relative à la facture 2025-114 du 12/03/2025*) et
dans la facture électronique. Si vous les laissez vides, l'aperçu avant impression du brouillon le signale.

Si vous choisissez une facture dans Nimble, c'est la même chose que **Créer une note de crédit** sur cette facture,
mais sans ses lignes : Nimble veille à ce que vous ne créditiez pas plus que la facture, et vous compensez depuis
cette facture.

## Compenser une note de crédit

Une note de crédit n'annule pas la facture et n'est **pas déduite automatiquement** de son solde ouvert. La
facture continue d'afficher son montant complet, et la note de crédit un solde ouvert négatif. Vous voyez
ainsi qu'il reste quelque chose à régler.

Si vous rendez définitive une note de crédit liée à une facture encore ouverte, Nimble vous demande aussitôt si
vous voulez la compenser. Choisissez **Compenser**, et Nimble enregistre la compensation sur les deux pièces (voir
ci-dessous). Choisissez **Pas maintenant**, par exemple parce que vous remboursez le client : rien ne change et
vous pourrez compenser plus tard.

Tant qu'une note de crédit n'est pas compensée, elle figure sous le solde ouvert de la facture, par exemple
*La note de crédit CN-2026-0001 de 1 445,84 € n'est pas encore compensée.* Si vous cliquez sur
**Enregistrer un paiement**, Nimble propose le solde ouvert **moins** cette note de crédit : ce que le client
doit encore réellement payer.

Pour déduire la note de crédit de ce que le client doit payer, cliquez sur **Compenser** à côté de ce
message. Nimble enregistre alors en une fois les deux paiements avec le mode **Compensé**, un sur la facture
et un sur la note de crédit, pour le plus petit des deux soldes ouverts. La compensation est réversible :
supprimez alors les deux paiements.

Vous pouvez aussi enregistrer vous-même ces deux mêmes paiements :

1. Sur la **facture** : un paiement du montant de la note de crédit. Le solde ouvert de la facture diminue
   d'autant.
2. Sur la **note de crédit** : un paiement Compensé. Le montant est déjà rempli avec le solde ouvert
   négatif. La note de crédit indique ensuite **Payée**.

![La fenêtre Enregistrer un paiement sur la note de crédit CN-2026-0001 : Montant -1 445,84 €, Date, Mode de paiement Compensé, une Note vide et en bas Enregistrer et Annuler.](../images/creditnota-betaling-verrekend-fr.png)

Si vous remboursez au contraire le montant de la note de crédit au client, enregistrez sur la note de crédit
un paiement avec le mode par lequel vous avez remboursé. Nimble propose le solde ouvert négatif.

Une note de crédit relative à une facture **hors Nimble**, ou sans référence, n'a pas de facture depuis laquelle
compenser. Cliquez alors sur la note de crédit sur **Plus…** → **Compenser avec une facture…**, choisissez une
facture ouverte du même client et cliquez sur **Compenser**. Nimble enregistre les deux mêmes paiements Compensé.

!!! warning "Une note de crédit non compensée bloque le rappel"
    Tant qu'une note de crédit n'est pas compensée, vous ne pouvez ni envoyer ni enregistrer de rappel pour
    cette facture. Sinon, le rappel réclamerait de l'argent que le client ne doit plus. Voir
    [Rappels](reminders.md).

!!! info "Droits par action"
    Avec la fonction **Droits par action** activée, l'envoi demande le droit **Envoyer des documents** et l'approbation le droit
    **Approuver et finaliser**, en plus du droit de modification. Sans ce droit, vous ne voyez pas le bouton. Voir
    [Envoyer et approuver](../administration/roles.md#envoyer-et-approuver).

## Voir aussi

- [Devis](quotes.md) — ce dont une facture découle le plus souvent
- [Rappels](reminders.md) — le suivi des factures ouvertes
- [Lettrage](../finance/reconciliation.md) — enregistrer les paiements bancaires sur les factures
- [Projets](../work/projects.md) — le projet auquel une facture peut se rattacher
- [Statuts de facture](../administration/invoice-status.md) — modifier le texte des statuts
- [Travailler avec une fiche](../fiches.md) — le fonctionnement des onglets et des boutons
