# Relations

Sur l'écran **Relations**, vous gérez les clients et fournisseurs de votre entreprise. Une relation peut être **client**, **fournisseur**, ou les deux à la fois.

## Ouvrir l'écran

Cliquez sur **CRM → Relations** dans la barre latérale.

![Le journal ouvert à côté de la liste des relations, avec les contacts du client choisi.](images/relatielijst-rail-fr.png)

## La liste

| Colonne | Signification |
|---|---|
| **Nom** | Nom d'entreprise ou nom d'affichage |
| **Numéro de TVA** | Numéro d'entreprise |
| **Commune** | Code postal et commune réunis |
| **Langue** | La langue des documents de cette relation |
| **Type** | Badges Client / Fournisseur |
| **Téléphone** | Le numéro fixe de la relation |
| **E-mail** | L'adresse e-mail générale. Affichez cette colonne avec **Choisir les colonnes** au-dessus de la liste |
| **Créé le** | Date de création de la fiche |

![La liste des relations avec les colonnes Nom, Numéro de TVA, Commune, Téléphone, Langue, Type et Créé le.](images/relaties-lijst-fr.png)

- **Rechercher** — tapez dans la barre de recherche. Nimble cherche dans le nom, le numéro client, le numéro de TVA, la commune, la langue, le
  type, le téléphone, le GSM et l'e-mail ; si vous tapez plusieurs mots, chaque mot doit figurer quelque part dans la ligne (*gand srl* trouve les SRL à Gand). Un
  numéro de TVA se trouve aussi dans une autre écriture : *8745.519.010* trouve *BE8745519010*. La recherche se fait dans la base
  de données, elle reste donc aussi rapide avec des milliers de relations.
- **Trier** — cliquez sur le titre d'une colonne.
- **Filtrer** — par colonne, comme dans les autres listes. Voir [Filtrer les listes](lijsten-filteren.md). Nimble filtre parmi toutes les
  relations, pas seulement parmi les lignes affichées.
- **Exporter** — exportez la liste vers Excel ou CSV, avec la recherche, les filtres et le tri choisis. Une exportation contient au plus
  5.000 relations ; s'il y en a plus, Nimble indique que le fichier n'est pas complet. Affinez alors votre recherche.
- **Nouveau** — cliquez sur **Nouvelle relation**.
- **Importer** importe une liste de relations depuis Excel ou CSV. Vous voyez le bouton si la fonction
  [Importer des données](administration/data-import.md) est activée et que vous pouvez modifier les relations.
- **Modifier** — **double-cliquez** une ligne pour ouvrir la fiche.
- **Journal** — cliquez à droite sur le rail **Journal** pour le côté de la relation sélectionnée. Il comporte sept onglets :
    - **Contacts** — qui contacter chez ce client. Les adresses e-mail et les numéros sont cliquables, ce qui vous permet d'appeler ou d'écrire sans ouvrir la fiche. Cliquez une carte pour ouvrir la fiche de contact. Si vous pouvez modifier les relations, **Nouvelle personne de contact** en crée une directement liée à ce client.
    - **Tâches** — ce qui doit encore être fait.
    - **Rendez-vous** — les rendez-vous avec ce client dans l'agenda. Voir [Agenda](crm/agenda.md).
    - **Notes** — ce que vous notez vous-même sur ce client. Voir [Notes](notities.fr.md).
    - **Pièces jointes** — documents et photos liés à ce client. Voir [Pièces jointes](bijlagen.fr.md).
    - **E-mails** — ce qui a été envoyé à ce client, comme les rappels. Cliquez sur un e-mail pour le lire.
    - **Historique** — qui a modifié quel champ de ce client, et quand. En lecture seule.

## La fiche de relation

À gauche figurent les onglets **Général** et **Personnes de contact**, pour une relation enregistrée aussi **Adresses**, et pour un client aussi **Accords de prix**, **Portail** et **Installations**. À droite figure l'onglet **Journal** avec ce qui est rattaché à ce client : **Tâches**, **Rendez-vous**, **Notes**, **Pièces jointes**, **E-mails** et **Historique**. Voir [Travailler avec une fiche](fiches.fr.md#onglets).

Si un autre logiciel a créé le client via la connexion avec Nimble (l'API), **Créé via** suivi du nom de ce logiciel figure à côté du nom. Tant que personne pouvant modifier les relations n'a ouvert la fiche, la cloche en haut à droite indique *1 nouveau client créé via l'API*. Un tel logiciel ne peut pas créer un second client avec le même numéro de TVA ou la même adresse e-mail. Il ne peut pas non plus modifier le client : cela se fait dans Nimble.

Les boutons **Enregistrer**, **Annuler** et **Supprimer** se trouvent en bas et valent pour **Général** et **Personnes de contact** ensemble — vous pouvez donc enregistrer depuis l'un ou l'autre de ces onglets. Sur un onglet du journal, ils ne s'affichent pas.

L'onglet **Général** est divisé en blocs.

### Chiffres en haut de la fiche client

Ces vignettes apparaissent pour un client, si votre entreprise active la fonction **Chiffres sur la fiche client**. Voir
[Fonctions](administration/features.fr.md).

| Vignette | Ce qu'elle compte | Un clic ouvre |
|---|---|---|
| **Devis** | Les devis de ce client. Pour un devis en plusieurs versions, seule la plus récente compte. | Les devis de ce client |
| **Projets** | Tous les projets de ce client, y compris les projets terminés. | Les projets de ce client |
| **Factures** | Toutes les factures de ce client, y compris un brouillon. Les notes de crédit ne comptent pas. | Les factures de ce client |
| **Encours** | Ce que le client doit encore payer, TVAC. Si une partie est échue, ce montant est indiqué. | Les factures ouvertes de ce client |

![Les quatre vignettes en haut d'une fiche client : Devis, Projets, Factures et Encours.](images/relatie-cijfers-fr.png)

Au-dessus de la liste figure alors **Filtré sur le client** avec son nom. Avec **Effacer le filtre**, vous revoyez la liste de tous
les clients.

Vous ne voyez que les vignettes auxquelles vous avez droit : sans accès aux factures, **Factures** et **Encours** n'apparaissent pas.

### Bloc Identification

| Champ | Explication |
|---|---|
| **Nom** | Obligatoire. Nom d'entreprise ou nom d'affichage. |
| **Numéro de relation** | Attribué automatiquement (`K0001`, `K0002`, …) si vous le laissez vide. Si vous saisissez vous-même une valeur, elle est conservée — les numéros existants de votre ancien logiciel ne sont pas écrasés. |
| **Forme juridique** | Liste de choix (SRL, SA, ASBL …). Recherchez en tapant. |
| **Numéro de TVA** | Numéro d'entreprise, avec le bouton **Récupérer** à côté. Nimble vérifie le numéro : un numéro belge compte 10 chiffres avec un chiffre de contrôle correct, un numéro étranger commence par le code pays (p. ex. NL). S'il n'est pas valide, un message apparaît sous le champ et la fiche n'est pas enregistrée. Un particulier laisse le champ vide. |

![Le bloc Identification d'une fiche de relation, avec nom, forme juridique, numéro de relation et numéro de TVA.](images/relatie-blok-identificatie-fr.png)

#### Récupérer les données de la BCE

Saisissez le numéro de TVA et cliquez sur **Récupérer**. Le nom, la rue, le numéro, le code postal, la commune et le pays sont remplis avec les données de la Banque-Carrefour des Entreprises. Si le numéro n'existe pas, un message s'affiche et la fiche reste inchangée.

Sous le bouton figure ensuite l'origine des données : la source, la date des données et s'il s'agit du siège social ou d'un établissement. S'il s'agit d'une personne physique, il est aussi indiqué que vous ne pouvez pas utiliser les données pour du marketing direct. Si la BCE n'est pas joignable, l'écran affiche **La BCE n'est pas joignable pour le moment. Réessayez plus tard.** et tout reste inchangé.

#### Cette relation existe-t-elle déjà ?

À l'enregistrement d'une **nouvelle** relation, Nimble vérifie s'il existe déjà une relation avec le même
**numéro de TVA**, la même **adresse e-mail** ou le même **numéro de téléphone**, ou avec le même **nom et code
postal**. Le numéro de TVA et le numéro de téléphone comptent comme identiques même écrits autrement :
*BE 0123.456.749* et *0123456749*, ou *0471 12 34 56* et *+32 471 12 34 56*. En cas de correspondance, la fenêtre
**Cette relation existe peut-être déjà** s'ouvre, avec chaque relation trouvée et la raison. Le nom ouvre la fiche
de cette relation dans un nouvel onglet.

- **Annuler** — rien n'est enregistré.
- **Enregistrer quand même** — vous savez qu'il s'agit d'une autre, par exemple un deuxième établissement.

#### Un autre numéro de TVA

Si vous modifiez le numéro de TVA d'une relation qui a déjà des factures ou des notes de crédit émises, Nimble
demande d'abord une confirmation à l'enregistrement. Un autre numéro de TVA est le plus souvent une autre entreprise,
et mieux vaut la créer comme nouvelle relation : les factures de l'entreprise précédente restent ainsi à son nom, et
une note de crédit sur l'une d'elles lui est adressée. Une autre écriture du même numéro ne compte pas comme un autre
numéro, et compléter un premier numéro non plus.

- **Ne pas enregistrer** — rien n'est enregistré.
- **Enregistrer quand même** — le numéro est correct, par exemple parce que le précédent était erroné.

### Bloc Adresse

| Champ | Explication |
|---|---|
| **Rue** et **N°** | Texte libre. |
| **Code postal** | Liste de recherche — tapez un code postal ou un nom de commune. La commune est remplie automatiquement. Si **Pays** indique un autre pays que la Belgique, vous tapez simplement le code postal vous-même. |
| **Commune** | Découle du code postal. Vous pouvez encore l'adapter ensuite, par exemple pour une section de commune. |
| **Pays** | Liste de recherche avec la liste des pays. Pour une nouvelle relation, le pays de votre fiche d'entreprise est déjà rempli (le plus souvent la Belgique) ; adaptez-le pour une relation étrangère. Sans pays, aucune facture électronique ne part via Peppol. |

![Le bloc Adresse avec rue, numéro, code postal, commune et pays.](images/relatie-blok-adres-fr.png)

!!! tip "Cherchez dans le champ Code postal, aussi par nom"
    Vous ne connaissez pas le code postal ? Tapez le nom de la commune dans le champ **Code postal** — par exemple *Roesel* — et choisissez *8800 Mouscron*. La commune est alors correcte d'emblée.

### Bloc Contact

| Champ | Explication |
|---|---|
| **E-mail** | Optionnel, mais s'il est rempli, il doit être valide — le message apparaît pendant la saisie. Pour plusieurs adresses, séparez-les par `;` ou `,`. |
| **Site web** | Optionnel. Texte libre, par exemple `www.entreprise.be`. |
| **Téléphone** | Optionnel, mais s'il est rempli, il doit s'agir d'un numéro de téléphone valide. |
| **GSM** | Un deuxième numéro. Optionnel, avec la même règle que **Téléphone**. |

!!! note "Remarques sur une relation"
    Sous **Journal** › **Notes** peut figurer une note *Opmerkingen* : les remarques libres connues pour cette relation.

#### L'adresse e-mail pour les factures

Si la fonction **Adresse e-mail de facturation par client** est activée sur la page [Fonctions](administration/features.md),
le champ **Adresse e-mail pour les factures** figure sous **E-mail** pour un client. Indiquez-y par exemple l'adresse de sa
comptabilité. S'il est rempli, il doit être valide ; séparez plusieurs adresses par `;` ou `,`.

Une adresse de facturation de l'onglet **Adresses** peut aussi recevoir sa propre adresse e-mail pour les factures. Quand
vous envoyez une facture, une note de crédit ou un rappel par e-mail, Nimble propose dans **À** la première adresse
remplie :

1. l'adresse e-mail de l'adresse de facturation du document ;
2. l'adresse e-mail pour les factures de la fiche ;
3. l'**E-mail** habituel de la fiche.

Un devis part toujours à l'**E-mail** habituel. Dans **À**, vous adaptez encore l'adresse pour ce seul e-mail.

### Bloc Classification

| Champ | Explication |
|---|---|
| **Catégorie** | Catégorie de client issue de l'**Administration**. Recherchez en tapant. |
| **Source** | Comment cette relation vous a connu. La même liste que la **source du lead**, afin qu'un lead converti conserve son origine. |
| **Responsable** | L'interlocuteur fixe au sein de votre équipe. |
| **Langue des documents** | Obligatoire. Détermine la langue des devis, factures et e-mails pour ce client, indépendamment de la langue dans laquelle vous travaillez. |
| **Délai de paiement (jours)** | Le nombre de jours dont ce client dispose pour payer. Il détermine l'échéance proposée sur une nouvelle facture. Vide = le standard de votre entreprise, à régler sur la fiche d'entreprise. **0 signifie au comptant** — ce qui n'est pas la même chose que vide. |
| **Escompte pour paiement comptant (%)** | Le pourcentage d'escompte habituel que ce client retient s'il paie rapidement. S'il retient un escompte et une garantie, Nimble répartit la différence lors du paiement (voir [Escompte et garantie sur un seul paiement](sales/invoices.md#escompte-et-garantie-sur-un-seul-paiement)). Vide = le standard de votre entreprise. **0 signifie pas d'escompte pour ce client**, même si la fiche d'entreprise en prévoit un. N'apparaît pas sur la facture. |
| **Pas de rappels automatiques** | Uniquement pour un client, et uniquement avec la fonction **Envoi automatique des rappels** activée. Voir ci-dessous. |
| **Client** / **Fournisseur** | Cochez ce qui s'applique — les deux sont possibles. |
| **Actif** | Décocher ne masque pas automatiquement la relation dans toutes les listes ; utilisez-le comme marqueur de statut. |

![Le bloc Classification avec catégorie, source, responsable, langue des documents, Délai de paiement (jours) et Escompte pour paiement comptant (%) tous deux vides avec l'indication standard de l'entreprise, la case Pas de rappels automatiques avec son explication, et les cases Client, Fournisseur et Actif.](images/relatie-blok-classificatie-fr.png)

#### Pas de rappels automatiques

Si la fonction **Envoi automatique des rappels** est activée sur la page [Fonctions](administration/features.md), un client porte
la case **Pas de rappels automatiques**. Cochée, ce client ne reçoit jamais de rappel automatique ; vous les envoyez vous-même sous
[Rappels](sales/reminders.md#envoi-automatique). Pratique pour une administration, un syndic avec un cycle de paiement fixe ou un
grand client régulier. Modifier la case demande, en plus du droit de modifier les relations, le droit de modifier les factures.

### Bloc Paiement

Ce bloc ne figure que pour un fournisseur, et seulement si la fonction **Fichier de paiement (SEPA)** est activée sur la page
[Fonctions](administration/features.md).

| Champ | Explication |
|---|---|
| **IBAN** | Le compte sur lequel vous payez ce fournisseur, dans un [fichier de paiement](purchasing/payments.md). |
| **BIC** | Nécessaire uniquement pour un compte hors de l'Espace économique européen. |

![Le bloc Paiement de Sanitaire Dépôt Belgique SRL avec l'IBAN BE24 3630 4123 4538, un BIC vide et l'explication qu'une facture Peppol complète le compte s'il est vide, et qu'une facture qui demande un autre compte ne le modifie jamais.](images/relatie-blok-betalen-fr.png)

- Si une facture arrive par Peppol avec un compte et que l'IBAN est encore vide, Nimble le complète.
- Si une facture demande un autre compte, l'IBAN ne change pas de lui-même. La facture et la page Payer affichent alors un
  avertissement. Vérifiez un nouveau numéro auprès du fournisseur avant de l'adapter ici : un autre numéro de compte sur une facture
  est la forme la plus connue de fraude à la facture.
- Un IBAN ou un BIC non valide empêche l'enregistrement. Le message indique ce qui ne va pas.
- Chaque modification du compte figure dans le [journal d'audit](administration/audit-log.md), avec l'ancien et le nouveau compte.

Le bloc **Numéros de compte de ce fournisseur** ci-dessous est autre chose : il contient les comptes que Nimble a appris lors du
lettrage, pour reconnaître un paiement. C'est vers le compte du bloc **Paiement** que part l'argent.

### Bloc TVA sur les devis et factures

Ce bloc apparaît pour un client, si votre entreprise active la fonction **TVA par client**. Voir la page
[Fonctions](administration/features.md).

| Champ | Explication |
|---|---|
| **Code TVA de ce client** | Le code TVA par lequel commence chaque nouveau devis et chaque nouvelle facture pour ce client. Vide (*Pas de code fixe*) : le premier code de votre liste de codes TVA. |

![Le bloc TVA sur les devis et factures de Dewez Intérieur SRL avec le code TVA MC, TVA reportée, cocontractant, 0 %, et l'explication que chaque nouveau devis et chaque nouvelle facture commence par ce code.](images/relatie-blok-btw-fr.png)

Sur le devis ou la facture, vous pouvez encore modifier le code par ligne. Un devis ou une facture qui existe déjà ne change
pas. Chaque modification figure dans l'**Historique** de la relation.

**Pour un nouveau numéro de TVA belge**, Nimble demande à l'enregistrement si vous voulez définir le code d'autoliquidation
(cocontractant) pour ce client. Avec **Non, pas de code fixe**, vous enregistrez la fiche sans code.

!!! warning "Un numéro de TVA ne suffit pas"
    L'autoliquidation vaut pour des travaux immobiliers, chez un client qui dépose lui-même des déclarations TVA. Une école, une
    association ou un syndic a parfois un numéro, mais ne dépose pas de déclaration. En cas de doute, demandez à votre comptable.

#### Compléter le code TVA des clients existants

1. Dans la liste **Relations**, cliquez sur **Compléter la TVA par client**.
2. Vous voyez chaque client avec un numéro de TVA et sans code TVA. **Sur les factures jusqu'ici** montre la TVA déjà appliquée.
3. Choisissez le code TVA en haut, et cochez les clients qui doivent le recevoir. Les clients avec un numéro belge qui ont déjà
   reçu des factures, toujours sans TVA, sont déjà cochés.
4. Cliquez sur **Appliquer**.

Un client qui a déjà un code TVA ne figure pas dans la liste et ne change pas.

### Bloc Factures d'achat

Ce bloc n'apparaît que pour un fournisseur, et uniquement si la fonction **Lignes sur les factures d'achat** est activée sur
la page [Fonctions](administration/features.md).

| Champ | Explication |
|---|---|
| **TVA sur les lignes** | La TVA que reçoit chaque nouvelle ligne d'une facture d'achat de ce fournisseur, y compris une ligne proposée par l'IA. Vide (*Comme sur la facture*) : la TVA de la facture elle-même. |

Choisissez par exemple **Autoliquidation** pour un sous-traitant étranger qui écrit *exonéré* sur sa facture parce qu'il est
exonéré dans son propre pays. Si l'IA lit une facture avec une autre TVA, le message indique ce que mentionnait le document.
Une ligne déjà présente ne change pas. Chaque modification figure dans l'**Historique** de la relation. Voir
[Saisir les lignes](purchasing/purchase-invoices.md#saisir-les-lignes).

### Bloc Numéros de compte de ce client

Ce bloc n'apparaît que pour un client dont Nimble connaît déjà un numéro de compte. Nimble apprend ces numéros lors du
[lettrage](finance/reconciliation.md) : quand vous enregistrez un paiement sur des factures d'un seul client, Nimble
apprend le numéro de compte d'où provient l'argent. Un paiement suivant depuis ce compte est alors reconnu comme venant
de ce client, même si la banque écrit le nom autrement.

Si un compte n'appartient pas à ce client, par exemple parce qu'une fiduciaire a payé une fois pour lui, cliquez sur
**Supprimer**. Nimble n'utilise alors plus ce compte pour reconnaître le client et ne l'apprend plus à nouveau.

Pour un fournisseur, le bloc s'appelle **Numéros de compte de ce fournisseur**. Nimble apprend ces numéros lors du lettrage des
[paiements aux fournisseurs](finance/reconciliation.md#paiements-aux-fournisseurs) : le numéro de compte vers lequel l'argent est parti.

### Bloc Issu d'un lead

Ce bloc n'apparaît que pour une relation née d'un **lead**, et uniquement si vous êtes autorisé à consulter les leads. Il affiche, en lecture seule : numéro de lead, statut, type de demande, ampleur, budget, timing, urgence, prochaine action avec sa date, et la date de création du lead. Les champs que le lead n'avait pas restent absents.

Si des documents étaient joints au lead, ils figurent en bas du bloc sous **Documents de la demande**. Cliquez sur un nom pour ouvrir le fichier. Les documents restent conservés sur le lead.

Le numéro de lead est un lien : cliquez dessus pour ouvrir le lead lui-même. Si le client est revenu plus tard avec une nouvelle demande, ces leads figurent en bas sous **Demandes ultérieures de ce client**, la plus récente en premier, chacune avec son numéro, son type de demande, son statut et sa date. Le bloc lui-même affiche toujours le premier lead : c'est de là que vient le client.

![Un client issu d'un lead, avec le bloc complet Issu d'un lead.](images/relatie-herkomst-lead-fr.png)

!!! note "Pourquoi pas simplement des champs sur le client ?"
    Le budget, le timing et l'urgence décrivent une demande, pas un client — après le premier devis, ils ne sont plus exacts. Ils restent donc rattachés au lead, mais vous les retrouvez ici sans devoir passer par l'écran des leads.

### Bloc Participe aux projets

Avec la fonction **Parties d'un projet** activée, ce bloc montre sur quels projets cette relation a un rôle, par exemple les projets d'un
architecte. Cliquez sur le numéro du projet pour l'ouvrir. Le bloc n'apparaît que s'il existe un tel projet et que vous pouvez consulter les
projets. Vous ajoutez une partie [sur le projet même](work/projects.md#les-parties-dun-projet).

### Onglet Personnes de contact

Vous gérez ici qui répond chez ce client. Le nombre figure dans le titre de l'onglet, ce qui vous évite de l'ouvrir pour savoir si quelqu'un y est lié.

Pour une nouvelle relation, vous lisez ici : *Enregistrez d'abord la relation ; vous pourrez ensuite y lier des personnes de contact.*

![L'onglet Personnes de contact avec deux personnes liées, leur rôle et leur e-mail.](images/relatie-contactpersonen-fr.png)

| Colonne | Explication |
|---|---|
| **Personne** | Le nom. Cliquez dessus pour ouvrir la fiche de la personne : c'est là que vous modifiez la personne elle-même (voir [Personnes de contact](crm/contactpersonen.fr.md)). |
| **Rôle** | Ce que cette personne fait dans **cette** entreprise. La même personne peut avoir un autre rôle ailleurs. |
| **E-mail** | Une adresse différente de celle de la personne. Laissez vide pour utiliser l'adresse personnelle — elle apparaît en gris dans le champ. |
| **GSM** | Celui de la personne, pour information. Vous le modifiez sur la fiche de la personne. |

- **Lier** — choisissez une personne dans la liste de recherche en bas et cliquez sur **Lier**.
- **Délier** — supprime le lien. La personne elle-même subsiste ; elle peut travailler dans une autre entreprise.

!!! note "Tout est enregistré avec Enregistrer"
    Les liens, les rôles et les adresses e-mail ne sont écrits qu'au moment où vous cliquez sur **Enregistrer**. **Annuler** laisse tout en l'état.

### Onglet Adresses

L'adresse principale de la relation figure dans le bloc **Adresse** de l'onglet **Général**. L'onglet **Adresses** contient
les adresses qui s'y ajoutent : une adresse de facturation distincte, un entrepôt où vous livrez, un site. L'onglet apparaît
dès que la relation est enregistrée, pour un client comme pour un fournisseur. Le nombre d'adresses figure dans le titre,
par exemple **Adresses (3)**.

![L'onglet Adresses de Dewez Intérieur SRL avec trois adresses : l'adresse de facturation Comptabilité, l'adresse de livraison Entrepôt Charleroi et le site Showroom Dinant, chacune avec son adresse et le bouton Modifier, et en bas Ajouter une adresse.](images/relatie-adressen-fr.png)

Chaque adresse figure avec son type, son nom et l'adresse elle-même. L'adresse par défaut d'un type porte l'étiquette
**Par défaut**.

| Type | À quoi elle sert |
|---|---|
| **Adresse de facturation** | L'adresse de facturation par défaut figure sur une nouvelle facture et une nouvelle note de crédit |
| **Adresse de livraison** | L'adresse de livraison par défaut figure sur un [bon de livraison](inventory/delivery-notes.md) |
| **Site** | Un autre site du client. Sur un projet, vous le reprenez comme [adresse du chantier](work/projects.md#onglet-general) |
| **Autre adresse** | Une adresse qui n'entre dans aucun des autres types |

#### Ajouter ou modifier une adresse

Cliquez sur **Ajouter une adresse**, ou sur **Modifier** à côté d'une adresse. Si vous ne pouvez pas modifier la relation,
le bouton s'appelle **Consulter** : vous lisez l'adresse sans pouvoir la changer.

![La fenêtre de l'adresse de livraison Entrepôt Charleroi de Dewez Intérieur SRL : Type Adresse de livraison, le nom, la rue et le numéro, le code postal, la commune et le pays, la case cochée Adresse de livraison par défaut et le champ Remarque, avec en bas Enregistrer, Annuler et Supprimer.](images/relatie-adres-venster-fr.png)

| Champ | Explication |
|---|---|
| **Type** | Obligatoire. Une nouvelle adresse est une **Adresse de livraison** |
| **Nom** | Ce qui vous permet de reconnaître l'adresse, par exemple *Entrepôt Gand* |
| **Rue** et **N°** | La rue est obligatoire |
| **Code postal** et **Commune** | Obligatoires. Des listes de recherche comme dans le bloc **Adresse** : le code postal et la commune se complètent mutuellement |
| **Pays** | Obligatoire. Pour une nouvelle adresse, le pays de l'adresse principale est déjà rempli |
| **Adresse de livraison par défaut** | La case porte le nom du type : **Adresse de facturation par défaut**, **Adresse de livraison par défaut** ou **Adresse par défaut de ce type**. Chaque type a une seule adresse par défaut : si vous cochez la case pour une autre adresse du même type, elle se décoche sur la précédente |
| **Remarque** | Texte libre sur l'adresse |
| **Adresse e-mail pour les factures** | Uniquement pour une adresse de facturation, avec la fonction **Adresse e-mail de facturation par client** activée. Les factures pour cette adresse partent à cette adresse e-mail. Vide : l'adresse e-mail pour les factures de la fiche (voir [L'adresse e-mail pour les factures](#ladresse-e-mail-pour-les-factures)) |

**Enregistrer** dans la fenêtre enregistre l'adresse immédiatement ; vous ne cliquez pas pour cela sur **Enregistrer** en
bas de la fiche. **Supprimer** demande d'abord une confirmation et place l'adresse dans la **Corbeille**, où vous pouvez la
restaurer.

#### Quelle adresse figure sur un document

| Document | Par défaut |
|---|---|
| **Devis** | L'adresse principale |
| **Facture** et **note de crédit** | L'adresse de facturation par défaut ; à défaut, l'adresse principale |
| **Bon de livraison** | L'adresse de livraison par défaut ; à défaut, l'adresse principale |

Si le client a au moins une adresse dans cet onglet, le champ **Adresse** figure sur le devis, la facture et le bon de
livraison. Si vous le laissez vide, l'adresse par défaut s'applique : le texte gris du champ indique laquelle, après
*Par défaut :*. Pour une autre adresse du client, choisissez-la dans la liste ; l'adresse principale y figure aussi.

L'adresse est fixée sur le document :

- un devis dès qu'il est envoyé, et aussi lorsqu'il est accepté ou refusé ;
- une facture ou une note de crédit lorsque vous la finalisez ;
- un bon de livraison lorsque vous livrez.

L'adresse figure ensuite comme texte sur le document, suivie de *enregistrée sur le document*. Une réimpression montre
cette adresse, même si le client a déménagé entre-temps. Si le document repasse en brouillon, il suit à nouveau la fiche de
relation. Si vous supprimez une adresse, un document qui la portait déjà garde sa propre copie. Si un brouillon renvoie à
une adresse que vous avez supprimée, le champ indique *L'adresse choisie n'existe plus ; l'adresse par défaut est utilisée.*

### Onglet Accords de prix

Pour un **client**, cet onglet contient les prix convenus avec lui, chacun pour une période. Un devis pour ce client
les charge au prix convenu. L'onglet apparaît dès que la relation est enregistrée avec la case **Client** cochée. Voir
[Accords de prix](sales/price-agreements.md).

### Onglet Portail

Pour un **client**, vous donnez ici accès au client lui-même ou à l'une de ses personnes de contact au
[portail pour vos clients](crm/portaal-voor-klanten.md) : il y suit ses projets, les documents que vous partagez et ses
factures. Vous voyez qui a accès et où en est cette personne ; avec **Inviter**, **Inviter à nouveau** et **Retirer
l'accès**, vous gérez l'accès. Cela se fait immédiatement : vous ne cliquez pas sur **Enregistrer** pour cela.

### Onglet Installations

Pour un **client**, vous trouvez ici ses installations : type, numéro de série, projet, emplacement, garantie et état. Double-cliquez sur
une ligne pour ouvrir la fiche de l'installation ; **Nouvelle installation** ouvre une fiche vide avec le client déjà rempli. Vous voyez
cet onglet si vous pouvez consulter les projets. Pour en savoir plus : [Installations](work/installations.md).

![L'onglet Installations de Résidence Bellevue ACP : les deux anciennes chaudières du projet P2026-002 à l'état Remplacée et le groupe de ventilation dans le local technique, avec leur numéro de série, leur projet, leur emplacement, leur garantie et leur état.](images/relatie-installaties-fr.png)

### Onglet Relevé de mesures

Pour un **client**, vous trouvez ici les [relevés de mesures](crm/opmeting.fr.md) : les mesures notées sur place, y compris celles prises quand le
client était encore un lead. Vous voyez cet onglet lorsque **Relevé de mesures** est activé dans [Fonctions](administration/features.fr.md).

## En bas de la fiche

- **Enregistrer** — conserve les modifications ; vous restez sur la fiche. S'il manque encore quelque chose — le nom, la langue des documents — ou si une adresse e-mail ou un numéro de téléphone n'est pas valide, un message en haut de la fiche indique ce qu'il faut faire. Si l'adresse non valide est celle d'une personne de contact, le message renvoie à l'onglet **Personnes de contact**.
- **Annuler** — revient à la liste sans conserver.
- **Supprimer** — uniquement pour une relation existante, voir ci-dessous.
- **Nouvelle demande d'intervention** : pour une relation existante, si vous pouvez modifier le travail. La fenêtre s'ouvre avec le
  client déjà rempli, voir [Demandes d'intervention](work/service-requests.md#une-nouvelle-demande).

## Supprimer

Sur la fiche, cliquez sur **Supprimer**. La question « Supprimer ? » apparaît d'abord, avec le nom. Après confirmation, la relation arrive dans la **Corbeille**, où vous pouvez la restaurer.

Enregistrer et Supprimer n'apparaissent que si vous disposez du **droit de modification** ; sans ce droit, vous pouvez lire la fiche mais pas la modifier, et vous revenez avec **Vers la liste** en haut à gauche.

## Erreurs fréquentes

!!! warning
    - **Laisser la catégorie ou la source vide** — les deux sont optionnelles, mais sans valeurs vous ne pourrez pas rapporter par type de client ni par canal.
    - **Modifier le code postal et la commune séparément** — choisissez le code postal dans la liste, la commune suit. Si vous retapez la commune à part, vous risquez une combinaison qui n'existe pas.
    - **Confondre la langue des documents avec votre propre langue** — ce champ détermine la langue des documents que le client reçoit, pas celle de votre écran.
    - **Décocher Actif pour supprimer** — c'est **Supprimer** qui sert à cela ; **Actif** n'est qu'un marqueur.

## Voir aussi

- [Leads](crm/leads.fr.md) — du premier contact à la conversion en client
- [Accords de prix](sales/price-agreements.md) — les prix convenus par client
- [Personnes de contact](crm/contactpersonen.fr.md) — les personnes derrière ces entreprises
- [Filtrer les listes](lijsten-filteren.md) — le bouton entonnoir, le générateur de filtres et la barre de filtre
- [Travailler avec une fiche](fiches.md) — adresse propre, onglets, enregistrer et archiver
