# Collaborateurs

Toutes les personnes qui interviennent sur vos chantiers : vos propres gens et les sous-traitants avec
lesquels vous travaillez. Nimble utilise cette liste pour affecter des heures sur les bons de travail et
pour calculer le prix de revient d'un projet.

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **Travail → Collaborateurs**.

## La liste

![La liste Collaborateurs avec les colonnes Nom, Type, Fonction, Téléphone, E-mail, Actif et Types de travail ; collaborateurs internes et sous-traitants s'y côtoient, et à droite figure le tiroir Journal replié.](../images/medewerkers-lijst-fr.png)

La liste affiche six colonnes : **Nom**, **Type**, **Fonction**, **Téléphone**, **E-mail** et **Actif**.
Sous **Type** figure la distinction qui se répercute partout :

| Type | Ce que cela signifie |
|---|---|
| **Interne** | Quelqu'un sur votre liste de paie |
| **Sous-traitant** | Une partie externe à laquelle vous faites appel |

Si la fonction **Types de travail** est activée sur la page [Fonctions](../administration/features.md), une colonne
**Types de travail** s'ajoute : d'abord le type de travail principal du collaborateur, puis ceux dans lesquels il peut
aussi intervenir. Voir [Types de travail](#types-de-travail) plus bas.

- **Nouveau collaborateur** ouvre une fiche vide.
- Les trois boutons à côté de Rechercher sont le filtre, le sélecteur de colonnes et **Exporter**.

À droite se trouve le tiroir **Journal**. Il concerne le collaborateur sur lequel se trouve votre curseur :
cliquez sur une ligne et ouvrez le tiroir avec la flèche. Vous y trouvez ses tâches, notes, pièces jointes
et son historique — pratique pour conserver une attestation ou un contrat auprès de la bonne personne sans
ouvrir la fiche.

## La fiche

Vous ouvrez une fiche en double-cliquant sur une ligne.

![La fiche d'Yves Martin : à gauche le nom, le code, le type et la fonction, à droite le téléphone, l'e-mail, le coût horaire avec son explication, l'article horaire (régie) et Actif ; en dessous, la carte Données du personnel avec en service depuis et jusqu'au, les heures par semaine et le statut à gauche, et le contact d'urgence avec son téléphone à droite.](../images/medewerker-fiche-fr.png)

À gauche se trouve l'onglet **Général**, à droite **Journal**, avec les onglets **Tâches**, **Notes**, **Pièces jointes** et
**Historique**.
Si la fonction **Matériel** est activée, **Matériel** y figure aussi : ce que le collaborateur a maintenant et ce qui est arrivé et
reparti. Voir [Le matériel d'un projet ou d'un collaborateur](equipment.md#le-materiel-dun-projet-ou-dun-collaborateur).

| Champ | Remarque |
|---|---|
| **Nom** | Obligatoire |
| **Code** | Votre propre référence, par exemple un numéro de personnel |
| **Type** | **Interne** ou **Sous-traitant** |
| **Fonction** | Ce que fait cette personne : installateur, chef d'équipe, électricien… |
| **Téléphone** | Vide est permis. Si vous saisissez quelque chose, ce doit être un numéro valide |
| **E-mail** | Vide est permis. Si vous saisissez quelque chose, ce doit être une adresse valide |
| **Coût horaire** | Voir ci-dessous — ce champ mérite votre attention |
| **Article horaire (régie)** | L'article avec le prix de vente horaire utilisé pour facturer ses heures en régie, par exemple *Heure de travail installateur*. Vide = l'article horaire standard des [données de l'entreprise](../settings/company-profile.md). À ne pas confondre avec le coût horaire : celui-ci est ce qu'une heure coûte, l'article est ce qu'une heure coûte au client |
| **Actif** | Voir ci-dessous |

Sous les données générales figure la carte **Données du personnel**. Tous les champs peuvent rester vides :

| Champ | Remarque |
|---|---|
| **En service depuis** | Le premier jour de travail |
| **En service jusqu'au** | Le dernier jour de travail. Le même jour que **En service depuis** est permis, un jour antérieur non. Cela ne rend pas le collaborateur inactif automatiquement : vous le faites avec **Actif** |
| **Heures par semaine** | La semaine de travail en heures : plus de 0 et au maximum 80 |
| **Statut** | **Ouvrier** ou **Employé** |
| **Contact d'urgence** | Qui vous prévenez s'il se passe quelque chose |
| **Téléphone du contact d'urgence** | Le numéro de cette personne |

Si le téléphone ou l'e-mail n'est pas valide, cela s'affiche en haut à côté du nom. Si vous cliquez alors
sur **Enregistrer**, ou si le nom est vide, la fiche indique en haut ce qui manque.

En bas figurent **Enregistrer**, **Annuler** et, à part à droite, **Supprimer**. **Supprimer** demande
d'abord une confirmation ; le collaborateur va dans la corbeille.

### Le coût horaire

C'est *ce qu'une heure de travail de ce collaborateur coûte à votre entreprise* : salaire brut plus
charges patronales, congés, assurance et vêtements. Ce n'est donc pas le salaire horaire que le
collaborateur voit, ni le prix que vous facturez au client.

Nimble utilise ce montant à un seul endroit : le **post-calcul** sur la [fiche de projet](projects.md), où
les coûts réels sont confrontés au produit.

!!! warning "Sans coût horaire, un collaborateur compte pour zéro"
    Si vous laissez ce champ vide, les heures de cette personne ne coûtent rien dans le post-calcul. La
    marge du projet est alors trop élevée. La fiche de projet le signale dans un cadre orange sous le
    post-calcul, avec le nombre d'heures sans coût horaire. Complétez donc ce champ, même par une
    estimation.

### Actif

Décochez **Actif** pour qui ne travaille plus avec vous. Le collaborateur continue d'exister et reste dans
cette liste. Ses heures sur d'anciens bons de travail restent correctes.

Un collaborateur inactif n'est plus proposé dans les listes de choix : pour les heures d'un bon de travail,
pour les membres d'une équipe et pour le responsable d'un point de réception. S'il est déjà choisi quelque
part, ce choix reste simplement en place.

### Types de travail

Si la fonction **Types de travail** est activée sur la page [Fonctions](../administration/features.md), la carte
**Données du personnel** contient à droite, sous le contact d'urgence, deux champs avec les spécialités du collaborateur.
Si la fonction est désactivée, ils n'apparaissent pas ; ce qui était déjà rempli reste enregistré.

| Champ | Remarque |
|---|---|
| **Type de travail principal** | Le métier principal de ce collaborateur, choisi dans la liste [Types de travail](../administration/work-types.md) |
| **Peut aussi intervenir en** | Les autres types de travail qu'il maîtrise, autant que nécessaire. Le type principal n'y figure pas : si vous choisissez comme type principal un type qui figurait ici, il disparaît de ce champ |

Nimble utilise ces spécialités à trois endroits :

- **La durée proposée** pour un bloc de planning avec un type de travail : Nimble compte avec les membres de l'équipe qui
  font ce type de travail, comme type principal ou en *peut aussi intervenir en*. Voir
  [Planning](planning.md#les-types-de-travail-dans-le-planning).
- **La vue Capacité** du planning : chaque collaborateur compte dans son type principal, et pour chaque type figure à part
  le nombre d'heures qu'apportent ceux qui peuvent aussi le faire. Voir [Capacité](planning.md#capacite).
- **La proposition sur le bon de travail** : si le planning du jour ne dit pas de quel type de travail il s'agissait,
  Nimble propose le type principal.

Pour la durée et la capacité, seuls les collaborateurs internes comptent, et seulement si leurs **Heures par semaine**
sont remplies.

## Accès à l'app

En bas de la fiche figure le bloc **Accès à l'app**. Vous y donnez à un collaborateur l'accès à l'app mobile
Nimble, et vous le lui retirez. Dans l'app, il voit le planning de son équipe, remplit le bon
de travail et fait signer le client : voir [Le bon de travail dans l'app](../app/werkbon.md).

![Le bloc Accès à l'app sur la fiche d'un collaborateur sans accès : la phrase Ce collaborateur ne peut pas encore utiliser l'app mobile, avec les boutons Donner l'accès et Lier un utilisateur existant.](../images/medewerker-app-toegang-fr.png)

### Donner l'accès

1. Cliquez sur **Donner l'accès**.
2. Indiquez l'**Adresse e-mail** avec laquelle le collaborateur se connecte à l'app.
3. Cochez **Chef d'équipe** s'il saisit les heures de toute l'équipe et utilise le chronomètre.
4. Cliquez sur **Inviter**.

![La fenêtre Donner l'accès avec le champ Adresse e-mail, l'explication que le collaborateur reçoit un e-mail pour choisir lui-même son mot de passe, la case Chef d'équipe et les boutons Inviter et Annuler.](../images/medewerker-app-toegang-geven-fr.png)

Le collaborateur reçoit un e-mail pour choisir lui-même son mot de passe. Tant qu'il ne l'a pas fait, *Invité*
s'affiche. Si l'e-mail n'est pas arrivé, cliquez sur **Réinviter**.

Le collaborateur travaille déjà dans Nimble, avec son propre compte utilisateur ? Cliquez alors sur
**Lier un utilisateur existant** et choisissez son utilisateur. Il se connecte à l'app avec ce compte ; rien de
nouveau n'est créé.

Un collaborateur inactif ou dans la corbeille ne reçoit pas d'accès à l'app.

### La case Chef d'équipe

| | Avec la case | Sans la case |
|---|---|---|
| Heures sur le bon de travail | Pour toute l'équipe | Uniquement ses propres heures ; il voit celles de ses collègues |
| Le chronomètre | Démarrer et arrêter | Uniquement le voir tourner |
| Rapport journalier, matériel, travaux supplémentaires, faire signer | Oui | Oui |

Vous cochez ou décochez la case quand vous le souhaitez. Elle s'applique dès l'action suivante dans l'app.

### Ensuite

Le bloc indique la situation : *Actif*, avec l'adresse avec laquelle il se connecte et quand il a utilisé l'app
pour la dernière fois.

- **Nouveau mot de passe** — le collaborateur reçoit un e-mail pour choisir un nouveau mot de passe.
- **Révoquer** — il ne peut plus utiliser l'app. L'effet est immédiat : dès que l'app joint Nimble, il est
  déconnecté et l'app efface ce qu'elle avait gardé sur son appareil. Sans connexion, l'app affiche encore ce
  qu'elle avait gardé. Ce qu'il saisit alors attend sur l'appareil et n'est envoyé que si vous lui rendez l'accès
  avec **Rétablir l'accès** et qu'il se reconnecte.
- Pour un collaborateur avec son propre compte utilisateur figure **Supprimer le lien**. Il garde son accès à
  Nimble ; seule l'app ne fonctionne plus. Son mot de passe se gère sous [Utilisateurs](../administration/users.md).

## Voir aussi

- [Équipes](teams.md) — regrouper des collaborateurs en une équipe
- [Projets](projects.md) — là où le post-calcul utilise ce coût horaire
- [Travailler avec une fiche](../fiches.md) — le fonctionnement des onglets et des boutons
