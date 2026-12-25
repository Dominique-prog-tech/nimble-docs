# Rappels

Quelles factures ouvertes méritent un rappel. Trois rappels, puis l'annonce d'un recouvrement.

## Ouvrir l'écran

Cliquez dans la barre latérale sur **Finances → Rappels**. L'écran demande le droit de modifier les factures.

![L'écran Rappels avec, en haut, la phrase indiquant que le premier et le deuxième rappel partent d'eux-mêmes les jours ouvrables à partir de 9h pour les factures échues à partir du 01/10/2026, puis le message que rien n'est prêt que vous devez envoyer vous-même et la phrase sur les délais, et deux factures : F-2026-0001 avec l'étiquette Deuxième rappel, le premier déjà envoyé, la ligne indiquant qu'un paiement attend d'être pointé et que le client a peut-être déjà payé, et les boutons Envoyer…, Enregistrer seulement et Exclure des rappels ; et F-2026-0003 avec la ligne indiquant que le premier rappel ne part pas automatiquement parce qu'une note de crédit n'est pas encore imputée, et Suivant à partir du.](../images/rappels-overzicht-fr.png)

!!! warning "Rien ne part automatiquement, sauf si vous l'activez"
    Sans la fonction **Envoi automatique des rappels**, Nimble n'envoie **aucun** rappel de lui-même. En haut de l'écran
    figure le nombre de rappels prêts, et ce même chiffre apparaît dans le menu à côté de **Finances**. Vous le voyez donc sans
    ouvrir cet écran, car ce que personne ne voit ne se fait pas. Avec la fonction activée, les niveaux que vous choisissez
    partent d'eux-mêmes : voir [Envoi automatique](#envoi-automatique).

Sous ce message figure le réglage de vos délais, par exemple *Le premier rappel suit 14 jours après
l'échéance ; chaque suivant 14 jours après le précédent.*

## Ce que montre une carte

Chaque facture ouverte a sa propre carte. Un brouillon, une note de crédit et une facture entièrement payée
n'y figurent pas.

- Le **numéro de facture** et le client. Cliquez le numéro pour ouvrir la facture.
- La **date d'échéance**, et depuis combien de jours la facture est échue.
- **Déjà envoyé :** avec le dernier rappel parti et le jour. S'il est parti automatiquement, il porte l'étiquette
  **Automatique**.
- À droite, le **solde ouvert**, et l'étiquette du rappel prêt à partir.

Si rien n'est prêt, la carte indique pourquoi :

| Texte | Signification |
|---|---|
| **Suivant à partir du** et une date | Pas encore à échéance ; à partir de ce jour, le rappel suivant est prêt |
| **Hors gestion des rappels** | Vous avez mis la facture de côté |
| **Pas de date d'échéance** | Rien à partir de quoi compter. Complétez l'échéance sur la facture |
| **Tout a été envoyé, jusqu'au recouvrement inclus** | La chaîne est terminée |

## Les quatre étapes

| Étape | Ton |
|---|---|
| **Premier rappel** | Aimable : la facture vous a sans doute échappé |
| **Deuxième rappel** | Avec le nombre de jours, et la question de savoir si quelque chose pose problème |
| **Dernier rappel** | Annonce que le dossier sera sinon transmis pour recouvrement |
| **Mise en demeure — recouvrement** | La transmission elle-même, avec les frais à charge du débiteur |

Il n'y en a jamais qu'**un seul** de prêt. Le suivant n'est dû qu'après l'écoulement de l'intervalle, compté
à partir du rappel précédent — pas de la date d'échéance. Un client qui n'a pas payé depuis trois mois ne
reçoit donc pas trois courriels le même jour.

## Régler les deux délais

Sur la **Fiche d'entreprise** (Administration → Fiche d'entreprise) figurent deux nombres côte à côte :

| Champ | Ce qu'il détermine |
|---|---|
| **Premier rappel après (jours)** | Combien de temps vous laissez le client tranquille après l'échéance |
| **Ensuite tous les (jours)** | Le rythme ensuite : entre le premier et le deuxième rappel, et entre chacun des suivants |

Ce sont deux décisions distinctes. Avec un seul nombre, il faudrait arbitrer entre la tolérance et le
rythme : court signifierait aussitôt presser, long signifierait que le deuxième rappel se fait attendre des
semaines.

Si vous laissez un champ vide, quatorze jours s'y appliquent. Vide ne signifie donc pas : pas de rappels.

## Envoyer

**Envoyer…** ouvre la fenêtre **Envoyer un rappel** avec le mail du [modèle de mail](../settings/mail-templates.md)
de cette étape — chaque étape a son propre modèle :

- **De** — l'expéditeur de ce modèle, ou votre expéditeur par défaut ;
- **À** — l'adresse e-mail du client, ou son [adresse e-mail pour les factures](../relations.md#ladresse-e-mail-pour-les-factures) s'il en a une ;
- **Objet** — issu du modèle, avec le numéro de facture ;
- **Texte** — le mail tel qu'il partira, dans la langue du client.

![La fenêtre Envoyer un rappel pour la facture F-2026-0001 : De avec le nom de l'entreprise et noreply@adm-concept.be, À l'adresse e-mail pour les factures de Dewez Intérieur SRL, l'objet avec le numéro de facture, le texte du deuxième rappel avec le montant ouvert de 2 474,55 €, le bouton Modifier le texte, la phrase indiquant que la facture est jointe en pdf : factuur-F-2026-0001.pdf, et en bas Envoyer et enregistrer et Annuler.](../images/rappel-versturen-venster-fr.png)

Qui connaît son client rédige autrement son premier rappel. **Modifier le texte** place le mail dans un
éditeur ; ce que vous y changez ne vaut que pour ce rappel. Pour le changer pour chaque rappel, adaptez le
modèle. Cliquez sur **Envoyer et enregistrer**. Nimble envoie l'e-mail et enregistre que le rappel est parti,
avec la date. C'est ce qui décale l'étape suivante. Le mail figure ensuite sous **E-mails** sur la facture.

La facture est jointe en pdf. Le bas de la fenêtre indique laquelle, par exemple *La facture est jointe en pdf :
factuur-F-2026-0001.pdf.* Si le pdf ne peut pas être créé, la fenêtre indique que la facture n'est pas jointe ; faites alors
référence au numéro de facture dans votre texte (il y figure déjà par défaut).

Si le client n'a pas d'adresse e-mail, **Envoyer…** est grisé et vous lisez : *Ce client n'a pas d'adresse
e-mail. Envoyez le rappel en dehors de Nimble et enregistrez-le ici.*

**Enregistrer seulement** s'utilise lorsque vous avez contacté le client en dehors de Nimble — par téléphone
ou par courrier. La chaîne avance alors normalement. Nimble demande d'abord une confirmation, car rien ne part vers le client.

!!! info "Envoyé mais pas enregistré"
    Si l'e-mail part mais que l'enregistrement échoue, Nimble vous le dit. Le rappel réapparaîtra alors dans
    la liste. Ne l'envoyez pas une deuxième fois.

## Compenser d'abord une note de crédit

Si une facture porte une note de crédit émise qui n'est pas encore compensée, le rappel ne peut pas partir.
La carte affiche en rouge :

> *Une note de crédit de … sur cette facture n'est pas encore compensée. Tant qu'elle ne l'est pas, ce rappel
> ne peut pas partir.*

**Envoyer…** et **Enregistrer seulement** sont alors grisés. Une note de crédit n'est en effet pas déduite
automatiquement de la facture : sans compensation, le rappel réclamerait de l'argent que le client ne doit
plus.

Cliquez sur **Compenser la note de crédit** sous cette phrase. Nimble enregistre alors sur la facture et sur
la note de crédit un paiement avec le mode **Compensé**, comme le bouton **Compenser** de la facture. Jamais
plus que ce qui reste ouvert sur la facture. Un message indique quelle note de crédit est compensée et pour
quel montant. Si ce n'est pas correct, supprimez ces deux paiements sur la facture et sur la note de crédit.

La carte affiche ensuite le solde ouvert diminué, et vous pouvez envoyer le rappel. Plus d'explications dans
[Factures](invoices.md).

## Un paiement attend d'être lettré

Si un paiement est arrivé sur le compte bancaire et que Nimble le relie à une facture, mais qu'il n'est pas encore
[lettré](../finance/reconciliation.md), le client a peut-être déjà payé. La carte indique alors :

> *Un paiement de … attend d'être lettré sur cette facture : le client a peut-être déjà payé.*

Une telle facture ne compte pas dans le message en haut ni dans le compteur du menu, même si les rappels ne partent pas
automatiquement. Lettrez d'abord le paiement : le rappel disparaît alors de lui-même ou le montant ouvert diminue.

Si le paiement concerne malgré tout une autre facture, vous pouvez encore envoyer le rappel. La fenêtre d'envoi affiche le même
avertissement, et l'e-mail ne part que lorsque vous cochez que vous avez vérifié.

## Exclure une facture des rappels

En cas de contestation ou de plan de paiement, **Exclure des rappels** met cette facture de côté. Elle ne
compte plus et n'apparaît plus dans le compteur. **Réintégrer dans les rappels** annule cette mise à l'écart.

!!! warning "Une facture sans date d'échéance ne reçoit jamais de rappel"
    Il n'y a alors rien à partir de quoi compter, et Nimble n'invente pas de délai. Une telle facture figure
    malgré tout dans la liste, avec cette raison — pour que vous puissiez compléter l'échéance sur la facture
    elle-même.

## Envoi automatique

Si la fonction **Envoi automatique des rappels** est activée sur la page [Fonctions](../administration/features.md), les rappels
que vous choisissez partent d'eux-mêmes. Tout le reste reste comme ci-dessus : chaque carte garde ses boutons, aussi pour envoyer
un rappel plus tôt.

### Ce que vous réglez

Sur la [fiche entreprise](../settings/company-profile.md#envoi-automatique-des-rappels), dans la carte **Paramètres financiers** :

- **Automatique à partir du** : seules les factures échues à partir de ce jour reçoivent leur rappel automatiquement. Les plus
  anciennes restent manuelles. Chaque fois que vous activez la fonction, Nimble y met le jour même, pour que rien ne parte de lui-même
  pour ce qui était déjà échu, ni pour ce qui est échu pendant que la fonction était désactivée.
- **Envoyer automatiquement** : quels niveaux : le **premier**, le **deuxième** et le **dernier rappel**. À l'activation, le
  premier et le deuxième sont cochés. La mise en demeure ne part jamais automatiquement : il y faut une personne.
- **Heure d'envoi** : à partir de quelle heure ils partent un jour ouvrable. Vide, c'est 9h.

Sous les champs figure le nombre de rappels qui partiront automatiquement le prochain jour ouvrable avec ces paramètres. Ce
chiffre suit chaque modification, avant même l'enregistrement.

Pour un client que vous ne voulez jamais relancer automatiquement, comme une administration ou un syndic avec un cycle de
paiement fixe, cochez **Pas de rappels automatiques** sur la [fiche relation](../relations.md#pas-de-rappels-automatiques).

!!! warning "Relisez vos modèles avant d'activer la fonction"
    Un rappel automatique part avec le texte du [modèle d'e-mail](../settings/mail-templates.md) de cette étape, sans que personne
    ne le relise.

### Quand un rappel part

Tous les quarts d'heure, Nimble regarde quels rappels peuvent partir. Tout doit être réuni :

- c'est un **jour ouvrable** selon votre semaine de travail sur la fiche entreprise (ni week-end ni jour férié), et l'**heure**
  est passée ;
- le rappel était **déjà dû le jour ouvrable précédent** : un paiement en route a ainsi un jour ouvrable ;
- le niveau est coché, la facture est échue à partir du **Automatique à partir du**, elle n'est pas exclue des rappels, le client
  n'est pas sur **Pas de rappels automatiques**, aucune note de crédit non imputée ne figure dessus, et le client a une adresse
  e-mail valide ;
- la facture **est arrivée** : si son dernier envoi via Peppol a échoué, rien ne part. Renvoyez-la d'abord. Si vous préparez vous-même
  un rappel pour une telle facture, Nimble vous avertit ;
- la **banque a été récupérée aujourd'hui** et **aucun paiement n'attend d'être pointé** pour cette facture.

Cette dernière condition évite d'envoyer un rappel à un client qui a déjà payé. Sans liaison bancaire, Nimble ne le sait pas, et
rien ne part donc automatiquement. C'est pourquoi Nimble récupère lui-même la banque, chaque matin et juste avant les rappels.
Récupérer ne comptabilise rien : le [pointage](../finance/reconciliation.md) reste votre travail.

L'e-mail est le même qu'à la main : le modèle de cette étape, dans la langue du client, avec la facture en pdf. Il figure ensuite
sous **E-mails** sur la facture, et le journal d'actions le nomme *Rappel envoyé automatiquement*.

### Ce que l'écran montre alors

- En haut, quels niveaux partent automatiquement, à partir de quelle heure, et pour les factures échues à partir de quel jour.
- Le message en dessous et le compteur du menu ne comptent plus que ce que **vous-même** devez envoyer.
- Sur chaque carte, quand le rappel part automatiquement, par exemple *Deuxième rappel : part automatiquement le 07/12/2026 à 9h.*,
  ou pourquoi pas, par exemple *Deuxième rappel : ne part pas automatiquement, un paiement attend d'être pointé sur cette
  facture.* Un tel rappel, vous l'envoyez vous-même, ou vous réglez la raison.

Dans un environnement d'essai et dans la démo, rien ne part jamais automatiquement. Le haut de l'écran l'indique alors ; les
cartes montrent ce qui se passerait en utilisation réelle.

### Si un rappel ne part pas

Si l'e-mail ne part pas, le rappel n'est pas enregistré et Nimble réessaie au quart d'heure suivant. Après trois jours ouvrables
sans succès, le responsable du client reçoit une tâche *Rappel non parti*, avec la raison.

Chaque matin, et chaque fois qu'un rappel est parti ou a échoué, une ligne figure dans le journal des tournées sur
[Suivi](../administration/lead-follow-up.md) : combien sont partis, combien partiront plus tard, et combien ne sont pas partis
automatiquement, pour quelle raison.

## Une garantie retenue

Si le client a retenu une garantie, celle-ci ne compte pas jusqu'à sa date de libération. S'il reste autre chose
d'ouvert à côté de la garantie, le rappel ne mentionne que cette partie. S'il ne reste que la garantie, la facture
ne figure pas dans la liste. Après la date de libération, la garantie compte à nouveau normalement. Voir
[Une garantie retenue](invoices.md#une-garantie-retenue).

!!! info "Droits par action"
    Avec la fonction **Droits par action** activée, l'envoi demande le droit **Envoyer des documents** et l'approbation le droit
    **Approuver et finaliser**, en plus du droit de modification. Sans ce droit, vous ne voyez pas le bouton. Voir
    [Envoyer et approuver](../administration/roles.md#envoyer-et-approuver).

## Voir aussi

- [Factures](invoices.md) — enregistrer des paiements et compenser des notes de crédit
- [Fiche d'entreprise](../settings/company-profile.md) — les deux délais et les rappels automatiques
- [Fonctions](../administration/features.md) — activer l'envoi automatique des rappels
- [Lorsque votre compte est limité](../getting-started/account-restricted.md) — quand l'envoi d'un rappel n'est pas possible
