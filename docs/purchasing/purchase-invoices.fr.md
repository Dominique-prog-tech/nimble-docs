# Factures d'achat

Ce que vos fournisseurs vous facturent, et ce qu'ils vous créditent. Une facture ne devient payable qu'après approbation.

## Ouvrir l'écran

Cliquez dans la barre latérale sur **Achats → Factures d'achat**.

## La liste

![La liste Factures d'achat avec, à côté du titre, les listes Factures et notes de crédit et Tous les statuts et le bouton Payer, et les colonnes N° de facture, Fournisseur, Date, Échéance, Montant, Type, Origine et Statut. En fin de ligne un bouton : Approuver pour les deux factures en attente d'approbation, Marquer comme payée pour les quatre factures approuvées au paiement ; les deux factures payées n'en ont pas.](../images/aankoopfacturen-lijst-fr.png)

| Colonne | Ce qu'elle indique |
|---|---|
| **N° de facture** | Le numéro que le fournisseur a mis sur sa facture |
| **Fournisseur** | De qui vient la facture |
| **Date** | La date de la facture |
| **Échéance** | La date à laquelle elle doit être payée |
| **Montant** | Le total, TVA comprise. Une note de crédit y figure avec un signe moins |
| **Type** | **Facture** ou **Note de crédit** — voir ci-dessous |
| **Origine** | D'où vient la facture — voir ci-dessous |
| **Statut** | Où en est l'approbation |

En fin de ligne figure le bouton **Approuver** ou **Marquer comme payée** : l'action qui vient ensuite. Double-cliquez une ligne pour ouvrir la
facture. Vous pouvez rechercher, trier, filtrer et exporter comme dans les autres listes.

### D'où vient une facture

| Origine | Signification |
|---|---|
| **Peppol** | Arrivée par le réseau et traitée sur l'écran [Documents reçus](peppol-inbox.md). Cliquez sur le mot pour ouvrir dans une fenêtre le document original tel que le fournisseur l'a envoyé ; fermez la fenêtre pour revenir à la liste |
| **Saisie** | Saisie à la main, ou reprise de votre logiciel précédent |

### Une facture Peppol

Une facture arrivée via Peppol contient plus que le total :

- Sous **Montant TVAC** figurent le **montant HTVA** et la **TVA**, tels que sur le document. Si vous modifiez le
  montant TVAC, ils disparaissent : ils ne correspondent alors plus au total.
- L'onglet **Lignes** affiche les lignes de la facture et la **TVA par taux**, telles que le fournisseur les a
  envoyées. Vous ne pouvez pas les modifier.
- Sous **Pièces jointes** se trouvent le pdf du fournisseur et le fichier Peppol (UBL). Le pdf est ce que vous
  vérifiez avant d'approuver. L'UBL est ce que votre comptable importe.

Si le document porte un numéro de commande qui désigne exactement une commande du même fournisseur, Nimble lie la facture
d'office à cette commande et le signale dans un message. Les majuscules et les espaces autour du numéro ne comptent pas. Une
commande que vous avez déjà liée vous-même reste inchangée.

Si le document porte une référence de paiement, Nimble la reprend dans le champ **Référence de paiement**. Une référence que
vous avez déjà saisie vous-même reste inchangée.

S'il manque ces données à une facture Peppol, par exemple parce qu'elle a été traitée avant que Nimble ne les
reprenne, choisissez sur la fiche sous **Plus…** l'action **Récupérer les données Peppol**. Nimble récupère à nouveau
le document. Un pdf que vous avez déjà joint vous-même n'est pas ajouté une seconde fois. L'action figure aussi sur une
facture ouverte sans référence de paiement ; si le document n'en porte pas, le message le dit.

### Notes de crédit

Lorsqu'un fournisseur vous crédite un montant, il s'agit d'une **note de crédit**. Dans Nimble, c'est une facture
d'achat du type **Note de crédit**. Son montant figure dans la liste avec un signe moins, de sorte que chaque total
de vos achats est juste d'office. Sur la fiche, vous voyez le montant tel qu'il figure sur la pièce, sans signe moins.

Une note de crédit arrivée via Peppol devient automatiquement une note de crédit lors du traitement.

Factures et notes de crédit figurent ensemble dans la liste. Avec la liste déroulante à côté du titre, vous affichez
**Factures uniquement** ou **Notes de crédit uniquement** ; choisissez **Factures et notes de crédit** pour tout revoir.

### Les trois statuts

| Statut | Signification |
|---|---|
| **En attente d'approbation** | Elle est enregistrée, mais ne peut pas encore être payée |
| **Approuvée au paiement** | Quelqu'un l'a vérifiée et l'a libérée |
| **Payée** | Le montant est acquitté |

**Approuver** libère une facture, dans la liste ou sur la fiche. Dans la liste, chaque facture a un seul bouton :
l'action qui vient ensuite. Une approbation se retire sur la fiche, sous **Plus…** avec **Retirer l'approbation**,
tant que la facture n'est pas payée. Une facture payée n'a pas de bouton dans la liste.

Si quelqu'un modifie le montant, le fournisseur, le type ou la communication d'une facture approuvée, l'approbation est annulée et
la facture doit être approuvée à nouveau. Un message le signale à l'enregistrement. Si vous pouvez approuver vous-même,
l'approbation reste en place.

### Indiquer un paiement

Si vous avez payé une facture approuvée, cliquez dans la liste ou sur la fiche sur **Marquer comme payée**.
La facture est alors **Payée**, pour le montant total. Seule une facture approuvée peut être payée : approuvez-la d'abord.

En cas d'erreur, ouvrez la fiche et choisissez sous **Plus…** l'action **Annuler le paiement**. Nimble demande une
confirmation ; la facture reste approuvée. Qui a fait quoi figure dans l'historique de la fiche.

Si votre banque est connectée, vous n'indiquez pas un paiement à la main : vous le lettrez sur [Lettrage](../finance/reconciliation.md#paiements-aux-fournisseurs),
onglet **Paiements**. La fiche montre ces paiements dans le bloc **Paiements provenant de la banque**, avec leur date et leur
montant. Si la différence a été comptabilisée comme escompte pour paiement comptant, cet escompte y figure sur une ligne à part,
avec **Escompte pour paiement comptant**. Un tel paiement ne s'annule pas avec **Annuler le paiement**, et tant qu'il y figure, vous ne retirez pas non plus
l'approbation : Nimble renvoie alors à l'écran [Opérations bancaires](../finance/bank.md), où vous annulez le lettrage.

### Payer avec un fichier de paiement

Cette partie ne vaut que si la fonction **Fichier de paiement (SEPA)** est activée sur la page [Fonctions](../administration/features.md).

- À côté du titre de la liste figure le bouton **Payer**. Il ouvre la page [Payer](payments.md), où vous créez à partir des factures
  approuvées un seul fichier SEPA pour votre banque.
- Une facture qui se trouve dans un fichier de paiement affiche dans la liste, sous son statut, **Dans un fichier de paiement**, et sur
  la fiche **Dans le fichier de paiement** avec le numéro du fichier. Cela reste ainsi jusqu'à ce qu'elle soit payée ou que le fichier
  soit retiré.
- Si une facture Peppol demande un autre compte que la fiche relation du fournisseur, la fiche affiche en haut **Autre compte que sur
  la relation**. En le survolant, vous voyez les deux numéros. Le paiement va au compte de la fiche relation ; vérifiez d'abord un
  nouveau numéro auprès du fournisseur (voir [Une facture qui demande un autre compte](payments.md#une-facture-qui-demande-un-autre-compte)).

Avec la seconde liste déroulante à côté du titre, **Tous les statuts**, vous n'affichez que les factures d'achat
**En attente d'approbation**, **Non payées**, **Payées**, **Approuvées au paiement** ou **Échues**. Ce que vous devez encore
vérifier figure sous **En attente d'approbation** ; ce que vous devez encore payer, sous **Approuvées au paiement**. Elle se combine avec la liste des factures et notes
de crédit : choisissez par exemple **Factures uniquement** et **Échues** pour les factures qui auraient déjà dû être payées.

**Échue** signifie : pas encore payée, et la date d'échéance est dépassée. Une note de crédit n'est jamais échue. Une
facture non payée sans date d'échéance n'y figure pas ; le nombre de ces factures est alors indiqué sous la liste.

!!! warning "Approuver ne dit rien du contenu"
    Le drapeau signifie uniquement : *cette facture peut être payée*. Il n'affirme pas que les prix sont
    corrects ni que la livraison était conforme. Cette distinction compte si vous contestez une facture par
    la suite.

!!! warning "Une facture Peppol n'arrive jamais approuvée"
    Une facture issue des documents reçus est toujours d'abord *En attente d'approbation*. C'est
    intentionnel : le réseau livre un document, pas une décision.

### Le journal à côté de la liste

Cliquez sur le rail **Journal** à droite et choisissez une facture dans la liste. Le panneau affiche les
onglets **Tâches**, **Notes**, **Pièces jointes** et **Historique** de cette facture, sans l'ouvrir.

## Saisir une facture

Vous recevez une facture sur papier ou par courriel ? Saisissez-la vous-même. Cliquez sur **Nouvelle facture
d'achat**.

![Une facture d'achat pas encore enregistrée, avec la carte Données de la facture remplie : Fournisseur Thermotech Distribution SA, Numéro de facture 2026-4471, Montant TVAC, Date, Échéance et Type Facture, une Note vide et en bas Enregistrer et Annuler.](../images/aankoopfactuur-nieuw-ingevuld-fr.png)

Complétez la carte **Données de la facture** :

| Champ | Remarque |
|---|---|
| **Fournisseur** | Obligatoire — choisissez parmi vos relations marquées comme fournisseur |
| **Numéro de facture** | Obligatoire — le numéro du fournisseur |
| **Montant TVAC** | Obligatoire — supérieur à zéro, tel qu'il figure sur la pièce. Aussi pour une note de crédit : Nimble ajoute lui-même le signe moins |
| **Date** | Obligatoire — aujourd'hui par défaut |
| **Échéance** | Reprenez-la de la facture |
| **Référence de paiement** | La communication structurée demandée par le fournisseur, telle qu'elle figure sur sa facture. Pour une facture venue de Peppol, Nimble la remplit d'office. Elle permet au [lettrage](../finance/reconciliation.md#paiements-aux-fournisseurs) de lier votre paiement à cette facture avec certitude |
| **Type** | **Facture** ou **Note de crédit**. Par défaut : Facture |
| **Commande** | Facultatif. La [commande](purchase-orders.fr.md) à laquelle la facture appartient ; la liste montre les commandes du fournisseur choisi. **Vers la commande** l'ouvre |
| **Note** | Texte libre |

Cliquez sur **Enregistrer**. S'il manque un champ obligatoire, le message en haut le cite par son nom. Après
l'enregistrement, la fiche reste ouverte : vous pouvez ajouter le scan tout de suite.

Une nouvelle facture est *En attente d'approbation* et son origine est *Saisie*.

### Saisir les lignes

Cette partie ne s'applique que si la fonction **Lignes sur les factures d'achat** est activée sur la page
[Fonctions](../administration/features.md).

Une facture qui ne vient pas de Peppol reçoit alors l'onglet **Lignes**. Vous y saisissez les lignes telles qu'elles figurent
sur la facture. Cliquez sur **Ajouter une ligne**, remplissez la rangée et cliquez sur la disquette au bout de la rangée pour
l'enregistrer. Si vous cliquez directement sur **Enregistrer** en bas de la fiche, Nimble reprend aussi la rangée encore ouverte. Une nouvelle rangée
où vous n'avez rien modifié disparaît.

| Colonne | Remarque |
|---|---|
| **Description** | Obligatoire. Ce qui a été livré ou presté |
| **Quantité** et **Unité** | Comme sur la facture |
| **Prix unitaire** | Hors TVA |
| **TVA** | 21 %, 12 %, 6 %, 0 %, **Autoliquidation**, **Intracommunautaire** ou **Exonéré**. Une nouvelle ligne reçoit la TVA que vous avez définie pour le fournisseur, sinon 21 % |
| **Montant HTVA** | Calculé par Nimble : la quantité fois le prix unitaire |

Sous les lignes figurent le montant hors TVA, la TVA et le total des lignes. Cliquez ensuite sur **Enregistrer** en bas de la
fiche.

- Le total des lignes doit correspondre au **Montant TVAC** de l'onglet Général. Si ce n'est pas le cas, la différence figure
  sous les lignes et Nimble n'enregistre rien : adaptez les lignes ou le montant. Un demi-centime par taux, dû à l'arrondi,
  est accepté.
- À l'enregistrement, Nimble calcule la TVA par taux, le montant hors TVA et la TVA à partir des lignes.
- Si une ligne est déjà répartie sur des projets dans l'onglet Projets, vous ne modifiez les lignes qu'après avoir effacé
  cette répartition. Le message indique de quelle ligne il s'agit.
- Une facture Peppol reçoit ses lignes du document. Vous ne les modifiez pas.

Si vous comptabilisez toujours les factures d'un fournisseur avec la même TVA, par exemple **Autoliquidation** pour un
sous-traitant étranger, définissez-la sur sa fiche relation, dans le bloc **Factures d'achat** (voir [Relations](../relations.md)).

!!! info "Quelle TVA choisir ?"
    Choisissez la TVA telle que vous comptabilisez la facture, pas forcément telle qu'elle figure sur la pièce. Un sous-traitant
    étranger écrit par exemple *exonéré* sur sa facture parce qu'il est exonéré dans son propre pays, alors qu'ici vous
    comptabilisez peut-être le travail en autoliquidation. En cas de doute, demandez-le à votre comptable.

### Faire lire par l'IA

Si vous avez configuré votre propre **clé IA** dans le portail ADM One et autorisé l'analyse de documents (avec la case
*Scans, photos et PDF*), la carte **Faire lire par l'IA** apparaît en haut d'une nouvelle facture d'achat. Glissez-y le
scan ou le PDF de la facture, ou cliquez pour le choisir (PDF, JPG, PNG ou WebP).

- L'IA lit le fournisseur, le numéro de facture, la date, l'échéance, le total et la TVA par taux, et préremplit les
  champs. **Rien n'est enregistré avant que vous cliquiez sur Enregistrer.** Vérifiez tout : l'IA peut se tromper.
- Nimble recherche le **fournisseur** par son numéro de TVA. S'il n'en trouve aucun (ou plusieurs), le champ reste vide
  et le message indique le nom et le numéro de TVA lus. Nimble ne crée jamais lui-même un fournisseur.
- Nimble ne reprend la **TVA par taux** que si elle correspond au total. Elle apparaît ensuite sous le montant.
- Avec la fonction **Lignes sur les factures d'achat** activée, l'IA lit aussi les **lignes** et les place dans l'onglet
  Lignes, avec la TVA telle que sur la pièce. Uniquement si elles correspondent au total ; sinon, le message le dit. Si le
  fournisseur a sa propre TVA sur sa fiche relation, chaque ligne la reçoit, et le message indique ce que mentionnait le
  document. Une facture existante qui a déjà des lignes les garde.
- Après l'enregistrement, le document est joint à la facture avec la description *Lu par l'IA*.
- Vous payez les coûts de l'IA **directement à votre fournisseur d'IA**, via votre propre clé.

Si quelque chose manque encore dans le portail (pas de clé, pas d'autorisation, ou la case des scans désactivée), la
carte indique ce qui manque.

!!! info "Le même numéro chez le même fournisseur est refusé"
    Un numéro de facture est unique **par fournisseur**. Deux fournisseurs peuvent chacun avoir une facture
    *2026-001* ; un même fournisseur non. Nimble refuse la deuxième avec un message — sinon la même dette
    serait ouverte deux fois. Cela vaut aussi quand la facture existante est dans la corbeille : restaurez-la
    alors au lieu de la saisir à nouveau.

!!! info "Pas encore de fournisseurs ?"
    L'écran n'affiche alors pas de formulaire, mais un message qui vous invite à ajouter d'abord un
    fournisseur dans **Relations**. Une facture est toujours liée à un fournisseur.

## La fiche

Double-cliquez une facture dans la liste pour ouvrir sa fiche. En haut figurent le numéro de facture et le
fournisseur. Si la facture vient de Peppol, l'étiquette **Peppol** y figure aussi ; s'il s'agit d'une note de
crédit, l'étiquette **Note de crédit**.

À gauche se trouve l'onglet **Général**, avec les mêmes champs que lors de la saisie. Une facture Peppol a aussi l'onglet
**Lignes**, avec la fonction **Lignes sur les factures d'achat** activée aussi une autre facture (voir [Saisir les lignes](#saisir-les-lignes)), et toute facture enregistrée l'onglet **Projets** (voir [Attribuer une facture à un projet](#attribuer-une-facture-a-un-projet)). À droite figurent
**Tâches**, **Notes**, **Pièces jointes** et **Historique**. Voir [Travailler avec une fiche](../fiches.md).

En bas se trouvent **Enregistrer** et **Annuler**, et à leur droite **Archiver**.

En haut de la fiche figure le statut. À côté se trouve **Approuver** ou **Marquer comme payée** ; sous **Plus…**, vous retirez
une approbation ou annulez un paiement. Voir [Indiquer un paiement](#indiquer-un-paiement).

### Ajouter le scan

Placez une facture scannée ou le courriel qui l'accompagnait sous **Journal** › **Pièces jointes**. Voir
[Pièces jointes](../bijlagen.md).

Si un scan ou un PDF est joint à une facture qui ne vient pas de Peppol, l'IA peut le lire avec **Lire depuis la pièce
jointe** dans la carte **Faire lire par l'IA** (voir [Faire lire par l'IA](#faire-lire-par-lia)). Sur une facture existante,
l'IA ne remplit que les champs **vides**, comme une échéance manquante ou la TVA par taux. Si le document indique autre chose
que la fiche, le message le dit et la fiche reste telle quelle.

### Attribuer une facture à un projet

Dans l'onglet **Projets**, vous indiquez quelle partie de la facture est un coût pour quel projet : un sous-traitant, la
location d'un échafaudage, du matériel livré directement sur le chantier. Cette partie entre alors dans le [post-calcul du
projet](../work/projects.md#le-bloc-post-calcul), sous **Achats**.

- **Toute la facture vers un projet…** attribue tout en une fois à un seul projet. Pour une facture dont la TVA n'est pas
  connue, vous saisissez vous-même le montant hors TVA.
- Pour une facture avec des lignes, de Peppol ou saisies vous-même, chaque ligne figure séparément. Avec **Répartir…** à côté d'une ligne, vous choisissez un projet,
  ou vous répartissez la ligne entre plusieurs projets, en montant ou en pourcentage.
- Pour une facture sans lignes (papier ou scan), vous ajoutez vous-même une partie avec **Ajouter une partie**, avec une
  description.
- Si la facture est liée à une commande dont des lignes portent un projet, **Reprendre de la commande …** apparaît tant que
  rien n'est attribué. La fenêtre qui s'ouvre est remplie avec une partie par projet et le montant de la commande : ce qui
  est réceptionné, sinon ce qui est commandé, fois le prix. Adaptez là où la facture diffère et cliquez **Enregistrer**. Si
  une ligne de projet n'a pas de prix, la fenêtre le dit et vous complétez ce montant vous-même.

Pour une facture avec des lignes, les parties qui ne sont liées à aucune ligne de facture, comme la proposition d'une commande,
figurent à part sous les lignes, sous **Parties sans ligne de facture**.

Ce qui n'est pas attribué reste simplement sur la facture : c'est du stock ou un frais général. En haut figure combien est
attribué, et combien ne l'est pas. Une attribution ne change rien au montant ni au statut de la facture ; elle est donc
aussi possible sur une facture payée.

!!! warning "Le matériel du magasin ne s'attribue pas ici"
    Le matériel que l'équipe emporte du magasin entre dans le projet via le [bon de travail](../work/work-sheets.md). Si vous
    attribuez aussi au projet la facture de ce même matériel, il compte deux fois. Sur le projet, Nimble avertit lorsqu'une
    ligne attribuée porte le même article qu'un bon de travail de ce projet.

#### Une commande pour un projet, à l'entrepôt

Cette partie ne vaut que si la fonction **Réservation de stock** est activée sur la page
[Fonctions](../administration/features.md).

Si une commande est livrée à l'entrepôt, ses lignes avec un projet entrent en stock à la réception (voir
[Pour un projet, à l'entrepôt](purchase-orders.md#pour-un-projet-a-lentrepot)). Leur coût arrive sur le projet via le bon
de travail. **Reprendre de la commande …** ne reprend donc pas une telle ligne, et la fenêtre dit pourquoi, par exemple
*1 ligne pour un projet est entrée en stock : son coût passe par le bon de travail.* Si toutes les lignes de projet sont
allées à l'entrepôt, il n'y a rien à reprendre et la fenêtre n'affiche que cette phrase.

## Archiver une facture

Une facture a été saisie par erreur ? Cliquez sur **Archiver** sur la fiche et confirmez. La facture
disparaît de la liste et arrive dans la [corbeille](../administration/recycle-bin.md). De là, **Restaurer**
la remet en place.

Une facture d'achat est une pièce comptable : elle n'est jamais effacée. Ce qui a été saisi reste ainsi
visible.

Si vous ouvrez une facture archivée via un ancien lien, la fiche indique qu'elle est dans la corbeille.

!!! warning "Une facture Peppol archivée ne revient pas"
    Nimble retient de quel document la facture est issue, même dans la corbeille. Le document ne réapparaît
    donc pas dans les documents reçus. Pour récupérer la facture, restaurez-la depuis la corbeille.

## Ce que vous ne faites pas ici

Effectuer le virement. Vous indiquez ici qu'une facture est payée ; le paiement lui-même se fait dans votre banque. Avec la fonction
**Fichier de paiement (SEPA)**, vous créez pour cela sur [Payer](payments.md) un fichier que vous chargez dans votre banque.

!!! info "Droits par action"
    Avec la fonction **Droits par action** activée, l'envoi demande le droit **Envoyer des documents** et l'approbation le droit
    **Approuver et finaliser**, en plus du droit de modification. Sans ce droit, vous ne voyez pas le bouton. Voir
    [Envoyer et approuver](../administration/roles.md#envoyer-et-approuver).

## Voir aussi

- [Documents reçus](peppol-inbox.md)
- [Payer](payments.md)
- [Pièces jointes](../bijlagen.md)
- [Corbeille](../administration/recycle-bin.md)
- [Filtrer les listes](../lijsten-filteren.md)
- [Travailler avec une fiche](../fiches.md)
