# Opérations bancaires

Tout ce qui s'est passé sur votre compte, entrant et sortant. Nimble les récupère auprès d'ADM One ; vous
connectez votre banque une seule fois dans le portail client.

## Ouvrir l'écran

Cliquez dans la barre latérale sur **Finances → Opérations bancaires**. L'écran demande le droit de modifier
les factures de vente ou les factures d'achat.

![La liste Opérations bancaires avec les colonnes Date de valeur, Contrepartie, Communication et Montant ; on y voit deux paiements entrants, trois sortants, dont un déjà lettré sur une facture d'achat, et une domiciliation en attente.](../images/bank-lijst-fr.png)

## Récupérer à la banque

**Récupérer à la banque** (en haut, à côté des filtres) demande ce qui est arrivé depuis la dernière fois. Nimble retient où elle s'était
arrêtée : vous ne récupérez donc jamais deux fois la même opération.

Si rien ne vient, l'écran indique *« Rien de nouveau n'est arrivé. »* Cela signifie que la banque n'avait
rien de neuf — pas qu'une erreur s'est produite.

Si la fonction **Envoi automatique des rappels** est activée sur la page [Fonctions](../administration/features.md), Nimble
récupère aussi la banque lui-même : chaque matin, et juste avant les rappels automatiques (voir
[Envoi automatique](../sales/reminders.md#envoi-automatique)). Récupérer ne comptabilise rien ; le pointage reste votre travail.

!!! warning "Votre banque doit d'abord être connectée"
    La connexion se fait dans le portail client d'ADM One, pas dans Nimble. Tant qu'aucun compte n'est
    connecté, ce bouton ne rapporte rien.

## Ce que montre la liste

| Colonne | Signification |
|---|---|
| **Date de valeur** | Le jour que la banque attribue à l'opération. C'est à cette date qu'un paiement est comptabilisé |
| **Contrepartie** | Le nom tel que la banque le fournit — pour un paiement entrant, votre client |
| **Communication** | S'il y a une communication structurée, elle figure sous la forme +++000/0000/01717+++. C'est la clé sur laquelle repose le lettrage |
| **Montant** | Négatif et en rouge = de l'argent sorti |
| **Sens** | **Entrant** ou **Sortant** |
| **État** | Si la ligne demande encore quelque chose, avec les boutons pour la traiter |

Le mot de la colonne **Sens** est là à dessein : une ligne qui n'affiche que
`-89,90` se lit, d'un coup d'œil, comme 89,90.

Dans la colonne **État**, vous voyez si la ligne demande encore quelque chose :

- **À traiter** : rien n'a encore été fait.
- **En attente à la banque** : la banque n'a pas encore comptabilisé l'opération définitivement. Elle peut encore changer
  ou disparaître ; vous ne pouvez la traiter qu'une fois que la banque l'a enregistrée.
- **Lettré sur** suivi du numéro de facture et du montant : le paiement figure sur cette facture. Cliquez sur le numéro pour ouvrir la facture. Pour un paiement sortant, c'est le numéro de la facture d'achat, tel que le fournisseur l'a écrit.
- **Traité sans facture** : vous l'avez marquée comme traitée sans rien comptabiliser.

Si une partie seulement d'une opération figure sur des factures, **reste à attribuer** apparaît en dessous avec le montant, et un
bouton **Clôturer le reste**. Un reste clôturé indique **reste de … clôturé sans facture**, avec **Rouvrir**. Voir
[Plus payé que demandé](reconciliation.fr.md#plus-paye-que-demande).

Qui peut modifier les factures de vente voit tout le compte. Qui peut seulement modifier les factures d'achat ne voit que les
opérations sortantes et l'argent qu'un fournisseur a remboursé sur une facture d'achat : les encaissements des clients restent masqués. Les boutons suivent le côté de l'opération : une opération sortante, ou un paiement sur une
facture d'achat, ne se traite ou ne s'annule que si vous pouvez modifier les factures d'achat ; tout le reste, si vous pouvez
modifier les factures de vente. Sans ce droit, vous voyez l'état, mais pas de boutons.

## Période, filtre et recherche

La liste affiche par défaut les opérations des **12 derniers mois**. Avec **Période** en haut, vous choisissez une autre
période, vos propres dates de début et de fin, ou aucune limite. Une opération à traiter reste toujours affichée, même si elle est
plus ancienne que la période choisie : aucun travail ne disparaît ainsi de la vue.

À côté de la période, choisissez **À traiter** au lieu de **Tous les états** pour masquer les opérations
traitées. Rechercher, trier, choisir les colonnes et exporter fonctionnent comme dans les autres listes (voir
[Filtrer les listes](../lijsten-filteren.fr.md)).

## Traiter une opération

Toutes les opérations ne concernent pas une facture. Salaire, loyer, frais bancaires : **Traiter** les met
sur **Traité**, sans rien comptabiliser. La ligne disparaît alors aussi de l'écran Lettrage. Ici, elle reste
affichée, sauf si **À traiter** est choisi. En cas d'erreur, **Rouvrir** la remet sur À traiter.

## Annuler un lettrage

Si un paiement figure sur la mauvaise facture, cliquez sur **Annuler le lettrage** dans cette ligne. Nimble vous
demande d'abord de confirmer, avec le montant et la facture. Ensuite, le paiement est retiré de la facture et
l'opération revient sur l'écran Lettrage, où vous pouvez l'enregistrer à nouveau.

Une opération lettrée ne se rouvre pas avec **Rouvrir** : le paiement resterait sur la facture et le même
montant pourrait être enregistré une seconde fois. Nimble n'enregistre d'ailleurs jamais plus sur une opération que ce qui
est entré ou sorti : si elle figure entièrement sur des factures, rien de plus n'y est enregistré.

!!! warning "Une opération en attente ne peut pas être traitée"
    Tant que la banque ne l'a pas comptabilisée définitivement, elle peut encore changer ou disparaître. La
    traiter reviendrait à la masquer au moment où elle devient définitive. Vous voyez donc la raison, pas un
    bouton : *Attendez que la banque la comptabilise définitivement*.

## La différence avec le Lettrage

Cette liste montre **tout**. L'écran **Lettrage** ne montre que ce qui est entré, car seule une recette peut
lettrer une facture de vente. Un paiement que vous avez effectué se traite ici.
