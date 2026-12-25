# Projets

Un projet est le chantier auquel tout se rattache : les devis, les ordres de travail, les bons de travail
et les factures y renvoient. L'écran **Projets** tient la liste à jour. Sur la fiche de projet, vous
enregistrez les données d'un chantier, vous voyez comment il se déroule sur le plan financier et dans
l'exécution, et vous suivez sa réception.

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **Travail → Projets**.

## La liste

![La liste des projets avec les colonnes Numéro, Nom, Client, Statut, Responsable, Date de début, Fin et Statut de production avec un carré de couleur ; à droite le tiroir Journal replié.](../images/projecten-lijst-fr.png)

Par défaut, la liste affiche huit colonnes, pour tenir sur un écran ordinaire. Affichez **Type de projet**,
**Phase commerciale**, **Budget (HTVA)**, **Commandé** et **Créé le** avec **Choisir les colonnes** au-dessus de la
liste ; Nimble retient votre choix.

| Colonne | Ce que c'est |
|---|---|
| **Numéro** | Le numéro de projet |
| **Nom** | L'objet du projet |
| **Client** | La relation pour laquelle vous travaillez |
| **Statut** | **Actif**, **En attente** ou **Terminé**. Avec la fonction **Clôturer financièrement des projets**, un projet clôturé porte l'étiquette **Clôturé** |
| **Responsable** | Qui suit le projet. Filtrez sur votre nom pour voir vos projets |
| **Date de début** / **Fin** | La période d'exécution |
| **Type de projet** | Le type de travail, par exemple une construction neuve |
| **Statut de production** | Où en est le travail sur le chantier. Le carré de couleur devant est la couleur que votre entreprise a donnée à ce statut |
| **Phase commerciale** | Où en est l'affaire sur le plan commercial |
| **Budget (HTVA)** | Le budget du projet, hors TVA. Vide lorsqu'aucun budget n'a été saisi |
| **Commandé** | La case **Commandé** de la fiche. Filtrez dessus pour voir quels projets ne sont pas encore commandés |
| **Créé le** | Le jour où le projet a été créé. Triez dessus pour placer les projets les plus récents en haut |

**Type de projet**, **Statut de production** et **Phase commerciale** n'apparaissent que si votre entreprise a des
valeurs dans cette liste de choix.
Ces listes se gèrent sous **Administration**.

- **Nouveau projet** ouvre une fiche vide.
- **Importer** importe une liste de projets depuis Excel ou CSV. Vous voyez le bouton si la fonction
  [Importer des données](../administration/data-import.md) est activée et que vous pouvez modifier les projets.
- Avec **Liste**, **Tableau** et **Chronologie** à côté du titre, vous passez de cette liste au [tableau](#le-tableau) ou à la [chronologie](#la-chronologie).
- **Rechercher** filtre sur tout ce qui figure dans la liste.
- Les trois boutons à côté de Rechercher sont le filtre, le sélecteur de colonnes et **Exporter**.
- En bas, vous choisissez le nombre de lignes par page.
- Avec la fonction **Clôturer financièrement des projets**, la liste déroulante à côté du titre propose aussi **À clôturer** :
  les projets terminés qui ne sont pas encore clôturés. Voir [Clôturer plusieurs projets ensemble](#cloturer-plusieurs-projets-ensemble).

À droite se trouve le tiroir **Journal**. Il correspond au projet sur lequel se trouve votre curseur :
cliquez sur une ligne et dépliez le tiroir avec la flèche. Vous y trouvez les tâches, notes, pièces jointes
et l'historique de ce projet, sans ouvrir la fiche.

!!! tip "Un projet sans date de fin"
    La colonne **Fin** peut rester vide. Cela se produit pour un projet **En attente** : une date de début
    est convenue, mais pas encore de fin. Dès que le planning est fixé, vous complétez la date.

## Le tableau

Avec **Tableau** à côté du titre, vous voyez les mêmes projets sous forme de cartes, avec une colonne par statut.
Votre choix entre **Liste**, **Tableau** et **Chronologie** est conservé.

![Le tableau des projets : une colonne par statut de production avec le nombre de projets dans l'en-tête, et pour chaque projet une carte avec le nom du chantier, le numéro du projet et le client ; pour un projet avec un jalon ouvert, aussi le prochain jalon avec sa date, en rouge s'il est en retard ; dans une phase avec un délai, la carte montre depuis combien de temps le projet est dans cette phase, en vert, orange ou rouge.](../images/projecten-bord-fr.png)

- Les colonnes sont les **statuts de production** de votre entreprise, dans leur ordre. Si votre entreprise
  n'utilise pas de statut de production, le tableau affiche le **statut de pipeline**. Les projets sans statut
  figurent dans la dernière colonne, **Sans statut**.
- Une carte affiche en haut le nom du chantier (ou, s'il est vide, le nom du projet), puis le numéro du projet et
  le client. Cliquez une carte pour ouvrir le projet.
- Si vous pouvez consulter le planning, la carte affiche aussi le prochain [jalon](#jalons) non atteint, avec un petit
  drapeau et la date. S'il est en retard, il figure en rouge.
- Si le statut de production a un **délai** (voir [Statuts de production](../administration/production-statuses.md)), la
  carte indique depuis combien de temps le projet est dans ce statut, par exemple *6 j sur 10* : en vert, en orange à partir
  de la moitié du délai et en rouge lorsqu'il est dépassé. Si un projet dépasse son délai, le responsable reçoit le
  lendemain matin une tâche *Phase dépassée*, une seule fois chaque fois que le projet arrive dans ce statut.
- **Glissez** une carte vers une autre colonne pour changer le statut du projet. Le délai recommence alors à courir.
  Avec la fonction **Prêt avant de démarrer**, Nimble demande un motif lorsque vous glissez un projet qui n'est pas prêt vers
  le statut du démarrage. Voir [Démarrer quand même](#demarrer-quand-meme). Avec la fonction **Check-list par phase du projet**, il le fait
  aussi pour une phase dont des points obligatoires sont encore ouverts. Voir [Des points pour une phase
  ultérieure](#des-points-pour-une-phase-ulterieure).
- Avec la double flèche à droite de l'en-tête, vous **repliez** une colonne : elle devient une bande étroite avec son nom
  et le nombre de cartes. Cliquez à nouveau sur la flèche pour la déplier. Nimble retient par utilisateur les colonnes
  repliées.
- Avec **Rechercher un projet…**, vous retrouvez un projet par numéro, nom, nom du chantier, client ou commune.
  Une colonne affiche au maximum 50 cartes ; pour le reste, utilisez la recherche ou la liste.

## La chronologie

Avec **Chronologie** à côté du titre, vous voyez les projets sur un axe du temps : chaque projet avec un bloc planifié ou un
[jalon](#jalons) dans la période choisie reçoit une ligne.

![La chronologie des projets sur un trimestre avec 6 projets : par projet une ligne avec une barre dans la couleur de son statut de production, notamment P2026-001 et P2026-004, les jalons sous forme de losanges, une ligne verticale sur aujourd'hui et les week-ends légèrement grisés.](../images/projecten-tijdlijn-fr.png)

- La **barre** va du premier au dernier bloc planifié du projet, dans la couleur de son statut de production. Sur la barre figurent
  le numéro du projet et le client ; survolez-la pour le nom complet et les dates.
- Les **jalons** figurent sous forme de losanges : bleus s'ils sont encore ouverts, rouges s'ils sont en retard, gris s'ils sont atteints.
- Une ligne verticale marque **aujourd'hui**. Sur la période **Trimestre**, les week-ends et les jours fériés sont légèrement grisés.
- Avec **Trimestre**, **Semestre** et **Année**, vous choisissez la longueur de la période. Les flèches à gauche et à
  droite d'**Aujourd'hui** la déplacent. Nimble retient votre choix.
- Cliquez sur un projet pour l'ouvrir. Un bloc se déplace dans le [planning](planning.md) ; la chronologie montre ce qui y figure.
- Avec **Rechercher un projet…**, vous limitez la chronologie aux projets que vous cherchez.

Un bloc qui n'a pas encore de jour (préparé) ne figure pas sur la chronologie.

## La fiche de projet

Vous ouvrez une fiche en double-cliquant sur une ligne.

En haut figurent à gauche les onglets **Général**, **Transmission**, **Préparation**, **Planning**, **Entretien**, **Matériel**
et **Réception**, et **États d'avancement** pour un projet avec un devis accepté. À droite figure **Journal**, avec
**Tâches**, **Rendez-vous**, **Notes**, **Pièces jointes**, **Documents**, **E-mails** et **Historique**. Voir
[Travailler avec une fiche](../fiches.md#onglets).
Si la fonction **Demandes de prix** est activée, **Demandes de prix** y figure aussi après **Rendez-vous** : les
[demandes de prix](../purchasing/price-requests.md) de ce projet avec leur statut. Cliquez sur une demande pour l'ouvrir.
Si la fonction **Matériel** est activée, **Matériel** y figure aussi : ce qui se trouve maintenant sur le projet et ce qui est arrivé et
reparti. Voir [Le matériel d'un projet ou d'un collaborateur](equipment.md#le-materiel-dun-projet-ou-dun-collaborateur).

En bas se trouve la barre de boutons : **Enregistrer**, **Dossier de projet**, **Dossier de chantier**, **Facturer en régie**, **Annuler** et,
à part à droite, **Supprimer**. La barre reste en place pendant que vous faites défiler la fiche.

- **Dossier de projet** n'apparaît que si vous pouvez consulter les chiffres financiers.
- **Dossier de chantier** figure sur chaque projet enregistré. Il ne contient aucun montant. Voir
  [Le dossier de chantier](#le-dossier-de-chantier).
- **Facturer en régie** apparaît si vous pouvez facturer et que le projet a un client. Voir [Facturer en régie](#facturer-en-regie).
- Si vous ne pouvez pas modifier le projet, **Enregistrer**, **Annuler** et **Supprimer** n'apparaissent
  pas. Vous revenez avec **Vers la liste** en haut.
- **Supprimer** demande d'abord une confirmation. Le projet va dans la corbeille.

À côté du numéro et du nom, en haut, figure le **signal matériel** lorsque le chantier commence bientôt et qu'il manque
encore du matériel :

- **Matériel : pas tout commandé** (rouge) : des lignes de matériel sont sur *À commander*, ou des articles du projet ne
  sont pas commandés et ne viennent pas du stock.
- **Matériel : pas tout reçu** (orange) : tout est commandé, mais tout n'est pas encore livré.

Le début est le premier jour planifié dans le [planning](planning.md), sinon la date de début du projet. Vous réglez
dans [Suivi](../administration/lead-follow-up.md) combien de semaines à l'avance le signal apparaît (2 par défaut). Ce
qui manque figure dans l'onglet [Matériel](#onglet-materiel).

Si la fonction **Suivi des achats** est activée, le responsable du projet reçoit aussi, avec *pas tout commandé*, une tâche
**Commander le matériel**. Elle se coche d'elle-même quand tout est commandé (voir [Suivi](../administration/lead-follow-up.md#achats)).

### Onglet Général

![La fiche du projet P2026-001 sur l'onglet Général : en haut la barre Accords importants avec le client, avec l'accord de ne pas travailler avant 8h30 ; la carte Général avec à gauche le numéro, le nom, le client, le responsable, le vendeur avec son explication en dessous et les dates, à droite le statut, le statut de production, le type de projet, la phase commerciale, le budget et la case Commandé, et la description sur toute la largeur ; à côté du titre le signal matériel rouge « Matériel : pas tout commandé », et en bas la barre de boutons avec notamment Dossier de chantier.](../images/project-fiche-fr.png)

Les champs figurent dans deux cartes : **Général** et **Chantier**.

| Champ | Remarque |
|---|---|
| **Numéro** | Obligatoire. Le numéro de projet auquel les devis et les factures renvoient. Si votre entreprise a une [numérotation des projets](../settings/company-profile.md#numerotation-des-projets), un nouveau projet porte déjà une proposition que vous pouvez modifier |
| **Nom** | Obligatoire. L'objet du projet, en une phrase |
| **Client** | La relation pour laquelle vous travaillez. Choisissez dans la liste ; la croix vide le champ. Le bouton **Vers la fiche client** en dessous ouvre la fiche de ce client |
| **Responsable** | Qui suit le projet. Choisissez parmi les utilisateurs de votre entreprise. C'est aussi la personne qui reprend le dossier lors de la transmission |
| **Vendeur** | Au nom de qui le chiffre d'affaires et la marge de ce projet figurent dans les [statistiques](../sales/statistics.md#marges). Un projet issu d'un devis accepté reprend le vendeur de ce devis |
| **Description** | De la place pour ce qui a été convenu précisément |
| **Statut** | Où en est le projet : **Actif**, **En attente** ou **Terminé**. Avec la fonction **Annuler des projets** activée, aussi **Annulé** (voir [Annuler un projet](#annuler-un-projet)) |
| **Statut de production** | Où en est le travail sur le chantier, par exemple **En cours**. C'est indépendant du statut. Si le statut de production a un délai, vous voyez en dessous depuis combien de temps le projet est dans ce statut, dans les mêmes couleurs que sur [le tableau](#le-tableau). Si vous choisissez un autre statut, vous ne voyez le nouveau délai qu'après l'enregistrement |
| **Type de projet** | Le type de travail |
| **Phase commerciale** | Où en est l'affaire sur le plan commercial — pas où en est le travail |
| **Date de début** / **Date de fin** | La période d'exécution |
| **Budget (HTVA)** | Le budget du projet, hors TVA. Laissez-le vide lorsqu'il n'y a pas de budget |
| **Commandé** | Cochez lorsque le projet est commandé |
| **Chantier** | Nom ou désignation du chantier, lorsqu'il porte un autre nom que le projet |
| **Rue**, **Code postal**, **Commune** | L'adresse du chantier. Tapez dans **Code postal** un code postal ou un nom de commune et choisissez dans la liste ; **Commune** se complète. Si le chantier est hors de Belgique, vous tapez le code postal vous-même |
| **Pays** | Le pays du chantier. Tapez une partie du nom et choisissez dans la liste |
| **Contact chantier** | L'interlocuteur sur le chantier. Choisissez parmi les personnes de contact de toutes vos relations, donc aussi d'un architecte ou d'un entrepreneur. Derrière le nom figure la relation à laquelle la personne appartient |

**Statut de production**, **Type de projet** et **Phase commerciale** n'apparaissent que si votre entreprise
a des valeurs dans cette liste de choix.

Si la fonction **La phase du projet suit** est activée, le **Statut de production** avance aussi de lui-même après les événements
choisis par votre entreprise sous [Suivi](../administration/lead-follow-up.md#la-phase-du-projet-suit), par exemple vers *En attente
de matériel* après la première commande ou vers *Réceptionné* après la réception. Une note avec la raison figure alors sous
**Journal** › **Notes**, et le changement figure dans l'**Historique**. Si vous remettez vous-même le statut en arrière, le même
événement ne déplace plus le projet.

L'adresse du chantier est facultative. Si vous choisissez un **client** alors que l'adresse du chantier est encore
vide, la fiche reprend l'adresse du client, pays compris. Une adresse de chantier déjà remplie reste inchangée.

Si le client a des [adresses](../relations.md#onglet-adresses) supplémentaires, la liste de choix **Reprendre une adresse
du client…** figure en haut de la carte **Chantier**. Elle affiche toutes les adresses du client, y compris l'adresse
principale. Si vous en choisissez une, la fiche remplit la rue avec le numéro, le code postal, la commune et le pays, ainsi
que le nom du chantier s'il est encore vide et que l'adresse a un nom. Le projet n'est enregistré que lorsque vous cliquez
sur **Enregistrer**. L'adresse du chantier reste une copie propre au projet : si l'adresse change ensuite chez le client, le
chantier reste tel quel.

Si vous cliquez sur **Enregistrer** alors que **Numéro** ou **Nom** est vide, la fiche indique en haut ce
qui manque.

#### Les parties d'un projet

Avec la fonction **Parties d'un projet** activée, la carte **Parties** figure sous la carte **Chantier** : qui participe à ce projet en plus
du client. Pour chaque partie, vous voyez le rôle, le nom, comment joindre cette personne et votre remarque. Cliquez sur le nom pour ouvrir
la fiche de cette relation.

![La carte Parties d'un projet avec un architecte et un coordinateur de sécurité, chacun avec le nom et la façon de joindre cette personne, et le bouton Ajouter une partie.](../images/project-partijen-fr.png)

Cliquez sur **Ajouter une partie** et complétez :

- **Rôle** : par exemple architecte ou coordinateur de sécurité. Vous gérez la liste sous [Rôles sur un projet](../administration/project-party-roles.md).
- **Relation** ou **Personne de contact** : au moins l'un des deux. Vous notez ainsi un bureau, une personne, ou une personne d'un bureau.
- **Remarque** : facultative.

Une partie est enregistrée immédiatement. Avec **Modifier**, vous l'adaptez ou la supprimez. Le client du projet reste celui que vous
facturez : une partie n'y change rien.

#### Les blocs que Nimble remplit

Sous les données figurent jusqu'à quatre blocs que Nimble remplit lui-même. Vous ne pouvez pas les modifier.
Ils apparaissent sur un projet enregistré, et les trois derniers uniquement s'il y a quelque chose à montrer.

#### Annuler un projet

Avec la fonction **Annuler des projets** activée, **Statut** propose aussi **Annulé**, pour un projet qui ne se fait pas. Un tel projet :

- ne compte plus dans le carnet de commandes, les travaux en cours, l'occupation hebdomadaire et la capacité ;
- ne reçoit plus de nouvel ordre de travail ni d'ordre de fabrication ;
- libère le matériel mis de côté pour le projet.

Le projet et tout ce qui y est lié restent conservés. Si vous désactivez la fonction, un projet annulé reste annulé.

#### Le début de chantier au client

Avec la fonction **Début de chantier au client** activée, un bandeau apparaît en haut de l'onglet dès que le chantier reçoit
un début que le client ne connaît pas encore, par exemple *Le chantier commence le mardi 8 décembre 2026. Le client connaît le mardi 15
décembre 2026.* Si le client n'a encore reçu aucune date, le bandeau indique *Le chantier est planifié à partir du …*.

![Le bandeau en haut de l'onglet Général de P2026-003 : le chantier commence un autre jour que celui que le client connaît, avec les boutons Prévenir le client et Pas nécessaire.](../images/project-werfstart-fr.png)

- **Prévenir le client…** ouvre un e-mail au client, dans sa langue, avec le jour de début et l'adresse du chantier : le
  modèle *Chantier planifié* ou *Chantier déplacé* des [Modèles de mail](../settings/mail-templates.md). Vous adaptez ce que
  vous voulez et envoyez. Nimble ne retient le début qu'après l'envoi ; l'e-mail figure sous **E-mails** dans le journal du
  projet.
- **Pas nécessaire** note que le client le sait déjà, par exemple après un coup de fil. Aucun e-mail ne part.

Les boutons sont visibles pour qui peut modifier le projet. Le début est le premier jour au [planning](planning.md), ou sans
bloc planifié la **Date de début** de la fiche. Dans le quart d'heure qui suit un début nouveau ou déplacé, le
**Responsable** du projet reçoit aussi une tâche *Début de chantier P2026-003 : prévenir le client ?*. Les deux boutons
cochent cette tâche. Si le début est encore déplacé avant qu'une décision soit prise, une nouvelle tâche la remplace.

Il n'y a ni bandeau ni tâche :

- dès que le chantier a commencé : le début est passé, ou un bon de travail figure déjà sur le projet ;
- pour un projet avec un [contrat d'entretien](maintenance.md) : celui-ci prévient le client à chaque visite ;
- pour un projet terminé.

À l'activation de la fonction, le début qui figure alors est considéré comme connu : seul ce qui est planifié ou déplacé
ensuite donne un bandeau. L'**Historique** montre quand le début connu a changé, et par qui.

!!! tip "Un rendez-vous avec le client sur le chantier"
    Si vous planifiez une visite de chantier ou le dernier contrôle avec le client, créez un rendez-vous avec **Prévenir le
    client par e-mail** : le client reçoit une confirmation et un rappel. Voir [Prévenir le client](../crm/agenda.md#prevenir-le-client).

#### Le bloc Financier

![Le bloc Financier de P2026-001 : Convenu 5 442,04 €, composé des devis 4 933,24 € et des travaux supplémentaires 508,80 € TVA incl., Facturé 0,00 € soit 0 % du montant convenu, Reste à facturer 5 442,04 € et Solde ouvert 0,00 €.](../images/project-financieel-fr.png)

Tous les montants de ce bloc sont **TVA incluse**, afin que vous puissiez les comparer à vos factures
et à vos paiements.

| Montant | Ce qu'il représente |
|---|---|
| **Convenu** | Le total des devis acceptés pour ce projet, plus les [travaux supplémentaires](extra-work.md) approuvés et facturés qui portent un montant |
| **Facturé** | Ce qui a déjà été facturé, avec en dessous le pourcentage du montant convenu |
| **Reste à facturer** | La différence entre les deux |
| **Solde ouvert** | Ce que le client doit encore payer |

Quand des travaux supplémentaires sont comptés, **Convenu** indique en dessous comment le montant est composé,
par exemple *devis 4 933,24 € + travaux supplémentaires 508,80 €, TVA incl.*. Les travaux supplémentaires comptent au
taux de TVA le plus fréquent sur les devis acceptés, comme sur l'[état d'avancement](../sales/progress-reports.md). Dans
deux cas ils ne comptent pas, et une ligne orange dit pourquoi :

- un travail supplémentaire approuvé **sans montant** ;
- des travaux supplémentaires sur un projet **sans devis accepté** : il n'y a alors pas d'accord auquel les ajouter,
  ni de taux de TVA.

La même règle vaut à l'émission d'une facture (qui avertit quand le projet dépasse le montant convenu) et dans le
[carnet de commandes](../sales/order-book.md).

Si l'on a facturé plus que le montant convenu, **Reste à facturer** s'affiche en orange, avec *facturé
au-delà du montant convenu* en dessous. C'est courant avec une révision de prix ou des travaux supplémentaires sans
montant, mais vous le voyez ainsi tout de suite. Si l'on a reçu plus que facturé, **Solde ouvert** indique *reçu plus que facturé*.

#### Le bloc Exécution

Ce bloc apparaît dès qu'un ordre de travail ou des heures prestées figurent sur le projet, ou, avec la fonction
**Délai d'exécution** activée, dès que quelque chose est planifié ou presté.

![Le bloc Exécution avec le Délai d'exécution en jours ouvrables, du premier au dernier bon de travail et pas encore réceptionné, avec la période prévue en dessous, Heures prestées 56,5 h, Ordres de travail 1 et Travaux supplémentaires approuvés 1 avec 480,00 € estimé, et en dessous la ligne de l'ordre de travail WO-2026-002 avec sa date, le statut En cours et sa description.](../images/project-blok-uitvoering-fr.png)

| Tuile | Ce qu'elle montre |
|---|---|
| **Délai d'exécution** | Combien de jours ouvrables le chantier a duré par rapport au prévu. Uniquement avec la fonction [Délai d'exécution](../administration/features.md) activée : voir [Le délai d'exécution](#le-delai-dexecution) |
| **Heures prestées** | La somme des heures sur tous les bons de travail de ce projet |
| **Ordres de travail** | Le nombre d'ordres de travail |
| **Bons avec travaux supplémentaires** | Combien de travaux supplémentaires doivent encore être décidés. N'apparaît que s'il y en a |
| **Travaux supplémentaires approuvés** | Combien de travaux supplémentaires sont approuvés, avec le montant estimé. N'apparaît que s'il y en a |

Si un travail supplémentaire approuvé ne porte pas de montant, la tuile indique que le montant est
incomplet.

En dessous figure chaque ordre de travail avec son numéro, sa date planifiée, son statut et sa description.

##### Le délai d'exécution

Avec la fonction **Délai d'exécution** activée, le bloc montre combien de **jours ouvrables** le chantier a duré,
et combien étaient prévus. Les jours ouvrables suivent la semaine de travail de votre
[fiche d'entreprise](../settings/company-profile.md), sans les jours fériés.

| | Du | Au |
|---|---|---|
| **Prévu** | La date de début sur la fiche | La date de fin sur la fiche |
| **Réel** | Le premier bon de travail | La réception, ou sans réception le dernier bon de travail |

Sans date de début ni de fin, Nimble prend le premier et le dernier jour au planning. Un bon de travail après la
réception, comme un bon de finition ou un service, ne compte pas : le chantier était déjà terminé.

À côté figure de combien de jours ouvrables le chantier a duré **de plus** ou **de moins que prévu**. Il s'agit de
la durée, pas de la date : un chantier qui démarre une semaine plus tard et se termine deux jours après la date de
fin prévue a duré moins longtemps. Tant que le projet n'est pas réceptionné ni terminé, la mention *pas encore
réceptionné* s'affiche, et une différence uniquement quand le chantier dure déjà plus longtemps que prévu.

!!! tip "Indiquez la date de réception"
    Dans l'onglet [Réception](#onglet-reception). Sans réception, le délai d'exécution s'arrête au dernier bon de travail.

#### Le bloc Post-calcul

Le post-calcul confronte les coûts réels du chantier à ce que vous avez facturé. Le bloc apparaît dès que
des coûts ou des factures figurent sur le projet. Tous les montants y sont **hors TVA** : la TVA n'est
pas un produit. Seules les dépenses figurent TVA comprise, comme sur le ticket.

![Le bloc Post-calcul avec les tuiles Coût salarial, Coût matériel, Achats, Dépenses, Produit, Marge brute, Pas encore facturé et Marge, en dessous Coût estimé, Coût réel et Écart, et le cadre orange sur les heures sans coût horaire et le matériel sans prix d'achat.](../images/project-blok-nacalculatie-fr.png)

| Tuile | Ce qu'elle montre |
|---|---|
| **Coût salarial** | Les heures des bons de travail multipliées par le **Coût horaire** de chaque collaborateur, avec en dessous le nombre d'heures. S'il y a du déplacement, la part figure aussi en dessous : *dont 6 h de déplacement*. Avec la fonction [Approbation des heures](timesheet.md#approuver-les-heures) activée, il est aussi indiqué combien d'heures ne sont pas encore approuvées, par exemple *8 h de ce projet pas encore approuvées* ; elles comptent bien dans le coût salarial |
| **Coût matériel** | Le matériel consommé, sur les bons de travail et les bons de livraison livrés de ce projet, au prix d'achat actuel de l'article. Ce qui est revenu par un [retour de chantier](#retour-de-chantier) est déduit |
| **Achats** | Ce qui, dans les factures d'achat, est [attribué](../purchasing/purchase-invoices.md#attribuer-une-facture-a-un-projet) à ce projet. Uniquement s'il y a une attribution |
| **Dépenses** | Ce que des collaborateurs ont avancé pour ce projet : parking, carburant, un repas (voir [Dépenses](expenses.md)). **TVA comprise**, telles qu'elles sont remboursées. Uniquement s'il y a des dépenses |
| **Produit** | Ce qui a été facturé, hors TVA |
| **Marge brute** | Le produit moins le coût salarial, le coût matériel, les achats et les dépenses |
| **Pas encore facturé** | Les coûts engagés qui ne sont pas encore couverts par une facture. C'est ce que le travail a coûté, pas ce qu'il vaut |
| **Marge** | La marge brute en pourcentage du produit. Pour un projet en cours, cette tuile s'appelle **Marge à ce jour**, sans couleur : d'autres coûts peuvent encore suivre |
| **Marge prévue** | Uniquement pour un projet en cours : la marge qui reste si le travail se déroule comme estimé |

Si votre propre atelier fabrique quelque chose pour ce projet avec un [ordre de fabrication](production-orders.md), ce
coût est déjà compris dans les tuiles. Sous les tuiles figure alors la part qui vient de la production propre, par
exemple *Dont production propre : 1 250,00 €, 18 h*. La même ligne figure dans le dossier de projet.

Quelques cas à connaître :

- Si rien n'est encore facturé, **Marge brute** et **Marge** affichent un tiret avec *rien encore facturé*.
  Un projet en cours ne se lit alors pas comme déficitaire.
- S'il y a du chiffre d'affaires mais aucun coût, elles affichent un tiret avec *aucun coût comptabilisé*.
- Si l'on a facturé plus que les coûts comptabilisés, la cinquième tuile s'appelle **Facturé d'avance**.
- La **Marge prévue** compare ce qui est convenu, les devis acceptés et les travaux supplémentaires approuvés, au coût estimé. Si plus de coûts
  sont déjà comptabilisés que l'estimation, ce sont eux qui comptent, et la tuile l'indique.
- Chaque ligne de devis avec un montant a besoin d'un prix de revient : celui de la ligne, ou à défaut le prix d'achat de l'article. S'il en manque
  un, la tuile affiche un tiret avec par exemple *2 lignes de devis sans prix de revient*.
- La **Marge** d'un projet terminé et la **Marge prévue** d'un projet en cours se colorent en vert, orange ou rouge selon les seuils de marge de la
  [fiche d'entreprise](../settings/company-profile.md). Sans seuils, elle indique *aucun seuil de marge
  défini* et elle ne devient rouge qu'en cas de perte.

S'il y a un devis accepté sur le projet, trois montants suivent :

| Montant | Ce que c'est |
|---|---|
| **Coût estimé** | Le prix d'achat des lignes du devis accepté |
| **Coût réel** | Coût salarial plus coût matériel plus achats plus dépenses |
| **Écart** | La différence, en euros et en pourcentage. En rouge si le chantier revient plus cher que prévu |

!!! warning "Un cadre orange signifie : les chiffres sont incomplets"
    Nimble ne compte pas un prix manquant comme zéro sans le dire. S'il manque quelque chose, un cadre
    orange apparaît sous le bloc. Il indique quel chiffre est faussé, et pourquoi :

    - des heures sur un collaborateur sans coût horaire ;
    - du matériel consommé sur un article sans prix d'achat ;
    - des heures sur un bon de travail sans collaborateur ;
    - aucun coût comptabilisé.

    Les lignes du devis accepté sans prix d'achat sont aussi signalées : le coût estimé est alors
    sous-évalué. Complétez les données manquantes sur la fiche du collaborateur ou de l'article, et le
    post-calcul sera juste.

#### Post-calcul par type de travail

Ce bloc n'apparaît que si la fonction **Types de travail** est activée sur la page
[Fonctions](../administration/features.md), et seulement pour qui peut voir les chiffres du projet, comme le bloc
Post-calcul. Il figure au-dessus de ce bloc et met, par type de travail, le budget en regard du travail effectué. Les
montants sont hors TVA.

| Colonne | Ce qu'elle indique |
|---|---|
| **Type de travail** | Le type de travail, avec sa couleur. Les heures de travail sans type de travail sur le bon de travail figurent sur une ligne à part **Sans type de travail** |
| **Budgété** | Les heures prévues : à partir des devis acceptés et des corrections. Voir [Heures par type de travail](#heures-par-type-de-travail) |
| **Coût budgété** | Les heures prévues multipliées par le prix de revient sur le devis |
| **Presté** | Les heures de travail des bons de travail de ce type de travail |
| **Coût salarial** | Ces heures multipliées par le **Coût horaire** de chaque collaborateur |
| **Écart** | Coût budgété moins coût salarial. En rouge si le coût salarial est plus élevé |
| **Signal** | Le même signal que dans l'onglet Planning : **Dans le budget**, **Menace** ou **Dépassé** |

Sous le tableau, un message indique quand un chiffre est sous-estimé : des postes budgétés sans prix de revient sur le
devis, des heures de collaborateurs sans coût horaire, ou des corrections, qui n'ont pas de prix de revient et ne comptent
donc que dans les heures.

#### Post-calcul par groupe d'articles

Ce bloc n'apparaît que si la fonction **Post-calcul par groupe d'articles** est activée sur la page
[Fonctions](../administration/features.md), et seulement pour qui peut voir les chiffres du projet, comme le bloc
Post-calcul. Il figure entre le post-calcul par type de travail et le bloc Post-calcul, et met, par groupe d'articles (la
famille de l'article, comme le sanitaire ou le carrelage), le matériel budgété en regard de ce qui a réellement été consommé
et acheté. Si rien n'est budgété, consommé ni acheté, le bloc n'apparaît pas. Les montants sont hors TVA.

| Colonne | Ce qu'elle indique |
|---|---|
| **Groupe d'articles** | La famille de l'article. Ce qui n'a pas d'article figure sur une ligne à part **Sans article** : une ligne libre du devis, ou une ligne de facture d'achat dont le code fournisseur ne correspond à aucun article |
| **Budgété** | Le matériel des devis acceptés, au prix de revient du devis. Un composant d'une composition compte à son prix d'achat du jour. Un service ne compte pas ici : il figure dans les types de travail |
| **Consommé** | Le matériel des bons de travail et des bons de livraison livrés, au prix d'achat du jour |
| **Acheté** | Les parts de factures d'achat sur ce projet |
| **Écart** | Budgété moins consommé et acheté. En rouge si plus a été consommé et acheté que budgété |
| **Écart %** | Cet écart par rapport au montant budgété |
| **Signal** | **Dépassé** si plus a été consommé et acheté que budgété, sinon **Dans le budget**. Sans budget, pas de signal |

Consommé et acheté sont les mêmes montants que dans le bloc Post-calcul, simplement répartis par groupe : en bas, la ligne
**Total** les additionne. Sous le tableau, un message indique quand un chiffre est sous-estimé : des lignes budgétées sans
prix de revient sur le devis, ou du matériel consommé d'un article sans prix d'achat.

**La tâche Matériel dépassé.** Si un groupe d'articles passe à **Dépassé**, la tournée du matin crée une tâche pour le
responsable du projet : *Matériel dépassé*, avec le groupe d'articles, le numéro et le nom du projet. La tâche indique combien
a été consommé et acheté par rapport au montant budgété. Elle figure dans [Tâches](../crm/tasks.md) et dans le journal du
projet. Cette tâche n'est créée qu'une fois par groupe d'articles et par projet, et uniquement pour un projet en cours. La
ligne **Sans article** ne donne pas de tâche : elle reprend chaque ligne d'achat dont le code ne correspond à aucun article,
même si elle relève en fait d'un groupe budgété. Ce que la tournée a fait figure dans
[Suivi](../administration/lead-follow-up.md#le-journal-des-tournees), tournée **Matériel dépassé par groupe d'articles**.

#### Le bloc Achats pour ce projet

Si une partie d'une facture d'achat est attribuée au projet, le bloc **Achats pour ce projet** figure sous le post-calcul :
pour chaque partie la date, le fournisseur, le numéro de facture, la description et le montant hors TVA, avec le total. Une
note de crédit y figure avec un montant négatif.

Cliquez sur le numéro de facture pour ouvrir le document du fournisseur dans une fenêtre, même si seule une partie de
cette facture concerne ce projet.

Si une ligne attribuée porte le même article qu'un bon de travail de ce projet, il est indiqué : *Cet article figure aussi sur
un bon de travail de ce projet : n'est-il pas compté deux fois ?* C'est un avertissement, pas une erreur : dix tubes livrés
directement sur le chantier et deux du magasin peuvent être justes tous les deux.

#### Le bloc Devis et factures

Ici figurent les devis et les factures de ce projet, avec numéro, date, statut et montant. Une note de
crédit porte sa propre étiquette. Cliquez sur un numéro pour ouvrir le document.

Si un devis provient d'un [relevé de mesures](../crm/opmeting.fr.md), celui-ci y figure aussi, avec les mesures prises. Le bloc s'appelle alors
**Relevés, devis et factures**.

### Onglet Transmission

Cet onglet consigne le moment où les ventes ont transmis le dossier à la direction de projet. C'est le
début de l'exécution, tout comme l'onglet Réception ci-dessous en consigne la fin.

**Transmis le** est la date à laquelle la direction de projet a repris le dossier. À partir de cette date,
c'est elle qui en est responsable. Si le champ reste vide, le dossier est considéré comme non transmis.

**Transmis à** est la personne qui reprend le dossier. C'est le **Responsable** du projet : il s'agit du
même champ que dans l'onglet Général. Si vous choisissez quelqu'un ici, cette personne y figure aussi.

Si un nom a été tapé ici auparavant, vous le voyez sous le champ comme **Saisi
auparavant**. Ce texte n'est pas perdu, mais vous ne pouvez plus le modifier. Choisissez la personne dans la
liste pour compléter le champ.

Dans **Accords ou motif**, vous notez ce qui a été convenu lors de la transmission. Si le dossier est
retourné aux ventes parce qu'il manquait quelque chose, indiquez-en ici la raison. Ainsi, ce qui n'allait
pas figure auprès du dossier lui-même.

!!! warning
    **Si vous tapez vous-même un motif dans le champ, il remplace ce qui s'y trouvait.** Le champ ne porte
    qu'un seul texte. Si vous souhaitez conserver un suivi, ajoutez le motif précédent au lieu de le remplacer.
    Le bouton [Renvoyer à la vente](#renvoyer-a-la-vente) le fait de lui-même.

#### Accords importants avec le client

Avec la fonction **Accords importants avec le client** activée, cet onglet porte le champ **Accords importants avec le client** : ce
que le client a demandé expressément et ce qui ne peut pas mal tourner sur le chantier, par exemple *le chien reste à l'intérieur* ou
*ne pas commencer avant 8 heures*. S'il est rempli, il apparaît comme une barre bien visible en haut du projet, de l'ordre de travail et du
bon de travail, pour que chacun le voie tout de suite.

#### Renvoyer à la vente

Avec la fonction **Renvoyer une transmission** activée, un projet transmis porte le bouton **Renvoyer à la vente**. Utilisez-le
lorsqu'il manque quelque chose pour démarrer le travail.

1. Enregistrez d'abord vos modifications : avec des modifications non enregistrées, le bouton refuse.
2. Cliquez sur **Renvoyer à la vente** et indiquez le **Motif**. Il est obligatoire.
3. Confirmez. La date à **Transmis le** disparaît, le motif figure avec la date du jour en haut de **Accords ou motif**, et le vendeur
   du projet reçoit une tâche **Transmission renvoyée**.

Avec ce bouton, le texte précédent n'est pas perdu : il reste sous le nouveau motif, de sorte que le champ se lit comme un historique
de haut en bas. Si le projet n'a pas de vendeur, la tâche figure sans attribution dans la [liste des tâches](../crm/tasks.md).

#### Ce qui doit être prêt

Sur un nouveau projet qui n'est pas encore enregistré, vous lisez ici *Enregistrez d'abord le projet.* Nimble
vérifie ensuite ce qui manque.

S'il manque le **client** ou l'**adresse de chantier** (rue et commune), un message apparaît en haut. Sans
ces deux éléments, le chef de projet ne peut rien planifier : il n'y a ni donneur d'ordre, ni lieu où se
rendre.

Les champs restent toutefois modifiables. C'est voulu : un dossier que vous avez transmis auparavant peut
ainsi recevoir sa date sans que vous deviez inventer une adresse.

!!! info
    Le code postal et le pays n'entrent pas en compte pour ce message. Dans les dossiers existants, ces
    champs sont souvent vides alors que l'adresse reste utilisable.

### Onglet Préparation

Ici figure ce qui doit être prêt avant le début du chantier. Un nouveau projet reçoit la **liste standard** de
votre entreprise, que vous gérez dans [Préparation du chantier](../administration/site-preparation.md) ; pour un projet existant, ajoutez-la avec **Ajouter la liste standard**.

- Cochez un point dès qu'il est en ordre. Nimble note la date.
- Choisissez pour chaque point un **Responsable** : la personne qui s'en charge. Vous choisissez parmi les utilisateurs
  de votre entreprise, comme pour le responsable du projet. Cette personne voit aussi le point dans ses
  [tâches](../crm/tasks.fr.md).
- Indiquez sous **Pour le** quand il doit être prêt. C'est possible sur chaque point, aussi après coup : les points
  de la liste standard arrivent sans date. La croix dans le champ efface la date.
- Avec **Ajouter un point**, vous ajoutez un point propre, obligatoire ou non. Le ✕ rouge supprime un point
  qui ne concerne pas ce projet.

En haut figure l'avancement, par exemple *3 sur 7 points obligatoires cochés*. Le projet est **prêt à
démarrer** lorsque tous les points obligatoires sont cochés. Un projet sans aucun point n'est pas prêt : rien
n'a encore été préparé.

Les points ouverts de tous les projets figurent ensemble dans [Points ouverts](open-points.md).

#### Des points pour une phase ultérieure

Tout ne doit pas être prêt avant le début. Une attestation de contrôle n'est nécessaire qu'avant la réception. Avec la fonction **Check-list
par phase du projet** activée, vous choisissez pour chaque point, sous **Requis avant la phase**, le statut de production avant lequel il doit
être prêt. Si vous le laissez vide, **Début du chantier** s'affiche : le point doit être prêt avant le début du chantier.

- Un point pour une phase postérieure au début n'empêche pas le projet d'être **prêt à démarrer**. Pour cela, Nimble doit savoir quel statut
  marque le début. Vous le choisissez dans [Suivi](../administration/lead-follow-up.md#pret-avant-de-demarrer). Sans ce choix, chaque point compte.
- Si le projet passe à cette phase, ou à une phase ultérieure, alors qu'un point obligatoire est encore ouvert, la fenêtre **Check-list
  incomplète** s'ouvre. Elle cite les points. Avec **Annuler**, le projet reste où il était. Avec **Continuer quand même**, vous indiquez un
  **Motif**, ajouté en note au projet.
- Si vous ramenez un projet à une phase antérieure, Nimble ne demande rien.

Si [La phase du projet suit](../administration/lead-follow-up.md#la-phase-du-projet-suit) déplace le projet automatiquement, personne ne reçoit
de question. La note de ce changement cite alors les points qui étaient encore ouverts.

#### Démarrer quand même

Avec la fonction **Prêt avant de démarrer** activée, Nimble demande un motif lorsque le chantier démarre alors que le projet
n'est pas prêt. Cela se produit à deux moments :

- vous passez un [ordre de travail](work-orders.md) du projet sur **En cours** ;
- vous amenez le projet au **statut de production du démarrage**, sur la fiche ou en glissant la carte sur le
  [tableau](#le-tableau). Vous choisissez ce statut dans [Suivi](../administration/lead-follow-up.md#pret-avant-de-demarrer).

La fenêtre **Projet pas prêt à démarrer** cite les points obligatoires encore ouverts, ou signale que le projet n'a pas de
préparation. Vous avez alors deux choix :

- **Annuler** : rien n'est enregistré. Vous terminez d'abord la préparation.
- **Démarrer quand même** : sous **Motif**, vous indiquez pourquoi le chantier démarre quand même, par exemple *réparation
  urgente, permis à suivre*. Sans motif, ce n'est pas possible. Nimble enregistre la modification, et le motif est ajouté en
  note au projet, sous **Journal** › **Notes**, avec les points qui étaient encore ouverts.

Rien n'est bloqué : le planning, l'application et les bons de travail fonctionnent comme toujours. Si
[La phase du projet suit](../administration/lead-follow-up.md#la-phase-du-projet-suit) amène le projet automatiquement au
démarrage, personne ne reçoit de question, mais la note de ce changement indique que le projet n'était pas prêt.

### Onglet Planning

Ici figurent les blocs de ce projet, les mêmes que sur le [tableau de planning](planning.md). Chaque ligne indique
le **Jour**, jusqu'à quand le bloc dure (**Jusqu'au**, en jours ouvrables : le week-end et les jours fériés ne
comptent pas), la **Durée**, l'**Équipe**, la **Description** et l'**Ordre de travail**. Cliquez sur une date pour
ouvrir cette semaine dans le planning. Tout en haut figure le bloc [Jalons](#jalons).

![L'onglet Planning d'un projet : en haut Heures par type de travail, avec par type de travail les heures des devis, les corrections, le prévu, le planifié, le reste et le presté ; en dessous les jalons, la période planifiée et le nombre de jours d'équipe, et la liste avec un bloc avec jour, équipe et ordre de travail, et un bloc préparé sans jour.](../images/project-planning-fr.png)

- Avec **Ajouter un bloc**, vous préparez un bloc pour ce projet. Laissez le **Jour** vide si vous ne savez pas
  encore quand : le bloc figure alors dans **À planifier** sur le tableau de planning, avec sa durée, jusqu'à ce
  que vous le placiez sur un jour.
- Double-cliquez sur une ligne pour ajuster ou supprimer le bloc, dans la même fenêtre que sur le tableau de
  planning. Le projet y est fixé.
- Avec **Chronologie** en haut à droite des blocs, vous voyez les mêmes blocs comme des barres sur les semaines : une ligne par
  équipe, avec en haut une ligne **Jalons**. Cliquez sur une barre pour ouvrir le bloc. **Liste** vous ramène ; Nimble retient votre
  choix.

![L'onglet Planning de P2026-001 en chronologie : en haut les trois jalons Gros œuvre terminé, Contrôle et Réception, en dessous la période planifiée avec Jours d'équipe 3 et la chronologie avec une ligne Jalons avec trois losanges et une ligne Équipe sanitaire avec trois blocs.](../images/project-planning-tijdlijn-fr.png)

Au-dessus des blocs figurent la période planifiée du projet, le total de jours d'équipe et le nombre de blocs encore
préparés. La **Date de début** et la **Date de fin** de l'onglet Général ne s'y adaptent pas automatiquement :
vous les remplissez vous-même.

Vous ne voyez cet onglet que si vous pouvez consulter le planning ; ajouter ou modifier des blocs demande le droit
de modifier le planning.

#### Heures par type de travail

Ce bloc n'apparaît que si la fonction **Types de travail** est activée sur la page
[Fonctions](../administration/features.md). Il figure tout en haut de l'onglet, au-dessus des jalons, et met côte à côte,
par type de travail, les heures du projet.

| Colonne | Ce qu'elle indique |
|---|---|
| **Type de travail** | Le type de travail, avec sa couleur |
| **Dans les devis** | Les heures des devis acceptés de ce projet. Un service avec un type de travail compte pour sa quantité multipliée par les **Heures par unité** du [service](../inventory/articles.md#type-de-travail-et-heures-par-unite) ; un article de devis compte les services de sa composition. Une option ne compte que si elle a été choisie |
| **Corrections** | Ce qui a été ajouté ou retiré à la main |
| **Prévu** | Les heures des devis plus les corrections |
| **Planifié** | Les heures des blocs de planning de ce type de travail, y compris les blocs préparés. En dessous figure la part préparée, par exemple *dont 8 h préparé(es)* |
| **Reste** | Prévu moins planifié. En rouge s'il y a plus de planifié que de prévu |
| **Presté** | Les heures de travail des bons de travail de ce projet pour ce type de travail |
| **Signal** | Si le type de travail reste dans le budget, voir ci-dessous. Sans budget, aucun signal |

Le signal :

- **Dans le budget** (vert) : ce qui est presté, plus ce qui est encore planifié à partir d'aujourd'hui, reste dans le
  budget.
- **Menace** (orange) : ce qui est presté reste dans le budget, mais en y ajoutant ce qui est encore planifié, il le
  dépasse.
- **Dépassé** (rouge) : plus d'heures ont été prestées que prévu.

Sous le tableau figurent, le cas échéant, les heures des bons de travail sans type de travail, et les services des devis
sans type de travail : ceux-ci ne comptent pas. S'il n'y a pas encore de budget, vous lisez *Pas encore d'heures prévues :
aucun devis accepté avec des services liés à un type de travail, et aucune correction.*

- **Planifier** figure à côté de chaque type de travail qui a des heures restantes. Le bouton ouvre la fenêtre du
  [tableau de planning](planning.md) avec le type de travail et les heures restantes déjà remplis ; dès que vous
  choisissez une équipe, Nimble propose une durée. Il faut pour cela le droit de modifier le planning.
- **Correction** ajoute des heures au budget ou en retire, par exemple pour un travail supplémentaire convenu après la
  visite. Indiquez le **Type de travail**, les **Heures** (plus de 0 ajoute des heures, moins de 0 en retire) et une
  **Explication** ; les trois sont obligatoires. Il faut pour cela le droit de modifier les projets.

Les corrections figurent sous le tableau, sous **Corrections**, avec la date, leur auteur, le type de travail, les heures
et l'explication. Avec **Supprimer**, une correction va dans la [corbeille](../administration/recycle-bin.md).

**La tâche Heures dépassées.** Si un type de travail passe à **Dépassé**, la tournée du matin crée une tâche pour le
responsable du projet : *Heures dépassées*, avec le type de travail, le numéro et le nom du projet. La tâche indique combien
d'heures ont été prestées par rapport aux heures budgétées, et demande de vérifier le budget ou la suite du chantier. Elle
figure dans [Tâches](../crm/tasks.md) et dans le journal du projet. Cette tâche n'est créée qu'une fois par type de travail
et par projet. Ce que la tournée a fait figure dans [Suivi](../administration/lead-follow-up.md#le-journal-des-tournees),
tournée **Heures dépassées par type de travail**.

#### Jalons

Un jalon est un moment qui compte dans le projet : un contrôle, la réception, une pose. Les jalons figurent en haut de
l'onglet **Planning**, au-dessus des blocs de planning.

![Le bloc Jalons en haut de l'onglet Planning du projet P2026-001 : Gros œuvre terminé avec le badge vert Atteint le et la date, Contrôle avec le badge rouge En retard et la remarque « Le contrôleur appelle la veille », et Réception encore ouvert, chacun avec le bouton Modifier, et en dessous Ajouter un jalon.](../images/project-mijlpalen-fr.png)

Pour chaque jalon figurent la date, le nom et la remarque. Un badge indique où il en est :

- **Atteint le** avec la date, en vert : le jalon est atteint.
- **En retard**, en rouge : la date est passée et le jalon n'est pas encore atteint.

Cliquez sur **Ajouter un jalon** pour un nouveau jalon, ou sur **Modifier** à côté d'un jalon. Si vous ne pouvez pas
modifier le planning, le bouton s'appelle **Consulter** : vous lisez le jalon sans pouvoir le changer.

| Champ | Explication |
|---|---|
| **Nom** | Obligatoire, par exemple *Contrôle* ou *Réception* |
| **Date** | Obligatoire. Quand le jalon est prévu |
| **Atteint le** | Le jour où le jalon a été atteint. Vide tant que ce n'est pas le cas |
| **Remarque** | Une remarque pour votre propre équipe |

Sous les champs figure ce que le client en voit : si le planning est affiché dans le portail client, il voit le nom et la
date, jamais la remarque. Voir [Portail pour vos clients](../crm/portaal-voor-klanten.md#un-projet).

**Enregistrer** dans la fenêtre enregistre le jalon immédiatement. **Supprimer** le place après confirmation dans la
**Corbeille**, où vous pouvez le restaurer. Qui peut modifier le planning peut aussi modifier les jalons.

Un jalon figure aussi sur le [tableau de planning](planning.md#le-tableau), dans l'en-tête de son jour, et le
[tableau des projets](#le-tableau) affiche pour chaque projet le prochain jalon non atteint.

### Onglet Entretien

Vous y enregistrez un contrat d'entretien : le **contrat** avec sa durée et son prix, les **installations** du projet et les
**visites d'entretien** qui reviennent. Nimble prépare chaque visite à temps sous la forme d'un ordre de travail. Tout cela est
expliqué dans [Entretien](maintenance.md#longlet-entretien-du-projet).

### Onglet Matériel

Vous trouvez ici le matériel de ce projet, en deux listes qui occupent chacune la moitié de l'onglet et défilent
chacune séparément.

Si le projet a des [ordres de fabrication](production-orders.md), une ligne **Production propre :** figure au-dessus,
avec le nombre d'ordres et combien sont terminés, par exemple *2 ordres, terminés : 1*, et le numéro de chaque ordre.
Cliquez sur un numéro pour ouvrir l'ordre. Les ordres annulés ne comptent pas.

Avec la fonction **Retour de chantier** activée, une ligne **Retour de chantier :** indique aussi combien de retours sont
enregistrés sur ce projet. Voir [Retour de chantier](#retour-de-chantier).

![L'onglet Matériel de P2026-001 : en haut la Liste de matériel avec titres, lignes et leur statut, en bas les Articles du projet avec leur fournisseur.](../images/project-materiaal-fr.png)

#### Liste de matériel

Une ligne est ce qui est nécessaire : une description, une quantité et une unité, avec éventuellement une
description détaillée en dessous. Avec **Ajouter un titre**, vous insérez un titre, par exemple *Démolition*.

Chaque ligne a un **statut** : l'endroit où se trouve le matériel à ce moment.

| Statut | Signification |
|---|---|
| **À commander** | Rien n'a encore été commandé |
| **En commande** | Commandé, pas encore reçu |
| **En magasin** | Reçu, prêt au magasin |
| **Sur chantier** | Livré sur le chantier |

- **Nouvelle ligne** ajoute une ligne ; double-cliquez sur une ligne pour la modifier ou la supprimer.
- Cochez des lignes pour modifier leur statut en une fois : choisissez le statut et cliquez sur **Définir le
  statut**.
- Faites glisser une ligne par la poignée à gauche pour modifier l'ordre.
- **Reprendre du devis** reprend le matériel des devis acceptés de ce projet — voir
  [Reprendre du devis](#reprendre-du-devis).
- **Demande de prix** demande des prix à plusieurs fournisseurs ou sous-traitants, à partir d'un devis accepté de ce projet
  ou avec vos propres postes. Voir [Demandes de prix](../purchasing/price-requests.md#depuis-un-projet). Vous voyez le bouton
  quand la fonction **Demandes de prix** est activée et que vous pouvez modifier le projet et les achats.

#### Articles du projet

En bas figurent les articles de votre catalogue nécessaires pour ce projet. Cliquez sur **Ajouter un article**,
recherchez l'article par code ou description et choisissez-le. Indiquez ensuite la quantité, le
**Fournisseur**, et s'il est **Commandé** et s'il s'agit d'un **Article en stock**.

Si une partie d'un article du projet figure sur une [commande](../purchasing/purchase-orders.md) pour ce projet, on lit par exemple
*3 sur 5 commandés* ; le reste figure sur [À commander](../purchasing/to-order.md). Si tout est commandé, l'article reçoit la
coche **Commandé** à l'enregistrement de la commande.

Cette liste contient du matériel, et les services que vous commandez — un conteneur, un sous-traitant. Un
[article de devis](../inventory/articles.md#le-type-dun-article) n'y figure pas : la fenêtre de recherche ne le
propose pas, et [Reprendre du devis](#reprendre-du-devis) place à sa place les composants de sa composition. Un
article de devis qui y figure depuis avant reste en place et peut encore être modifié.

La colonne **Origine** indique d'où vient une ligne : **Devis** pour une ligne placée par *Reprendre du devis*,
vide pour une ligne ajoutée à la main.

Avec **Créer un bon de livraison** au-dessus des articles du projet, vous créez un
[bon de livraison](../inventory/delivery-notes.md#un-bon-de-livraison-depuis-un-projet) avec le client, le projet et les
articles du projet déjà remplis. Vous adaptez les quantités sur le bon de livraison. Vous voyez le bouton s'il y a des
articles du projet et que vous pouvez modifier le stock.

#### Retour de chantier

Cette partie ne s'applique que si la fonction **Retour de chantier** est activée sur la page [Fonctions](../administration/features.md).

Du matériel revient inutilisé du chantier ? Vous le remettez ici en stock. La consommation du projet diminue d'autant : le
**Coût matériel** du [post-calcul](#le-bloc-post-calcul), le [post-calcul par groupe d'articles](#post-calcul-par-groupe-darticles)
et le tableau de bord ne comptent que ce qui est vraiment resté sur le chantier.

1. Cliquez en haut de l'onglet sur **Retour de chantier**. Une fenêtre s'ouvre avec les retours de ce projet.
2. Sous **Nouveau retour**, cherchez l'article par code ou description et cliquez dessus. Vous voyez combien ce projet en a consommé,
   sur les bons de travail et par les bons de livraison livrés, et combien est déjà revenu.
3. Indiquez la **Quantité** et éventuellement la **Date** (aujourd'hui par défaut) et un **Motif**, par exemple *commandé en trop*.
4. Si la fonction [Emplacements de stock](../inventory/stock-locations.md) est activée, choisissez sous **Retour dans** où le
   matériel arrive. Vide, c'est l'entrepôt principal. Sans cette fonction, il va toujours à l'entrepôt.
5. Cliquez sur **Remettre en stock**.

Nimble ajoute la quantité comme **Correction** sur l'onglet **Stock** de l'article, avec la note *Retour de chantier*, le numéro
du projet et le motif.

S'il revient plus que ce que ce projet a consommé, vous recevez un avertissement. Vous pouvez quand même enregistrer : le
matériel a pu arriver sur le chantier sans bon de travail ni bon de livraison.

!!! info "Corriger une erreur"
    Un retour ne se modifie pas. Cliquez sur la **croix** dans la liste et confirmez : Nimble sort à nouveau le matériel du
    même endroit, et il compte de nouveau comme consommation du projet. Enregistrez ensuite le bon retour.

Enregistrer et supprimer un retour est permis à qui peut modifier le projet. Si vous désactivez la fonction, la ligne et la
fenêtre disparaissent ; les retours enregistrés restent en stock et continuent de réduire la consommation du projet.

Les collaborateurs d'une équipe sur le projet enregistrent aussi eux-mêmes un retour dans l'app, vers leur camionnette ou
un dépôt : voir [Retour de matériel](../app/project.md#retour-de-materiel). Un tel retour figure ici dans la même liste.

#### Reprendre du devis

Avec **Reprendre du devis** en haut de la liste de matériel, Nimble reprend le matériel des devis acceptés de ce
projet. Un **aperçu** s'ouvre d'abord : rien n'est modifié tant que vous ne cliquez pas sur **Reprendre**.

![L'aperçu de Reprendre du devis sur P2026-001, d'après OFF-2026-0001 : sous Vers les articles du projet, sept articles sanitaires avec Nécessaire, Commandé, Ouvert actuellement et Devient, et pour SAN-1001, SAN-1010 et SAN-1011 la phrase indiquant que quelque chose a par ailleurs été ajouté à la main ; sous Non repris, trois services avec leur quantité ; en bas, les boutons Reprendre et Annuler.](../images/project-overnemen-uit-offerte-fr.png)

Ce que donne une ligne du devis :

| Sur le devis | Ce que cela devient |
|---|---|
| Du **matériel** | Cet article, dans les articles du projet |
| Un **article de devis avec une composition** | Les composants de sa [composition](../inventory/articles.md#la-composition-dun-article-de-devis), dans les articles du projet : la quantité du devis multipliée par ce qu'il faut par unité, perte comprise |
| Un **service** — comme ligne ou comme composant | Rien. Il figure dans l'aperçu sous **Non repris** |
| Un **article de devis sans composition**, ou une ligne sans article | Une ligne de texte sur la liste de matériel |
| Une option ou une ligne vide | Rien |

Tout est **additionné par article**, sur tous les devis acceptés du projet. Un titre du devis n'est repris que si
une ligne de texte se trouve en dessous.

Dans l'aperçu figure par article :

| Colonne | Ce que c'est |
|---|---|
| **Nécessaire** | Ce que demandent ensemble les devis acceptés. Sous le nom figure de quelles lignes de devis cela vient |
| **Commandé** | Ce qui a déjà été commandé des lignes issues du devis |
| **Ouvert actuellement** | Ce qui figure aujourd'hui, avant la reprise, comme encore à commander sur la liste |
| **Devient** | Ce qui restera à commander après la reprise |

Un article pour lequel rien ne change est grisé ; ce que la reprise modifie ressort.

Voici comment Nimble traite ce qui figure déjà sur la liste :

- **Ce qui est commandé reste en place.** Si les devis demandent plus par la suite, par exemple à cause de
  travaux supplémentaires, la différence s'ajoute comme une nouvelle ligne encore à commander. S'ils demandent
  moins, seul ce qui n'était pas encore commandé disparaît ; l'aperçu indique combien a été commandé en trop.
- **Une ligne issue du devis qui n'est pas encore commandée suit le devis.** Si vous avez modifié à la main la
  quantité d'une telle ligne, une reprise suivante la remet sur ce que demandent les devis — l'aperçu le montre à
  l'avance. Un nom ou un fournisseur que vous avez modifié reste.
- **Ce que vous avez ajouté à la main reste en place et n'est pas compté**, même pour le même article. L'aperçu
  le signale (*Par ailleurs, ajouté à la main sur la liste : 2*), pour que vous ne commandiez pas deux fois sans
  le voir.
- **Une nouvelle ligne reçoit le fournisseur préféré** de l'article.

Vous pouvez refaire **Reprendre du devis** sans crainte, par exemple après l'ajout d'un devis : ce qui est déjà
correct reste tel quel, et une ligne de texte qui y figure déjà n'est pas ajoutée une seconde fois.

!!! info "Les services se commandent à la main"
    Nimble ne distingue pas une heure de travail d'un conteneur ou d'un sous-traitant : ce sont tous des
    services, et ils ne figurent pas sur la liste. Si vous commandez un service, ajoutez-le aux articles du
    projet avec **Ajouter un article**.

#### Réserver du matériel

Cette partie ne vaut que si la fonction **Réservation de stock** est activée sur la page
[Fonctions](../administration/features.md). Une réservation met du matériel du magasin de côté pour ce projet. Réservé
signifie ce que le projet doit encore prendre au magasin : ce que les bons de travail et les bons de livraison livrés de
ce projet consomment s'en déduit automatiquement. Un projet **Terminé** ne garde plus rien de côté ; un projet
**En attente** garde sa réservation.

Réserver, scinder et lever une réservation est permis à qui peut modifier le projet.

**Réserver une ligne.** Double-cliquez un article du projet de type matériel. Cochez **Article en stock**, puis
**Réserver** : seul un article en stock peut être réservé. Sous la case figure **Libre au magasin** : ce qui est libre
après toutes les réservations enregistrées. Cliquez sur **Enregistrer**.

**Pas assez de stock libre.** Si le stock libre est inférieur à ce que demande la ligne, Nimble demande à
l'enregistrement **Pas assez de stock libre au magasin**, par exemple *Le stock libre ne suffit pas. Réserver 4 et ajouter
2 comme nouvelle ligne à commander ?* Avec **Scinder**, la partie libre est réservée et le reste passe sur une nouvelle ligne
à commander. Si rien n'est libre, Nimble demande si toute la ligne doit être commandée, sans réservation, avec le bouton
**À commander**. Avec **Annuler**, rien n'est enregistré.

**Réserver ce qui est libre.** Avec ce bouton au-dessus des articles du projet, vous réservez en une fois pour toutes les
lignes de matériel qui ne sont ni commandées ni réservées. Un aperçu s'ouvre d'abord, avec par article la **Quantité**, ce
qui est **Libre**, ce qui est réservé (**Réserver**) et ce qui reste **À commander**. Une ligne pour laquelle rien n'est
libre apparaît en grisé avec *rien de libre* et ne change pas. Rien n'est enregistré avant **Confirmer**. Si rien n'est
libre pour aucune ligne, aucun aperçu ne s'ouvre et un message indique *Rien n'est libre pour les lignes de matériel
ouvertes.* Après [Reprendre du devis](#reprendre-du-devis), le même aperçu s'ouvre automatiquement si quelque chose est
libre.

**Lever une réservation.** Vous levez la réservation d'une ligne en décochant **Réserver** dans la fenêtre de la ligne.
Avec **Lever les réservations** au-dessus des articles du projet, vous levez après confirmation toutes les réservations de
ce projet. Les lignes restent des articles en stock ; ce qui était mis de côté redevient libre pour d'autres projets.

**Ce que vous voyez dans la liste.** Une ligne réservée porte dans la colonne **Commandé** la mention **Réservé**, à côté
de **Article en stock**. La colonne **Réservé** indique ce qui reste de côté pour cette ligne par rapport à ce qui a été
réservé, par exemple *4 sur 6* : 2 ont déjà été consommés. Si une
[commande pour ce projet a amené du matériel à l'entrepôt](../purchasing/purchase-orders.md#pour-un-projet-a-lentrepot),
la ligne commandée de cet article affiche par exemple *2 en entrepôt* : ils sont mis de côté pour ce projet.

Si un bon de travail ou un bon de livraison d'un autre projet prend ce qui est mis de côté ici, il reçoit un
avertissement. Voir [Bons de travail](work-sheets.md#materiel-reserve-pour-un-autre-projet) et
[Bons de livraison](../inventory/delivery-notes.md#du-materiel-reserve-pour-un-autre-projet). L'onglet **Stock** d'un
[article](../inventory/articles.md#reserve-et-libre) montre quels projets le réservent.

### Onglet Réception

Sur cet onglet, vous enregistrez la date de réception du chantier et ce qui doit encore être fait.

![L'onglet Réception du projet P2026-004 : en haut la date de réception, en dessous quatre compteurs et la liste des points de réception, dont deux affichent une date dépassée en rouge.](../images/project-oplevering-fr.png)

**Réceptionné le** est la date à laquelle vous avez remis le chantier. Le délai de garantie court à
partir de cette date. Si le champ reste vide, le chantier est considéré comme non réceptionné.

**Réceptionné par** indique qui a fait la réception, ou au nom de qui. Dans **Ce qui a été convenu**,
vous notez les remarques du client et les accords sur les points restants.

#### Points de réception

Un point de réception est une tâche à effectuer avant que le chantier soit entièrement terminé. Au-dessus
de la liste figurent quatre compteurs :

| Compteur | Ce qu'il compte |
|---|---|
| **Encore ouverts** | Les points qui ne sont pas encore cochés |
| **En retard** | Les points dont la date sous **Pour le** est dépassée |
| **Sans responsable** | Les points qui ne sont assignés à personne |
| **Sans date** | Les points sans date sous **Pour le** |

!!! warning "Un point sans responsable ni date reste en plan"
    Les deux derniers compteurs ont leur raison d'être. Un point dont personne ne sait qui s'en charge ni
    pour quand, n'est en pratique jamais traité. Indiquez donc toujours un nom et une date.

Sous la liste, vous ajoutez un point : remplissez **Quoi**, choisissez un **Responsable**, mettez une date
sous **Pour le** et cliquez sur **Ajouter un point**. Comme responsable, vous choisissez parmi les
collaborateurs actifs. **Constaté le** indique la date du jour ; si vous avez constaté le point un autre jour
sur le chantier, indiquez cette date.

Dans la liste, vous marquez un point comme fait avec **Cocher** ; la colonne **Terminé** affiche alors la
date. Un point ouvert a encore deux boutons :

- **Suivre comme tâche** crée une tâche pour le responsable du projet, avec la date sous **Pour le** comme
  échéance. Vous la retrouvez dans les **Tâches** du journal du projet.
- **Créer une demande d'intervention** crée une [demande d'intervention](service-requests.md) pour le client du
  projet, à l'adresse du chantier. Le projet doit pour cela avoir un client. Ensuite, le numéro de la demande remplace le
  bouton : cliquez dessus pour l'ouvrir. Il y a ainsi une seule demande par point.

Le crayon permet de modifier un point : ce qu'il faut faire, le responsable, **Constaté le** et
**Pour le**. La croix supprime un point. Les points cochés figurent en bas, en gris.

Dans la colonne **Photos**, un point qui a des photos affiche l'icône d'appareil photo avec leur nombre. Un clic
montre les photos de ce point. Qui peut modifier le projet peut aussi en ajouter ou en supprimer ; l'icône figure alors
à chaque point. L'équipe prend ces photos le plus souvent dans l'app, au point même (voir [Le projet dans
l'app](../app/project.md)). Elles figurent uniquement au point, pas parmi les documents du projet.

Une date dépassée s'affiche en rouge. Sur l'image ci-dessus, c'est le cas pour deux points.

Les points ouverts de tous les projets figurent ensemble dans [Points ouverts](open-points.md).

**Imprimer pour l'équipe.** Si une équipe ne travaille pas (encore) avec l'app, cliquez en haut à droite de la liste sur
**Imprimer pour l'équipe**. Vous choisissez d'abord les points qui figurent sur la feuille : tous les points ouverts sont
cochés, et vous décochez ce que l'équipe ne peut pas encore terminer (par exemple parce qu'il attend des tiers). Cliquez
ensuite sur **Aperçu avant impression**. Vous obtenez une feuille de chantier avec les points choisis, dans le même ordre
qu'ici : pour chaque point ce qu'il faut faire, qui s'en charge, quand il a été constaté, pour quand, les photos (jusqu'à
quatre par point) et une case **Résolu** avec de la place pour une remarque. En haut figure la date d'impression, pour
distinguer deux feuilles du même projet. Aucun montant n'y figure : vous pouvez donc la remettre sans souci. Les points
cochés n'y figurent pas.

#### Procès-verbal de réception

Le procès-verbal de réception est la réception sur papier : la date de réception, les points de réception ouverts, ce qui
a été convenu et la signature du client. Aucun montant n'y figure. Il suit la langue du client.

- **Aperçu** affiche le document. De là, vous pouvez l'imprimer, l'enregistrer en PDF ou l'envoyer au client avec
  **Envoyer par courriel**. La fenêtre d'envoi reprend l'adresse du client et le modèle
  **Procès-verbal de réception (au client)** (voir [Modèles de mail](../settings/mail-templates.md)).
- **Faire signer** ouvre un cadre de signature. Remplissez le **Nom du signataire** et faites signer le client au doigt,
  au stylet ou à la souris. Après **Enregistrer**, *Signé par … le …* figure au-dessus des boutons, et la signature figure
  sur le document.
- **Retirer la signature** vide à nouveau le cadre de signature sur le document, par exemple lorsque quelque chose a
  encore changé. L'image de la signature reste dans les pièces jointes.

**Faire signer** et **Retirer la signature** n'apparaissent que si vous pouvez modifier le projet.

#### Autorisation de facturation

Au bas de l'onglet, vous voyez si le projet peut être facturé. S'il n'est pas encore entièrement clôturé,
vous lisez pourquoi : le chantier n'est pas encore réceptionné, ou des points de réception sont encore
ouverts.

Ce bloc ne vous empêche **pas** de facturer : un état d'avancement précède justement la réception. Il figure
comme un conseil, en bleu, et n'est pas un verrou. Sur un nouveau projet qui n'est pas encore enregistré, vous
lisez *Enregistrez d'abord le projet.*

Pour autoriser malgré tout la facturation de façon explicite, cochez **Autoriser malgré tout la
facturation** et indiquez le motif sous **Pourquoi**. Ce motif figure dans l'historique du projet. Sans
motif, l'autorisation ne compte pas.

### Onglet Clôture

Avec la fonction **Clôturer financièrement des projets** activée, vous enregistrez ici le post-calcul et clôturez un projet
terminé. Vous voyez l'onglet si vous pouvez voir les chiffres des projets ; les boutons sont visibles pour qui peut modifier le
projet.

![L'onglet Clôture du projet P2026-004 : l'étiquette Clôturé avec la date et qui l'a clôturé, le motif sur la retenue de garantie, deux conditions avec une coche verte (réceptionné, post-calcul enregistré avec les coûts, les produits et la marge) et une avec une croix rouge (encore impayé, retenue de garantie comprise), et le bouton Rouvrir.](../images/project-afsluiten-fr.png)

#### Enregistrer le post-calcul

Le [bloc Post-calcul](#le-bloc-post-calcul) calcule toujours avec les prix d'aujourd'hui. Si un prix d'achat change, la marge
d'un chantier terminé depuis longtemps bouge. Avec **Enregistrer le post-calcul**, Nimble conserve les chiffres actuels : le
coût de la main-d'œuvre, le coût du matériel, les achats, les dépenses, les produits, la marge et les heures. Ces chiffres ne
bougent plus ensuite.

- Dans la fenêtre, vous indiquez éventuellement une **Remarque**.
- Avec la fonction [Cause d'un écart de marge](../administration/margin-causes.md) activée, vous choisissez aussi la **Cause de l'écart**, comme
  *Plus d'heures que prévu*. Ce n'est pas obligatoire. L'aperçu se trouve dans les [Statistiques](../sales/statistics.md#causes).
- Si le post-calcul est incomplet, parce qu'un coût horaire, un prix d'achat ou un coût manque, la fenêtre le signale. Vous
  pouvez quand même enregistrer.
- Avec **Enregistrer à nouveau**, vous enregistrez les chiffres plus tard une nouvelle fois, tant que le projet n'est pas
  clôturé. L'état précédent reste conservé.

Sous la condition figure ce qui a été enregistré, par exemple *Coûts 1 955,51 €, produits 3 890,80 €, marge 49,7%*, et par qui.

#### Les conditions

L'onglet indique pour chaque condition si elle est remplie :

| Condition | Remplie lorsque |
|---|---|
| **Réceptionné** | La date sous **Réceptionné le** de l'onglet [Réception](#onglet-reception) est remplie |
| **Post-calcul enregistré** | Un post-calcul a été enregistré |
| **Entièrement facturé** | Le montant facturé atteint le montant convenu. Un projet sans montant convenu n'a pas cette condition |
| **Entièrement payé** | Tout ce qui a été facturé est aussi payé. Une retenue de garantie compte comme impayée |

#### Clôturer un projet

**Clôturer le projet** n'apparaît que pour un projet au statut **Terminé**. Clôturé n'est pas un nouveau statut : le projet
reste **Terminé**, avec l'étiquette **Clôturé**, la date et qui l'a clôturé.

- Si toutes les conditions sont remplies, un motif n'est pas nécessaire.
- Si une condition n'est pas remplie, vous pouvez quand même clôturer le projet, avec un **Motif**. Par exemple *La garantie
  de 5 % n'est libérée qu'après la réception définitive*. Le motif figure ensuite en haut de l'onglet.

Si quelque chose est encore comptabilisé après l'enregistrement, comme des heures, du matériel, un achat, une dépense ou une
facture, un cadre l'indique en haut, avec la différence de coûts et de produits. Sur un projet clôturé, ce cadre est rouge :
rouvrez le projet pour enregistrer à nouveau le post-calcul. Un prix d'achat modifié seul ne compte pas comme une écriture.

#### Rouvrir un projet

Avec **Rouvrir**, le projet n'est plus clôturé. Un motif est toujours nécessaire. Les post-calculs enregistrés restent
conservés. La clôture et la réouverture figurent dans l'**Historique** du projet.

#### Clôturer plusieurs projets ensemble

Dans la [liste](#la-liste), choisissez **À clôturer** dans la liste déroulante à côté du titre. Vous voyez alors les projets
terminés qui ne sont pas encore clôturés.

1. Cochez à droite les projets que vous voulez clôturer.
2. Cliquez sur **Clôturer** dans la barre d'outils.
3. Dans la fenêtre **Clôturer des projets**, indiquez un **Motif** et cliquez sur **Clôturer des projets**.

La fenêtre indique combien des projets choisis sont terminés et encore ouverts ; Nimble ignore les autres. Les conditions par
projet ne figurent pas dans cette fenêtre, c'est pourquoi un motif est toujours nécessaire ici.

!!! tip "Enregistrez d'abord"
    Enregistrez le post-calcul avant de clôturer. Nimble conserve ainsi la marge telle qu'elle était au moment où le chantier
    était terminé.

### Onglet Documents

Vous trouvez ici les pièces jointes de ce projet, classées en dossiers. Il se trouve sous **Journal**, à côté de
**Pièces jointes**.

![L'onglet Documents sous Journal de P2026-001 : à gauche les dossiers, avec Photos pendant choisi ; à droite les pièces jointes de ce dossier.](../images/project-documenten-fr.png)

À gauche figure l'arborescence. **Toutes les pièces jointes** montre tout, **Sans dossier** ce qui n'est encore
dans aucun dossier ; derrière chaque dossier figure le nombre de pièces jointes qu'il contient. Choisissez un
dossier : à droite, vous ne voyez plus que ses pièces jointes. Ce que vous chargez pendant qu'un dossier est
choisi va dans ce dossier.

- **Nouveau dossier** crée un dossier au niveau principal, **Sous-dossier** un dossier sous le dossier choisi.
  **Renommer** en modifie le nom. Ces boutons agissent sur le dossier choisi : si **Toutes les pièces jointes** ou
  **Sans dossier** est choisi, Nimble vous demande d'abord de choisir un dossier.
- **Supprimer** n'est possible que pour un dossier vide : sans sous-dossiers ni pièces jointes.
- Pour placer une pièce jointe dans un autre dossier, utilisez le menu en fin de ligne.
- Un nouveau projet reçoit les [dossiers standard](../administration/default-folders.fr.md) de votre entreprise.
  Sur un projet existant, **Insérer les dossiers standard** complète ce qui manque.
- Dans la colonne **Portail**, vous cochez les documents que le client voit dans le
  [portail pour vos clients](../crm/portaal-voor-klanten.fr.md#partager-des-documents). Une case agit immédiatement, sans
  **Enregistrer**. Un document qui arrive dans un dossier réglé sur *visible par défaut dans le portail* est déjà coché.

Les dossiers n'existent que sur la fiche de projet. Dans le journal à droite, sous **Pièces jointes**, les mêmes
pièces jointes figurent dans une seule liste, sans dossiers.

### Onglet États d'avancement

Pour un projet avec un devis accepté, vous facturez ici au fur et à mesure de l'exécution. L'onglet montre les
états de ce projet, du plus récent au plus ancien ; **Nouvel état d'avancement** crée le suivant. Comment
compléter un état, le faire approuver et le facturer : voir [États d'avancement](../sales/progress-reports.md).

### E-mails dans le journal

À droite, sous **E-mails**, figurent les e-mails de ce projet issus de l'archive : les devis et factures
envoyés, et les réponses. Un devis, un rappel ou un bon de travail signé que vous envoyez depuis Nimble
figure sous **E-mails** sur ce devis, cette facture ou ce bon de travail lui-même.
Cliquez sur un e-mail pour le lire. Pour les e-mails de l'ancien programme, il se peut que seuls l'expéditeur,
la date et l'objet aient été conservés ; la fenêtre le signale alors.

## Facturer en régie

Le travail qui ne figurait pas dans un devis se facture selon les heures prestées. Cliquez sur **Facturer en
régie**. La fenêtre affiche les heures des bons de travail de ce projet qui ne figurent encore sur aucune
facture : **une ligne par bon de travail et par article horaire**, avec la date et l'ordre de travail, par
exemple *24/09/2026 — WO-2026-0001 — Heure de travail installateur*, le nombre d'heures, le prix et le total.

- Le prix provient de l'**article horaire** du collaborateur (voir [Collaborateurs](staff.md)), sinon de
  l'article horaire standard des [données de l'entreprise](../settings/company-profile.md).
- Si quelqu'un n'a ni l'un ni l'autre, ou si l'article horaire n'a pas de prix de vente, la fenêtre indique qui
  ou quoi, et Nimble ne crée pas encore de facture. Complétez et réessayez.
- Le **déplacement** (les lignes d'heures marquées *Déplacement* sur le bon de travail) reçoit sa propre ligne
  au prix de l'**article pour le déplacement** des [données de l'entreprise](../settings/company-profile.md),
  jamais au prix de l'article horaire du travail. Si aucun article pour le déplacement n'est défini, le
  déplacement n'apparaît pas sur la facture et la fenêtre indique combien d'heures cela représente. Cela ne
  bloque pas la facture.
- Si le projet a un [contrat d'entretien](maintenance.md#le-contrat) avec un prix fixe, les heures des visites d'entretien sont
  comprises dans ce prix : la fenêtre ne les montre pas. Une réparation sur le même projet y figure bien.
- Si la fonction [Approbation des heures](timesheet.md#approuver-les-heures) est activée, seules les heures approuvées vont dans la
  proposition. Les autres figurent en haut dans un cadre jaune : *8 h attendent une approbation et ne figurent pas ci-dessous. Approuvez-les
  sur le relevé des heures.*, avec par bon de travail le jour, l'ordre de travail, le collaborateur et les heures, et le lien **Vers le
  relevé des heures**. Les heures d'avant **Approbation des heures à partir du** sur la
  [fiche entreprise](../settings/company-profile.md#approbation-des-heures) y vont sans approbation.
- Cochez les lignes à facturer et cliquez sur **Créer un brouillon de facture**. Vous arrivez sur un brouillon
  que vous pouvez encore vérifier ; la TVA suit le taux du devis accepté du projet.

- Les heures sur l'ordre de travail d'un [ordre de fabrication](production-orders.md) portent l'étiquette
  **Production propre** et ne sont pas cochées : la pièce a généralement déjà un prix sur le devis. Cochez-les si vous
  souhaitez quand même les facturer.

Les heures qui figurent sur une facture ne reviennent plus dans la fenêtre. Si vous supprimez la ligne ou le
brouillon, ces heures redeviennent ouvertes.

## Le dossier de projet

Le bouton **Dossier de projet** ouvre un aperçu avant impression du projet, que vous pouvez enregistrer en
PDF. Le dossier contient les données et l'adresse du chantier, la situation financière, le post-calcul et
les ordres de travail. Avec la fonction **Délai d'exécution** activée, le délai d'exécution y figure aussi.
Avec la fonction **Types de travail** activée, le [post-calcul par type de travail](#post-calcul-par-type-de-travail)
y figure aussi, avec les mêmes colonnes et messages que sur la fiche.

## Le dossier de chantier

Le bouton **Dossier de chantier** crée un seul PDF pour l'équipe sur le chantier. Vous choisissez d'abord ce qu'il
contient :

- **Ce qu'il faut exécuter selon le devis accepté (sans prix)** ;
- **Les commandes avec leur date de livraison** ;
- les **Pdf des dossiers** du projet : chaque dossier qui contient des PDF figure dans la liste, avec leur nombre. Cochez
  les dossiers à inclure.

Cliquez ensuite sur **Créer le dossier**. Vous obtenez un aperçu avant impression : d'abord une page de garde avec le
chantier, les ordres de travail et les points d'attention, ensuite les PDF choisis. Aucun montant n'y figure : toute
personne qui peut voir le projet peut donc créer un dossier de chantier.

## Voir aussi

- [Travailler avec une fiche](../fiches.md) — le fonctionnement des onglets et des boutons
- [Filtrer les listes](../lijsten-filteren.md) — rechercher, filtrer et choisir les colonnes
- [Relations](../relations.md) — les clients pour lesquels vous créez des projets
- [Ordres de travail](work-orders.md) — le travail sur un projet
- [Collaborateurs](staff.md) — le coût horaire utilisé par le post-calcul
