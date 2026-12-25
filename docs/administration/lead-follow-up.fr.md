# Suivi

Chaque matin, Nimble vérifie quels leads restent en plan et quels devis envoyés n'ont pas encore de réponse, et en
crée une tâche. Le même tour prépare la prochaine visite d'entretien. Cet écran détermine quand cela se produit, et comment
arrivent les demandes d'intervention.

## Ouvrir l'écran

1. Cliquez sur **Administration** en bas de la barre latérale.
2. Dans le groupe **Leads**, cliquez sur la tuile **Suivi**.

![L'écran de réglages Suivi avec la case Suivi automatique activé, le champ Silencieux après (jours), le bloc Devis envoyés avec Suivre les devis sans réponse et Suivre après (jours), le bloc Demandes de prix avec la case Suivre les demandes de prix sans réponse, le bloc Achats avec les cases Suivre les livraisons en retard et Suivre les commandes de matériel et le champ Responsable des commandes, le bloc Parc de matériel avec les cases Suivre les contrôles et l'entretien, Suivre le matériel loué, Suivre le matériel sur les projets terminés et Suivre le matériel défectueux et le champ Responsable du matériel, le bloc Capacité insuffisante avec Planificateur et Nombre de semaines à l'avance, le bloc Présenter personnellement les gros devis avec À partir de (hors TVA) à 10 000,00 €, le bloc Rappel au client pour un devis sans réponse avec Après (jours) à 7, le bloc Attribuer les leads automatiquement avec une liste par source de lead sur Personne, le bloc La phase du lead suit avec Après un rendez-vous vers, Après un devis envoyé vers et Après un nouveau devis vers, tous trois sur pas automatiquement, et la case Lead perdu quand tous ses devis sont refusés non cochée, le bloc La phase du projet suit avec Préparation après l'acceptation d'un devis, En attente de matériel après la première commande, En cours au début du chantier et Réceptionné après la réception, les autres événements sur pas automatiquement, et en bas les boutons Enregistrer, Lancer le suivi maintenant et Annuler.](../images/leadopvolging-scherm-fr.png)

## Les trois règles

Nimble crée une tâche de suivi dans trois cas. Deux sont fixes, un se règle ici.

| Règle | Réglable ? |
|---|---|
| L'**action suivante** d'un lead est prévue à une date dépassée | Non |
| Un lead dans une phase **en pause** a atteint sa **date de réactivation** | Non |
| Un lead sans action suivante planifiée reste trop longtemps en plan | **Oui** — voir ci-dessous |

Les deux premières ne nécessitent aucun réglage : quelqu'un y a fixé une date lui-même. Il n'y a alors rien
à choisir — cette date *est* l'accord.

## Silencieux après (jours)

Combien de temps un lead sans action suivante planifiée peut rester en plan avant de recevoir une tâche.
Par défaut **14 jours** ; de 1 à 365 autorisés. Le champ n'est modifiable que si **Suivi automatique activé**
est coché.

!!! info "Un lead avec une action suivante ne compte pas"
    Si une action suivante est planifiée — même dans le futur — le lead est planifié et non oublié. Cette
    règle ne vaut que pour les leads pour lesquels personne n'a rien prévu. C'est précisément le lead qui
    disparaîtrait autrement sans bruit.

Le bon chiffre dépend de votre métier. Si vous vendez quelque chose sur quoi les gens réfléchissent des
semaines, 14 jours est court et vous obtiendrez des tâches que personne ne lit. S'il s'agit de demandes
tranchées rapidement, 30 jours est trop tard. Commencez à 14 et adaptez selon ce que vous constatez.

## Suivi automatique activé ou désactivé

Cochez ou décochez **Suivi automatique activé** et cliquez sur **Enregistrer**. Si vous **désactivez** le suivi, Nimble ne crée plus de nouvelles tâches. Les tâches existantes sont
conservées — désactiver ne peut pas faire disparaître du travail déjà attribué à quelqu'un.

## Lancer le suivi maintenant

Le bouton **Lancer le suivi maintenant** se trouve à côté d'**Enregistrer**. Vous lancez ainsi immédiatement toutes les tournées du
matin au lieu d'attendre le lendemain matin. Pratique juste après avoir modifié le délai : vous voyez directement ce que cela donne.

Le message compte ce que les tournées ont fait ensemble, par exemple *Les tournées ont été exécutées : 3 tâches, visites, mails ou factures.*
Ce que chaque tournée a fait figure dans [le journal](#le-journal-des-tournees) en bas. Si une confirmation du jour est partie pour une
demande d'intervention, vous voyez aussi par exemple *Demandes d'intervention confirmées : 1. Sans adresse e-mail : 0. Non envoyées : 0.*
Si une tournée a échoué, le message indique laquelle.

!!! info "Enregistrez d'abord"
    Le bouton s'exécute avec ce qui se trouve dans la base de données, pas avec ce qui est à l'écran. Si
    vous modifiez le délai et cliquez immédiatement sur **Lancer le suivi maintenant**, il s'exécute encore
    avec la valeur précédente. Cliquez d'abord sur **Enregistrer**.

!!! info "Vous ne recevez jamais deux fois le même rappel"
    Si une tâche est déjà ouverte pour un lead, il n'y en a pas de deuxième — même si vous lancez le cycle
    dix fois. Si vous la clôturez et que le lead reste ensuite de nouveau en plan, une nouvelle tâche suit
    bien.

## Le journal des tournées

En bas de l'écran figure **Ce que les tournées automatiques ont fait**. Par tournée, vous voyez la **Dernière fois** qu'elle a été
exécutée et le **Résultat**, par exemple combien de tâches elle a créées. Si elle a échoué, **Échec** figure en rouge avec la raison.

| Tournée | Ce qu'elle fait |
|---|---|
| **Récupérer la banque** | Récupère les opérations de votre banque, comme **Récupérer à la banque** sur [Opérations bancaires](../finance/bank.md). Elle ne comptabilise rien. Uniquement avec la fonction **Envoi automatique des rappels** activée |
| **Prix d'articles planifiés** | Applique un [prix planifié](../inventory/articles.md#planifier-des-prix) à l'article le jour prévu |
| **Suivi des leads** | Une tâche pour un lead qui reste en plan |
| **Suivi des chantiers** | Des tâches pour la préparation d'un ordre de travail, et pour le post-calcul d'un projet réceptionné |
| **Suivi des devis** | Une tâche pour un devis envoyé sans réponse |
| **Suivi des demandes de prix** | Une tâche pour un fournisseur qui n'a pas répondu à une [demande de prix](../purchasing/price-requests.md#suivi). Uniquement avec la fonction **Demandes de prix** activée |
| **Suivi des achats** | Une tâche pour une [livraison en retard](../purchasing/purchase-orders.md#livraisons-en-retard), et une tâche pour commander le matériel avec le [signal matériel](../work/projects.md#la-fiche-de-projet) *pas tout commandé*. Uniquement avec la fonction **Suivi des achats** activée |
| **Délai par phase de projet** | Une tâche pour un projet qui dépasse le [délai de son statut de production](production-statuses.md) |
| **Heures dépassées par type de travail** | Une tâche pour un projet dont un type de travail dépasse ses [heures budgétées](../work/projects.md#heures-par-type-de-travail). Uniquement avec la fonction **Types de travail** activée |
| **Matériel dépassé par groupe d'articles** | Une tâche pour un projet dont un groupe d'articles dépasse son [matériel budgété](../work/projects.md#post-calcul-par-groupe-darticles). Uniquement avec la fonction **Post-calcul par groupe d'articles** activée |
| **Bon de livraison après le premier jour** | Le matin après le premier jour de travail d'un projet, un [bon de livraison](../inventory/delivery-notes.md#le-bon-de-livraison-apres-le-premier-jour-de-travail) **À livrer** avec les articles en stock qui ne sont pas encore partis sur le chantier, et une tâche pour le responsable. Elle ne livre rien. Uniquement avec la fonction **Bon de livraison après le premier jour de travail** activée |
| **Échéancier de facturation des devis** | Les factures de l'[échéancier de facturation](../sales/quotes.md#un-echeancier-de-facturation). Uniquement avec la fonction **Échéancier de facturation** activée |
| **Factures vers la comptabilité** | Chaque facture et note de crédit émise vers l'[adresse comptable](../settings/company-profile.md#adresse-comptable). Uniquement avec la fonction **Adresse comptable** activée |
| **Envoi automatique des rappels** | Le matin, ce qui part automatiquement ce jour-là et ce qui est retenu, et pourquoi. Ils partent tous les quarts d'heure après l'heure : une ligne s'ajoute dès qu'un rappel est parti ou a échoué. Voir [Envoi automatique](../sales/reminders.md#envoi-automatique). Uniquement avec la fonction **Envoi automatique des rappels** activée |
| **Préparer l'entretien** | Les visites d'entretien des contrats |
| **Prévenir les clients de leur entretien** | Les e-mails concernant une visite d'entretien |
| **Prévenir les clients de leur rendez-vous** | Les e-mails de [Prévenir le client](../crm/agenda.md#prevenir-le-client) |
| **Début de chantier au client** | Une tâche pour le responsable quand un chantier reçoit un début que le client ne connaît pas : voir [Le début de chantier au client](../work/projects.md#le-debut-de-chantier-au-client). Tourne aussi chaque quart d'heure. Uniquement avec la fonction **Début de chantier au client** activée |
| **Factures des contrats d'entretien** | Les factures des contrats d'entretien |

Avec **Exécuter maintenant** à côté d'une tournée, vous n'exécutez que cette tournée. Sous **Historique** figurent les fois
précédentes, avec l'indication **matin**, **en journée** (les rappels automatiques) ou **manuelle**.

## Devis envoyés

Un devis qui reste sur **Envoyé** sans réponse reçoit une tâche **Suivre le devis** pour la personne qui l'a envoyé par e-mail ou passé sur Envoyé.
Nimble n'envoie rien au client ; vous envoyez le rappel depuis le devis avec **Plus…** → **Envoyer un rappel** (voir
[Devis](../sales/quotes.md#une-tache-de-suivi-et-un-rappel)).

- **Suivre les devis sans réponse** active ou désactive ce suivi. **Par défaut, il est désactivé.** Les tâches existantes sont conservées.
- **Suivre après (jours)** : **7** par défaut, compté à partir du jour où le devis a été envoyé. Si vous le renvoyez, le compte
  recommence et une nouvelle tâche peut suivre.
- Un devis qui dépasse ce délai de plus de 30 jours ne reçoit plus de tâche : ce n'est plus un suivi mais un devis oublié. Vérifiez-le
  dans la [liste des devis](../sales/quotes.md).
- Chaque envoi donne une seule tâche, même si vous la terminez sans que le client réponde.
- Si le client a déjà accepté une autre variante du même devis, il n'y a plus de tâche.

Cliquez sur **Enregistrer** après une modification.

## Présenter personnellement les gros devis

Ce bloc n'apparaît que si la fonction **Présenter personnellement les gros devis** est activée dans [Fonctions](features.md).

Lorsqu'un devis part à partir du montant indiqué à **À partir de (hors TVA)**, le vendeur reçoit une tâche pour le présenter
personnellement dans les deux jours ouvrables. Sans vendeur, la tâche va à la personne qui a envoyé le devis. L'envoi par e-mail, la
présentation en ligne, **Marquer comme envoyé** et le glissement d'une carte vers **Envoyé** comptent tous ; un devis ne reçoit jamais
deux de ces tâches.

- **À partir de (hors TVA)** : **10 000 €** par défaut. Avec **0**, il n'y a jamais de tâche.

Cliquez sur **Enregistrer** après une modification.

## Rappel au client pour un devis sans réponse

Ce bloc n'apparaît que si la fonction **Rappel au client pour un devis sans réponse** est activée dans [Fonctions](features.md).

Si le client ne répond pas à un devis envoyé, il reçoit après le nombre de jours indiqué à **Après (jours)** un seul rappel par e-mail,
dans sa propre langue et avec le devis en PDF en pièce jointe. C'est le même e-mail que **Plus…** → **Envoyer un rappel** sur le devis ;
le texte se trouve dans [Modèles de mail](../settings/mail-templates.md), sous *Rappel d'un devis*.

- **Après (jours)** : **7** par défaut, comptés à partir de l'envoi.
- L'e-mail ne part qu'un jour ouvrable entre 9 et 18 heures, et pas pour un devis expiré.
- Si le client a déjà accepté une autre variante du même devis, il ne reçoit pas de rappel.
- Si vous avez déjà envoyé un rappel vous-même, il compte : le client n'en reçoit pas un second.
- Un devis qui a largement dépassé le délai au moment où vous activez la fonction ne reçoit plus de rappel.

Cliquez sur **Enregistrer** après une modification.

## Attribuer les leads automatiquement

Ce bloc n'apparaît que si la fonction **Attribuer les leads automatiquement** est activée dans [Fonctions](features.md).

Par [source de lead](lead-sources.md), vous choisissez un vendeur fixe. Un nouveau lead de cette source le reçoit comme responsable et
vendeur, même s'il arrive par votre site web ou un rendez-vous en ligne. Si quelqu'un a déjà choisi un responsable ou un vendeur à la
création, celui-ci reste. Avec **Personne**, rien ne change pour cette source.

Cliquez sur **Enregistrer** après une modification.

## Demandes de prix

Ce bloc n'apparaît que si la fonction **Demandes de prix** est activée dans [Fonctions](features.md).

Si un fournisseur ou un sous-traitant ne répond pas avant la date **Réponse avant le** d'une
[demande de prix](../purchasing/price-requests.md), la personne qui a envoyé la demande reçoit le lendemain une tâche, par
exemple *Demande de prix PA-2026-0001 sans réponse de Ventura Air Systems SRL*. La tâche se coche d'elle-même à la réponse ou au refus de ce
participant, à un choix et à une annulation. Nimble n'envoie rien au fournisseur.

- **Suivre les demandes de prix sans réponse** active ou désactive ce suivi. **Par défaut, il est activé.** Les tâches
  existantes sont conservées.

Cliquez sur **Enregistrer** après une modification.

## Achats

Ce bloc n'apparaît que si la fonction **Suivi des achats** est activée dans [Fonctions](features.md).

- **Suivre les livraisons en retard** : une commande qui n'est pas entièrement reçue le lendemain de sa date de livraison prévue
  donne une tâche. Voir [Livraisons en retard](../purchasing/purchase-orders.md#livraisons-en-retard). **Activé par défaut.**
- **Suivre les commandes de matériel** : dès qu'un projet reçoit le signal *Matériel : pas tout commandé* (voir [Matériel](#materiel)),
  le responsable du projet reçoit une tâche **Commander le matériel**. Elle se coche d'elle-même quand tout est commandé.
  **Activé par défaut.**
- **Responsable des commandes** : reçoit la tâche pour une livraison en retard d'une commande sans projet. Vide = une tâche sans
  responsable.

Les tâches existantes restent en place si vous décochez une case. Cliquez sur **Enregistrer** après une modification.

## Parc de matériel

Ce bloc n'apparaît que si la fonction **Matériel** est activée dans [Fonctions](features.md). Chaque matin, Nimble vérifie le
[matériel](../work/equipment.md#le-suivi). Chaque signal est activé par défaut, et chaque tâche se coche d'elle-même quand la raison
disparaît.

- **Suivre les contrôles et l'entretien** : un contrôle ou un entretien qui arrive à échéance dans les 30 jours donne une tâche au
  responsable du matériel. Si un contrôle a déjà expiré, la tâche reçoit la priorité **Haute**. La tâche se coche quand le résultat est
  saisi.
- **Suivre le matériel loué** : la veille du retour d'une pièce louée, le responsable du matériel reçoit une tâche. Elle se coche quand
  la pièce n'est plus louée ou reçoit une date plus tardive.
- **Suivre le matériel sur les projets terminés** : s'il reste du matériel sur un projet réceptionné ou terminé, le responsable du
  projet reçoit une tâche pour le récupérer. Elle se coche quand tout est revenu.
- **Suivre le matériel défectueux** : une pièce reprise en état défectueux donne une tâche au responsable du matériel. Elle se coche
  quand la pièce est de nouveau en ordre ou part en réparation.
- **Responsable du matériel** : reçoit les tâches des contrôles, du matériel loué et défectueux. Vide = une tâche qui figure sous
  **Personne** dans la liste des tâches.

Les tâches existantes restent en place si vous décochez une case. Cliquez sur **Enregistrer** après une modification.

## Capacité insuffisante

Ce bloc n'apparaît que si la fonction **Avertir en cas de capacité insuffisante** est activée sous [Fonctions](features.md).
Chaque matin, Nimble vérifie les semaines à venir, avec les mêmes chiffres que la vue **Capacité** du
[planning](../work/planning.md). Une semaine est trop chargée quand plus d'heures sont planifiées que d'heures disponibles :
la cellule rouge de cette vue.

- **Planificateur** : reçoit chaque matin une tâche **Capacité insuffisante** par semaine trop chargée, avec ce qui est
  planifié et disponible et le nombre d'heures de trop. Si la fonction **Types de travail** est activée, il y a une tâche par
  semaine et par type de travail ; sinon une par semaine pour toutes les équipes ensemble. Quand la semaine est de nouveau en
  ordre, Nimble coche la tâche. Si le planificateur coche lui-même une tâche alors que la semaine est encore trop chargée, il
  n'en reçoit pas de nouvelle pour cette semaine.
- **Nombre de semaines à l'avance** : combien de semaines Nimble regarde à l'avance, cette semaine comprise. De 1 à 12 ; 4 par
  défaut.

L'avertissement fonctionne aussi quand la fonction **Capacité** est désactivée, mais la tâche renvoie à cette vue : activez donc
de préférence les deux.

Tant qu'aucun planificateur n'est choisi, Nimble ne crée pas de tâches ; le bloc l'indique en orange. Cliquez sur
**Enregistrer** après une modification.

## Contrats d'entretien

Le même tour prépare les visites de vos [contrats d'entretien](../work/maintenance.md).

- **Préparer (jours avant)** : autant de jours avant la prochaine visite, Nimble prépare le matin un ordre de travail dans
  **À planifier** sur le tableau de planning, avec une tâche pour le responsable du projet. Par défaut **30 jours**.
- **Avertir le client de sa visite d'entretien** : un e-mail lorsque la visite est préparée (*nous vous contactons*), et une
  confirmation dès qu'elle a un jour sur le tableau de planning. **Par défaut, c'est désactivé.** Par contrat, vous le désactivez
  encore dans l'onglet Entretien du projet ; les textes se trouvent dans **Modèles de mail**.

Cliquez sur **Enregistrer** après une modification.

## Demandes d'intervention

Cinq réglages pour les [demandes d'intervention](../work/service-requests.md) :

- **Type de projet pour un nouveau projet** : si une demande d'intervention reçoit un ordre de travail et que le client n'a pas de
  projet en cours, Nimble crée un projet de ce type. Vide : le nouveau projet n'a pas de type, sauf si vous en choisissez un dans la
  fenêtre.
- **Avertir le client de sa demande d'intervention** : un accusé de réception pour une nouvelle demande (dans la fenêtre avec une
  case à cocher), et une confirmation dès que l'ordre de travail a un jour au planning. **Par défaut, c'est activé.** Les textes se
  trouvent dans **Modèles de mail**.
- **Les clients peuvent signaler une panne dans le portail** : un client qui a accès au
  [portail pour vos clients](../crm/portaal-voor-klanten.md#signaler-une-panne) signale lui-même une panne pour l'une de ses
  installations, avec des photos, et suit le statut dans **Mes signalements**. La demande arrive comme une demande du bureau. **Par
  défaut, c'est désactivé.**
- **Toute personne disposant de l'autocollant peut signaler une panne** : celui qui scanne
  l'[autocollant QR](../work/installations.md#lautocollant-qr) d'une installation signale une panne sans se connecter : nom, téléphone, le
  problème et des photos. La demande arrive avec le canal **Autocollant QR** ; rappelez le demandeur avant de planifier une visite. Voir
  [Un signalement via l'autocollant QR](../work/service-requests.md#un-signalement-via-lautocollant-qr). **Par défaut, c'est
  désactivé.**
- **Responsable des demandes du portail et de l'autocollant** : qui reçoit une demande du portail ou de l'autocollant si le client n'a
  pas de responsable. Vide : la tâche **Traiter la demande d'intervention** reste sans responsable.

La confirmation du jour ne part pas seulement le matin : Nimble vérifie tous les quarts d'heure si un ordre de travail d'une demande a
reçu un jour.

Cliquez sur **Enregistrer** après une modification.

## La phase du lead suit

Un lead peut passer automatiquement à une phase suivante :

- **Après un rendez-vous vers** : la phase pour un lead qui a un rendez-vous dans l'agenda.
- **Après un devis envoyé vers** : la phase pour un lead dont un devis a été envoyé.

Avec la fonction **Le lead suit le devis** activée sur la page [Fonctions](features.md), deux choix s'ajoutent :

- **Après un nouveau devis vers** : la phase pour un lead à partir duquel un devis a été créé.
- **Lead perdu quand tous ses devis sont refusés** : dès que le dernier devis d'un lead ouvert est refusé, à la main ou en ligne par
  le client, le lead passe à la phase Perdu. S'il reste un devis en brouillon, envoyé ou accepté, il ne bouge pas. La raison de la
  perte devient *Devis refusé* avec le numéro du devis ; vous pouvez la modifier ensuite.

Choisissez **pas automatiquement** pour changer la phase vous-même. Un lead ne fait qu'avancer : s'il est déjà plus loin, ou s'il
est gagné, perdu ou en pause, il ne bouge pas. Un devis accepté fait toujours passer le lead à Gagné, même sans ces choix. Le
changement figure dans l'historique du lead. Voir aussi
[La phase suit le rendez-vous et le devis](../crm/leads.md#la-phase-suit-le-rendez-vous-et-le-devis).

## La phase du projet suit

Ce bloc n'apparaît que si la fonction **La phase du projet suit** est activée (voir [Fonctions](features.md)). Un projet passe
alors de lui-même à un **statut de production** suivant lorsqu'il se passe quelque chose. Pour chaque événement, vous choisissez le
statut, ou **pas automatiquement** :

| Événement | Quand |
|---|---|
| **Après l'acceptation d'un devis vers** | Un devis du projet est accepté |
| **Après la première commande au fournisseur vers** | La première commande avec une ligne pour le projet |
| **Quand toutes les commandes sont réceptionnées vers** | Tout ce qui a été commandé pour le projet est réceptionné |
| **Après la planification vers** | Le projet figure sur le [planning](../work/planning.md) |
| **Au début du chantier vers** | Le premier jour planifié est atteint, ou il existe déjà un bon de travail |
| **Quand le début est confirmé au client vers** | Uniquement avec la fonction **Début de chantier au client** : **Prévenir le client** ou **Pas nécessaire** sur le projet. Voir [Le début de chantier au client](../work/projects.md#le-debut-de-chantier-au-client) |
| **Après la réception vers** | La date **Réceptionné le** est atteinte |
| **Après la facture finale vers** | La facture émise après laquelle le montant facturé atteint le montant convenu : les devis acceptés plus les travaux supplémentaires, comme sur la fiche du projet |

Seul un projet **actif** avance, et uniquement **vers l'avant** : plus loin dans l'ordre de **Administration** › **Projets** ›
**Statuts de production**. Si le projet est déjà plus loin, il ne bouge pas. Si deux choses arrivent en même temps, le projet passe
au statut placé le plus loin dans la liste.

Chaque événement compte **une seule fois** par projet. Si vous remettez vous-même un projet en arrière, le même événement ne le
déplace plus. Un projet **en attente** n'avance que lorsqu'il redevient actif.

À chaque changement, une note figure sur le projet, sous **Journal** › **Notes**, avec la raison, par exemple *Passé à
« Réceptionné » après la réception du 06/12/2026*. Le changement lui-même figure dans l'**Historique**. Si un changement échoue,
parce que le statut choisi a été supprimé ou que quelqu'un vient de déplacer le projet, une note le dit aussi. Un statut supprimé
reste dans la liste avec *(supprimé)* derrière, jusqu'à ce que vous en choisissiez un autre.

**Projet sur Terminé après la facture finale** (désactivé par défaut) met aussi, après la facture finale, le **Statut** du projet
sur **Terminé**, dès qu'aucun ordre de travail n'est encore ouvert et que rien n'est plus planifié à partir d'aujourd'hui.
Jusque-là, une note figure sur le projet et Nimble réessaie chaque matin.

À l'activation de la fonction, ce que chaque projet a déjà atteint compte comme vu : rien ne bouge. Seul ce qui se passe ensuite
déplace un projet.

Si la fonction **Prêt avant de démarrer** est aussi activée et que le suivi amène un projet au statut du démarrage alors qu'il
n'est pas prêt, la note de ce changement le dit aussi, avec les points qui étaient encore ouverts.

!!! tip "Choisissez les statuts dans l'ordre du travail"
    Comme un projet ne fait qu'avancer, cela fonctionne le mieux quand l'ordre des **Statuts de production** suit l'ordre du travail.
    Si vous choisissez après la réception un statut placé plus haut dans la liste que celui du début du chantier, rien ne se passe
    après la réception.

## Prêt avant de démarrer

Ce bloc n'apparaît que lorsque la fonction **Prêt avant de démarrer** ou **Check-list par phase du projet** est activée (voir [Fonctions](features.md)). Sous
**Statut de production qui marque le démarrage**, vous choisissez le statut de production avec lequel le chantier commence
pour votre entreprise, par exemple **En cours**.

Avec la fonction **Prêt avant de démarrer** activée, si quelqu'un amène un projet à ce statut alors qu'il n'est pas prêt, sur la fiche ou sur le tableau, Nimble demande un motif.
C'est aussi toujours le cas quand quelqu'un passe un ordre de travail sur **En cours**. Si vous choisissez **Aucun : uniquement
l'ordre de travail**, Nimble ne le demande que pour l'ordre de travail. Le motif est ajouté en note au projet. Rien n'est
bloqué. Voir [Démarrer quand même](../work/projects.md#demarrer-quand-meme).

Avec la fonction **Check-list par phase du projet**, ce même choix indique aussi quels points de la check-list ne sont nécessaires qu'après le
début. Voir [Des points pour une phase ultérieure](../work/projects.md#des-points-pour-une-phase-ulterieure).

## Suivi des chantiers

Nimble place à temps une tâche dans la liste des tâches pour chaque chantier planifié. Vous choisissez ici combien de jours avant le début du
chantier.

| Champ | La tâche | Par défaut |
|---|---|---|
| **Contacter le client (jours)** | Appeler le client ou lui écrire au sujet du début | 7 |
| **Terminer la préparation (jours)** | Terminer la préparation du chantier | 3 |
| **Contrôle prêt à démarrer (jours)** | Vérifier si le chantier peut commencer | 1 |

Vous choisissez un nombre de 0 à 60. Videz un champ pour ne plus recevoir cette tâche. Les trois tâches sont indépendantes l'une de l'autre.

Le **Contrôle prêt à démarrer** détermine aussi à partir de quel jour un chantier qui n'est pas prêt figure sous **Pas prêt à démarrer**, sur le
[tableau de planning](../work/planning.md) et le tableau de bord.

## Rendez-vous avec les clients

**Rappel la veille (heure)** est l'heure à laquelle un client reçoit un rappel par e-mail la veille de son rendez-vous, pour un
rendez-vous avec [Prévenir le client par e-mail](../crm/agenda.md#prevenir-le-client). Par défaut, c'est 17 heures. Vide =
pas de rappel ; la confirmation et les e-mails en cas de modification ou d'annulation restent.

## Matériel

**Signal (semaines avant le début)** : autant de semaines avant le premier jour planifié, Nimble affiche sur le
[projet](../work/projects.md#la-fiche-de-projet) et le [tableau de planning](../work/planning.md#le-tableau) *Matériel : pas tout
commandé* ou *Matériel : pas tout reçu* s'il manque encore du matériel. Par défaut, c'est 2. Avec 0, le signal est désactivé.

## Où arrivent les tâches

- Dans l'écran **Tâches** (**CRM → Tâches**). Un lead sans responsable donne une tâche sans responsable ;
  dans le filtre sur le responsable, vous trouvez ces tâches sous **Personne**.
- Sur la fiche du lead elle-même, sous **Journal** › **Tâches**.

!!! tip "Veillez à ce que chaque lead ait un responsable"
    Une tâche sans responsable n'est au nom de personne. Celui qui filtre l'écran **Tâches** sur son propre
    nom ne la voit pas. Le suivi a bien tourné, mais le lead reste aussi invisible qu'avant.

    Vous l'imposez via [Phases de lead](lead-status.md) : définissez **Responsable** comme champ obligatoire
    sur la phase où cela commence à compter — par exemple à partir de *Qualifié*. Dès lors, aucun lead ne peut
    avancer sans que quelqu'un le suive.

## Voir aussi

- [Leads](../crm/leads.md)
- [Tâches](../crm/tasks.md)
- [Devis](../sales/quotes.md)
- [Projets](../work/projects.md)
