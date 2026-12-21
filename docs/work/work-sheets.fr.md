# Bons de travail

Un bon de travail correspond à **une journée de travail sur un ordre de travail** : qui était présent,
combien d'heures, ce qui a été consommé et comment la journée s'est terminée. Tout ce qui suit —
post-calcul, facturation des travaux supplémentaires, productivité — se base sur cette fiche.

## Ouvrir l'écran

Cliquez dans la barre latérale sur **Travail → Bons de travail**. Vous y accédez également par le bouton
**Ajouter un bon de travail** sur un ordre de travail ; le bon est alors immédiatement rattaché à cet
ordre.

S'il n'existe encore aucun ordre de travail, l'écran vous demande d'abord d'en créer un : un bon de travail
relève toujours d'un ordre de travail.

## La liste

![La liste Bons de travail avec les colonnes Date, Ordre de travail, Projet, Client, Collaborateurs, Heures, Fin de journée, Suppl. et Description ; à droite le tiroir Journal replié.](../images/werkbonnen-lijst-fr.png)

| Colonne | Ce que c'est |
|---|---|
| **Date** | La journée de travail |
| **Ordre de travail** | La mission dont relève cette journée |
| **Projet** | Le projet de cet ordre de travail, avec son numéro et son nom |
| **Client** | Le client du projet |
| **Collaborateurs** | Qui a noté des heures ce jour-là, par ordre alphabétique. S'il n'y a pas d'heures sur le bon de travail, le technicien qui l'a fait signer |
| **Heures** | Le total de tous les collaborateurs ce jour-là |
| **Fin de journée** | Dans les temps · Retard · Interrompu · Terminé |
| **Suppl.** | Affiche **oui** lorsque l'équipe a constaté des travaux supplémentaires |
| **Description** | Le rapport de journée en bref |

- **Nouveau bon de travail** ouvre une fiche vide.
- Les trois boutons à côté de Rechercher sont le filtre, le sélecteur de colonnes et **Exporter**.

À droite se trouve le tiroir **Journal**, pour le bon sur lequel se trouve votre curseur : tâches, notes,
pièces jointes, e-mails et historique sans ouvrir la fiche.

### Chronomètres en cours

Lorsqu'une équipe lance le chronomètre dans l'application mobile, une carte **Chronomètres en cours** apparaît
au-dessus de la liste. Si aucun chronomètre ne tourne, la carte n'est pas là.

Pour chaque chronomètre, vous voyez :

- le chantier et l'ordre de travail ;
- **Travail** ou **Déplacement**, depuis quand et depuis combien de temps, par exemple *Travail depuis 08:30 (2 h 10 min)* ;
- qui a lancé le chronomètre, pour combien de personnes, et leurs noms.

Un chronomètre qui tourne depuis un jour précédent ou plus de 16 heures porte **Oublié ?** et figure en haut.
Il bloque la signature du bon de travail de ce jour. Si vous pouvez modifier les bons de travail, vous le
clôturez avec **Clôturer…** : voir [Clôturer un chronomètre oublié](#cloturer-un-chronometre-oublie).

## La fiche

Vous ouvrez une fiche en double-cliquant sur une ligne.

![La fiche d'un bon de travail : en haut la barre Accords importants avec le client du projet, en dessous le numéro de l'ordre de travail avec la date et un lien vers le projet, en dessous les blocs La journée de travail, Heures par collaborateur, Dépenses, Avancement et travaux supplémentaires, et Matériel consommé.](../images/werkbon-fiche-fr.png)

En haut figurent le numéro de l'ordre de travail et la date, et en dessous un lien vers le **projet** dont
relève cet ordre. À gauche se trouvent les onglets **La journée de travail** et **Installations**, à droite **Tâches**, **Notes**,
**Pièces jointes**, **E-mails** et **Historique**.

En bas se trouve la barre de boutons : **Enregistrer**, **Aperçu avant impression**, **Annuler** et, à part
à droite, **Supprimer**. Si vous ne pouvez pas modifier le bon, il n'y a aucun bouton en bas : vous revenez avec
**Vers la liste** en haut.

### Le chronomètre de l'équipe

Si un chronomètre tourne sur cet ordre de travail pour ce jour, une bande apparaît en haut de la fiche :
travail ou déplacement depuis quand, qui l'a lancé et pour qui. Lorsque l'équipe arrête le chronomètre, les
heures — arrondies au quart d'heure — sont ajoutées à ce bon de travail. La signature n'est possible qu'après
l'arrêt.

#### Clôturer un chronomètre oublié

Un chronomètre qui tourne depuis un jour précédent ou plus de 16 heures porte **Oublié ?**. Vous le clôturez
sur la bande ou dans la carte **Chronomètres en cours** de la liste :

1. Cliquez sur **Clôturer…**.
2. Indiquez l'**Heure de fin** : quand l'équipe s'est réellement arrêtée.
3. Cliquez sur **Clôturer**.

Les heures sont ajoutées, arrondies au quart d'heure, au bon de travail de ce jour, par personne. Le message
indique combien, pour qui et jusqu'à quand, par exemple *8,5 h de travail ajoutées au bon de travail pour 2
personnes (jusqu'à 15:49)*. Moins d'un quart d'heure ne compte pas.

La fenêtre refuse une heure de fin antérieure au début du chronomètre, une heure de fin postérieure à
maintenant, et une heure de fin plus de 16 heures après le début. Une journée plus longue se corrige ensuite
sur le bon de travail lui-même.

!!! warning "Enregistrer d'abord"
    S'il reste des modifications non enregistrées sur le bon de travail, **Clôturer…** n'est pas possible : la
    clôture ajoute des heures à ce bon. Enregistrez ou annulez d'abord.

### La signature du client

Lorsque l'équipe fait signer le client dans l'application mobile, le bloc **Signé par le client** apparaît en
haut de la fiche : qui a signé et quand, qui a présenté le bon, la remarque du client et la signature
elle-même. Le lien **Bon de travail signé (PDF)** ouvre la feuille telle que le client l'a signée.

Un bon de travail signé est verrouillé : le client a signé ce qui y figure. Seul le suivi des travaux
supplémentaires — l'état, quand et par qui la décision a été prise — peut encore changer.

Si quelque chose ne va pas, cliquez sur **Retirer la signature**. Le bon redevient modifiable et le client
doit signer à nouveau. Le PDF signé reste dans les pièces jointes.

Dans l'application, l'équipe peut aussi envoyer le bon signé au client, avec **Envoyer au client**. Ce mail
part avec le texte et l'expéditeur du [modèle de mail](../settings/mail-templates.md) *Bon de travail signé*,
dans la langue du client, et figure ensuite sous **E-mails** sur le bon de travail.

### La journée de travail

| Champ | Remarque |
|---|---|
| **Ordre de travail** | Obligatoire. Ce dont relève cette journée |
| **Date** | Obligatoire |
| **Total heures** | La somme des lignes d'heures. Vous ne le saisissez pas vous-même : les heures sont toujours attribuées à un collaborateur. Un bon plus ancien sans lignes d'heures affiche le total saisi à l'époque, avec **saisi sans lignes d'heures** en dessous |
| **Rapport journalier** | Ce qui s'est passé ce jour-là, en langage courant |

Si vous cliquez sur **Enregistrer** alors qu'un champ obligatoire est vide, la fiche indique en haut ce qui
manque.

### Heures par collaborateur

![Le bloc Heures par collaborateur avec trois lignes, chacune avec un type de travail : Kevin Dubois de 08:00 à 12:00 et de 12:30 à 16:30, chaque fois 4 heures, et Yves Martin de 07:30 à 13:30, 6 heures, avec le Total 14. Chaque ligne porte l'étiquette Approuvé et le lien Retirer l'approbation, et n'a pas de croix. En dessous les champs Collaborateur, De, À, Heures et Note avec le bouton Ajouter.](../images/werkbon-blok-uren-fr.png)

Sous la liste, vous ajoutez une ligne : choisissez un **Collaborateur**, saisissez les **Heures** (24 au
maximum), ou **De** et **À** si le bon de travail les demande (voir ci-dessous), et éventuellement une **Note**, puis cliquez sur **Ajouter**. Vous choisissez parmi les
collaborateurs actifs. La croix supprime une ligne.

Le **Total** en bas est la somme, et c'est aussi le total du bon de travail.

La façon dont le bon de travail demande les heures se choisit sur la [Fiche d'entreprise](../settings/company-profile.md#parametres-financiers),
sous **Heures sur le bon de travail** :

- **Nombre d'heures** : par ligne le nombre d'heures, comme ci-dessus.
- **Heure de début et de fin** : par ligne **De** et **À**, par exemple 07:30 et 12:00. Nimble calcule le nombre et l'affiche sous
  **Heures**. Une pause de midi, ce sont deux lignes : une pour le matin et une pour l'après-midi. Deux lignes de la même personne ne
  peuvent pas se chevaucher. Travailler après minuit est possible : de 22:00 à 02:00, cela fait quatre heures.
- **Les deux** : si vous indiquez une heure de début et de fin, Nimble calcule ; si vous les laissez vides, vous saisissez vous-même
  le nombre d'heures.

La liste affiche la colonne **De–à** dès qu'au moins une ligne a une heure de début et de fin. S'il n'y a que des nombres d'heures, la colonne disparaît.

Ces heures sont la source du post-calcul sur le projet : elles sont multipliées par le **Coût horaire** du
collaborateur.

Si **Enregistrer le temps de déplacement** est activé sur la [Fiche d'entreprise](../settings/company-profile.md),
une case **Déplacement** apparaît aussi à l'ajout : les heures sont alors du temps de déplacement et non du
travail sur chantier. Une telle ligne porte l'étiquette *Déplacement*. Le déplacement compte comme coût pour
le projet, figure à part dans le post-calcul et, en facturation en régie, va vers l'article pour le
déplacement.

#### Type de travail par ligne d'heures

Si la fonction **Types de travail** est activée sur la page [Fonctions](../administration/features.md), la liste affiche
la colonne **Type de travail**. Elle détermine pour quel type de travail les heures comptent comme prestées sur le projet
(voir [Heures par type de travail](projects.md#heures-par-type-de-travail)).

- Pour une nouvelle ligne, Nimble propose un type de travail : celui des blocs de planning de l'équipe sur ce projet ce
  jour-là, s'il n'y en a qu'un ; sinon le type de travail principal du [collaborateur](staff.md#types-de-travail).
- Vous modifiez le type de travail dans la liste de choix de la ligne, ou le laissez vide. Les heures sans type de travail
  comptent sur le projet comme *sans type de travail*.
- Une ligne **Déplacement** ne reçoit pas de type de travail : un tiret y figure.
- Même sur un bon signé, vous pouvez encore choisir le type de travail : il ne figure pas sur la feuille signée par le
  client.

Si la fonction est désactivée, la colonne n'apparaît pas ; un type de travail déjà présent sur une ligne reste enregistré.

#### Heures approuvées

Si la fonction **Approbation des heures** est activée sur la page [Fonctions](../administration/features.md), un responsable approuve
les heures sur le [relevé des heures](timesheet.md#approuver-les-heures). Sur le bon de travail, une ligne approuvée porte alors
l'étiquette *Approuvé*. En pointant l'étiquette, vous voyez qui a approuvé les heures et quand.

- Une telle ligne n'a pas de croix : vous ne pouvez pas la supprimer.
- Une nouvelle ligne pour le même collaborateur et le même type est refusée avec *Ces heures ont été approuvées par … le ….
  Retirez d'abord l'approbation.*
- Modifier la date ou l'ordre de travail du bon, ou supprimer le bon, n'est possible qu'après le retrait.
- Vous pouvez encore modifier le type de travail : il ne touche pas aux heures.

Avec le droit **Approuver les heures**, **Retirer l'approbation** figure à côté de l'étiquette. Les heures repassent alors à
*À approuver* et vous pouvez les modifier. Les mêmes règles valent dans l'application mobile.

### Dépenses

Vous indiquez ici ce que l'équipe a avancé ce jour-là : un parking au chantier, du carburant, un repas, du petit matériel.

![Le bloc Dépenses sur un bon de travail avec deux lignes, Damien Colin Parking 4,80 € et Nicolas Bertrand Repas 18,40 €, toutes deux Ouverte, avec leur remarque, le Total 23,20 € et en dessous Ajouter une dépense.](../images/werkbon-blok-onkosten-fr.png)

Cliquez sur **Ajouter une dépense** : la fenêtre demande le **Collaborateur**, le **Montant TVAC**, le **Type** et éventuellement une
**Remarque**. La date est celle du bon de travail, et le projet celui du bon de travail. Après l'enregistrement, vous joignez dans la
même fenêtre la photo ou le pdf du ticket. Cliquer une ligne rouvre la dépense.

Ajouter des dépenses n'est possible qu'une fois le bon de travail enregistré. Chaque dépense est enregistrée tout de suite, à part :
**Enregistrer** en bas du bon de travail n'est pas nécessaire. Toutes les dépenses figurent dans [Dépenses](expenses.md), et sur le
projet elles comptent comme coût dans le [post-calcul](projects.md#le-bloc-post-calcul).

### Avancement et travaux supplémentaires

**Fin de journée** indique où en est le travail. Sous le choix, l'écran rappelle ce que la valeur
signifie :

| Valeur | Ce que cela signifie |
|---|---|
| **Dans les temps** | Le travail avance comme prévu |
| **Retard** | Le travail a avancé, mais il faudra plus de jours que prévu |
| **Interrompu** | Le chantier est à l'arrêt — météo, matériel, accès ou décision du client |
| **Terminé** | Tout est terminé ; le chantier peut être réceptionné |

**Action de suivi attendue** est ce qui doit se passer demain. Remplissez-la en cas de retard ou
d'interruption — c'est ce que l'équipe suivante lit en premier.

**Des travaux supplémentaires ont été constatés** est un indicateur distinct, pas une phrase dans le
rapport journalier. Les travaux supplémentaires doivent encore être approuvés et facturés, et personne ne
retrouve cela dans un pavé de texte.

#### Décrire et décider les travaux supplémentaires

Si vous cochez **Des travaux supplémentaires ont été constatés**, ces champs apparaissent :

![Le bloc Avancement et travaux supplémentaires avec Fin de journée sur Retard, une Action de suivi attendue, la case Des travaux supplémentaires ont été constatés, En quoi consistent ces travaux, État Approuvé, Montant estimé 480,00 €, Décidé le et Décidé par.](../images/werkbon-blok-meerwerk-fr.png)

| Champ | Remarque |
|---|---|
| **En quoi consistent ces travaux** | Obligatoire. Décrivez-les de façon à pouvoir les approuver et les facturer |
| **État** | **Signalé**, **Approuvé**, **Refusé** ou **Facturé** |
| **Montant estimé** | Une estimation du chantier, hors TVA. Peut rester vide. Ce que vous facturez réellement figure sur la facture |
| **Décidé le** | La date de la décision. N'apparaît que si l'état n'est pas Signalé |
| **Décidé par** | Qui a marqué son accord ou refusé. N'apparaît que si l'état n'est pas Signalé |

C'est ici que vous décidez d'un travail supplémentaire : mettez l'**État** sur **Approuvé** ou **Refusé** et
indiquez quand et par qui. Tant que l'état est **Signalé**, la fiche avertit que le travail risque d'être
exécuté sans être facturé.

Tous les travaux supplémentaires, tous projets confondus, figurent sur l'écran
[Travaux supplémentaires](extra-work.md).

### Matériel consommé

![Le bloc Matériel consommé sur un bon enregistré avec la fonction Corriger le matériel des bons de travail activée : en haut la phrase indiquant que vous corrigez une ligne avec le crayon, sous Matériel depuis que le matériel a été déduit de cet emplacement, deux lignes avec l'article, la quantité, ce qui est en stock actuellement et un crayon, et en bas un article, une quantité et Ajouter, avec la phrase indiquant que ce que vous ajoutez est immédiatement déduit du stock.](../images/werkbon-blok-materiaal-fr.png)

Le matériel s'ajoute à la **création** du bon : choisissez un **Article**, saisissez la **Quantité** et
cliquez sur **Ajouter**. À l'enregistrement, ce matériel est déduit du stock. La liste de choix n'affiche que
le matériel ; un service ou un [article de devis](../inventory/articles.md#le-type-dun-article) n'y figure
pas. Les heures de travail s'encodent comme heures, pas comme matériel.

Sur un bon enregistré, vous ne pouvez donc plus modifier le matériel. La fiche l'indique aussi. Avec la fonction
**Corriger le matériel des bons de travail** activée, c'est possible : voir [Corriger le matériel](#corriger-le-materiel).

À côté de chaque ligne figure **En stock actuellement** : ce qu'il y a en ce moment de cet article, pas ce qu'il y avait lors
de la création du bon. Lorsque vous choisissez un article à ajouter, le stock figure aussi sous la liste de choix. Sur un
nouveau bon, **insuffisant** figure à côté d'une ligne si les lignes de cet article demandent ensemble plus que le stock ; sur
un bon enregistré, où le matériel est déjà déduit, si le stock est négatif. L'enregistrement reste possible dans les deux cas.

#### Matériel réservé pour un autre projet

Cette partie ne vaut que si la fonction **Réservation de stock** est activée sur la page
[Fonctions](../administration/features.md). Si un nouveau bon prend du matériel mis de côté pour un autre projet, un
avertissement figure à côté de **En stock actuellement**, par exemple *2 des 4 sont réservés pour P2026-002* : sur les 4
que demande ce bon, 2 sont mis de côté pour le projet P2026-002. Ce qui est réservé pour le projet de ce bon lui-même compte
comme disponible.

Nimble avertit, mais ne refuse pas : vous pouvez enregistrer le bon normalement. L'avertissement n'apparaît qu'avant
l'enregistrement, et seulement si un ordre de travail est choisi. La manière dont un projet réserve du matériel est décrite
dans [Réserver du matériel](projects.md#reserver-du-materiel).

#### Corriger le matériel

Cette partie ne vaut que si la fonction **Corriger le matériel des bons de travail** est activée sur la page
[Fonctions](../administration/features.md). Si l'enregistrement était erroné, comme une faute de frappe, une mauvaise
quantité ou un article oublié, vous corrigez le matériel sur le bon enregistré lui-même. Le stock suit, donc le bon et le
stock restent identiques.

- Cliquez sur le crayon à côté d'une ligne. La fenêtre **Corriger le matériel** montre ce qui figure
  **Actuellement sur le bon** et demande la **Quantité correcte**. En dessous figure ce qui arrive au stock, par exemple
  *3 retourne au stock*. Un **Motif** est facultatif.
- **Corriger** enregistre la différence : ce qu'il y a en moins retourne au stock, ce qu'il y a en plus est déduit en
  plus. Avec 0, la ligne disparaît et tout retourne au stock.
- Le matériel que vous ajoutez en bas est déduit immédiatement. Vous ne devez pas enregistrer le bon pour cela.
- Sous les lignes figure **Corrections** : qui a corrigé quoi, quand et pourquoi.

Du matériel est revenu inutilisé du chantier ? L'enregistrement n'était alors pas erroné. Enregistrez un
[retour de chantier](projects.md#retour-de-chantier) sur le projet.

Une correction n'est pas possible sur un bon signé par le client : retirez d'abord la
[signature](#la-signature-du-client). Sur un bon d'un projet clôturé financièrement, Nimble refuse aussi ;
[rouvrez](projects.md#rouvrir-un-projet) alors d'abord le projet.

!!! warning "Sans la fonction, le matériel ne se modifie plus sur le bon"
    Le stock a déjà bougé. Si la fonction **Corriger le matériel des bons de travail** est désactivée, corrigez par un
    mouvement de stock distinct. Le bon continue alors de montrer ce qui a été enregistré à l'origine.

### Installations

Dans l'onglet **Installations**, vous cochez pour chaque installation de l'ordre de travail ce qui a été contrôlé. Chaque
installation a sa propre carte.

![L'onglet Installations d'un bon de travail avec la carte du groupe de ventilation de Dewez Intérieur SRL : les points « Mesure de débit », « Filtres » et « Évacuation des condensats » avec leur résultat et leur remarque, la conclusion Suivi nécessaire avec une remarque, et le bouton Enregistrer le contrôle.](../images/werkbon-toestellen-fr.png)

- Tant qu'aucun contrôle n'est enregistré pour une installation, Nimble propose les **points** : ceux du champ **À vérifier**
  de la [visite d'entretien](maintenance.md#les-visites-dentretien) si la visite en a, sinon les
  [points de contrôle](../administration/installation-types.md#points-de-controle) fixes du type de l'installation. La carte
  indique alors *Points proposés, pas encore enregistrés*. Avec **Ajouter un point**, vous en ajoutez un ; avec la croix, vous
  en retirez un. L'application mobile propose les mêmes points.
- Un contrôle déjà enregistré ne change pas si les points de contrôle du type sont modifiés par la suite.
- Pour chaque point, vous choisissez un **Résultat** : *Pas encore contrôlé*, *En ordre*, *Pas en ordre* ou *N.a.*, avec une
  **Remarque**.
- La **Conclusion** sur l'installation est *En ordre* ou *Suivi nécessaire*. Tant qu'elle reste ouverte, la carte en propose une sur
  la base des points.
- **Enregistrer le contrôle** n'enregistre que cette carte. Ce que vous avez rempli sur une autre carte reste en place jusqu'à ce
  que vous l'enregistriez aussi.

Si le bon de travail est signé par le client, les contrôles sont figés. Chaque contrôle enregistré figure aussi dans l'onglet
[Historique](installations.md#historique) de l'installation.

Si aucune installation n'est liée à l'ordre de travail, l'onglet l'indique. Choisissez-les sur l'[ordre de travail](work-orders.md#installations)
ou lors de la visite d'entretien.

## Faire signer la feuille

L'**Aperçu avant impression** vous donne le bon sous forme de document : la feuille que l'équipe fait
signer sur le chantier. Le nom du fichier reprend le numéro de l'ordre de travail et la date. Le temps de
déplacement y figure par personne comme *déplacement* : le client signe aussi pour ces heures.

![Le bon de travail imprimé sur WO-2026-002 — en néerlandais, la langue de ce client : en haut le chantier, puis la date, l'ordre de travail, le projet et le total des heures, les blocs des heures par collaborateur, du rapport du jour, du matériel consommé et de la fin de journée, un cadre de travaux supplémentaires, et en bas les emplacements de signature.](../images/werkbon-afdruk-fr.png)

Si le bon de travail est signé, la signature du client figure sur la feuille.

Si un contrôle est enregistré dans l'onglet **Installations**, la feuille reçoit pour chaque installation un **rapport d'entretien** : les
points avec leur résultat et leur remarque, et la conclusion.

Cela ne fonctionne que sur un bon **enregistré**.

## Supprimer un bon de travail

**Supprimer** demande d'abord une confirmation. Le bon va dans la corbeille, et le matériel consommé est
remis en stock.

Un bon de travail signé n'a pas de bouton **Supprimer** : retirez d'abord la signature.

Si le bon a déjà été supprimé puis restauré, Nimble refuse une seconde fois : la consommation ne peut pas
être contre-passée deux fois. Vous recevez alors un message, et vous corrigez le stock vous-même.

!!! info "Droits par action"
    Avec la fonction **Droits par action** activée, l'envoi demande le droit **Envoyer des documents** et l'approbation le droit
    **Approuver et finaliser**, en plus du droit de modification. Sans ce droit, vous ne voyez pas le bouton. Voir
    [Envoyer et approuver](../administration/roles.md#envoyer-et-approuver).

## Voir aussi

- [Ordres de travail](work-orders.md) — la mission dont relève un bon de travail
- [Travaux supplémentaires](extra-work.md) — tous les travaux supplémentaires signalés en un aperçu
- [Collaborateurs](staff.md) — le coût horaire utilisé pour les heures
- [Dépenses](expenses.md) — toutes les dépenses des collaborateurs, avec leur ticket
