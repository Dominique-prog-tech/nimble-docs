# Matériel

Le matériel de votre entreprise : échafaudages, échafaudages roulants, échelles, machines, instruments de mesure, véhicules. Pour chaque
pièce, vous voyez chez qui elle se trouve, sur quel projet et depuis quand, et quand elle doit être contrôlée. Ainsi, quand le chantier
pose la question, vous savez tout de suite où se trouve la nacelle, et aucune échelle ne part avec un contrôle expiré sans que personne
le sache.

!!! info "Une fonction que vous activez"
    Cet écran n'apparaît que si la fonction **Matériel** est activée sur la page [Fonctions](../administration/features.md).
    Lorsque vous l'activez, Nimble prépare huit [types de matériel](../administration/equipment-types.md) courants.

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **Travail → Matériel**.

Vous trouvez aussi le matériel d'un projet ou d'un collaborateur dans son **Journal**, onglet **Matériel** : voir
[Le matériel d'un projet ou d'un collaborateur](#le-materiel-dun-projet-ou-dun-collaborateur).

Vous voyez l'écran si vous pouvez consulter le travail. Sortir, reprendre, modifier et importer est réservé à qui peut modifier le
travail.

## La liste

![La liste Matériel avec les colonnes Code, Nom, Type, Chez, Sur, Depuis, État et Prochain contrôle : des échafaudages roulants et un échafaudage de façade sur un projet, une échelle et un perforateur chez un collaborateur, une sertisseuse et une camionnette chez une équipe, un déshumidificateur en réparation et un analyseur de combustion au dépôt avec un contrôle expiré en rouge. La carotteuse diamant est à l'état Défectueux.](../images/materieel-lijst-fr.png)

| Colonne | Ce que c'est |
|---|---|
| **Code** | Le numéro de la pièce, par exemple M0007. Sans code, Nimble donne le numéro suivant |
| **Nom** | Ce qu'est la pièce : *Échafaudage roulant 6 m*, *Carotteuse diamant* |
| **Type** | De la liste [Types de matériel](../administration/equipment-types.md) |
| **Chez** | Le collaborateur ou l'équipe qui a la pièce. Vide si elle est sur un projet ou au dépôt |
| **Sur** | Le projet, **Dépôt**, ou **Réparation :** avec le nom du réparateur |
| **Depuis** | Le jour du dernier mouvement |
| **État** | **En ordre**, **Défectueux**, **Refusé au contrôle** ou **Hors service** |
| **Prochain contrôle** | La prochaine échéance d'un contrôle. En rouge s'il a expiré |

En haut de la liste, vous filtrez :

- **Tous les éléments** : ou seulement **Au dépôt**, **Sorti**, **Défectueux ou refusé** ou **Contrôle expiré**. Chaque choix indique le
  nombre de pièces concernées.
- **Tous les types** : ou un seul type.

Les boutons :

- **Nouveau matériel** ouvre une fiche vide.
- **Importer** importe une liste depuis Excel, voir [Importer du matériel](#importer-du-materiel).
- Cochez à droite de la ligne les pièces qui partent ou reviennent ensemble. Les boutons **Sortir** et **Reprendre** apparaissent alors,
  avec le nombre de pièces choisies. Vous remettez ainsi dix pièces à une équipe en une fois. Voir [Sortir et reprendre](#sortir-et-reprendre).

Double-cliquez sur une ligne pour ouvrir la fiche. À droite se trouve le tiroir **Journal** de la pièce sur laquelle se trouve votre
curseur.

## La fiche

En haut figurent le code, le nom et l'état de la pièce. Dans l'onglet **Général**, une phrase dit où se trouve la pièce, par exemple
*Chez Kevin Dubois, depuis le 27/10/2026.* ou *Au dépôt depuis le 07/12/2023.*

![La fiche de l'analyseur de combustion M0008 dans l'onglet Général : en haut Au dépôt depuis un jour de 2023, à gauche le code, le nom, le type Instrument de mesure, la marque Testo, le modèle et le numéro de série, à droite la propriété Matériel propre, la date d'achat, le prix d'achat, l'état En ordre et la note. En bas les boutons Enregistrer, Sortir, Envoyer en réparation, Annuler et Supprimer.](../images/materieel-fiche-fr.png)

| Champ | Ce que c'est |
|---|---|
| **Code** | Vous pouvez le laisser vide : Nimble donne le numéro suivant à l'enregistrement. Un code n'existe qu'une fois |
| **Nom** | Obligatoire |
| **Type** | De la liste. **Gérer les types de matériel** ouvre cette liste |
| **Marque**, **Modèle**, **Numéro de série** | Ce qui figure sur la plaque signalétique |
| **Propriété** | **Matériel propre** ou **Loué**. Pour du matériel loué, indiquez le **Loueur** (une relation) et **Loué jusqu'au** |
| **Date d'achat**, **Prix d'achat** | Seul qui peut voir les données financières voit le prix d'achat |
| **État** | N'apparaît pas pour une nouvelle pièce : elle commence **En ordre**. **Hors service** demande une **Raison** : vendu, amorti, perdu ou volé |
| **Note** | Texte libre |

Une nouvelle pièce arrive au dépôt. L'historique commence par le mouvement **Enregistré dans le registre**.

### Historique

L'onglet **Historique** montre deux cartes :

- **Mouvements** : chaque fois que la pièce est sortie, revenue, transférée ou partie en réparation, la plus récente en premier, avec le
  moment, qui l'a fait et la remarque. Si elle est revenue défectueuse, c'est indiqué.
- **Résultats des contrôles** : chaque résultat avec le jour, le résultat, qui a contrôlé et l'attestation.

![L'onglet Historique de la carotteuse diamant M0007 : le mouvement Repris avec l'état Défectueux, la remarque Le moteur cale en charge et le lien Annuler le mouvement, en dessous Sorti chez un collaborateur et Enregistré dans le registre. Le bloc Résultats des contrôles est encore vide.](../images/materieel-geschiedenis-fr.png)

**Annuler le mouvement** se trouve au dernier mouvement. Vous indiquez une raison ; le mouvement reste barré dans l'historique, avec qui
l'a annulé et pourquoi. La pièce se retrouve ensuite où elle était auparavant, dans l'état d'auparavant.

### Contrôles

Dans l'onglet **Contrôles** figurent les contrôles et l'entretien de la pièce : le nom, le type, l'intervalle, la prochaine échéance et le
dernier résultat. Un contrôle expiré apparaît en rouge avec l'étiquette **Expiré**.

![L'onglet Contrôles de l'analyseur de combustion : le contrôle Étalonnage tous les 12 mois, avec la prochaine échéance en rouge et l'étiquette Expiré, le dernier résultat d'un an plus tôt et le lien Saisir un résultat.](../images/materieel-keuringen-fr.png)

**Ajouter un contrôle** ouvre une fenêtre :

| Champ | Ce que c'est |
|---|---|
| **Nom** | Par exemple *Contrôle annuel*, *Étalonnage* ou *Entretien annuel* |
| **Type** | **Contrôle** ou **Entretien**. Voir ci-dessous la différence |
| **Tous les** | Un nombre et des jours, semaines, mois ou ans : *tous les 12 mois* |
| **Prochaine échéance** | Le jour où le prochain contrôle doit avoir lieu |

Nimble ne connaît pas les délais légaux : vous fixez vous-même l'intervalle.

- Un **contrôle** expiré demande une confirmation quand quelqu'un sort la pièce. Elle peut partir, mais le mouvement retient que le
  contrôle était expiré.
- L'**entretien** reçoit une tâche avant l'échéance, mais n'empêche pas la sortie.

Après le contrôle, cliquez sur **Saisir un résultat** :

| Champ | Ce que c'est |
|---|---|
| **Date** | Le jour du contrôle |
| **Résultat** | **Approuvé**, **Avec remarques** ou **Refusé** |
| **Par qui** | Un organisme de contrôle ou un collaborateur |
| **Attestation** | Glissez le PDF ou une photo dans la zone, 20 Mo au maximum. L'attestation se trouve ensuite aussi sous **Pièces jointes** dans le journal |
| **Remarque** | Texte libre |

Après une approbation, la prochaine échéance avance de l'intervalle, à partir de la date du résultat ; la fenêtre indique quel jour ce
sera.

- **Refusé** met la pièce à l'état **Refusé au contrôle** : elle ne peut plus sortir tant qu'un nouveau contrôle ne l'approuve pas.
  L'échéance reste alors la même, pour que Nimble continue de demander un nouveau contrôle par une tâche pour le responsable du
  matériel. Le contrôle suivant se saisit avec **Saisir un résultat** sur le même contrôle.
- Une **approbation** d'une pièce refusée la remet **En ordre**.

## Sortir et reprendre

Sur la fiche se trouvent, à côté d'**Enregistrer**, les boutons d'un mouvement. Ceux qui apparaissent dépendent de l'endroit où se
trouve la pièce :

- **Sortir** (la pièce est au dépôt) ou **Transférer** (la pièce est déjà sortie) : à un **Collaborateur** ou une **Équipe**, sur un
  **Projet**, ou les deux. Un collaborateur et une équipe ensemble, ce n'est pas possible.
- **Reprendre** : la pièce revient au dépôt. Vous choisissez l'**État à la reprise** : **En ordre** ou **Défectueux**.
- **Envoyer en réparation** : choisissez le **Réparateur** parmi vos relations, ou indiquez un nom si le réparateur n'est pas une
  relation.
- **De nouveau en ordre** : apparaît pour une pièce défectueuse, quand elle est réparée.

Chaque fenêtre demande une **Date** et une **Heure** (par défaut maintenant) et une **Remarque**. Un mouvement ne peut pas se situer dans
le futur, ni avant le dernier mouvement de la pièce.

Une pièce **Défectueuse**, **Refusée au contrôle** ou **Hors service** ne peut pas sortir. La reprendre ou l'envoyer en réparation reste
possible.

Si le contrôle d'une pièce a expiré, la fenêtre indique depuis quand, et vous cochez **Sortir quand même, malgré le contrôle expiré**
pour la sortir quand même.

## Le matériel d'un projet ou d'un collaborateur

Dans le **Journal** d'un projet et d'un collaborateur se trouve l'onglet **Matériel** :

- **Actuellement sur ce projet** ou **Actuellement chez ce collaborateur** : ce qui s'y trouve maintenant, depuis quand et chez qui. Une
  pièce qui n'est pas en ordre porte son état.
- **Mouvements** : ce qui est arrivé et reparti au fil du temps.
- **Sortir du matériel** ouvre la fenêtre avec le projet ou le collaborateur déjà rempli.
- **Tout reprendre** reprend en une fois tout ce qui s'y trouve, avec le nombre de pièces sur le bouton.

## Le suivi

Chaque matin, Nimble vérifie le matériel et crée une tâche là où quelque chose doit se faire :

- un **contrôle ou un entretien** qui arrive à échéance dans les 30 jours. Si un contrôle a déjà expiré, la tâche reçoit la priorité
  **Haute** ;
- une pièce **louée**, la veille de son retour ;
- du matériel qui se trouve encore sur un projet **réceptionné ou terminé** : une tâche par projet, pour le responsable du projet ;
- une pièce reprise en état **défectueux**.

Chaque tâche se coche d'elle-même quand la raison disparaît : le résultat est saisi, la pièce louée est rendue, tout a été repris du
projet, la pièce défectueuse est de nouveau en ordre ou en réparation. Les signaux que vous voulez et qui reçoit les tâches se règlent
dans [Suivi](../administration/lead-follow-up.md#parc-de-materiel).

## Importer du matériel

Si votre matériel figure déjà dans une liste Excel, importez-le. Dans la liste, cliquez sur **Importer**.

![L'écran Importer du matériel avec l'étape 1 Fichier, le bouton Télécharger le modèle et la zone pour choisir un fichier Excel, et l'étape 2 Aperçu qui attend encore un fichier.](../images/materieel-inlezen-fr.png)

1. **Fichier** : cliquez sur **Télécharger le modèle** pour un fichier Excel vide avec les bonnes colonnes, remplissez-le et choisissez-le.
2. **Aperçu** : pour chaque ligne, vous voyez ce qui va se passer : nouveau, existe déjà, ou ignoré avec la raison. Rien n'est encore
   enregistré.
3. Cliquez sur **Importer**. Vous voyez ensuite un résumé et les lignes qui n'ont pas été importées, avec leur raison.

| Colonne | Ce qu'elle contient |
|---|---|
| **Nom** | Obligatoire |
| **Code** | Vide : la pièce reçoit le numéro suivant |
| **Type** | Nimble crée un type qui n'existe pas encore |
| **Marque**, **Modèle**, **Numéro de série** | Ce qui figure sur la plaque signalétique |
| **Propriété** | **Propre** ou **Loué**. Vide : matériel propre, ou loué s'il y a un loueur ou une date de fin |
| **Loueur**, **Loué jusqu'au** | Pour du matériel loué : le numéro de relation ou le nom du loueur, et la date de fin |
| **Date d'achat**, **Prix d'achat** | Nimble ne lit le prix d'achat que si vous pouvez voir les données financières ; l'aperçu l'affiche. Nimble ne lit pas un prix comme *1.250* : tapez 1250 ou 1250,00 |
| **Contrôle**, **Fréquence (mois)**, **Prochain contrôle** | Avec une date dans **Prochain contrôle**, un contrôle est ajouté. Sans nom, il s'appelle *Contrôle* ; sans fréquence, il a lieu tous les 12 mois |
| **Note** | Texte libre |

Chaque pièce importée arrive au dépôt.

!!! info "Une pièce qui existe déjà"
    S'il existe déjà une pièce avec le même code ou le même numéro de série, Nimble ignore la ligne. Vous pouvez donc réimporter le
    même fichier sans crainte. La mise à jour se fait sur la fiche.

## Erreurs fréquentes

!!! warning "La sortie ne marche pas : la pièce ne peut pas sortir"
    La pièce est défectueuse, refusée au contrôle ou hors service. Envoyez-la en réparation ou saisissez un nouveau contrôle ; elle
    pourra ensuite ressortir.

!!! warning "Un mouvement est refusé : le dernier mouvement est plus récent"
    Un nouveau mouvement ne peut pas être antérieur au dernier. Si ce dernier était une erreur, annulez-le d'abord dans l'**Historique**.

!!! warning "Une ligne est ignorée avec Plusieurs relations s'appellent …"
    Deux relations portent le nom du loueur. Indiquez le numéro de relation dans la colonne **Loueur**.

## Voir aussi

- [Types de matériel](../administration/equipment-types.md)
- [Suivi](../administration/lead-follow-up.md#parc-de-materiel)
- [Projets](projects.md)
- [Collaborateurs](staff.md)
- [Fonctions](../administration/features.md)
