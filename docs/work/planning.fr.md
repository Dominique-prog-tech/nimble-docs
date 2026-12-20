# Planning

Le **planning** montre qui est où, et quand : par équipe et par jour, les chantiers, semaine par semaine. Vous
planifiez un chantier en le faisant glisser vers un jour.

## Ouvrir l'écran

Cliquez dans la barre latérale sur **Travail → Planning**.

![Le planning d'une semaine : en haut les compteurs, à gauche À planifier, à droite les jours par équipe avec les chantiers, certaines cartes portant le signal matériel rouge.](../images/planbord-fr.png)

## Les compteurs en haut

| Compteur | Ce qu'il indique |
|---|---|
| **Jours d'équipe planifiés** | Combien de jours d'équipe sont planifiés cette semaine, et sur combien de chantiers |
| **Jours-homme planifiés** | Ces mêmes jours multipliés par le nombre de membres actifs de chaque équipe, avec l'effectif actuel. Une personne qui fait partie de deux équipes compte une fois par jour |
| **Pas prêt à démarrer** | Les chantiers qui démarrent dans un jour ou sont en retard, alors que leur préparation n'est pas terminée |
| **Ne tient pas** | Les chantiers qui portent plus de travail que leur journée n'en compte |

Si **Pas prêt à démarrer** ou **Ne tient pas** dépasse zéro, les chantiers concernés figurent en dessous.

Si une équipe n'a pas de membres, ou si un chantier n'a pas encore d'équipe, il n'est pas compté dans les
jours-homme. L'écran le signale alors sous les compteurs : le chiffre est alors sous-évalué. Complétez les
membres sur la [fiche d'équipe](teams.md). Un collaborateur inactif ne compte pas, même s'il figure encore dans une équipe.

## Le tableau

Chaque ligne est une équipe ; la ligne du haut **Non attribué** contient les chantiers qui n'ont pas encore
d'équipe. Sous le nom figurent les membres de l'équipe. La couleur que vous avez donnée à l'équipe sur la
[fiche équipe](teams.md) apparaît comme un trait devant le nom et teinte légèrement toute la ligne, pour voir aussi
sur un grand écran quelle ligne appartient à quelle équipe. Chaque colonne est un jour. Avec les flèches à gauche et à droite d'**Aujourd'hui**,
vous reculez ou avancez d'une semaine ; **Afficher le week-end** ajoute le samedi et le dimanche. Si votre entreprise travaille le samedi ou
le dimanche, ce jour figure toujours sur le tableau : l'administrateur le règle dans la
[fiche d'entreprise](../settings/company-profile.md#planning).

Un chantier figure comme carte sur son jour, avec sa durée. En haut de la carte figure le **nom du chantier** ;
s'il n'est pas rempli, le nom du projet. En dessous figurent ce qui se fait et dans quelle commune. Le numéro du
projet apparaît lorsque vous survolez la carte avec la souris. Si un chantier s'étend sur plusieurs jours, les
jours suivants indiquent *suite de* avec le jour de début. La petite barre en bas d'un jour montre le **taux de
remplissage** de ce jour ; si elle devient rouge, il y a plus de travail que le jour n'en compte. Un jour ouvrable où une équipe n'a encore rien est **hachuré
en gris** : vous voyez ainsi d'un coup d'œil où il reste de la place.

Si un chantier commence bientôt et qu'il manque encore du matériel, la carte affiche **Matériel : pas tout commandé** (rouge)
ou **Matériel : pas tout reçu** (orange). Le premier indique qu'il reste quelque chose à commander, le second que tout est
commandé mais pas encore livré. Vous réglez dans [Suivi](../administration/lead-follow-up.md) combien de semaines à
l'avance le signal apparaît (2 par défaut). Ce qui manque figure dans l'onglet [Matériel](projects.md#onglet-materiel) du
projet. Un [ordre de fabrication](production-orders.md) ouvert compte comme **pas tout reçu** : la pièce est encore à
l'atelier.

Si un collaborateur fait partie de deux équipes et qu'il est planifié un jour pour plus d'une journée complète
au total, une marque orange figure sous la date de ce jour, par exemple *Jan Piret est planifié 2×*. Survolez-la
pour lire l'explication. C'est un avertissement : la planification reste possible. Deux demi-journées dans deux
équipes font ensemble une journée et ne reçoivent pas de marque.

Si un [jalon](projects.md#jalons) d'un projet tombe un jour donné, l'en-tête de ce jour affiche un petit drapeau avec le nom
du jalon et le numéro du projet, par exemple *Contrôle · P2026-001*. Si le jalon est en retard, le drapeau est rouge ; s'il
est atteint, il est gris. Survolez-le pour lire à quel projet appartient le jalon. Un clic ouvre le projet.

Si quelqu'un d'une équipe est [absent](absences.md), son nom figure avec le type dans la case de cette équipe et de ce jour, par
exemple *Samuel Renard · Maladie*. Si vous planifiez un bloc un jour où quelqu'un de l'équipe est absent, en le faisant glisser ou
dans la fenêtre, Nimble signale qui et quels jours. Le bloc est quand même planifié : c'est un avertissement, pas une interdiction.

Une durée se compte en **jours ouvrables** : un chantier de trois jours à partir du vendredi se poursuit le
lundi et le mardi. Le samedi, le dimanche et les **jours fériés légaux** sont sautés, sauf si le chantier
commence ce jour-là. Si le samedi ou le dimanche est un jour ouvrable chez vous, le chantier se poursuit
simplement ce jour-là. Un jour férié est grisé sur le tableau, avec son nom sous la date. Si Nimble ne peut
momentanément pas récupérer les jours fériés, un message s'affiche au-dessus du tableau et ce jour compte comme
un jour ouvrable.

![Le tableau de planning d'une semaine avec un jour férié : ce jour est grisé, avec le nom du jour férié sous la date.](../images/planbord-feestdag-fr.png)

## Sur un grand écran

Avec **Grand écran** en haut à droite du tableau, vous affichez le tableau pour une télévision, par exemple dans l'atelier :
sans menu, sans compteurs et sans la liste de ce qui reste à planifier, avec de plus grandes lettres. Sur le grand écran,
vous ne déplacez rien, même si vous pouvez modifier le planning. Le tableau se met à jour tout seul toutes les 5 minutes.
Enregistrez l'adresse en favori sur la télévision ; elle s'ouvre ainsi directement sur le grand écran. Avec
**Quitter le grand écran**, vous revenez au tableau habituel.

## Planifier un chantier

À gauche figure **À planifier** : les projets vendus ou en cours qui n'ont pas encore de planning, et les blocs
préparés. Avec **Rechercher un projet…**, vous retrouvez rapidement un projet.

- **Glisser :** faites glisser un chantier vers un jour, sur la ligne de la bonne équipe. Si vous le déposez
  **sur** un autre chantier, il se place avant celui-ci ; dans l'espace libre d'un jour, il se place à la fin.
  L'ordre d'une journée est l'ordre du travail.
- **Vers une autre semaine :** pendant le glissement, une bande **Semaine précédente** et **Semaine suivante**
  apparaît à gauche et à droite du tableau. Restez-y un instant : le tableau avance d'une semaine, et continue tant
  que vous y restez. Déposez ensuite le chantier sur un jour.
- **Cliquer :** cliquez un chantier, puis cliquez un jour. Cela fonctionne aussi avec un doigt sur une tablette, et
  aussi dans une autre semaine : naviguez avant de cliquer le jour.
- **Annuler :** vous avez cliqué un chantier, ou interrompu un glissement, et ne voulez finalement pas le placer ?
  Cliquez sur **Annuler** sous **À planifier**.
- **Cliquer une case :** cliquez une case sans avoir d'abord cliqué un chantier : le **Bloc de planning** s'ouvre
  avec cette équipe et ce jour déjà remplis. Choisissez le projet, ou laissez-le vide pour un bloc libre.
- **Remettre en attente :** faites glisser un bloc vers **À planifier** pour le remettre en attente, sans jour.

### Préparer un bloc

Si vous savez déjà combien de temps dure un chantier, mais pas encore quand, cliquez sur **Préparer un bloc**
près du projet. Le bloc figure alors sous **À planifier** avec sa durée, jusqu'à ce que vous le placiez sur un
jour. C'est aussi possible depuis le projet lui-même, dans l'onglet [Planning](projects.md#onglet-planning) de la
fiche du projet.

## Ouvrir un bloc

Cliquez sur l'icône d'une carte pour ouvrir le **Bloc de planning** :

| Champ | Signification |
|---|---|
| **Projet** | Le chantier. Vide = un **bloc libre**, par exemple pour de l'entretien ou une formation |
| **Équipe** | Qui l'exécute. Vide = **Non attribué** |
| **Jour** | Le jour de début. Vide = préparé, sans jour |
| **Durée (jours)** | La durée du travail, aussi en demi-journées |
| **Ordre de travail** | L'ordre de travail du projet auquel ce bloc appartient |
| **Description** | Ce qui se fait sur ce bloc, par exemple une phase. Obligatoire pour un bloc libre |
| **Note** | Une remarque pour l'équipe ou le planificateur |

Avec **Vers le projet**, vous ouvrez la fiche du projet. Avec Ctrl-clic (Cmd-clic sur un Mac), elle s'ouvre
dans un nouvel onglet, et le tableau reste affiché.

Plus rapide : un **double-clic** sur une carte ouvre directement la fiche du projet. Avec **Retour** dans le
navigateur, vous revenez à la même semaine. Un bloc libre n'appartient à aucun projet ; un double-clic n'y fait rien.

!!! warning "Une autre carte déjà choisie ?"
    Un double-clic, ce sont deux clics. Si une autre carte est déjà choisie (bordure bleue), le premier clic place
    cette carte avant celle sur laquelle vous double-cliquez — comme le ferait un simple clic. Cliquez d'abord sur
    **Annuler** si vous voulez seulement ouvrir la fiche.

**Bloc libre** en haut du tableau crée directement un bloc sans projet.

## Les types de travail dans le planning

Si la fonction **Types de travail** est activée sur la page [Fonctions](../administration/features.md), un bloc porte un
[type de travail](../administration/work-types.md) et les heures de travail correspondantes. La durée reste en jours : les
heures sont le travail que contient le bloc. Si la fonction est désactivée, le tableau se présente comme décrit plus haut,
même pour les blocs qui portent déjà un type de travail.

### Sur la carte

Un bloc avec un type de travail reçoit, à droite de la carte, un trait de la couleur du type, et à côté de la durée les
heures, par exemple *1,5 j · 24 h*. Si vous survolez la carte, le type de travail et ses heures s'affichent aussi. Un bloc
sans type de travail n'affiche que la durée.

### La légende et le filtre

Au-dessus du tableau, sous les boutons de navigation, figure **Types de travail** avec chaque type dans sa couleur. Cliquez
sur un type pour faire ressortir ses cartes : toutes les autres cartes sont estompées, y compris celles sans type de travail
et les blocs libres. Sous **À planifier**, un projet est estompé s'il ne porte rien de ce type. Cliquez à nouveau sur le même
type, ou sur **Tous les types de travail**, pour tout afficher normalement.

### Planifier les heures restantes

Sous **À planifier**, chaque projet affiche les types de travail dont il reste des heures à planifier, chacun dans sa
couleur, avec par exemple *24 h à planifier*. Ces heures sont les heures prévues du projet moins ce qui est déjà planifié, y
compris dans des blocs préparés. Les heures prévues proviennent des devis acceptés : voir
[Heures par type de travail](../sales/quotes.md#heures-par-type-de-travail). Un projet avec des heures restantes figure dans
cette liste, même s'il est déjà planifié plus loin.

- **Glisser :** faites glisser le type de travail vers un jour, sur la ligne d'une équipe. Nimble crée un bloc avec ce
  type, toutes les heures restantes et une durée proposée.
- **Cliquer :** cliquez le type de travail, puis cliquez un jour.
- Si Nimble ne peut pas proposer de durée pour cette équipe, le tableau ne crée encore rien : le **Bloc de planning**
  s'ouvre avec le projet, le type de travail, les heures, l'équipe et le jour déjà remplis. La fenêtre indique pourquoi il
  n'y a pas de proposition ; indiquez vous-même la durée et enregistrez.

Planifier demande le droit de modifier le planning.

### Dans la fenêtre du bloc

Dans le **Bloc de planning**, **Type de travail** et **Heures** figurent sur la même ligne que **Jour** et
**Durée (jours)**. Si vous choisissez un type de travail, les heures sont obligatoires. Sans type de travail, le champ
**Heures** reste vide.

Avec un type de travail, des heures et une équipe, Nimble propose une durée sous le champ de la durée, par exemple
*Cette équipe fait 24 h en 1,5 j.* À côté figure l'origine de ce calcul : combien de membres de l'équipe font ce type de
travail et combien d'heures par jour ils travaillent ensemble. Nimble compte avec les membres internes de l'équipe qui ont ce
type comme **Type de travail principal** ou sous **Peut aussi intervenir en** sur leur
[fiche de collaborateur](staff.md#types-de-travail) : leurs heures par semaine divisées par 5. Il arrondit vers le haut, au
dixième de jour.

- Pour un nouveau bloc, la durée suit la proposition, jusqu'à ce que vous indiquiez vous-même la durée.
- Pour un bloc existant, la durée ne change jamais d'elle-même. Si la proposition diffère de la durée, **Reprendre** place
  la proposition dans la durée.

S'il n'y a pas de proposition, la fenêtre indique pourquoi : aucune équipe n'est choisie, l'équipe n'a pas de membres
actifs, personne dans l'équipe ne fait ce type de travail, seuls des sous-traitants le font (et ils ne sont pas comptés), ou
ceux qui le font n'ont pas d'heures par semaine sur leur fiche. Indiquez alors vous-même la durée.

### Dans la chronologie

Dans la **Chronologie** de l'onglet [Planning](projects.md#onglet-planning) d'un projet, la barre d'un bloc avec un type de
travail prend la couleur de ce type. Un bloc sans type de travail, ou avec un type sans couleur, garde la couleur de
l'équipe. Si vous survolez une barre, le type de travail et ses heures s'affichent.

## Exporter vers Excel

Avec **Exporter** sur la barre au-dessus du tableau, vous récupérez le planning dans Excel. Vous choisissez la
**semaine** affichée sur le tableau, ou le **mois** où cette semaine commence — le choix indique lui-même la période,
par exemple *Semaine 41 (05/10 – 11/10)* ou *Octobre 2026*.

Le fichier contient une ligne par équipe et une colonne par jour ouvrable. Chaque cellule reprend les chantiers du
jour : le numéro de projet, le nom du chantier et la phase. Un chantier sur plusieurs jours figure sur chaque jour —
même s'il a commencé avant la période. Deux chantiers le même jour figurent côte à côte, séparés par un point.

!!! note "Sans couleur d'équipe"
    Les couleurs des équipes ne figurent pas encore dans le fichier Excel ; les lignes portent le nom de l'équipe.

## Graphiques

Avec **Tableau | Graphiques** en haut, vous passez à deux graphiques sur une année ; les flèches à côté de
l'année permettent de passer à une autre année.

- **Jours d'équipe par mois et par équipe** — une barre par mois, composée des équipes dans leur couleur ;
  **Non attribué** apparaît en gris. Le calcul est celui du tableau : un chantier sur deux mois compte dans chaque
  mois pour les jours ouvrables qui y tombent. Les blocs libres, comme les congés, ne comptent pas.
- **Prévision du chiffre d'affaires : budget par mois** — chaque projet compte avec tout son budget (hors TVA)
  dans le mois où il a le plus de jours ouvrables planifiés. Si vous déplacez un chantier sur le tableau, le budget
  suit. Les projets avec un budget mais sans bloc sur le tableau figurent sous le graphique, avec leur total. Seuls
  ceux qui peuvent voir les chiffres financiers voient ce graphique ; le budget se saisit dans la
  [fiche projet](projects.md).

![Les graphiques du planning : les jours d'équipe par mois et par équipe, et en dessous la prévision du chiffre d'affaires.](../images/planning-grafieken-fr.png)

!!! note "Des jours, pas des heures"
    Le planning compte en jours. Nimble ne fixe pas combien d'heures compte une journée d'équipe ; un bloc d'une
    demi-journée remplit donc une demi-journée, quelle que soit l'heure.

## Capacité

Si la fonction **Capacité** est activée sur la page [Fonctions](../administration/features.md), un troisième bouton
figure en haut à côté de **Tableau** et **Graphiques** : **Capacité**. Cette vue met, semaine par semaine, le travail
planifié en regard des heures disponibles de vos équipes. Si la fonction **Types de travail** est aussi activée, elle
affiche une ligne par type de travail, une ligne **Sans type de travail** et une ligne **Total** ; sinon, seulement le
total. Qui peut consulter le planning voit aussi cette vue.

![La vue Capacité sur quatre semaines : en haut En avant avec 4 semaines choisi, la case Voir aussi autant de semaines passées et le bouton Exporter ; en dessous le message Ces chiffres sont incomplets, avec une équipe sans membres actifs et des blocs sans type de travail ; puis par type de travail (Montage, Sanitaire, Menuiserie, Mise en service, Électricité) et pour Sans type de travail et Total les heures planifiées en regard des heures disponibles par semaine, avec une petite barre et les heures de qui peut aussi, et à droite Reste à planifier et la Charge en semaines.](../images/planning-capaciteit-fr.png)

- **En avant :** choisissez **4 semaines**, **8 semaines** ou **13 semaines**, à partir de cette semaine.
- **Voir aussi autant de semaines passées** ajoute devant autant de semaines écoulées.
- **Exporter** ouvre le tableau sous forme de fichier Excel, sans couleurs.

Chaque case de cette semaine ou d'une semaine à venir affiche *planifié / disponible*, avec une petite barre qui devient
rouge au-delà de 100 %. Si vous survolez la case, le pourcentage s'affiche. Pour une semaine passée figure *presté /
planifié* : les heures de travail des bons de travail en regard de ce qui était planifié.

| Chiffre | Comment Nimble le calcule |
|---|---|
| **Disponible** | Les **Heures par semaine** de chaque collaborateur interne actif divisées par 5, du lundi au vendredi, pendant sa période en service. Les jours fériés et les [absences](absences.md) sont déduits. Un samedi ou un dimanche qui est un jour ouvrable chez vous ne compte pas d'heures disponibles |
| **Planifié** | Les heures des blocs avec un type de travail, réparties sur leurs jours. Un bloc sans type de travail compte pour ses jours × les heures des membres de son équipe. Les blocs sans équipe et les blocs préparés ne comptent pas |
| **Reste à planifier** | Les heures vendues des projets en cours qui ne figurent encore dans aucun bloc. Un projet livré ou terminé ne compte pas, comme pour **À planifier** sur le planning |
| **Charge** | Ce qui est planifié plus ce qui reste à planifier, divisé par les heures disponibles par semaine |

Avec la fonction **Types de travail** activée, chaque collaborateur compte dans son **Type de travail principal**. Sous la
case d'un type de travail figure à part le nombre d'heures qu'apportent ceux qui l'ont sous **Peut aussi intervenir en**, par
exemple *+ 40 h de qui peut aussi*. Dans le total, chacun compte une fois. La ligne **Sans type de travail** n'affiche que
les heures planifiées : ces blocs mobilisent toute l'équipe, il n'y a donc pas de dénominateur propre.

S'il manque quelque chose, **Ces chiffres sont incomplets :** figure au-dessus du tableau avec ce qui manque : des
collaborateurs sans heures par semaine (ils ne sont pas comptés), des équipes avec des blocs mais sans membres actifs, des
blocs sans type de travail, ou des jours fériés que Nimble n'a pas pu récupérer. Complétez les **Heures par semaine** sur la
[fiche du collaborateur](staff.md) et les membres sur la [fiche d'équipe](teams.md) ; les chiffres deviennent alors complets.

### Une tâche en cas de capacité insuffisante

Avec la fonction **Avertir en cas de capacité insuffisante** activée, le planificateur reçoit chaque matin une tâche pour chaque
semaine en rouge. Le planificateur et le nombre de semaines que Nimble regarde à l'avance se choisissent sous
[Suivi](../administration/lead-follow-up.md#capacite-insuffisante).

## Voir aussi

- [Projets](projects.md) — les chantiers que vous planifiez, avec leur préparation
- [Ordres de travail](work-orders.md) — le travail sur un projet
- [Équipes](teams.md) — qui fait partie d'une équipe, et donc combien de jours-homme compte un jour d'équipe
- [Absences](absences.md) — qui n'est pas là, et quand
