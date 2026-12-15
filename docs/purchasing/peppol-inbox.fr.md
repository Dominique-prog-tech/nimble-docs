# Documents reçus

Des factures que vos fournisseurs vous ont envoyées via le réseau **Peppol**. ADM One les reçoit pour vous ;
sur cet écran, vous en faites une facture d'achat.

## Ouvrir l'écran

Cliquez dans la barre latérale sur **Achats → Documents reçus**.

## Une notification dans la cloche

S'il y a quelque chose à traiter, la **cloche** en haut à droite le signale : *3 nouveaux documents Peppol à
traiter*. Un clic vous amène à cet écran. Vous voyez cette notification si vous pouvez traiter les factures
d'achat.

Si vous avez lu la notification et qu'un document s'ajoute, elle réapparaît — avec le nouveau nombre. La
notification peut avoir jusqu'à une minute de retard sur cet écran.

## La liste

| Colonne | Ce qu'elle indique |
|---|---|
| **Reçu le** | Le jour où le document est arrivé |
| **Fournisseur** | Le nom repris du document. Si la mention *non lu depuis l'UBL* apparaît, ce nom n'a pas pu être extrait du document — ouvrez-le alors pour voir de qui il vient |
| **Numéro** | Le numéro de facture du fournisseur |
| **Total** | Le montant total, précédé de la devise |

En fin de ligne figurent les boutons **Consulter** et **Traiter**. S'il n'y a rien, vous lisez
*Aucun document reçu.*

## Consulter un document

**Consulter** ouvre le document original tel que le fournisseur l'a envoyé, dans une fenêtre au-dessus de la
liste. Fermez la fenêtre et vous êtes de retour dans la liste. Ce document est la pièce sur laquelle vous
vous appuyez en cas de discussion — pas ce que Nimble en a fait.

## Traiter un document

**Traiter** en fait une facture d'achat. Nimble recherche le fournisseur sur son **numéro de TVA** et sur son
**numéro d'entreprise**. Les points, les espaces et les tirets n'entrent pas en ligne de compte, les majuscules
non plus. Un numéro d'entreprise belge et le numéro de TVA précédé de BE désignent la même entreprise :
`0429.001.603` trouve aussi un fournisseur avec `BE0429001603`, et inversement. Seules les relations marquées
comme fournisseur sont prises en compte.

En cas de succès, la facture apparaît dans [Factures d'achat](purchase-invoices.md) avec la mention *En
attente d'approbation*. Sa **Note** indique à quel fournisseur et sur quel numéro elle a été liée. Le
document disparaît de cette liste. Si le document est une **note de crédit**, il devient une facture d'achat du
type *Note de crédit*.

Nimble reprend aussi ce que contient le document : le montant HTVA, la TVA par taux et les lignes de la facture.
Le pdf du fournisseur et le fichier Peppol lui-même (UBL) se trouvent sous **Pièces jointes** de la facture.
Si une ligne ou un taux de TVA du document ne porte pas de montant lisible, Nimble ne reprend pas les lignes ni la
TVA par taux et vous le signale. Ainsi, aucun montant de zéro n'apparaît là où le fournisseur n'a rien envoyé. Le
pdf et le fichier Peppol sont alors bien joints à la facture. Voir
[Une facture Peppol](purchase-invoices.md#une-facture-peppol).

## Un fournisseur que Nimble ne connaît pas

Si Nimble ne trouve aucun fournisseur avec le numéro du document, ou si le document ne porte pas de numéro, la
fenêtre **Fournisseur de ce document** s'ouvre. La raison figure en haut. C'est le cas par exemple pour une
première facture d'un nouveau fournisseur, ou pour un assureur : il est exempté de TVA et n'a qu'un numéro
d'entreprise.

Sous **Que voulez-vous faire ?**, vous choisissez :

- **Créer un nouveau fournisseur.** La fenêtre montre ce que Nimble reprend du document : le nom, le numéro de
  TVA (ou le numéro d'entreprise), l'adresse, l'adresse e-mail et le numéro de téléphone. Cliquez sur
  **Traiter** : le fournisseur est ajouté sous [Relations](../relations.md) et la facture est créée
  aussitôt. Si vous voulez compléter ou corriger quelque chose, faites-le ensuite sur la fiche de la relation.
- **Choisir un fournisseur existant.** Choisissez le fournisseur dans la liste et cliquez sur **Traiter**.
  Utilisez ceci quand le fournisseur existe déjà, mais sans numéro ou avec un autre numéro. Si ce fournisseur
  n'avait pas encore de numéro, Nimble inscrit le numéro du document sur sa fiche de relation : sa facture suivante
  est alors reconnue toute seule. S'il porte déjà un autre numéro, Nimble le laisse tel quel et signale la
  différence. Vérifiez alors sur la fiche de la relation quel numéro est le bon.

Un fournisseur sans numéro de TVA reçoit son numéro d'entreprise dans le champ **Numéro de TVA**, sans BE devant.
Nimble le retrouve ainsi tout seul à sa facture suivante.

La **Note** de la facture indique si le fournisseur a été créé à partir du document, ou choisi à la main.

!!! info "Vous ne pouvez pas créer de relations ?"
    La fenêtre s'ouvre alors sur **Choisir un fournisseur existant**. Si le fournisseur n'existe pas encore,
    demandez à un collègue qui peut modifier les relations de le créer. Le numéro du document n'est alors pas
    inscrit non plus sur la fiche du fournisseur que vous choisissez.

!!! warning "Un numéro qui existe déjà"
    Si le numéro du document désigne un fournisseur qui existe déjà, Nimble n'en crée pas un deuxième.
    Choisissez alors ce fournisseur sous **Choisir un fournisseur existant**.

## Quand l'écran ne crée pas de facture

L'écran ne crée pas de facture et en donne la raison lorsque :

| Cas | Ce que vous faites |
|---|---|
| **Deux relations ou plus** portent le même numéro | Corrigez d'abord cela — impossible sinon de déterminer laquelle est visée |
| Le document ne porte **pas de numéro de facture ou pas de montant total** | Ouvrez-le et saisissez-le à la main |
| Le document est **déjà traité** | Le message cite la facture qui en est issue |

!!! warning "Traiter deux fois le même document est impossible"
    Nimble retient de quel document est issue une facture — même si cette facture passe ensuite dans la
    corbeille. À défaut, la même dette figurerait deux fois dans vos livres.

!!! info "Déjà saisie à la main ?"
    Un numéro de facture est unique par fournisseur. Si vous avez déjà saisi la même facture à la main,
    Nimble refuse le document avec un message.

!!! info "Facture créée, mais le document reste dans la liste"
    Si ADM One n'a pas pu confirmer le traitement, la facture existe bien, mais le document reste dans cette
    liste. Le message l'indique. Une deuxième tentative ne crée pas de deuxième facture.

!!! info "Votre compte est en lecture seule ?"
    **Traiter** continue de fonctionner : ce que vos fournisseurs envoient arrive toujours. Approuver ou
    modifier la facture d'achat n'est possible qu'une fois la limitation levée. Voir
    [Lorsque votre compte est limité](../getting-started/account-restricted.md).

## Uniquement vos propres documents

Vous ne voyez que les documents destinés à votre entreprise. Si votre environnement n'est pas encore lié à votre
entreprise dans ADM One, un message figure en haut et la liste reste vide : sans ce lien, impossible de savoir quels
documents vous appartiennent. Contactez alors ADM-Concept.

## Quand ADM One est injoignable

L'écran n'affiche alors pas de liste, mais un cadre indiquant qu'ADM One est actuellement injoignable, avec
le bouton **Réessayer**.

Une liste vide sans message au-dessus signifie donc que rien n'est arrivé. Si le cadre est affiché, vous ne savez pas ce
qui est arrivé : ne clôturez pas votre journée sur cet écran.

## Voir aussi

- [Factures d'achat](purchase-invoices.md)
