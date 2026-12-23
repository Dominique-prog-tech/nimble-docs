# Payer

Sur la page **Payer**, vous créez un seul fichier de paiement SEPA à partir de vos factures d'achat approuvées. Vous le chargez dans
votre banque et vous y approuvez les virements. Nimble n'envoie rien lui-même à la banque.

!!! info "Une fonction"
    Payer fait partie de la [fonction](../administration/features.md) **Fichier de paiement (SEPA)** : votre administrateur l'active
    sous **Administration → Fonctions**. Si elle est désactivée, **Payer** n'apparaît pas dans la barre latérale, le bouton **Payer**
    des factures d'achat non plus, et aucune facture n'affiche **Dans un fichier de paiement**.

## Ouvrir l'écran

Cliquez dans la barre latérale sur **Finances → Payer**, ou sur le bouton **Payer** à côté du titre des
[Factures d'achat](purchase-invoices.md). Il vous faut le droit de modifier les achats, comme pour **Approuver** et **Marquer comme
payée**.

![La page Payer avec en haut Du compte BE68 5390 0754 7034, Date d'exécution et Cocher ce qui échoit jusqu'au. Dans la liste, quatre factures approuvées : VF26-0207 de Location Machines Condroz SRL sans case à cocher, avec Pas d'IBAN sur la fiche relation et Vers la relation ; 2026-4512 de Ventura Air Systems SRL cochée, avec la communication Facture 2026-4512 ; 2026-4417 d'Électro Partenaire Distribution SA avec une communication structurée ; SD-2026-1180 de Sanitaire Dépôt Belgique SRL avec l'avertissement que la facture demande un autre compte. En dessous, 2 factures d'achat ouvertes attendent encore une approbation, le bouton Créer le fichier de paiement et Coché : 1 virement, au total 2 356,40 €. En bas, Fichiers de paiement avec BET-2026-0001 Traité et le bouton Télécharger.](../images/betalen-fr.png)

## En haut

| Champ | Explication |
|---|---|
| **Du compte** | Le compte de votre entreprise d'où partent les virements. Il vient de la [fiche d'entreprise](../settings/company-profile.md). S'il y en a deux, vous en choisissez un. S'il n'y en a aucun, la page vous demande de le compléter d'abord. |
| **Date d'exécution** | Le jour où la banque paie : aujourd'hui ou plus tard, jusqu'à un an. Par défaut, aujourd'hui. |
| **Cocher ce qui échoit jusqu'au** | Nimble coche les factures qui échoient jusqu'à ce jour inclus, et les factures sans échéance. Par défaut, aujourd'hui. Si vous choisissez un autre jour, les coches suivent ce jour, sauf ce que vous avez coché ou décoché vous-même : cela reste ainsi, tout comme un montant que vous avez saisi. |

## Les factures

La liste montre chaque facture d'achat **approuvée au paiement**, encore ouverte et dans aucun fichier de paiement ouvert.

| Colonne | Ce qu'elle indique |
|---|---|
| **Fournisseur** | Qui vous payez. Si une facture ne peut pas être reprise, la raison figure ici (voir ci-dessous) |
| **Facture** | Le numéro du fournisseur. Cliquez dessus pour ouvrir la facture |
| **Échéance** | En rouge si elle est dépassée |
| **IBAN** | Le compte du fournisseur, de sa fiche relation |
| **Communication** | Ce que le fournisseur lit avec votre paiement (voir ci-dessous) |
| **Ouvert** | Ce qui reste ouvert sur la facture |
| **À payer** | Par défaut, tout le montant ouvert. Si vous payez moins, par exemple parce que vous contestez une partie, tapez le montant. Plus que ce qui est ouvert n'est pas possible |

Sous la liste figurent le nombre de virements cochés et leur total.

### La communication

- Si la facture porte une communication structurée dans **Référence de paiement**, elle part comme communication structurée. Le
  fournisseur reconnaît ainsi votre paiement de lui-même.
- Une autre référence de paiement part comme communication libre.
- Sans référence de paiement, c'est *Facture* suivi du numéro du fournisseur, dans la langue des documents du fournisseur : *Factuur*
  en néerlandais.

### Une facture qui ne peut pas être reprise

Elle n'a alors pas de case à cocher, et sous le nom du fournisseur figure la raison, avec le lien **Vers la relation** :

- **Pas d'IBAN sur la fiche relation.**
- **L'IBAN de la fiche relation n'est pas valide.**
- **Le compte est hors SEPA.**
- **Hors EEE, le BIC est obligatoire** : complétez-le sur la fiche relation.

Complétez le compte sur la fiche relation (voir [Le compte d'un fournisseur](#le-compte-dun-fournisseur)) et rouvrez **Payer**.

### Une facture qui demande un autre compte

Si une facture est arrivée par Peppol avec un autre compte que celui de la fiche relation, le texte *Attention : la facture demande un
autre compte* figure sous le fournisseur, avec ce numéro. Nimble ne coche jamais une telle facture de lui-même. Si vous la cochez
quand même, l'argent va au compte de la fiche relation, pas à celui de la facture.

!!! warning "Vérifiez un nouveau numéro de compte auprès du fournisseur"
    Une facture avec un autre numéro de compte est la forme la plus connue de fraude à la facture : une facture falsifiée, ou une
    boîte mail piratée. Appelez le fournisseur à un numéro que vous connaissiez déjà, pas à un numéro de la facture. Adaptez ensuite
    la fiche relation.

### Notes de crédit et factures en attente

- Si un fournisseur de la liste a encore une note de crédit ouverte, elle figure sous la liste. Une note de crédit n'est pas reprise
  dans le fichier : réglez-la avec le fournisseur.
- Si des factures d'achat attendent encore une approbation, une phrase sous la liste indique combien, avec le lien **Vers les factures
  d'achat**.

## Créer le fichier de paiement

1. Cochez les factures que vous payez, et adaptez **À payer** si nécessaire.
2. Cliquez sur **Créer le fichier de paiement**.
3. En haut apparaît que le fichier est créé, avec son numéro (par exemple *BET-2026-0002*) et le bouton **Télécharger**.
   Téléchargez le fichier.
4. Chargez-le dans votre banque, dans le portail ou l'application bancaire où vous pouvez charger un fichier SEPA, et approuvez-y les
   virements.

Le fichier contient un virement par facture. C'est un fichier SEPA que les banques des pays SEPA acceptent. Le numéro d'entreprise de
votre société est repris s'il s'agit d'un numéro belge valide. Si ce n'est pas le cas, la page le signale ; la banque n'en a pas
besoin.

Si quelque chose a changé depuis que vous avez ouvert la page, par exemple un montant, un compte, ou une facture payée entre-temps,
Nimble ne crée pas de fichier. Le message vous demande de revérifier la liste. Vous ne chargez ainsi jamais un fichier qui contient
autre chose que ce que vous avez vu.

Les factures du fichier figurent ensuite dans la liste [Factures d'achat](purchase-invoices.md) avec **Dans un fichier de paiement**,
et sur leur fiche avec le numéro du fichier. Elles ne figurent plus sur la page Payer, pour que vous ne les payiez pas deux fois.

## Les fichiers de paiement

Sous les factures figurent les fichiers que vous avez déjà créés, le plus récent en haut : **Numéro**, **Créé le**, **Date
d'exécution**, **Du compte**, **Nombre**, **Total** et **Statut**.

| Statut | Signification |
|---|---|
| **Ouvert** | Au moins une facture du fichier n'est pas encore payée |
| **Traité** | Chaque facture du fichier est payée |
| **Retiré** | Vous avez retiré le fichier |

- **Télécharger** récupère à nouveau le fichier, par exemple si le chargement dans la banque a échoué.
- **Marquer comme payé** figure pour un fichier ouvert. Chaque facture du fichier encore ouverte est enregistrée comme payée à la date
  d'exécution, avec le montant du fichier. Ne le faites que si la banque a exécuté le fichier et que votre banque n'est pas reliée à
  Nimble.
- **Retirer** figure pour un fichier ouvert. Les factures pas encore payées reviennent ensuite sur la page Payer. Ne le faites que si
  la banque a refusé le fichier ou si vous ne l'avez pas chargé.

Pour **Marquer comme payé** et **Retirer**, Nimble demande une confirmation. La création, le téléchargement, le retrait et le marquage
comme payé figurent dans le [journal d'audit](../administration/audit-log.md).

### Avec une banque reliée

Si votre banque est reliée, vous ne marquez pas vous-même un fichier comme payé. Les virements arrivent comme opérations bancaires, et
vous les lettrez sur [Lettrage](../finance/reconciliation.md#paiements-aux-fournisseurs), onglet **Paiements**. Chaque virement y figure
séparément, avec sa communication. Quand chaque facture d'un fichier est payée, le fichier passe à **Traité**.

## Le compte d'un fournisseur

Sur la [fiche relation](../relations.md#bloc-paiement) d'un fournisseur figure le bloc **Paiement**, avec **IBAN** et **BIC**. C'est
vers ce compte que partent les virements.

- Si une facture arrive par Peppol avec un compte, et que la fiche n'en a pas encore, Nimble le reprend.
- Si une facture demande un autre compte que la fiche, la fiche ne change pas d'elle-même. La facture affiche alors **Autre compte que
  sur la relation**, et la page Payer un avertissement. Celui qui adapte la fiche décide.
- Le **BIC** n'est nécessaire que pour un compte hors de l'Espace économique européen.
- Chaque modification du compte figure dans le journal d'audit, avec l'ancien et le nouveau compte.

## Ce que vous ne faites pas ici

- Transférer l'argent : c'est votre banque qui le fait, après votre approbation chez elle.
- Rembourser un client ou mettre en place une domiciliation. Payer sert aux factures d'achat.

!!! info "Droits par action"
    Avec la fonction **Droits par action** activée, l'envoi demande le droit **Envoyer des documents** et l'approbation le droit
    **Approuver et finaliser**, en plus du droit de modification. Sans ce droit, vous ne voyez pas le bouton. Voir
    [Envoyer et approuver](../administration/roles.md#envoyer-et-approuver).

## Voir aussi

- [Factures d'achat](purchase-invoices.md)
- [Lettrage](../finance/reconciliation.md)
- [Relations](../relations.md)
- [Fonctions](../administration/features.md)
- [Fiche d'entreprise](../settings/company-profile.md)
