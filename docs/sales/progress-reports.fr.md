# États d'avancement

Avec un **état d'avancement**, vous facturez un chantier au fur et à mesure de son exécution. Pour chaque état,
vous indiquez ce qui a été réalisé jusqu'ici, le maître d'ouvrage ou son architecte l'approuve, puis il est
facturé.

## Ouvrir l'écran

Cliquez dans la barre latérale sur **Ventes → États d'avancement** pour tous les états, tous projets confondus.
Les états d'un projet figurent sur la fiche projet, onglet **États d'avancement**. Cet onglet apparaît pour un
projet avec un devis accepté.

![La liste États d'avancement avec deux états de P2026-001 : un approuvé et un soumis.](../images/vorderingsstaten-lijst-fr.png)

Quand un état est facturé, le numéro de la facture figure dans la colonne **Facture**. Cliquez sur le numéro pour ouvrir
la facture. Si la facture est encore un brouillon, il y figure *brouillon*. L'onglet **États d'avancement** de la fiche
projet a la même colonne.

La colonne **Référence** affiche la référence de chaque état. Pour retrouver un état grâce au numéro de bon de commande de
votre client, tapez ce numéro dans la zone de recherche au-dessus de la liste.

## Un nouvel état

Sur la fiche projet, onglet **États d'avancement**, cliquez sur **Nouvel état d'avancement**. L'état reprend :

- les lignes du **devis accepté** du projet, avec leurs titres — chaque ligne est un **poste** ;
- les **travaux supplémentaires approuvés** du projet, chacun comme poste distinct sous le titre **Travaux
  supplémentaires**.

Si le projet a plus d'un devis accepté, chaque devis figure sous son numéro. Les lignes en option et les lignes
vides du devis n'y figurent pas. Un état suivant reprend les postes du précédent, plus les travaux
supplémentaires approuvés entre-temps.

Dans **Référence** figure d'emblée **Votre référence** du devis, par exemple le numéro de bon de commande du client. Si ce
champ est vide sur le devis, c'est le nom du projet. Si les postes viennent de devis dont la référence diffère, elles
figurent l'une à côté de l'autre. Vous pouvez modifier le texte jusqu'à l'approbation de l'état.

Un nouvel état n'est possible que lorsque le précédent est **approuvé** : il poursuit le calcul à partir de ce
que cet état a figé. Sinon, l'onglet indique quel état est encore ouvert.

### Un devis avec un acompte

Un devis accepté pour lequel une facture d'acompte a déjà été **émise** ne figure pas sur l'état : un état ne
déduit pas d'acompte, et le client le paierait deux fois. Ce devis se facture avec **Facturer** sur le devis
lui-même ; cette facture déduit l'acompte. En haut de l'état figure le devis concerné, tant que l'état n'est pas
encore approuvé.

- Un acompte en **brouillon** ne compte pas : le devis figure normalement sur l'état. Ce brouillon ne peut ensuite
  plus être émis ; supprimez-le.
- Un acompte entièrement crédité ne compte pas non plus.
- Une facture en brouillon que vous avez supprimée n'écarte pas le devis de l'état.

## L'en-tête de l'état

En haut de l'état figurent le numéro (par exemple *État 2*), le client, la date, le statut et le projet. Si l'état
est facturé, le numéro de la facture y figure aussi, par exemple *F-2026-0012* : cliquez dessus pour ouvrir la facture.
Si la facture est encore un brouillon sans numéro, le lien s'appelle **Vers la facture**. À droite figure le **Total TVAC** : ce que le client paie
pour cet état. Un devis et une facture ont le même en-tête. **Vers le projet** en haut vous ramène à la fiche du projet.

## Compléter les postes

![Un état d'avancement soumis : par poste le devis, l'état précédent, cet état et le cumul, avec à côté de chaque description un crayon. Sous les blocs du devis et Travaux supplémentaires se trouve le bloc Postes supplémentaires avec une évacuation en plus et une moins-value, en dessous les boutons Ajouter un poste et Reprendre de nouveaux postes, et en bas le bloc des totaux avec Total du marché.](../images/vorderingsstaat-fr.png)

Par poste, vous indiquez combien a été exécuté **au total**, jusqu'à cet état inclus — pas seulement pour
cette période :

- dans la colonne **Qté** sous **Cumulé**, en quantité (m², ml, pièces …) ;
- ou dans la colonne **%**, en pourcentage du devis. Nimble calcule alors la quantité lui-même. C'est pratique
  pour un poste forfaitaire.

Nimble calcule le reste par poste :

| Colonne | Ce qu'elle indique |
|---|---|
| **Devis** | Quantité, prix unitaire et montant du poste, issus du devis ou tels que vous les avez indiqués |
| **État précédent** | Ce qui était exécuté jusqu'à l'état précédent inclus |
| **Cet état** | La différence : ce que cet état facture en plus |
| **Cumulé** | Ce qui est exécuté au total, avec le pourcentage du devis |

Si vous avez facturé trop la fois précédente, indiquez simplement le bon total : **Cet état** devient alors
négatif et le poste porte l'étiquette *Moins que l'état précédent : une correction*. Exécuter plus que prévu
au devis est aussi possible — pour un poste métré, c'est courant — et le poste porte alors l'étiquette *Plus
exécuté que prévu au devis*.

### Le premier état d'un projet

Si des avancements ont déjà été facturés pour ce projet avant de commencer dans Nimble, indiquez sur le
**premier** état, sous **État précédent**, combien avait déjà été facturé par poste. Sur un état suivant, cette
colonne est figée : elle provient de l'état précédent.

Si le projet a des états de l'application précédente, le bouton **Reprendre de l'application précédente** figure
au-dessus des postes. Il remplit **État précédent** pour vous :

- Nimble additionne par poste ce que les états **facturés** de l'application précédente ont avancé. Un état qui y
  attend encore une approbation n'est pas pris en compte : refaites cet avancement sur cet état, et facturez-le dans
  Nimble.
- Une ligne est placée sur un poste si la description et le prix sont identiques, ou sinon l'article et le prix, et
  uniquement si exactement un poste correspond.
- Ce qui ne correspond à aucun poste figure en dessous, avec la description, le prix, la quantité et le montant.
  Souvent, il s'agit de travaux supplémentaires absents du devis. Placez-les vous-même, ou ignorez-les s'ils ont déjà
  été réglés.
- Si **Cumulé** était inférieur au nouvel état précédent, il est relevé. Indiquez ensuite ce qui s'est ajouté depuis
  le dernier état.

Le bouton n'enregistre rien. Comparez le résultat à votre dernier état de l'application précédente, puis cliquez sur
**Enregistrer**.

## Modifier et ajouter des postes

Tant qu'un état est **En préparation** ou **Soumis**, vous adaptez vous-même ses postes. Ce que vous indiquez dans une
fenêtre figure sur l'état dès que vous cliquez sur **Enregistrer**.

### Modifier ou supprimer un poste

Cliquez sur le crayon à côté de la description d'un poste. La fenêtre **Modifier le poste** s'ouvre.

- La **description**, l'**unité** et la **quantité** se modifient toujours.
- Le **prix unitaire**, la **remise** (avec la fonction **Remises**) et la **TVA** se modifient tant que rien n'a encore été facturé sur ce poste. Ensuite, ils sont
  figés, car les états précédents ont calculé avec ce prix. Pour une différence, ajoutez un poste supplémentaire.
- Pour un titre, vous modifiez uniquement le texte.

Cliquez sur **Appliquer**, puis sur **Enregistrer**.

Un poste sur lequel rien n'a encore été facturé et dont le cumulé est à 0 a, à côté du crayon, une croix rouge : elle
le supprime. Des travaux supplémentaires approuvés ne se suppriment pas sur l'état, car l'état suivant les
reprendrait.

Si le client refuse des travaux supplémentaires qui figurent déjà sur l'état, passez-les à **Refusé** sur le bon de travail (voir
[Travaux supplémentaires](../work/extra-work.md)). Le poste porte alors une étiquette jaune sur l'état :

- Si rien n'a encore été facturé, supprimez le poste avec la croix rouge.
- Si une partie a déjà été facturée, mettez le cumulé à 0. Cet état déduit alors le montant, et un état suivant ne reprend plus le
  poste.

!!! note "Un devis avec une remise"
    La remise d'une ligne suit vers le poste : chaque montant de l'état est après remise. Une remise globale figure sur
    l'état comme un poste propre avec un montant négatif, un par taux de TVA. Faites avancer ce poste avec les travaux,
    par exemple à 50 % lorsque la moitié du travail est faite.

### Ajouter un poste

**Ajouter un poste**, sous les postes, ouvre une fenêtre vide avec la description, l'unité, la quantité, le prix
unitaire et la TVA. La TVA est déjà au taux le plus fréquent sur l'état.

Le poste figure sous le titre **Postes supplémentaires**, à l'écran et sur l'impression. Le maître d'ouvrage voit
ainsi ce qui ne provient pas du devis. Un état suivant le reprend, comme les autres postes.

Une **moins-value** est un poste supplémentaire avec un prix unitaire négatif, par exemple *1 pce × -645,00* pour un
meuble de salle de bain que le client fournit lui-même.

!!! note "Un état à zéro ou moins"
    Si, à cause d'une moins-value, un état facture moins que le précédent, **Créer une note de crédit** figure à la place de
    **Facturer**. Voir [Un état inférieur au précédent](#un-etat-inferieur-au-precedent). S'il arrive exactement à zéro, il n'y
    a rien à facturer et Nimble l'indique.

### Reprendre de nouveaux postes

**Reprendre de nouveaux postes** montre ce qui ne figure pas encore sur l'état pour ce projet :

- les devis acceptés dont aucune ligne ne figure sur l'état, qui n'ont pas été facturés séparément et qui n'ont pas
  d'acompte émis (voir [Un devis avec un acompte](#un-devis-avec-un-acompte)) ;
- les travaux supplémentaires approuvés qui ne figurent pas encore sur l'état.

Cochez ce qui doit s'y ajouter et cliquez sur **Reprendre**. Un devis figure sur l'état sous son numéro, avec ses
sections comme sous-titres, et ses postes commencent à 0. S'il n'y avait jusque-là qu'un seul devis sans numéro sur
l'état, celui-ci reçoit aussi son numéro comme titre, pour que les deux devis se présentent de la même façon.

Une **autre version** d'un devis qui figure déjà sur l'état apparaît dans la liste avec un avertissement et n'est pas
cochée : l'ajouter facturerait deux fois le même travail. Adaptez plutôt les postes existants, ou ajoutez ce qui
diffère.

**Reprendre** enregistre tout de suite. Si vous avez encore saisi quelque chose qui n'est pas enregistré, Nimble vous
demande d'abord d'enregistrer. S'il n'y a rien de nouveau, aucune fenêtre ne s'ouvre et Nimble l'indique.

## Le total

Sous les postes figurent :

- **Total du marché** (les postes des devis, les travaux supplémentaires et les postes supplémentaires ensemble) et
  **Total exécuté (cumulé)** ;
- **Déjà facturé dans les états précédents** ;
- **Montant de cet état, hors TVA** — ce qui est facturé ;
- la TVA par taux, comme sur le devis, avec la mention légale en cas d'autoliquidation ;
- **À payer, TVA comprise**.

## De la préparation à la facture

| Étape | Bouton | Ce qui se passe |
|---|---|---|
| **En préparation** | **Enregistrer** | Vous complétez les postes. Un état en préparation peut encore être supprimé |
| **Soumis** | **Soumettre** | L'état est chez le maître d'ouvrage ou l'architecte. Il peut encore être modifié |
| **Approuvé** | **Approuver** | L'état est figé. **Retirer l'approbation** le ramène à Soumis |
| **Facturé** | **Facturer** | Une facture existe pour cet état |

**Revenir en préparation** ramène un état soumis en préparation. Si le maître d'ouvrage signe sur le chantier,
vous pouvez passer directement de **En préparation** à **Approuvé**.

S'il existe déjà un état ultérieur, l'approbation ne peut plus être retirée : cet état en tient compte. Adaptez alors les quantités
sur le dernier état.

Si un code TVA applique 0 % sans mention légale, comme un taux zéro, un avertissement jaune figure près du total. Avec la fonction
**Confirmer à 0 % de TVA sans mention**, Nimble le demande aussi lors de **Approuver**. S'il s'agit d'une autoliquidation (cocontractant),
cliquez sur **Annuler** et choisissez d'abord le code d'autoliquidation pour chaque poste : la facture reprend le code de l'état. Si le
taux zéro est correct, cliquez sur **Approuver quand même**.

Si vous cliquez sur une étape alors qu'une saisie n'est pas encore enregistrée, Nimble l'enregistre d'abord.

## Imprimer

**Aperçu avant impression** crée l'état en PDF pour le maître d'ouvrage : votre en-tête, le client, tous les
postes avec les colonnes devis, état précédent, cet état et cumulé, le total avec la TVA, et une case *pour
accord* à signer. Les travaux supplémentaires et les postes supplémentaires figurent chacun sous leur propre titre,
comme à l'écran. Le document suit la langue du client. Un état en préparation porte la mention **PROJET**.

Avec la fonction **TVA par ligne sur le document**, une colonne **TVA** figure à côté de l'unité, avec le code TVA de chaque
poste, comme *21%* ou *MC*.

Si vous avez créé votre propre en-tête dans [Le modèle de facture](../settings/document-templates.md#le-modele-de-facture), il figure
aussi sur l'état, avec votre nom, votre adresse, votre numéro de TVA et votre numéro de compte au bas de chaque page. L'introduction et
les conditions de facturation n'y figurent pas. Si vous réimprimez un ancien état, il porte l'en-tête du jour.

## Envoyer au client

**Envoyer au client** (également en bas de l'aperçu avant impression) ouvre la fenêtre d'envoi : l'adresse du client, un objet et un texte
dans la langue du client, avec le montant de l'état TVA comprise, et l'état en PDF en pièce jointe. Vous pouvez encore modifier
l'adresse, l'objet et le texte avant de cliquer sur **Envoyer**. Le texte par défaut se règle dans [Modèles de mail](../settings/mail-templates.md),
modèle **État d'avancement au client**.

Si vous avez encore saisi quelque chose qui n'est pas enregistré, Nimble vous demande d'abord d'enregistrer : le PDF montre l'état
enregistré.

Si l'état était encore **en préparation**, Nimble vous demande après l'envoi s'il peut passer à **Soumis**, avec aujourd'hui comme date
de soumission. Si vous choisissez **Laisser ainsi**, il reste en préparation et vous le soumettez plus tard vous-même. Un état déjà
soumis ou approuvé peut être renvoyé ; son statut ne change alors pas.

Sur l'état lui-même, vous voyez ensuite sous **Envoyé** à qui et quand il a été envoyé, le plus récent en haut, avec les personnes en copie.
Le mail envoyé et le PDF se retrouvent dans le journal du projet, sous **E-mails** et **Pièces jointes**.

## Facturer

Sur un état approuvé, **Facturer** crée un **brouillon de facture** : une ligne par taux de TVA avec le montant
de cet état, par exemple *État d'avancement 3 — travaux exécutés jusqu'au 30/09/2026*. Le PDF de l'état est
joint à la facture. La **Référence** de l'état arrive sur la facture dans **Votre référence**, avec 100 caractères
au maximum. Le numéro de facture est attribué lorsque vous finalisez la facture — voir [Factures](invoices.md).

Si vous supprimez le brouillon de facture, l'état redevient **Approuvé** et peut être facturé à nouveau.

### Un état inférieur au précédent

Si un état approuvé est inférieur au précédent, le client récupère de l'argent. Une phrase jaune indique combien, et **Créer une note
de crédit** figure en bas. Le bouton crée un **brouillon de note de crédit** avec la différence, sur la dernière facture issue d'un
état antérieur où le montant tient. Vérifiez-le et finalisez-le. **Vers la note de crédit** l'ouvre à nouveau par la suite.

Si la facture de l'état précédent est encore un brouillon, finalisez-la d'abord : une note de crédit renvoie à une facture émise.

### Un état antérieur encore ouvert

Si vous créez un nouvel état, ou en facturez un, alors qu'un état antérieur est approuvé mais pas encore facturé ou crédité, Nimble
affiche la fenêtre **État précédent pas encore réglé** avec le montant. Ce montant n'arrive pas de lui-même sur une facture suivante.
Cliquez sur **Annuler** et traitez d'abord cet état, ou choisissez **Continuer quand même**.

### Refacturer après une note de crédit

Une facture déjà envoyée au client n'est pas correcte, par exemple à cause d'un mauvais code TVA ? Corrigez-la ainsi :

1. Sur la facture, créez une [note de crédit](invoices.md#notes-de-credit) pour le montant total, et finalisez-la. L'état redevient
   alors **Approuvé**. Sous **État d'avancement**, la note de crédit indique de quel état il s'agit.
2. Si quelque chose doit changer sur l'état, cliquez sur **Retirer l'approbation**, adaptez le poste (voir
   [Modifier ou supprimer un poste](#modifier-ou-supprimer-un-poste)), enregistrez et approuvez à nouveau l'état. L'état suivant
   reprend ainsi lui aussi la bonne valeur.
3. Cliquez sur **Facturer**. Vous obtenez un nouveau brouillon de facture.

Si vous ne créditez qu'une partie, l'état reste **Facturé**.

### Par poste

Si la fonction **Facture d'un état d'avancement par poste** est activée (voir [Fonctions](../administration/features.md)),
la facture compte une ligne par poste qui progresse dans cet état : la description, la quantité de cet état, l'unité,
le prix unitaire et la TVA. Les titres du devis figurent au-dessus, comme sur le devis. Le total est le même que celui
de l'état.

- Un poste pour lequel cet état ne réclame rien de plus ne figure pas sur la facture. Un titre sous lequel plus rien ne
  figure non plus. L'état lui-même, joint à la facture, montre tous les postes avec ce qui a été réclamé la fois
  précédente.
- Si la quantité multipliée par le prix différait d'un centime de ce que l'état réclame pour ce poste, le poste figure
  comme 1 fois le montant de cet état, avec le calcul en dessous. Ainsi, le total correspond toujours à l'état.
- Dans la facture électronique via Peppol, seuls les postes sont transmis comme lignes ; les titres figurent sur le PDF.

!!! note "Par état ou en une fois"
    Un projet facturé par état d'avancement ne facture pas son devis une seconde fois en une fois : sur le
    devis, **Facturer** est alors grisé, avec la raison à côté. Le travail d'un devis accepté plus tard se
    place sur l'état ouvert avec **Reprendre de nouveaux postes**.

## États avec le statut Ancienne application

Un état avec le statut **Ancienne application** est en lecture seule. Vous en voyez la date, la référence et le
montant ; il ne comporte pas de postes et ne compte pas comme état précédent. Ce que ces états ont déjà facturé est
repris par **Reprendre de l'application précédente** sur le premier état dans Nimble (voir ci-dessus).

### Un ancien état facturé dans Nimble

Si vous facturez un ancien état dans Nimble, par exemple avec une ou plusieurs factures que vous établissez vous-même, l'ancien
état ne le sait pas : son statut provient de l'ancienne application. Marquez-le alors comme facturé :

1. Ouvrez l'état et cliquez sur **Marquer comme facturé**.
2. Indiquez sous **Facturé avec** la ou les factures, par exemple *2026-208 et 2026-209*.
3. Cliquez sur **Enregistrer**.

L'état s'appelle ensuite **Facturé (ancien état)** et compte comme facturé pour **Reprendre de l'application précédente** sur
un état suivant. Ce que vous avez indiqué sous **Facturé avec** figure dans la colonne **Facture** de la liste. Une erreur ?
Cliquez sur **Facturé avec…** puis sur **Effacer le marquage**.

Le bouton n'apparaît pas pour un ancien état déjà facturé dans l'ancienne application : il compte déjà.

!!! info "Droits par action"
    Avec la fonction **Droits par action** activée, l'envoi demande le droit **Envoyer des documents** et l'approbation le droit
    **Approuver et finaliser**, en plus du droit de modification. Sans ce droit, vous ne voyez pas le bouton. Voir
    [Envoyer et approuver](../administration/roles.md#envoyer-et-approuver).

## Voir aussi

- [Projets](../work/projects.md) — l'onglet États d'avancement sur la fiche projet
- [Devis](quotes.md) — les postes d'un état proviennent du devis accepté
- [Travaux supplémentaires](../work/extra-work.md) — les travaux approuvés deviennent un poste de l'état
- [Factures](invoices.md) — finaliser la facture issue d'un état
