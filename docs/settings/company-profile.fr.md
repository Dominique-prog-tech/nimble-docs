# Fiche d'entreprise

La **fiche d'entreprise** contient les données de votre entreprise : identité, contact, paramètres financiers, adresse, comptes bancaires et logo. Ces données sont utilisées sur les documents comme les devis et les factures.

## Ouvrir l'écran

1. Cliquez sur **Administration** en bas de la barre latérale.
2. Dans le groupe **Entreprise**, cliquez sur la tuile **Fiche d'entreprise**.

![La fiche d'entreprise avec en haut les onglets Données de l'entreprise et Historique, à gauche les cartes Identité et Contact, à droite Numérotation des projets et Numérotation des factures, et en bas à droite le bouton Enregistrer ; les autres cartes se trouvent en dessous, après défilement.](../images/bedrijfsfiche-fr.png)

!!! info "Le nom figure sur vos devis et factures"
    Vous indiquez vous-même le **nom** de votre entreprise ici. Il figure en tête de chaque devis et facture. Le champ est obligatoire et compte 60 caractères au maximum.

Si l'écran affiche **Aucune fiche d'entreprise pour ce tenant.**, cliquez sur **Créer la fiche d'entreprise**. Les cartes apparaissent ensuite et vous pouvez les remplir.

La fiche a deux onglets : **Données de l'entreprise** avec les cartes ci-dessous, et à droite l'**[Historique](#historique)**.

## Les cartes

| Carte | Champs |
|---|---|
| **Identité** | Nom (obligatoire) et TVA / n° d'entreprise avec le bouton **Récupérer** |
| **Contact** | Téléphone, Fax, E-mail, Site web, **Leads du site web vers**, **Réponses en ligne aux devis vers**, **E-mail lors de l'attribution d'une tâche** |
| **Paramètres financiers** | Délai de paiement par défaut (jours), Escompte pour paiement comptant (%), Premier rappel après (jours), Ensuite tous les (jours), Marge verte à partir de (%), Marge orange à partir de (%), Prix sur un nouveau devis, Échéancier de facturation (avec la fonction Échéancier de facturation activée), Article horaire standard (régie), Enregistrer le temps de déplacement, Heures sur le bon de travail, Article pour le déplacement (régie), Approbation des heures à partir du (avec la fonction Approbation des heures activée), Automatique à partir du, Heure d'envoi et Envoyer automatiquement (avec la fonction Envoi automatique des rappels activée) |
| **Numérotation des projets** | Préfixe, Année, Séparateur, Numéro d'ordre, L'année de numérotation commence le. Voir [Numérotation des projets](#numerotation-des-projets) |
| **Numérotation des factures** | Prochain numéro de facture, Prochain numéro de note de crédit |
| **Numérotation des documents** | Par série (Devis, Commandes, Factures, Notes de crédit) : Préfixe, Année, Séparateur, Numéro d'ordre. Voir [Numérotation des documents](#numerotation-des-documents) |
| **Planning** | Le samedi est un jour ouvrable, Le dimanche est un jour ouvrable |
| **Adresse** | Rue, N°, Boîte, Code postal, Commune, Pays |
| **Banque** | IBAN, BIC, Compte, et un second compte : IBAN (2), BIC (2), Compte (2). Un IBAN modifié doit être valide avant de pouvoir enregistrer. Avec la fonction Adresse comptable activée, aussi **Adresse comptable** et **À partir de la date de facture** |
| **Documents et charte graphique** | Logo |

L'adresse **E-mail** de la carte **Contact** est l'adresse de réponse des mails envoyés par Nimble : si un client répond à un
devis, un rappel ou un bon de travail signé, sa réponse arrive là. Voir
[Expéditeurs de mail](mail-senders.md#ou-arrive-une-reponse).

## Leads du site web vers

Lorsqu'une personne remplit le formulaire de contact de votre site web, Nimble en crée automatiquement un
lead et vous en avertit par e-mail. Le champ **Leads du site web vers** détermine qui reçoit cet
avertissement.

![La carte Contact avec le champ Leads du site web vers et son explication.](../images/bedrijfsfiche-blok-contact-fr.png)

- Indiquez l'adresse de la personne ou de l'équipe qui suit les demandes — une adresse de groupe comme
  `ventes@votreentreprise.be` convient également.
- Si vous laissez le champ **vide**, l'avertissement part vers l'**e-mail** indiqué plus haut sur cette
  carte.
- Si les deux sont vides, vous ne recevez pas de mail. Le lead est bien créé et une tâche vous attend,
  donc rien ne se perd — mais vous ne le voyez qu'en consultant Nimble.

Voir [Leads](../crm/leads.md) pour ce qu'il advient d'une telle demande.

## Réponses en ligne aux devis vers

Lorsqu'un client accepte ou refuse un devis via le lien en ligne, deux personnes reçoivent un e-mail : celle
qui a envoyé le devis, et l'adresse du champ **Réponses en ligne aux devis vers**.

- Indiquez l'adresse de qui suit les devis — une adresse de groupe comme `ventes@votreentreprise.be`
  convient également.
- Si vous laissez le champ **vide**, l'e-mail part vers l'adresse de **Leads du site web vers**, et si
  celle-ci est vide aussi, vers l'**e-mail** indiqué plus haut.
- Si l'adresse est la même que celle de la personne qui a envoyé le devis, un seul e-mail part.

Voir [Devis](../sales/quotes.md#proposer-le-devis-en-ligne) pour le contenu de cet e-mail.


## E-mail lors de l'attribution d'une tâche

Si **E-mail lors de l'attribution d'une tâche** est activé, la personne à qui une tâche est attribuée reçoit un e-mail :
la tâche, ce à quoi elle se rapporte, la date de début et l'échéance, et un lien vers [Tâches](../crm/tasks.md).

- Cela vaut pour chaque nouvelle attribution, aussi pour une tâche que Nimble crée lui-même, comme le suivi d'un lead.
- Une tâche que vous vous attribuez n'envoie pas d'e-mail.
- L'e-mail suit la langue de la personne qui reçoit la tâche.
- Vous adaptez le texte dans [Modèles de mail](mail-templates.md), modèle **Tâche attribuée**.

Par défaut, l'option est **désactivée**.

## Envoyer les factures de vente via Peppol

Dans la carte **Banque** figure **Envoyer les factures de vente via Peppol**. Si c'est activé, une facture émise propose, dans la
fenêtre **Facture électronique (Peppol)**, le bouton **Envoyer via Peppol**, si le client est sur Peppol. Voir
[Factures de vente](../sales/invoices.fr.md#envoyer-via-peppol).

Par défaut, c'est **désactivé**. Laissez-le désactivé tant que votre comptable ou un autre logiciel envoie déjà vos factures via
Peppol : sinon la même facture part par deux chemins.

## Adresse comptable

Si la fonction **Adresse comptable** est activée sur la page [Fonctions](../administration/features.md), la carte
**Banque** affiche, sous **Envoyer les factures de vente via Peppol**, les champs **Adresse comptable** et **À partir de la
date de facture**. Si la fonction est désactivée, ils n'apparaissent pas ; ce qui y était saisi reste enregistré.

| Champ | Ce qu'il fait |
|---|---|
| **Adresse comptable** | L'adresse e-mail à laquelle votre comptabilité reçoit vos factures de vente, par exemple le journal des ventes chez Clearfacts. Une seule adresse. Vide : rien ne part |
| **À partir de la date de facture** | À partir de quelle date de facture les documents partent vers cette adresse. Si vous saisissez une adresse sans date, Nimble y met la date du jour. Si vous choisissez une date antérieure, les factures plus anciennes partent aussi |

Chaque nuit, l'adresse comptable reçoit chaque facture et note de crédit émise la veille ou plus tôt, dont la date de
facture est égale ou postérieure à **À partir de la date de facture** :

- Chaque document part dans un seul e-mail, avec le pdf et la facture électronique (UBL) en pièces jointes.
- Un document parti par Peppol vers le client part aussi vers la comptabilité.
- Si la facture électronique n'a pas pu être créée, le pdf part seul, et l'e-mail l'indique.
- Chaque document part une seule fois. Si l'e-mail échoue, Nimble réessaie la nuit suivante.

**Ce qui est parti est figé.** Jusqu'à cette nuit, une facture émise peut encore repasser en brouillon. Une fois partie vers
la comptabilité, elle ne peut plus repasser en brouillon ni être annulée : la correction se fait par une note de crédit. La
facture affiche alors la ligne [Vers la comptabilité](../sales/invoices.md#vers-la-comptabilite).

Ce que la tournée a fait chaque nuit figure dans [Suivi](../administration/lead-follow-up.md#le-journal-des-tournees), à la
tournée **Factures vers la comptabilité**.

L'écran refuse d'enregistrer si l'adresse comptable contient plus d'une adresse ou n'est pas une adresse e-mail valide, ou si
une adresse figure sans **À partir de la date de facture**.

## Lier l'agenda à Google ou Outlook

Dans la carte **Banque** figure **Les collaborateurs peuvent envoyer leurs rendez-vous vers leur agenda Google ou Outlook**. Si
c'est activé, le bloc avec lequel chaque collaborateur lie lui-même son agenda figure en haut de
l'[agenda](../crm/agenda.fr.md#lier-votre-agenda-a-google-ou-outlook).

Par défaut, c'est **désactivé**. Le titre, le client, le lieu et un lien de chaque rendez-vous sont alors envoyés à Microsoft ou
Google, éventuellement vers une adresse personnelle. Les numéros de téléphone, les adresses e-mail et les montants ne sont pas
envoyés. C'est à votre entreprise de décider.

## Afficher le planning dans le portail client

Dans la carte **Banque** figure **Les maîtres d'ouvrage voient dans le portail client quand on travaille à leur projet**.
Si c'est activé, la page du projet dans le [portail pour vos clients](../crm/portaal-voor-klanten.fr.md#un-projet) affiche
le bloc **Planning** : les jours planifiés à venir ou en cours, avec leur durée.

Par défaut, c'est **désactivé**. La description, l'équipe et la note d'un planning ne sont jamais envoyées. Un client
compte sur une date qu'il voit : activez-le seulement si votre planning le permet.

## Paramètres financiers

Cette carte contient les seuils que vous choisissez vous-même pour la facturation et pour la marge des projets.

![La carte Paramètres financiers avec Délai de paiement par défaut (jours) à 30, Escompte pour paiement comptant (%) à 2, Premier rappel après et Ensuite tous les vides avec l'indication 14 (par défaut), Marge verte à partir de 25, Marge orange à partir de 15, Prix sur un nouveau devis sur Par ligne, Nouveau devis valable (jours) sur 30, Échéancier de facturation avec À l'acceptation et Au début vides et Solde à la réception non coché, Article horaire standard (régie) sur Heure de travail installateur, Enregistrer le temps de déplacement non coché, Heures sur le bon de travail sur Les deux, Article pour le déplacement (régie) vide, Approbation des heures à partir du avec une date et l'explication que les heures d'un jour antérieur à cette date sont considérées comme approuvées, Automatique à partir du sur 01/10/2026 et Heure d'envoi vide avec 9 (par défaut), sous Envoyer automatiquement Premier rappel et Deuxième rappel cochés et Dernier rappel non, avec l'explication et le décompte indiquant qu'aucun rappel ne part automatiquement le prochain jour ouvrable, et en bas Équipe de l'atelier sur Atelier et Prêt pour : jours ouvrables avant le début vide avec 5 (par défaut), avec l'explication en dessous.](../images/bedrijfsfiche-blok-financieel-fr.png)

| Champ | Ce qu'il fait |
|---|---|
| **Délai de paiement par défaut (jours)** | S'applique aux clients sans délai propre. Si vous le laissez vide, Nimble ne propose pas d'échéance et vous la complétez vous-même sur la facture. |
| **Escompte pour paiement comptant (%)** | Le pourcentage d'escompte habituel pour les clients sans pourcentage propre, au maximum 5 %. Si un client retient un escompte et une garantie, Nimble répartit la différence lors du paiement (voir [Escompte et garantie sur un seul paiement](../sales/invoices.md#escompte-et-garantie-sur-un-seul-paiement)). Vide = aucune proposition. N'apparaît pas sur la facture et ne change aucun montant ni la TVA. |
| **Premier rappel après (jours)** | Combien de temps vous laissez le client tranquille après l'échéance. Vide signifie quatorze jours. |
| **Ensuite tous les (jours)** | Le délai entre le premier et le deuxième rappel, et entre chacun des suivants. Vide signifie quatorze jours — et non : pas de rappels. |
| **Marge verte à partir de (%)** | À partir de cette marge, un projet s'affiche en vert sur la fiche de projet. Nimble la propose aussi comme marge pour *Importer une offre fournisseur*. |
| **Marge orange à partir de (%)** | À partir de cette marge, un projet s'affiche en orange. En dessous, c'est rouge. Avec la fonction **Approbation sous la marge minimale** activée, c'est aussi la limite sous laquelle un devis doit d'abord être approuvé, voir [Approbation sous la marge minimale](../sales/quotes.md#approbation-sous-la-marge-minimale). |
| **Prix sur un nouveau devis** | La manière dont un nouveau devis affiche ses prix sur le document : **Par ligne**, **Uniquement par bloc** ou **Uniquement le total**. Modifiable par devis ; seul le document change, pas les totaux. Voir [Devis](../sales/quotes.md#prix-sur-le-document) |
| **Nouveau devis valable (jours)** | Un nouveau devis reçoit sous **Valable jusqu'au** la date du devis plus ce nombre de jours. Modifiable par devis. Vide (*Non défini*) = un nouveau devis ne reçoit pas de date. Une nouvelle entreprise commence à 30. Voir [Devis](../sales/quotes.md#un-nouveau-devis) |
| **Échéancier de facturation** | L'échéancier standard pour un devis : un acompte **À l'acceptation** et **Au début**, chacun un pourcentage ou un montant, et **Solde à la réception**. Vide = pas d'échéancier. Il s'applique aux devis acceptés après son réglage ; un devis déjà accepté ne change pas. Voir [Un échéancier de facturation](../sales/quotes.md#un-echeancier-de-facturation). Le champ n'apparaît que si la fonction **Échéancier de facturation** est activée sur la page [Fonctions](../administration/features.md) |
| **Article horaire standard (régie)** | L'article horaire pour la facturation en régie, pour chaque collaborateur sans article horaire propre. Vide = chaque collaborateur a besoin de son propre article horaire, sinon Nimble bloque la facture en régie |
| **Enregistrer le temps de déplacement** | Coché, le bon de travail demande aussi, par personne, les heures de déplacement. Elles comptent comme coût du projet et figurent à part dans le post-calcul. Voir [Bons de travail](../work/work-sheets.md) |
| **Heures sur le bon de travail** | Comment le bon de travail demande les heures par personne : un **Nombre d'heures**, une **Heure de début et de fin** (Nimble calcule le nombre), ou **Les deux**. Par défaut un nombre d'heures. Une pause de midi, ce sont deux lignes. Voir [Bons de travail](../work/work-sheets.md#heures-par-collaborateur) |
| **Article pour le déplacement (régie)** | L'article au prix duquel le déplacement est facturé en régie, sur une ligne distincte. Vide (*— ne pas facturer le déplacement —*) : le déplacement n'apparaît pas sur une facture en régie, et la proposition indique combien d'heures cela représente |
| **Approbation des heures à partir du** | Les heures d'un jour antérieur à cette date sont considérées comme approuvées. Uniquement avec la fonction **Approbation des heures** activée. Voir [Approbation des heures](#approbation-des-heures) ci-dessous |
| **Automatique à partir du**, **Heure d'envoi**, **Envoyer automatiquement** | Quels rappels partent d'eux-mêmes, à partir de quelle heure, et pour les factures échues à partir de quel jour. Uniquement avec la fonction **Envoi automatique des rappels** activée. Voir [Envoi automatique des rappels](#envoi-automatique-des-rappels) ci-dessous |

Si vous laissez les deux champs de marge vides, la fiche de projet ne se colore pas. Nimble n'avance alors
rien sur vos seuils.

L'écran refuse deux combinaisons à l'enregistrement :

- **Le seuil orange est supérieur au seuil vert.** Le vert est le seuil supérieur : placez l'orange plus bas.
- **Un seuil orange est défini sans seuil vert.** Sans seuil vert, rien ne se colore — remplissez les deux, ou laissez-les vides tous les deux.

Voir [Rappels](../sales/reminders.md) pour ce qu'il advient des délais de rappel.

### Approbation des heures

Si la fonction **Approbation des heures** est activée sur la page [Fonctions](../administration/features.md), cette carte affiche le
champ **Approbation des heures à partir du**. Les heures d'un jour antérieur à cette date sont considérées comme approuvées : elles
vont sans approbation sur une [facture en régie](../work/projects.md#facturer-en-regie) et le
[relevé des heures](../work/timesheet.md#approuver-les-heures) ne demande rien pour elles.

Quand vous activez la fonction, Nimble y met le jour même si le champ est vide. Ainsi, la fonction ne bloque pas les heures d'avant.
Si vous voulez aussi faire approuver des heures plus anciennes, mettez une date antérieure. Vide signifie que chaque jour doit être
approuvé.

### Envoi automatique des rappels

Si la fonction **Envoi automatique des rappels** est activée sur la page [Fonctions](../administration/features.md), cette carte
affiche trois champs et un décompte :

| Champ | Ce qu'il fait |
|---|---|
| **Automatique à partir du** | Seules les factures échues à partir de ce jour reçoivent leur rappel automatiquement. À chaque activation de la fonction, Nimble y met le jour même. Pour inclure des factures plus anciennes, avancez la date |
| **Heure d'envoi** | À partir de quelle heure les rappels partent un jour ouvrable. Vide, c'est 9h |
| **Envoyer automatiquement** | **Premier rappel**, **Deuxième rappel** et **Dernier rappel** : lesquels partent d'eux-mêmes. À la première activation, le premier et le deuxième sont cochés. La mise en demeure ne part jamais automatiquement |

En dessous figure par exemple *Avec ces paramètres, 1 rappel part automatiquement le prochain jour ouvrable.* Ce chiffre suit
chaque modification, avant même l'enregistrement : si vous avancez **Automatique à partir du**, vous voyez aussitôt combien de
factures plus anciennes recevront un rappel le prochain jour ouvrable. Quand un rappel part exactement figure sous
[Rappels](../sales/reminders.md#envoi-automatique).

### Ordres de fabrication

Si la fonction **Ordres de fabrication** est activée sur la page [Fonctions](../administration/features.md), cette carte
contient deux champs :

| Champ | Ce qu'il fait |
|---|---|
| **Équipe de l'atelier** | L'équipe que reçoit un nouvel [ordre de fabrication](../work/production-orders.md). **Pas d'équipe fixe** laisse l'équipe ouverte sur chaque ordre |
| **Prêt pour : jours ouvrables avant le début** | Combien de jours ouvrables avant le premier jour de chantier planifié un ordre doit être prêt. Vide vaut 5 |

Les deux sont une proposition : vous les adaptez sur chaque ordre.

## Numérotation des projets

Vous choisissez ici si Nimble propose un numéro pour un nouveau projet, et sous quelle forme.

| Champ | Ce qu'il fait |
|---|---|
| **Préfixe** | Les lettres devant chaque numéro de projet, par exemple PRJ. Si vous le laissez vide, Nimble ne propose pas de numéro et vous le tapez vous-même |
| **Année** | L'année dans le numéro, en 4 chiffres (2026) ou en 2 chiffres (26) |
| **Séparateur** | Un tiret entre le préfixe, l'année et le numéro d'ordre, ou rien |
| **Numéro d'ordre** | Le nombre de chiffres du numéro d'ordre : 3 (001) ou 4 (0001) |
| **L'année de numérotation commence le** | Le jour où le numéro d'ordre recommence à 1 : le 1er janvier (l'année civile) ou le premier jour d'un autre mois, par exemple si votre exercice commence le 1er juillet |

Sous les champs, vous voyez directement à quoi ressemble un numéro, par exemple **PRJ-2026-001** ou **PRJ26001**.

Le numéro d'ordre recommence à 1 à chaque année de numérotation. Vous pouvez toujours modifier un numéro proposé.
Si le numéro suivant existe déjà, Nimble le saute. Les projets qui ont déjà un numéro le conservent.

Si l'année de numérotation ne commence pas le 1er janvier, le numéro porte l'année où elle se termine. Avec le
préfixe O, 2 chiffres, sans séparateur, 4 chiffres et un début le 1er juillet, le premier projet de juillet 2026
reçoit le numéro **O270001**, et le premier de juillet 2027 **O280001**. Sous les champs, vous lisez de quand à
quand va l'année de numérotation en cours.

Si vous utilisez le numéro de la pièce dont naît le projet, comme un devis ou un bon de commande, laissez le
préfixe vide.

## Numérotation des factures

Vous voyez ici quel numéro reçoivent la prochaine facture et la prochaine note de crédit de cette année, et vous
pouvez augmenter ce numéro.

| Champ | Ce qu'il fait |
|---|---|
| **Prochain numéro de facture** | Le numéro d'ordre de la prochaine facture. En dessous, vous voyez à quoi ressemble le numéro, par exemple **F-2026-0166** |
| **Prochain numéro de note de crédit** | La même chose pour les notes de crédit, qui ont leur propre série : **CN-2026-0013** |

Une facture ne reçoit son numéro qu'au moment de **Finaliser**. Ainsi, aucun trou n'apparaît dans la série
lorsque vous supprimez un brouillon.

Si votre série de factures de cette année est déjà en cours, indiquez le numéro d'ordre qui suit votre dernière
facture. Si c'était 20260165, vous indiquez 166, et votre première facture dans Nimble devient F-2026-0166. La
série continue ainsi sans trou. Faites de même pour les notes de crédit.

Vous pouvez seulement augmenter un numéro. Un numéro plus bas peut déjà figurer sur une facture ; le champ revient
alors au numéro actuel. Cliquez sur **Enregistrer** pour enregistrer le nouveau numéro.

L'exemple sous les champs suit la forme que vous choisissez sous [Numérotation des documents](#numerotation-des-documents).

## Numérotation des documents

Vous choisissez ici la forme des numéros de vos devis, commandes, factures et notes de crédit. Chaque série offre les mêmes
choix que la [Numérotation des projets](#numerotation-des-projets) :

![La carte Numérotation des documents avec quatre séries l'une sous l'autre, Devis, Commandes, Factures et Notes de crédit, chacune avec Préfixe, Année, Séparateur et Numéro d'ordre et en dessous le prochain numéro, par exemple OFF-2026-0001 pour les devis et B20260001 pour les commandes.](../images/bedrijfsfiche-blok-nummering-fr.png)

| Champ | Ce qu'il fait |
|---|---|
| **Préfixe** | Les lettres devant le numéro, par exemple OFF, B ou F. Vide donne pour les devis, factures et notes de crédit un numéro uniquement en chiffres (**20260001**). Pour les commandes, vide signifie : Nimble ne propose pas de numéro, et vous tapez vous-même le numéro de commande |
| **Année** | L'année dans le numéro, en 4 chiffres (2026) ou 2 chiffres (26). L'année figure toujours dans le numéro : le numéro d'ordre recommence à 1 chaque année |
| **Séparateur** | Un tiret entre le préfixe, l'année et le numéro d'ordre, ou rien |
| **Numéro d'ordre** | Le nombre de chiffres du numéro d'ordre : 3, 4 ou 5 |

Sous chaque série figure le prochain numéro, par exemple **OFF-2026-0001** ou **B20260001**. Sans choix, Nimble utilise la
forme fixe : **OFF-2026-0001**, **F-2026-0001** et **CN-2026-0001**. Les commandes n'ont alors pas de série.

Cliquez sur **Enregistrer** pour fixer la forme. Les documents qui ont déjà un numéro le gardent.

!!! info "Une nouvelle forme pour les factures et les notes de crédit s'applique au 1er janvier"
    Si un numéro de facture ou de note de crédit a déjà été attribué cette année, une nouvelle forme pour cette série ne
    s'applique qu'à partir du 1er janvier. Une série doit garder une seule forme : deux formes la même année, votre comptable
    les lit comme deux séries. Sous la série figure alors à partir de quand la nouvelle forme s'applique, et quel numéro suit
    d'ici là. Les devis et les commandes reçoivent la nouvelle forme tout de suite.

Avec une forme pour les commandes, laissez vide le numéro d'une nouvelle [commande](../purchasing/purchase-orders.md#creer-une-commande) :
elle reçoit le numéro suivant à l'enregistrement. Si vous tapez quand même un numéro, la série le saute quand elle le rencontre
plus tard.

## Planning

Votre entreprise travaille aussi le samedi ou le dimanche ? Cochez alors **Le samedi est un jour ouvrable** ou
**Le dimanche est un jour ouvrable**. Par défaut, ils sont désactivés.

Un jour ouvrable du week-end figure alors toujours sur le [planning](../work/planning.md), et un chantier de
plusieurs jours continue dessus — aussi dans la fiche projet, l'application et les graphiques. Les jours fériés
légaux restent libres.

!!! warning "Le planning existant se décale"
    Si vous activez un jour du week-end, un chantier qui chevauche aujourd'hui un week-end se termine un jour plus
    tôt : il travaille désormais ce jour-là. Vérifiez le planning des semaines à venir.

## Récupérer les données depuis la BCE

1. Saisissez votre **TVA / n° d'entreprise**.
2. Cliquez sur **Récupérer**.
3. Nimble remplit l'adresse depuis la Banque-Carrefour des Entreprises (BCE/KBO) et met le numéro dans la bonne forme.

![La carte Identité avec le nom, le numéro de TVA et le bouton Récupérer.](../images/bedrijfsfiche-blok-identiteit-fr.png)

Si la BCE ne trouve aucune entreprise pour ce numéro, l'écran affiche **Aucune entreprise trouvée pour ce numéro.**

Sous le bouton figure ensuite l'origine des données : la source, la date des données et s'il s'agit du siège social ou d'un établissement. S'il s'agit d'une personne physique, il est aussi indiqué que vous ne pouvez pas utiliser les données pour du marketing direct. Si la BCE n'est pas joignable, l'écran affiche **La BCE n'est pas joignable pour le moment. Réessayez plus tard.** et tout reste inchangé.

## Remplir l'adresse

- Tapez dans le champ **Code postal** — choisissez dans la liste ; la commune se remplit automatiquement.
- Vous pouvez aussi chercher par nom de commune dans le champ **Code postal**. Si **Pays** indique un autre pays que la Belgique, vous tapez le code postal vous-même.
- Choisissez le **Pays** dans la liste.

## Définir le logo

1. Glissez une image dans la zone de dépôt, ou cliquez dessus pour choisir un fichier.
2. Formats autorisés : PNG, JPG, GIF ou WebP — 4 Mo maximum.
3. Cliquez sur **Supprimer** à côté du logo pour l'effacer.

## Enregistrer

Cliquez sur **Enregistrer** en bas à droite. Le logo est sauvegardé à part, dès le téléversement.

Cette fiche n'a pas de bouton Annuler. Si vous ne voulez pas garder vos modifications, cliquez en haut sur **← Retour à l'administration** et choisissez **Quitter** quand Nimble vous demande si vous partez sans enregistrer. Si vous fermez ou rechargez l'onglet avec des modifications non enregistrées, c'est votre navigateur qui le demande.

Si votre numéro de téléphone ou l'une des deux adresses e-mail n'est pas correct, le message apparaît aussitôt sous le champ — inutile de cliquer d'abord. Si vous cliquez malgré tout, une barre en haut énumère en une ligne tous les champs qui bloquent encore l'enregistrement.

## Historique

L'onglet **Historique** montre qui a modifié quoi sur la fiche d'entreprise, et quand : par champ l'ancienne
et la nouvelle valeur. Une référence y figure avec son nom, par exemple l'article horaire standard avec le nom
de l'article. L'historique se relit chaque fois que vous ouvrez l'onglet, donc aussi juste après
l'enregistrement.

## Erreurs fréquentes

!!! warning
    - **Oubli d'enregistrer** — les modifications des champs ne sont sauvegardées qu'après un clic sur **Enregistrer** (le logo, lui, l'est immédiatement).
    - **Adresse e-mail ou numéro de téléphone invalide** — le champ peut rester vide, mais ce que vous saisissez doit être correct ; sinon l'écran refuse d'enregistrer.
    - **Mauvaise adresse pour les leads du site web** — une faute de frappe dans ce champ ne se remarque nulle part : les demandes venant de votre site n'arrivent alors jamais.
    - **Lire un champ de rappel vide comme « pas de rappels »** — vide signifie quatorze jours.
    - **Ne remplir que le seuil orange** — sans seuil vert, rien ne se colore, et l'écran refuse d'enregistrer.
    - **Logo trop grand** — 4 Mo maximum ; réduisez d'abord l'image.
    - **Indiquer un prochain numéro de facture trop élevé.** Il n'est plus possible de le diminuer : les numéros intermédiaires restent alors inutilisés, et c'est un trou dans votre série de factures. Vérifiez le numéro avant d'enregistrer.

## Voir aussi

- [Administration](../administration/platform-management.md)
- [Modèles de documents](document-templates.md) — votre en-tête sur le devis et la facture
- [Rappels](../sales/reminders.md)
