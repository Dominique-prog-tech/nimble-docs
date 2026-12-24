# Relevé de mesures

Avec un **relevé de mesures**, vous notez sur place les mesures et les données dont vous avez besoin pour le devis, comme la superficie d'une
toiture ou le nombre d'évacuations. Un modèle de devis y reprend ensuite ses quantités : vous ne devez pas les encoder une deuxième fois.

Vous voyez cet écran lorsque **Relevé de mesures** est activé dans [Fonctions](../administration/features.fr.md). Vous choisissez vous-même les champs à
remplir avec une [fiche de relevé](../administration/survey-sheets.fr.md).

## Ouvrir l'écran

1. Ouvrez un [lead](leads.fr.md) ou la fiche d'un [client](../relations.fr.md).
2. Cliquez sur l'onglet **Relevé de mesures**.

Vous voyez les relevés de ce lead ou de ce client : la date, la fiche utilisée, la description et les mesures elles-mêmes. Double-cliquez sur une
ligne pour ouvrir un relevé. Quand un lead devient client, ses relevés figurent aussi chez ce client.

![La fiche d'un lead sur l'onglet Relevé de mesures : la liste Relevés de mesures avec une ligne et les colonnes Mesuré le, Fiche de relevé, Description et Mesures et données, et en haut le bouton Nouveau relevé.](../images/lead-tab-opmeting-fr.png)

## Remplir un relevé

1. Dans l'onglet **Relevé de mesures**, cliquez sur **Nouveau relevé**.
2. Choisissez la **Fiche de relevé**. Si une fiche correspond au type de demande du lead, elle est déjà proposée.
3. Remplissez les mesures et les données.
4. Cliquez sur **Enregistrer**.

| Champ | Ce que vous saisissez |
|---|---|
| **Fiche de relevé** | Obligatoire. Détermine les champs affichés en dessous |
| **Mesuré le** | Obligatoire. Le jour de la visite |
| **Description** | Pour distinguer plusieurs relevés, par exemple *annexe arrière* |
| **Mesuré par** | Le collègue qui a pris les mesures |
| **Mesures et données** | Les champs de votre fiche. Vous ne devez pas tous les remplir |
| **Note** | Ce qui ne trouve pas sa place ailleurs |

!!! note "Vide n'est pas la même chose que 0"
    Laissez une mesure vide si vous ne l'avez pas prise. Saisissez **0** s'il n'y a vraiment rien, par exemple aucune évacuation.

### Additionner des mesures partielles

Si une superficie se compose de plusieurs parties, Nimble les additionne :

1. Cliquez à côté de la mesure sur **Mesures partielles**.
2. Saisissez par partie une description et un ou deux nombres. Deux nombres sont multipliés : 12 × 8.
3. Cliquez sur **+ Mesure partielle** pour la partie suivante.

Le total figure sous les parties. Une partie de 12 × 8 et une de 5 × 4 donnent ensemble 116 m².

![Un relevé rempli pour une salle de bain. Sous Mesures et données, Carrelage sol et Carrelage mural se composent chacun de deux mesures partielles avec leur total en dessous : Total 9,58 m² et Total 7,44 m². Conduite d'eau et Points d'évacuation ont un seul nombre, État des murs est un choix et Accès est un texte. En bas figurent les boutons Enregistrer, Créer un devis, Annuler et Supprimer.](../images/opmeting-fiche-fr.png)

### Photos, croquis et tâches

Sur un relevé enregistré, l'onglet **Journal** figure à droite, avec **Tâches**, **Notes**, **Pièces jointes** et **Historique**. Placez les
photos et les croquis dans **Pièces jointes**. L'**Historique** montre qui a modifié quelle mesure.

## Créer un devis à partir d'un relevé

1. Cliquez en bas du relevé sur **Créer un devis**.
2. Choisissez un **Modèle de devis**. Vous voyez par ligne la quantité qu'elle reçoit et d'où elle vient.
3. Cliquez sur **Créer un devis**. Si le lead n'est pas encore client, Nimble le convertit d'abord, comme pour
   [un devis pour un lead](leads.fr.md#creer-un-devis-pour-un-lead).
4. Vérifiez le devis et cliquez sur **Enregistrer**.

![La fenêtre Créer un devis à partir d'un relevé avec le modèle Salle de bain selon relevé. Chaque ligne indique d'où vient sa quantité : Fourniture et pose du carrelage sol vient de Carrelage sol 9,58 + 10 % et donne 10,54 m², Test d'étanchéité et réception a une quantité fixe. En bas figurent Créer un devis, Annuler et Devis vide.](../images/opmeting-offerte-maken-fr.png)

| Ligne du modèle | Quantité sur le devis |
|---|---|
| Avec une mesure | La mesure prise, avec le supplément choisi dans le modèle : 116 m² avec 5 % deviennent 121,8 |
| Avec une mesure qui n'a pas été prise | **0**. Un message en haut du devis cite ces lignes, pour que vous les complétiez |
| Sans mesure | La quantité fixe du modèle |

Si un modèle ne reprend encore aucune mesure, cliquez sur **Lier des mesures à ce modèle**. Vous trouvez l'explication sous
[Lier des mesures à un modèle](../sales/quotes.fr.md#lier-des-mesures-a-un-modele).

Si vous cliquez sur **Créer un devis** sur un lead qui a des relevés, la même fenêtre s'ouvre. Avec **Devis vide**, vous commencez sans mesures.

## Le relevé change après la création du devis

Un devis ne change jamais tout seul. Si vous modifiez un relevé après en avoir tiré un devis, ce devis le signale tant qu'il est en brouillon :

1. Ouvrez le devis. Au-dessus des lignes, vous voyez combien de lignes ont maintenant une autre mesure.
2. Cliquez sur **Voir les modifications**. Vous voyez par ligne l'ancienne et la nouvelle mesure, la quantité du devis et ce qu'elle deviendrait.
3. Cochez les quantités à reprendre. Une quantité que vous avez adaptée vous-même sur le devis n'est pas cochée.
4. Cliquez sur **Appliquer**, puis sur **Enregistrer**.

Ce que vous ne cochez pas reste tel quel, et cette modification ne sera plus signalée. Si une mesure a disparu du relevé, vous le voyez aussi,
mais il n'y a rien à reprendre.

Un devis envoyé ne signale rien : il montre ce que le client a reçu. Si vous en créez une nouvelle version, celle-ci signale les mesures modifiées.

## Retrouver le relevé sur le devis et le projet

- Sur le **devis**, un lien sous **Relevé de mesures** mène au relevé qui l'a rempli, et à ceux du lead dont il provient.
- Sur le **projet**, ces relevés figurent avec les devis et les factures, mesures comprises.

Ainsi, ceux qui exécutent le travail retrouvent aussi les mesures et les photos.

## Supprimer

Ouvrez le relevé et cliquez en bas sur **Supprimer**. Après confirmation, il va dans la [corbeille](../administration/recycle-bin.md). Les devis
créés avec ce relevé restent inchangés.

## Erreurs fréquentes

!!! warning
    - **Aucune fiche dans la liste de choix** : créez-en d'abord une sous **Administration → Fiches de relevé**.
    - **Créer un devis demande d'abord d'enregistrer** : le devis reprend les mesures enregistrées. Enregistrez le relevé et cliquez à nouveau.
    - **Toutes les quantités restent fixes** : le modèle n'est pas encore lié à des mesures.

## Voir aussi

- [Fiches de relevé](../administration/survey-sheets.fr.md)
- [Leads](leads.fr.md)
- [Relations](../relations.fr.md)
- [Devis](../sales/quotes.fr.md)
