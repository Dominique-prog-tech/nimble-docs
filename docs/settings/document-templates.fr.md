# Modèles de documents

Votre devis porte votre propre en-tête, votre propre formule d'introduction et vos propres conditions. C'est
ici que vous les définissez. Avec la fonction **Modèle de facture personnalisé**, vous faites de même pour vos
factures : voir [Le modèle de facture](#le-modele-de-facture).

## Ouvrir l'écran

1. Cliquez sur **Administration** en bas de la barre latérale.
2. Dans le groupe **Ventes**, cliquez sur la tuile **Modèles de documents**.

Le droit *Gérer les modèles de documents* est nécessaire.

![L'écran Modèles de documents avec les onglets Modèle et Historique : en haut la liste Document et les onglets Les deux langues, Nederlands et Français ; à gauche les champs En-tête et coordonnées du client, Formule d'introduction et Conditions, à droite la liste Variables, et en bas les boutons Enregistrer, Annuler et Aperçu avant impression.](../images/documentsjablonen-scherm-fr.png)

## Document et langue

En haut, vous choisissez le **Document** (le devis, ou aussi la facture avec la fonction **Modèle de facture personnalisé**) et, avec les onglets sous **Langue**, la langue :
**Les deux langues**, **Nederlands** ou **Français**. Sur **Les deux langues**, votre texte vaut pour les clients
néerlandophones comme francophones. Pour les différencier, créez une version par langue ; c'est la langue du
client qui détermine celle qui figure sur la page.

Choisir un autre onglet ou un autre document ouvre ce modèle. Si vous n'avez pas encore enregistré, Nimble vous
demande d'abord si vous voulez abandonner vos modifications.

## Les boutons

Les boutons figurent en bas, dans la barre fixe : **Enregistrer**, **Annuler** et **Aperçu avant impression**, et
de l'autre côté **Rétablir le modèle par défaut**.

| Bouton | Ce qu'il fait |
|---|---|
| **Enregistrer** | Enregistre les trois champs pour le document et la langue choisis |
| **Annuler** | Vous ramène sans enregistrer à l'**Administration** |
| **Aperçu avant impression** | Affiche votre modèle sur un devis d'exemple — voir **Vérifier votre travail** ci-dessous |
| **Rétablir le modèle par défaut** | Supprime votre propre texte pour ce document et cette langue, après confirmation. Le bouton n'apparaît que lorsqu'un modèle propre est enregistré |

## Les trois champs

| Champ | Emplacement |
|---|---|
| **En-tête et coordonnées du client** | En haut de la page, au-dessus du titre du devis |
| **Formule d'introduction** | Entre les caractéristiques et les premières lignes |
| **Conditions** | Sous les totaux : délai de paiement, validité, signature |

Vous les modifiez avec mise en forme, comme dans un traitement de texte. La barre d'outils au-dessus de
chaque champ contient, de gauche à droite : annuler et rétablir, la police, la taille, le gras (**B**), un
bouton **⋯** avec d'autres mises en forme, puis les menus paragraphe, insertion et tableau.

!!! info "Un champ vide signifie : valeur par défaut"
    Laissez un champ vide pour utiliser la mise en page par défaut. Vous ne remplissez donc que ce que vous
    souhaitez modifier — inutile de recopier l'en-tête si vous ne voulez qu'ajouter des conditions.

## Les variables

À droite figure la liste **Variables**. Faites-en glisser une dans un champ et la valeur réelle apparaîtra
sur le devis. Si vous cliquez sur une variable, vous la copiez ; collez-la ensuite où vous voulez.

Une variable se reconnaît à ses accolades, par exemple `{{klant_naam}}`. La liste contient notamment :

| Variable | Ce qui apparaît sur le devis |
|---|---|
| `{{afzender_naam}}` | Le nom de votre entreprise |
| `{{klant_naam}}` | Nom du client |
| `{{nummer}}` | Numéro du devis |
| `{{datum}}` | Date du devis |
| `{{geldig_tot}}` | Date de validité |
| `{{totaal_incl}}` | Total TVA comprise |

Vous y trouvez aussi des variables pour votre logo, votre adresse, vos coordonnées et votre numéro de TVA,
l'adresse du client, le titre, la variante et la version du devis, les autres totaux et la note du devis.
Survolez une variable pour voir son explication, lorsqu'il y en a une.

Si un champ contient un nom qui n'existe pas, l'écran affiche au-dessus des champs **Variables inconnues :**
avec ces noms. Ce message apparaît lorsque vous enregistrez ou rouvrez l'écran — pas pendant la saisie. Un
nom inconnu reste vide sur le devis.

!!! warning "Tous les noms ne fonctionnent pas partout"
    La liste de droite ne montre que les variables qui fonctionnent dans ces trois champs. Les noms liés à
    une ligne — une quantité, un prix — ne prennent une valeur qu'à l'intérieur du tableau des lignes, et ce
    tableau n'est pas modifiable.

## Ce que vous ne pouvez pas modifier

Les **lignes, les montants et les totaux** sont fixes. C'est voulu : ce sont les chiffres qui partent chez
votre client, et une erreur de mise en page ne doit pas pouvoir les faire disparaître.

La **note du devis lui-même** — ce que le vendeur a saisi pour ce document précis — figure elle aussi
toujours, sous les totaux et au-dessus de vos conditions.

## Le modèle de facture

Cette partie apparaît si votre entreprise active la fonction **Modèle de facture personnalisé**. Voir
[Fonctions](../administration/features.md). Choisissez ensuite **Facture** sous **Document**.

| Champ | Emplacement |
|---|---|
| **En-tête** | En haut à gauche de la page, à côté des coordonnées du client |
| **Introduction** | Entre les caractéristiques et les lignes |
| **Conditions de facturation** | Sous le cadre de paiement. Un texte long continue sur la page suivante |

![L'écran Modèles de documents avec Facture choisie sous Document. À gauche figurent les champs En-tête, Introduction et Conditions de facturation, ici encore vides ; à droite la liste Variables, et en bas les boutons Enregistrer, Aperçu avant impression et Annuler.](../images/factuursjabloon-scherm-fr.png)

La liste **Variables** s'adapte. Vous y trouvez notamment :

| Variable | Ce qui apparaît sur la facture |
|---|---|
| `{{vervaldag}}` | L'échéance |
| `{{mededeling}}` | La communication structurée |
| `{{iban}}` | Votre numéro de compte |
| `{{klantreferentie}}` | *Votre référence*, comme sur la facture |
| `{{project}}` et `{{werf}}` | Le projet et l'adresse du chantier |

Tout le reste est fixe : les coordonnées du client, le numéro, les dates, les lignes, la TVA, les mentions légales et le
cadre de paiement avec le code QR.

!!! info "Vos données légales restent sur la facture"
    Une facture doit porter votre nom, votre adresse et votre numéro de TVA. Si vous créez votre propre en-tête, Nimble place
    aussi ces données et votre numéro de compte au bas de chaque page. Si vous en oubliez une dans votre en-tête, elle figure
    donc quand même sur la facture.

### Quel texte sur quelle facture ?

- Un **brouillon** suit toujours le modèle du jour.
- Lors de **Finaliser**, la facture retient son texte. Si vous modifiez vos conditions plus tard, une facture émise ne change
  plus, même lors d'une nouvelle impression ou comme annexe d'un rappel.
- Si vous [repassez une facture en brouillon](../sales/invoices.md#repasser-une-facture-en-brouillon), elle suit de nouveau le
  modèle du jour.
- Les factures déjà émises avant la création de votre modèle gardent leur page habituelle.
- Une **note de crédit** et un [état d'avancement](../sales/progress-reports.md#imprimer) ne reprennent que votre en-tête. Votre
  introduction et vos conditions de facturation n'y ont pas leur place.

Si vous désactivez la fonction plus tard, les nouvelles factures reprennent la page habituelle. Les factures émises gardent leur
propre texte, et votre modèle reste enregistré.

## Vérifier votre travail

**Aperçu avant impression** affiche votre modèle sur un devis ou une facture d'exemple, avec des données fictives.
L'aperçu utilise ce qui se trouve *maintenant* dans les champs, même si vous n'avez pas encore enregistré.
Vous voyez ainsi quel texte provient d'une variable et lequel est fixe dans votre modèle, sans ouvrir un
devis réel.

![L'aperçu avec le modèle par défaut : le devis DEV-2026-0001 de Votre entreprise pour Client Exemple SRL, avec des données fictives — un bloc Exemple de deux lignes, le sous-total et les totaux.](../images/documentsjabloon-afdruk-fr.png)

Si la langue est sur *Les deux langues*, l'aperçu suit la langue dans laquelle vous utilisez Nimble.
**Télécharger** enregistre l'aperçu en PDF.

## Historique

L'écran a deux onglets : **Modèle** et, à droite, **Historique**. L'historique montre l'évolution du document
et de la langue choisis en haut : qui a enregistré et quand, par champ l'ancien et le nouveau texte, et quand
quelqu'un a rétabli le modèle par défaut. Ce qui avait été enregistré avant un tel rétablissement y reste.

L'historique se relit chaque fois que vous ouvrez l'onglet, donc aussi juste après l'enregistrement.

## Erreurs fréquentes

!!! warning
    - **Recopier une variable au lieu de la glisser.** `{{klant naam}}` avec une espace ne fonctionne pas.
      Glissez-la depuis la liste et elle sera correcte.
    - **Attendre des montants dans l'en-tête.** Le total va en bas ; dans l'en-tête, `{{totaal_incl}}` n'est
      pas encore calculé à l'endroit où vous le placez.
    - **Croire que l'aperçu enregistre.** L'aperçu montre votre texte, mais seul **Enregistrer** le place sur
      vos devis.

## Voir aussi

- [Devis](../sales/quotes.md) — où votre modèle aboutit
- [Factures](../sales/invoices.md) — où votre modèle de facture aboutit
- [Fiche d'entreprise](company-profile.md) — votre nom, adresse et logo, qui alimentent l'en-tête
