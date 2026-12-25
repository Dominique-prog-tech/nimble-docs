# Devis

Un devis est votre proposition de prix à un client. Vous le composez à partir de **blocs** contenant des
lignes — travaux, matériaux et heures. Ensuite, vous suivez si le client l'accepte, et vous le facturez.

## Ouvrir l'écran

Dans la barre latérale, cliquez sur **Ventes → Devis**.

## La liste et le tableau

En haut à gauche, vous choisissez entre deux vues : **Liste** et **Tableau**. Votre choix est conservé : si
vous rouvrez l'écran plus tard, il se présente dans la vue que vous avez utilisée en dernier.

### Liste

![La liste des devis avec les colonnes Numéro, Client, Date, Valable jusqu'au, Montant, Statut et Vendeur, et à droite le début de Décision attendue. Deux devis
envoyés ont dépassé leur date de validité : la colonne Valable jusqu'au indique Échu en rouge.](../images/offertes-lijst-fr.png)

| Colonne | Ce que vous voyez |
|---|---|
| **Numéro** | Le numéro du devis. Les variantes et versions portent un suffixe, comme `-A` ou `-v2` |
| **Client** | Pour qui est le devis |
| **Date** | La date de la proposition |
| **Valable jusqu'au** | Jusqu'à quand le prix s'applique. Si un devis envoyé a dépassé cette date, **Échu** s'affiche en rouge. En pointant dessus, vous voyez depuis quand, par exemple *Échu depuis 10 jours* |
| **Montant** | Le total TVA comprise |
| **Statut** | Brouillon, Envoyé, Accepté, Refusé ou Remplacé |
| **Vendeur** | Au nom de qui est le devis. Uniquement avec la fonction **Aperçu des ventes par vendeur** activée |

À côté des boutons de vue, une liste déroulante permet de restreindre rapidement l'affichage : **Brouillon**,
**Envoyé**, **Accepté**, **Refusé**, **Remplacé**, **Anciennes versions** ou **Échus**, chaque fois suivi du nombre. Un choix qui ne concerne aucun
devis n'apparaît pas. À droite figurent **Nouveau devis**, **Exporter** et le champ de recherche.

**Double-cliquez** une ligne pour ouvrir le devis.

Si vous arrivez ici depuis un chiffre de l'[aperçu des ventes](statistics.md#apercu-des-ventes), la liste ne montre que les devis
derrière ce chiffre, avec en haut une barre qui indique ce que vous voyez. **Effacer le filtre** affiche à nouveau toute la liste.

À droite de la liste se trouve la barre étroite **Journal**. Dépliez-la pour voir les tâches, notes, pièces
jointes, e-mails et l'historique du devis sélectionné dans la liste, sans l'ouvrir.

### Tableau

![Le tableau des devis avec ses quatre colonnes de statut Brouillon, Envoyé, Accepté et Refusé.](../images/offertes-bord-fr.png)

Le tableau répartit les mêmes devis sur quatre colonnes : **Brouillon**, **Envoyé**, **Accepté** et
**Refusé**. Chaque carte affiche le client, le numéro, le montant, la date et la date de validité. Si la
validité d'un devis envoyé est dépassée, la carte indique *Validité dépassée*.

Une version **remplacée** n'apparaît pas sur le tableau : il montre ce qui reste à faire. Vous la trouvez
dans la liste, avec le choix **Remplacé**.

Il en va de même pour une **ancienne version** : une version en brouillon ou envoyée dont vous avez déjà envoyé une
version plus récente. Le client ne regarde plus que la nouvelle : la liste et le tableau n'affichent qu'elle et ne
comptent son montant qu'une fois. L'ancienne version garde son statut ; vous la trouvez dans la liste avec le choix
**Anciennes versions**. Une version acceptée reste toujours affichée : tant que la nouvelle n'est pas acceptée, c'est
elle l'accord. Une ancienne version ne reçoit pas non plus de rappel automatique ni de tâche de suivi.

- **Cliquez** une carte pour ouvrir le devis.
- **Glissez** une carte vers une autre colonne pour changer le statut. Si ce changement n'est pas permis,
  vous lisez pourquoi et la carte reste en place.
- Avec la double flèche à droite de l'en-tête, vous **repliez** une colonne : elle devient une bande étroite avec son nom
  et le nombre de cartes. Cliquez à nouveau sur la flèche pour la déplier. Nimble retient par utilisateur les colonnes
  repliées.

## Un nouveau devis

Cliquez sur **Nouveau devis**. Vous complétez d'abord le bloc **Données du devis**. À gauche figure pour qui et sur quoi porte le devis
(numéro, client, adresse, projet, lead, votre référence), à droite quand et comment (date, valable jusqu'au, vendeur, prix sur le
document, échéancier de facturation).

| Champ | Signification |
|---|---|
| **Numéro** | Si vous le laissez vide, le devis reçoit le numéro suivant à l'enregistrement (`OFF-2026-0001`). Si vous saisissez vous-même un numéro, il est conservé ; il doit être unique |
| **Client** | Obligatoire. À choisir parmi vos [relations](../relations.md). Sous le champ se trouve **Vers la fiche client** : vous y corrigez le client. Si vous avez des modifications non enregistrées, Nimble vous demande d'abord si vous voulez quitter la page. Le bouton figure aussi sur un devis clôturé |
| **Adresse** | Visible uniquement si le client a des [adresses](../relations.md#onglet-adresses) supplémentaires. Vide = l'adresse principale du client ; le texte gris indique de quelle adresse il s'agit. Ou choisissez une autre adresse du client. Dès que le devis est envoyé, accepté ou refusé, l'adresse est fixée sur le devis : elle y figure alors comme texte, suivie de *enregistrée sur le document* |
| **Projet** | Facultatif. Si le devis se rattache à un projet, il fait partie du dossier de ce projet. Il vaut pour toutes les versions et variantes du devis, et vous pouvez encore le choisir ou le modifier après l'acceptation |
| **Date** | Obligatoire. La date de la proposition ; aujourd'hui par défaut |
| **Valable jusqu'au** | Facultatif. Jusqu'à quand votre prix s'applique. Un nouveau devis reçoit une proposition : la date plus le nombre de jours sous **Nouveau devis valable (jours)** sur la [fiche entreprise](../settings/company-profile.md#parametres-financiers). Si vous déplacez la date, la proposition suit. Une date que vous choisissez vous-même ou que vous videz reste telle quelle |
| **Décision attendue** | Uniquement avec la fonction **Décision attendue sur les devis** activée. Quand le client devrait décider, par exemple après un appel. Le client ne voit pas cette date : si vous ne modifiez que ce champ sur un devis envoyé, Enregistrer ne demande pas de nouvelle version. L'[aperçu des ventes](statistics.md#decisions-attendues) compte les devis par mois ; la liste des devis reçoit une colonne pour ce champ |
| **Votre référence** | Facultatif. La référence du client : son numéro de bon de commande, son dossier ou son chantier. Elle figure sur le devis près des dates et suit vers la facture et vers un nouvel état d'avancement. Vous pouvez encore la compléter après l'acceptation — le client envoie souvent son bon de commande avec son accord. Sur un devis accepté, elle est enregistrée aussitôt |
| **Objet** | Uniquement avec la fonction **Objet sur les devis**. Une courte description, par exemple *Remplacement de la chaudière*. Vous la voyez dans la liste et sur le tableau, et la recherche retrouve le devis grâce à elle. Le client ne voit pas l'objet |
| **Note sur le devis** | Facultatif. Ce texte figure au bas du devis du client, par exemple une condition ou une explication |
| **Vendeur** | La personne au nom de laquelle le devis figure dans les [statistiques](statistics.md#marges). Un nouveau devis reçoit une proposition : le vendeur du lead, sinon le responsable de ce lead, sinon le vendeur du projet choisi, sinon vous-même. Une nouvelle version reprend le vendeur, tout comme le projet lors de l'acceptation. Sur un devis accepté, vous pouvez encore le modifier ; il est enregistré aussitôt |
| **Prix sur le document** | La manière dont les prix figurent sur le document : **Par ligne**, **Uniquement par bloc** ou **Uniquement le total**. Un nouveau devis reprend le choix de la [fiche d'entreprise](../settings/company-profile.md). Voir [Prix sur le document](#prix-sur-le-document) |
| **Photos des articles sur le devis** | Place sur le document, pour chaque ligne avec un article, la photo de cet article |
| **Ne pas suivre** | Pas de tâche de suivi pour ce devis, même si votre entreprise assure le suivi des devis envoyés. Voir [Une tâche de suivi et un rappel](#une-tache-de-suivi-et-un-rappel) |
| **Échéancier de facturation** | **Standard de l'entreprise**, **Échéancier propre** ou **Pas d'échéancier**. Uniquement avec la fonction **Échéancier de facturation** activée. Voir [Un échéancier de facturation](#un-echeancier-de-facturation) |
| **Lead** | Visible uniquement sur un devis créé avec **Créer un devis** sur un lead : le lead dont il provient, avec un lien vers sa fiche. Lorsque ce devis — ou une nouvelle version — est accepté, ce lead passe automatiquement à **Gagné**. Voir [Leads](../crm/leads.md#creer-un-devis-pour-un-lead) |
| **Relevé de mesures** | Uniquement avec la fonction **Relevé de mesures** active. Un lien vers le [relevé](../crm/opmeting.fr.md) qui a rempli le devis, et vers ceux de son lead |

Sous les données du devis figure d'emblée un premier bloc. Vous pouvez donc déjà ajouter des lignes,
[insérer un modèle](#utiliser-un-modele) ou choisir la [TVA pour toutes les lignes](#tva-pour-toutes-les-lignes) avant
d'enregistrer le devis. Cliquez ensuite sur **Enregistrer** : les blocs et les lignes sont enregistrés avec lui.

S'il manque un champ obligatoire, le haut de la fiche indique lequel. Si vous avez modifié quelque chose sans
enregistrer, *Non enregistré* s'affiche en haut, après le statut.

## La fiche du devis

En haut figurent le numéro, le client, la date et le statut du devis. En haut à droite figure le **Total TVAC** ;
il reste visible lorsque vous faites défiler la page. Une facture et un état d'avancement ont le même en-tête.

![La fiche du devis OFF-2026-0002-v3 pour Famille Piret-Claude : en haut le numéro, le client, la date et à droite le
Total TVAC de 3 298,72 € ; en dessous les Données du devis avec le numéro, la date, le client, la validité, la décision attendue, le vendeur,
les prix sur le document, l'échéancier de facturation, le projet et votre référence, la barre Versions avec v1, v2 et v3,
la case Afficher les marges et le premier bloc avec ses lignes. En bas les boutons
Enregistrer, Aperçu avant impression, Envoyer par e-mail, Marquer comme accepté, Refuser, Plus…, Annuler et
Supprimer.](../images/offerte-fiche-fr.png)

La fiche comporte les onglets **Devis** et **Journal**, avec en dessous **Tâches**, **Notes**, **Pièces jointes**,
**E-mails** et **Historique**. Le fonctionnement des cinq derniers est décrit dans [Travailler avec une fiche](../fiches.md).
Si la fonction **Demandes de prix** est activée, **Demandes de prix** y figure aussi après **Tâches** : les
[demandes de prix](../purchasing/price-requests.md) de ce devis avec leur statut.

Si le devis est arrivé via la connexion avec un autre logiciel (l'API), **Créé via** suivi du nom de ce logiciel figure après le statut. Un tel devis est toujours en brouillon : vous le finalisez et l'envoyez vous-même. Tant que personne pouvant modifier les devis n'a ouvert la fiche, la cloche en haut à droite indique combien de devis de ce type il y a.

Si le devis a été envoyé ou proposé en ligne, le bloc Données du devis comporte des lignes
supplémentaires :

- **Envoyé le** — quand le devis a été envoyé, et à quelle adresse s'il l'a été par e-mail. Si vous l'avez passé sur Envoyé avec **Marquer comme envoyé**, seule l'heure y figure.
- **Proposé en ligne** — le lien que reçoit le client, avec sa date de validité. Vous pouvez copier ce lien
  et le transmettre vous-même.
- **Ouvert** : combien de fois le client a ouvert le devis en ligne, et quand. Uniquement avec la fonction **Devis ouvert**, voir
  [Savoir quand le client a ouvert le devis](#savoir-quand-le-client-a-ouvert-le-devis).

## Blocs et lignes

Un devis est un **document**, pas une liste de courses. Vous répartissez le travail en blocs avec un titre
— « Travaux préparatoires », « Couverture », « Finitions » — pour que le client lise ce qu'il achète.

![Le bloc Matériel d'un devis : en haut le titre avec la case sous-total et les liens + ligne et + article, en dessous
trois lignes avec description, option, quantité, unité, TVA de 6 %, prix, remise et net — une chaudière à condensation, huit
radiateurs et huit robinets de radiateur — et en bas le sous-total du bloc de 3 637,00 €.](../images/offerte-blok-regels-fr.png)

- **+ Ajouter un bloc** (sous le dernier bloc) crée un nouveau bloc.
- Le **titre** du bloc se saisit en haut. Si vous le laissez vide, le devis n'affiche pas de titre.
- Un bloc avec un titre mais sans lignes est un **titre** : *Rez-de-chaussée* au-dessus des blocs *Électricité* et *Sanitaire* figure
  ainsi sur le devis du client, sans montant. Si rien ne suit un tel bloc, le titre ne figure pas sur le document. Sous chaque bloc vide,
  vous lisez ce qui se passe.
- Cocher **sous-total** affiche le total de ce bloc sous les lignes, comme *Sous-total du bloc*.
- Le ✕ rouge à côté du titre supprime le bloc avec ses lignes. Ce bouton apparaît dès qu'il y a plus d'un
  bloc. Si le bloc contient des lignes, Nimble demande d'abord une confirmation, avec le nombre de lignes.
- Les flèches **↑** et **↓** à gauche du titre déplacent le bloc avec ses lignes, d'une place vers le haut ou vers le bas. Si le bloc a
  des sous-blocs (en retrait en dessous), ils suivent. Un sous-bloc se déplace uniquement entre les autres sous-blocs du même bloc.

Chaque bloc offre deux façons d'ajouter une ligne :

- **+ ligne** — une ligne vide que vous décrivez vous-même.
- **+ article** — choisissez un article dans votre [catalogue](../inventory/articles.md). La description,
  l'unité et le prix de vente suivent. La ligne arrive dans ce bloc-là.

Pour copier :

- L'**icône de copie** à côté du ✕ rouge d'une ligne place une copie de cette ligne juste en dessous, avec l'article, la
  quantité, le prix, la TVA et l'option. La quantité est prête à être modifiée.
- **Copier le bloc** dans le titre d'un bloc place une copie du bloc avec toutes ses lignes juste sous l'original, sous-blocs
  compris.

![La fenêtre Choisir un article, avec numéro, description, famille et prix.](../images/offerte-artikelzoeker-fr.png)

!!! tip "Recherchez par numéro ou par description"
    Dans la fenêtre **Choisir un article**, saisissez un numéro d'article, une partie de la description, ou
    les deux. « DIE weekend » trouve l'article `DIE-9002 — Heure installateur — week-end`. Pour un service,
    **Service** figure après la famille et l'unité ; pour un
    [article de devis](../inventory/articles.md#le-type-dun-article), **Article de devis**.

### Charger un accord de prix

Si un [accord de prix](price-agreements.md) s'applique au client à la date du devis, au-dessus des lignes figure
*Un accord de prix s'applique à ce client à la date du devis :* avec un bouton **Charger « … »**. Il place tous les
postes de l'accord dans le devis, au prix convenu et avec la quantité 0, chacun sous son chapitre. Un article que
vous choisissez avec **+ article** reçoit lui aussi le prix convenu. Une telle ligne porte la mention **Accord de
prix**, jusqu'à ce que vous modifiiez le prix manuellement.

Si vous changez ensuite le client ou la date du devis et qu'un autre prix s'applique, un message apparaît au-dessus des
lignes avec, par ligne, l'ancien et le nouveau prix, par exemple *Câble XVB 3G2,5 : 2,95 € → 2,50 €*. Avec **Adapter les
prix**, vous mettez ces lignes au prix qui s'applique maintenant. Si vous ne faites rien, vos prix restent : Nimble ne
modifie jamais un prix de lui-même. Si vous enregistrez avec l'ancien prix, la mention **Accord de prix** disparaît de
cette ligne.

S'il reste des lignes avec la quantité 0 au moment d'imprimer ou d'envoyer, Nimble vous avertit.

### Un prix dégressif

Si un article a des [prix de vente dégressifs](../inventory/articles.md#prix-de-vente-degressifs), une ligne avec cet
article reçoit le prix du palier le plus élevé atteint par la quantité. Si vous modifiez la quantité, le prix suit les
paliers ; en dessous du premier palier, le prix de vente de l'article s'applique. Un accord de prix avec le client prime sur
les prix dégressifs.

Une ligne avec un prix dégressif porte la mention **Prix dégressif**, comme une ligne issue d'un accord de prix porte la
mention **Accord de prix**. Si vous tapez vous-même le prix, la mention disparaît et votre prix reste, quelle que soit la quantité. La
mention reste enregistrée sur la ligne. Si quelqu'un modifie ensuite les paliers de l'article, le prix du devis ne change
pas.

### Une demande de prix à un fournisseur

Si vous avez d'abord besoin d'un prix d'un fournisseur ou d'un sous-traitant pour une partie du travail, choisissez sous
**Plus…** **Demande de prix à un fournisseur…**. Dans la fenêtre, vous choisissez :

- le **fournisseur ou sous-traitant** ;
- pour quand vous souhaitez la **réponse** (par défaut dans une semaine) ;
- quels **blocs** partent, si le devis en a plus d'un.

**Aperçu** affiche la demande de prix en pdf, **Rédiger l'e-mail** ouvre la fenêtre d'envoi avec le modèle **Demande de
prix à un fournisseur** (voir [Modèles de mail](../settings/mail-templates.md)). Les postes partent avec leur description,
leur quantité et leur unité, **sans aucun prix** : votre prix de vente avec marge ne regarde pas le fournisseur. Le numéro
de ce devis y figure comme votre référence, avec le chantier si le projet a une adresse de chantier.

L'e-mail figure ensuite sous **Journal** › **E-mails** du devis, et une copie du pdf dans les **Pièces jointes**. Enregistrez
d'abord le devis : la demande de prix vient du devis enregistré. Vous importez la réponse du fournisseur comme ci-dessous.

Si la fonction **Demandes de prix** est activée dans [Fonctions](../administration/features.md), l'action s'appelle
**Demande de prix…**. Elle crée alors une demande de prix avec son propre numéro : vous envoyez les mêmes postes à plusieurs
fournisseurs ou sous-traitants, comparez leurs réponses et reprenez le prix choisi comme prix de revient sur les lignes du
devis. Voir [Demandes de prix](../purchasing/price-requests.md).

### Importer une offre fournisseur

Vous recevez pour une partie des travaux une offre d'un fournisseur (fenêtres, pompe à chaleur, cuisine) ? L'IA en lit les
lignes pour vous. Choisissez sous **Plus…** l'action **Importer une offre fournisseur** et glissez l'offre du fournisseur dans
la fenêtre (PDF, JPG, PNG ou WebP).

- L'IA lit pour chaque ligne la description, la quantité, l'unité et le prix net. Vous les voyez dans une liste, avec le
  **prix d'achat** et le **prix de vente**.
- Indiquez votre **marge** en pour cent : Nimble calcule le prix de vente de sorte que cette marge reste sur le prix de vente, la même marge que vous voyez avec *Afficher les marges*. Nimble propose la **Marge verte à partir de (%)** de la fiche de votre entreprise. Décochez ce qui ne doit pas suivre.
- Avec **Ajouter au devis**, les lignes arrivent dans un bloc portant le nom du fournisseur et le numéro de son offre (vous
  pouvez adapter ce nom). Elles reçoivent le taux de TVA de la dernière ligne, comme avec **+ ligne**.
- **Rien n'est enregistré avant que vous enregistriez le devis**, sauf les articles que vous faites créer (voir ci-dessous). Vérifiez les lignes : l'IA peut se tromper. Si la somme des
  lignes diffère du total de l'offre du fournisseur, ou si l'IA n'a pas pu lire un prix, la fenêtre le signale.
- Le prix d'achat et le code article du fournisseur n'apparaissent **pas** sur le devis du client.
- L'offre du fournisseur est ensuite jointe à ce devis (*Offre fournisseur, lue par l'IA*).

#### Créer des articles à partir des lignes lues

Qui peut modifier les articles et voir les données financières dispose dans la liste d'une colonne **Créer comme article**.
Cochez-y les lignes qui doivent devenir un article, par exemple une fenêtre ou un appareil que vous proposez souvent. Par
défaut, aucune case n'est cochée : qui ne coche rien reçoit les lignes comme avant, sans article.

- Dès qu'une ligne est cochée, un bloc apparaît avec **Fournisseur** et **Famille des nouveaux articles**. Nimble cherche le
  fournisseur lu par l'IA parmi vos fournisseurs et le remplit s'il y en a exactement un qui correspond ; sinon, vous le
  choisissez vous-même. Si vous avez déjà importé une liste de prix de ce fournisseur, Nimble propose la famille choisie alors.
- Un **nouvel article** reçoit le numéro d'article du fournisseur, la description, l'unité et la famille choisie. Le
  fournisseur devient son fournisseur préféré, avec le prix lu comme prix d'achat.
- **Si l'article existe déjà** chez ce fournisseur (même numéro d'article), la ligne reçoit cet article et son prix **ne
  change pas** : un devis est un prix pour un travail. Un nouveau prix s'enregistre en
  [important une liste de prix](../inventory/articles.md#importer-une-liste-de-prix).
- Derrière chaque case figure ce qui va se passer : *Deviendra un nouvel article*, *Existe déjà chez ce fournisseur*, ou
  pourquoi ce n'est pas possible. Une ligne sans numéro d'article ne peut pas être cochée. Une unité que Nimble ne connaît pas,
  un numéro d'article qui appartient déjà à un autre article ou une famille manquante ne donne pas d'article ; la ligne
  arrive alors dans le devis comme ligne libre.
- Les articles sont créés avec **Ajouter au devis**, donc avant que vous enregistriez le devis. Ils restent, même si vous
  n'enregistrez pas le devis ensuite.
- Si le fournisseur ou la famille manque, la fenêtre l'indique et n'ajoute encore rien. Si la création d'un article échoue,
  Nimble indique lequel, et cette ligne arrive dans le devis comme ligne libre.

 et l'autorisation d'analyse de documents, comme pour
[faire lire une facture d'achat](../purchasing/purchase-invoices.md#faire-lire-par-lia). Vous payez les coûts directement à votre
fournisseur d'IA.

### Utiliser un modèle

Si vous faites souvent un devis semblable, enregistrez les blocs et les lignes comme **modèle**.

- **Plus…** → **Enregistrer comme modèle** : donnez un nom, par exemple *Salle de bain standard*, et cliquez sur **Enregistrer**. Le
  modèle conserve les blocs et les lignes de ce devis, sans client.
- **Plus…** → **Insérer un modèle** : choisissez un modèle et cliquez sur **Insérer**. Les blocs et les lignes s'ajoutent en bas de ce
  devis. Une ligne avec un article reçoit le prix du jour : l'accord de prix du client, sinon le prix de vente. Une ligne sans article
  garde le prix enregistré. Enregistrez ensuite le devis.
- Un modèle dont vous n'avez plus besoin se supprime avec le ✕ rouge dans la fenêtre **Insérer un modèle**. Il va dans la
  [corbeille](../administration/recycle-bin.md). Les devis créés avec lui restent inchangés.

**Insérer un modèle** est aussi possible sur un nouveau devis, avant de l'enregistrer une première fois.

### Lier des mesures à un modèle

Si **Relevé de mesures** est activé dans [Fonctions](../administration/features.fr.md), un modèle peut reprendre ses quantités d'un
[relevé de mesures](../crm/opmeting.fr.md).

1. Cliquez sur **Plus…** → **Insérer un modèle**, puis sur **Mesures** à côté du modèle. Dans la fenêtre **Créer un devis à partir d'un relevé**,
   le même bouton s'appelle **Lier des mesures à ce modèle**.
2. Choisissez par ligne la **Mesure** : un nombre d'une de vos [fiches de relevé](../administration/survey-sheets.fr.md). Laissez vide pour une
   quantité fixe.
3. Sous **Supplément %**, saisissez un pourcentage pour les chutes, si vous le souhaitez. 116 m² avec 5 % deviennent 121,8.
4. Cliquez sur **Enregistrer**.

![La fenêtre Mesures du modèle Salle de bain selon relevé : par ligne la quantité fixe, la mesure choisie et le supplément. Fourniture et pose du carrelage sol reprend la mesure Carrelage sol avec un supplément de 10 pour cent, Test d'étanchéité et réception n'a pas de mesure et garde sa quantité fixe.](../images/sjabloon-maten-koppelen-fr.png)

Les mesures remplissent le devis quand vous le créez à partir d'un relevé, avec **Créer un devis**. Avec **Insérer un modèle**, les lignes reçoivent
leur quantité fixe. Si vous créez un nouveau modèle avec **Enregistrer comme modèle**, liez-y aussi les mesures.

### Les champs d'une ligne

| Champ | Signification |
|---|---|
| **Description** | Ce que le client lit. Librement modifiable, même pour un article du catalogue |
| **option** | La ligne figure au devis **avec** son prix mais ne compte **pas** dans le total |
| **composants sur le document** | Uniquement pour un article avec une composition. Coché, les composants figurent en retrait sous la ligne sur le document, avec leur quantité et leur unité mais sans prix propre : le client voit de quoi se compose le poste et paie le prix du poste |
| **+ note** | Un texte supplémentaire sous la description, par exemple une marque ou une condition |
| **Quantité** | Peut contenir des décimales (0,25 heure) |
| **Unité** | Pièces, heures, mètres — reprise de l'article |
| **TVA** | Le [code TVA](../administration/vat-codes.md) de cette ligne. La liste ouverte indique ce que signifie chaque code |
| **Prix** | Le prix unitaire |
| **Remise** | En pour cent, uniquement avec la fonction **Remises** (voir [Accorder une remise](#accorder-une-remise)) |
| **Net** | Quantité × prix, moins la remise, calculé |

Les flèches ↑ et ↓ déplacent une ligne dans son bloc. Le ✕ rouge la supprime. Une ligne *— ligne vide —*
n'est qu'un espace sur le document ; vous pouvez aussi la déplacer ou la supprimer. Un **sous-titre** dans un bloc
est affiché en gras comme titre, sans quantité, unité, TVA ni prix ; vous le déplacez ou le supprimez de la même façon.

!!! tip "Une nouvelle ligne reprend la TVA de la précédente"
    Une nouvelle ligne reçoit le code TVA de la dernière ligne du devis. Si vous travaillez en cocontractant,
    vous ne devez donc pas le choisir sur chaque ligne. Sur un devis vide, la première ligne reçoit le
    [code TVA du client](#le-code-tva-du-client), et sinon le premier code de votre liste de codes TVA.

### TVA pour toutes les lignes

Si le devis est déjà rempli et que tout doit passer à un autre taux, par exemple de 21 % à 6 % pour une
rénovation, ou après l'insertion d'un modèle avec un autre taux :

1. Choisissez **Plus…** → **TVA pour toutes les lignes…**.
2. Choisissez le code TVA. La fenêtre indique combien de lignes le reçoivent.
3. Cliquez sur **Appliquer**, puis sur **Enregistrer**.

Les titres, sous-titres et lignes vides restent inchangés ; une ligne en option reçoit bien le code. Tant que vous
n'avez pas enregistré, **Annuler** remet tout comme avant. Sur un devis accepté ou refusé, l'action n'apparaît pas.

### Le code TVA du client

Avec la fonction **TVA par client** activée, un nouveau devis commence par le code TVA indiqué sur la
[fiche client](../relations.md#bloc-tva-sur-les-devis-et-factures). Si le client a un code sans TVA, comme l'autoliquidation, les
lignes d'un modèle reçoivent aussi ce code.

Si vous choisissez un autre client, ou si vous copiez un ancien devis, Nimble ne modifie pas les lignes de lui-même. Sous les
totaux, un message indique alors combien de lignes ont un autre code TVA que celui du client. Le bouton **Mettre toutes les lignes
en …** les convertit en une fois ; cliquez ensuite sur **Enregistrer**. Si le client a un numéro de TVA belge mais pas encore de
code TVA, le message le signale aussi.

## Les totaux

Sous les blocs figure le détail :

![Les totaux d'un devis : en haut le Sous-total et le champ vide Remise globale, en dessous Total HTVA 5 434,00 €, TVA 6 % sur 5 434,00 € 326,04 €, et Total TVAC 5 760,04 €.](../images/offerte-totalen-fr.png)

- **Total HTVA**.
- Une ligne par taux de TVA, avec la base sur laquelle cette TVA est calculée — par exemple *TVA 6% (sur
  2 418,00 €)*.
- **Total TVAC**.
- En dessous, la mention légale liée à un code TVA, comme le texte en cas d'autoliquidation. Cette mention
  figure aussi sur le document. En cas d'autoliquidation, le devis porte la phrase courte ; la mention complète,
  avec le délai de contestation, figure sur la facture.

!!! info "Comment la TVA est calculée"
    Nimble calcule la TVA une fois par taux : sur la somme des lignes à ce taux, arrondie au cent. C'est aussi
    le calcul de la norme européenne pour les factures électroniques, et ainsi devis et facture restent égaux
    au cent près. Les devis établis auparavant calculaient la TVA par ligne et gardent leurs montants.

Si un code TVA applique 0 % sans mention légale, un avertissement s'affiche. Vérifiez alors : en cas
d'autoliquidation, de livraison intracommunautaire ou d'exportation, le motif doit figurer sur le document.

Si le devis comporte des lignes en option, **Options (TVA comprise, hors total)** s'affiche en dessous. Deux
choses à savoir sur ce montant :

- Il n'entre **pas** dans le total ci-dessus. Si le client retient l'option, le montant vient s'y ajouter. Si
  vous [proposez le devis en ligne](#les-options-sur-le-devis-en-ligne), le client y coche lui-même les options.
- Il est **TVA comprise**, alors que la ligne en option affiche son montant hors TVA — comme toute autre
  ligne. Les deux chiffres diffèrent donc, et c'est normal.

### Accorder une remise

Avec la fonction **Remises** (voir [Fonctions](../administration/features.md)), vous accordez une remise sur une ligne,
sur l'ensemble, ou sur les deux :

- **Sur une ligne** : saisissez un pourcentage dans la colonne **Remise**. **Net** affiche le montant après remise.
- **Sur l'ensemble** : remplissez **Remise globale** sous les lignes et choisissez **%** ou **€**. Un montant en euros
  s'entend hors TVA. Si vous passez de % à €, saisissez à nouveau le chiffre.

![Un devis avec remise : la colonne Remise affiche 10 pour la première ligne, et sous les lignes figurent le Sous-total, Remise globale avec 5 et le choix %, et le total après remise.](../images/offerte-korting-fr.png)

La remise globale s'applique au **Sous-total** : l'ensemble des lignes, après leur propre remise. Les options ne comptent
pas. Nimble n'enregistre pas un montant supérieur au sous-total.

Un exemple :

| | Montant |
|---|---|
| Carrelage : 40 m² × 50,00 € avec 10 % de remise, TVA 21% | 1 800,00 € |
| Pose : 1 000,00 €, TVA 6% | 1 000,00 € |
| **Sous-total** | 2 800,00 € |
| **Remise 5 %** | -140,00 € |
| **Total HTVA** | 2 660,00 € |

Si le devis comporte plusieurs taux de TVA, Nimble répartit la remise proportionnellement entre ces taux. Ici, 90,00 €
sont déduits des lignes à 21% et 50,00 € des lignes à 6%. La TVA par taux est ainsi correcte, aussi sur la facture.

Le document reçoit une colonne **Remise** dès qu'au moins une ligne a une remise. La remise globale figure en bas, entre le sous-total
et le total. Sans remise, le document reste comme avant.

- Si le client choisit une option, un pourcentage global s'applique aussi à celle-ci. Sur le
  [devis en ligne](#les-options-sur-le-devis-en-ligne), le montant de l'option tient déjà compte de cette remise. Un
  montant fixe ne change pas.
- La remise suit vers la facture, un acompte, un état d'avancement, une nouvelle version et une variante.
- La [marge](#marges) se calcule sur les montants après remise.

## Marges

Avec le droit de voir les marges et les prix de revient, l'option **Afficher les marges** figure au-dessus des blocs. Si vous
l'activez, chaque ligne reçoit un champ **Prix de revient** (par unité) avec, à côté, la marge en euros et en pourcentage, par exemple
*645,00 € · 32,5 %*. Sous les totaux figure alors la **Marge** de l'ensemble du devis.

![Un devis avec Afficher les marges activé : par ligne le prix de revient et la marge en euros et en pourcentage, et sous les totaux la marge de l'ensemble du devis.](../images/offerte-marges-fr.png)

- Le prix de revient provient du prix d'achat de l'article lorsque vous le choisissez. Vous pouvez l'adapter par ligne. Il ne figure
  jamais sur le document.
- Une ligne sans prix de revient affiche **pas de prix de revient** et ne compte pas dans la marge en bas ; une mention l'indique aussi.
- Les options ne comptent pas, comme dans le total.

### Approbation sous la marge minimale

Avec la fonction **Approbation sous la marge minimale** activée sur la page [Fonctions](../administration/features.md), un devis dont la marge
est trop basse ne part pas chez le client avant qu'une personne autorisée l'ait approuvé. La limite est **Marge orange à partir de (%)** sur la
[fiche de l'entreprise](../settings/company-profile.md#parametres-financiers). Si elle est vide, **Marge verte à partir de (%)** compte. Si les
deux sont vides, Nimble ne demande pas d'approbation.

Si la marge passe sous la limite, un bloc apparaît en haut du devis. Tant que le devis n'est pas approuvé, vous ne pouvez pas l'envoyer par
e-mail, le proposer en ligne, le faire signer ni le marquer comme envoyé. Vous ne pouvez pas non plus faire passer un brouillon directement
à accepté, par exemple sur le tableau. Consulter le PDF et refuser le devis restent possibles.

![Un devis avec en haut le bloc sur l'approbation : la marge, la limite et les boutons Approuver et Refuser.](../images/offerte-goedkeuring-fr.png)

1. Cliquez sur **Demander l'approbation**. Enregistrez d'abord vos modifications, sinon le bouton est gris.
2. Les personnes autorisées reçoivent une tâche avec le devis.
3. L'une d'elles ouvre le devis et clique sur **Approuver**, ou sur **Refuser** avec un motif.
4. Vous recevez une tâche avec la réponse. En cas de refus, elle contient le motif.

Bon à savoir :

- Approuver demande le droit **Approuver les devis sous la marge minimale** dans [Rôles](../administration/roles.md). Par défaut, seul
  l'administrateur le possède. Une personne qui a ce droit peut aussi approuver sans que quelqu'un l'ait demandé.
- Si la marge baisse encore après l'approbation, une nouvelle approbation est nécessaire. Si le devis atteint de nouveau la limite, le bloc disparaît.
- Les lignes sans prix de revient ne comptent pas. Le bloc indique leur nombre ; complétez leur prix de revient pour obtenir une marge juste.
- Une personne qui ne peut pas voir les marges voit seulement qu'une approbation est nécessaire, sans les chiffres.
- Le rappel automatique au client ne part pas tant que l'approbation manque.
- Un devis déjà envoyé peut toujours être accepté par le client, même si vous avez activé la fonction après l'envoi.

## Heures par type de travail

Si la fonction **Types de travail** est activée sur la page [Fonctions](../administration/features.md), le bloc
**Heures par type de travail** figure à droite au-dessus des totaux : le nombre d'heures de travail que ce devis vend, par
[type de travail](../administration/work-types.md), précédé de la couleur du type. Le bloc calcule avec les lignes telles
qu'elles figurent à l'écran, même avant l'enregistrement. Si la fonction est désactivée, ou si le devis ne contient aucun
service, le bloc n'apparaît pas.

- Une ligne avec un **service** qui a un type de travail compte pour la quantité × les **Heures par unité** de ce service.
  Ces deux champs se remplissent sur la fiche du service, dans les [articles](../inventory/articles.md).
- Un **article de devis** avec une composition compte pour les services de cette composition.
- Une option ne compte que si elle a été choisie. Le matériel et les lignes vides ne portent pas d'heures.
- Un service **sans type de travail** ne compte pas, mais figure en bas du bloc sous **Services sans type de travail (non
  comptés)**. Un type de travail oublié saute ainsi aux yeux.
- Si une ligne de service porte une autre unité que celle du service, par exemple *jour* sur un service à l'heure, le
  bloc affiche un avertissement et indique combien d'heures cette ligne compte.

Si le devis contient bien un service, mais aucun avec un type de travail, le bloc indique *Aucun service avec un type de
travail sur ce devis.*

Avec le droit de voir les marges et les prix de revient et **Afficher les marges** activé, le bloc reçoit aussi une colonne
**Coût** : ce que ces heures coûtent selon les prix de revient. Une ligne sans prix de revient n'y est pas comptée ; un
astérisque et une phrase sous le bloc le signalent.

Le bloc ne figure jamais sur le document que reçoit le client. Les heures d'un devis accepté comptent dans les heures
prévues du projet, dans l'onglet [Planning](../work/projects.md#onglet-planning) de la fiche du projet.

## Les boutons du bas

Les boutons affichés dépendent du statut du devis et de vos droits. De gauche à droite. Les actions moins
utilisées se trouvent sous **Plus…**, avant Annuler.

![Les boutons en bas d'un devis envoyé — Enregistrer, Aperçu avant impression, Envoyer par e-mail, Marquer comme
accepté, Refuser, Plus…, Annuler et Supprimer — avec le menu Plus… ouvert sur Proposer en ligne.](../images/offerte-knoppen-meer-fr.png)

| Bouton | Quand | Ce qu'il fait |
|---|---|---|
| **Enregistrer** | Brouillon et Envoyé | Enregistre vos modifications |
| **Aperçu avant impression** | Toujours | Affiche le document tel que le client le reçoit |
| **Envoyer par e-mail** | Toujours | Ouvre la fenêtre d'envoi |
| **Plus…** → **Proposer en ligne** | Brouillon et Envoyé | Met le devis en ligne, pour que le client puisse l'accepter ou le refuser |
| **Plus…** → **Proposer à nouveau en ligne** | Brouillon et Envoyé, dès que le devis est en ligne | Affiche le devis tel qu'il est maintenant, derrière le même lien |
| **Plus…** → **Retirer la version en ligne** | Dès que le devis est en ligne | Supprime la version en ligne |
| **Plus…** → **Voir comme le client** | Dès que le devis est en ligne, avec la fonction **Devis ouvert** | Ouvre le devis en ligne tel que le client le voit, dans un nouvel onglet. Votre visite ne compte pas comme une ouverture |
| **Marquer comme envoyé** | Brouillon et Refusé | Change le statut et remplit **Envoyé le** ; rien n'est envoyé |
| **Marquer comme accepté** · **Refuser** | Envoyé | Enregistre la réponse du client. Si le devis n'est lié à aucun projet, Nimble en crée un lors de l'acceptation — voir *Le travail accepté est lié à un projet* ci-dessous |
| **Créer un projet** | Accepté, sans projet | Ouvre un nouveau projet avec le client et l'adresse du chantier du devis déjà remplis. À l'enregistrement, le devis et toutes ses versions sont rattachés à ce projet |
| **Facturer** | Accepté | Crée un brouillon de facture avec les lignes du devis, moins les acomptes |
| **Plus…** → **Facture d'acompte** | Accepté, tant que Facturer est possible | Crée un brouillon de facture pour une partie du devis, voir *Facturer un acompte* |
| **Plus…** → **Choisir les options** | Accepté, avec au moins une ligne qui est ou était une option | Choisit ou modifie les options que le client prend, voir *Choisir les options après l'acceptation* |
| **Plus…** → **Nouvelle version** | Accepté, Refusé et Remplacé | Crée une copie modifiable |
| **Plus…** → **Nouvelle variante** | Tout devis enregistré, avec la fonction **Variantes d'un devis** | Crée une variante qui figure à côté de ce devis, voir *Créer une variante* |
| **Plus…** → **Renommer la variante** | Une variante qui a un nom, avec la même fonction | Donne un autre nom à la variante, voir *Renommer une variante* |
| **Plus…** → **Envoyer un rappel** | Envoyé | Ouvre la fenêtre d'envoi avec le rappel, voir *Le suivi du devis* |
| **Plus…** → **Insérer un modèle** · **Enregistrer comme modèle** | Brouillon et Envoyé · toujours | Voir *Utiliser un modèle* |
| **Annuler** | Brouillon et Envoyé | Abandonne vos modifications. Sur un devis clôturé, le bouton n'y figure pas : vous revenez avec **Vers la liste** en haut |
| **Supprimer** | Brouillon, Envoyé et Refusé | Après confirmation, place le devis dans la corbeille. Un devis accepté, remplacé ou facturé ne peut pas être supprimé |

Toute personne autorisée à consulter les devis peut utiliser l'aperçu avant impression. Les autres boutons
demandent le droit de modifier les devis.

!!! info "Les boutons reprennent les termes de votre entreprise"
    Les boutons *Marquer comme …* utilisent les noms de statut que vous définissez vous-même dans
    [Statuts de devis](../administration/quote-status.md).

## Imprimer le devis

Cliquez sur **Aperçu avant impression**. Vous voyez le document tel que le client le recevra. La barre
d'outils au-dessus du document vous permet de feuilleter les pages, de zoomer et d'imprimer. En haut de la
fenêtre figurent **Télécharger** — le devis arrive en PDF dans votre dossier de téléchargements — et
**Envoyer par courriel**.

![La première page du devis OFF-2026-0008 pour Résidence Beaulieu SC, un client francophone, telle qu'il la reçoit : en haut les coordonnées de votre entreprise et à droite le client, puis la date et la validité, les blocs avec leurs lignes et leur sous-total, les totaux avec la TVA et la note du devis. Les noms des blocs et des articles sont ceux saisis dans Nimble.](../images/offerte-afdruk-fr.png)

En haut du document figurent vos propres coordonnées — nom, adresse, téléphone, numéro de TVA et votre logo.
Elles proviennent de la [fiche d'entreprise](../settings/company-profile.md) dans l'administration.
L'en-tête, la formule d'appel et les conditions se règlent dans les
[modèles de documents](../settings/document-templates.md).

!!! info "Le devis suit la langue du client"
    Le document est établi dans la langue indiquée sur la fiche client sous **Langue des documents**, et non
    dans celle où vous travaillez. Si ce champ est vide, le devis suit la langue de votre entreprise.

Si vous cochez **Photos des articles sur le devis** dans les données du devis, chaque ligne avec un article affiche la photo de
cet article. Vous choisissez cette photo sur la [fiche article](../inventory/articles.md#la-photo-dun-article). Un article sans photo
n'en reçoit pas.

Les lignes de titre et les lignes vides apparaissent sur le document comme intertitre et comme espace, sans
quantité ni montant. Le sous-total figure sous chaque bloc, et le détail en bas de page.

Si l'impression échoue, la fenêtre *L'impression n'a pas pu être générée* s'ouvre avec la cause technique.
Transmettez ce texte lorsque vous demandez de l'aide.

### Prix sur le document

Le champ **Prix sur le document** des données du devis détermine la manière dont les prix figurent sur le document :

- **Par ligne** : chaque ligne avec son prix unitaire et son montant.
- **Uniquement par bloc** : un montant par bloc, sans prix par ligne.
- **Uniquement le total** : pas de prix par ligne ni par bloc, uniquement les totaux en bas.

Seul le document change : l'écran, les totaux et le devis en ligne restent identiques. Une option garde toujours son montant, car
sans prix le client ne peut pas la choisir.

## Envoyer le devis par e-mail

Cliquez sur **Envoyer par e-mail**. Si vous avez des modifications non enregistrées, Nimble vous demande
d'abord d'enregistrer : ce que vous envoyez doit aussi figurer dans le dossier.

La fenêtre **Envoyer le devis par e-mail** est déjà remplie avec le mail de votre [modèle de
mail](../settings/mail-templates.md) *Devis*, avec les données de ce devis :

| Champ | Contenu |
|---|---|
| **De** | L'expéditeur du modèle de mail, ou votre expéditeur par défaut — voir [Expéditeurs de mail](../settings/mail-senders.md) |
| **À** | Obligatoire. L'adresse e-mail du client |
| **Objet** | Obligatoire. Issu du modèle de mail, avec votre numéro de devis |
| **Texte** | Le mail tel qu'il partira |
| **Pièce jointe** | Le devis en PDF, avec sa taille |

![La fenêtre Envoyer le devis par e-mail : en haut De, en dessous les champs À et Objet, puis le texte du mail avec le bouton Modifier le texte, et en bas la pièce jointe et les boutons Envoyer et Annuler.](../images/offerte-mailvenster-fr.png)

Vous modifiez **À** et **Objet** directement. Pour adapter aussi le texte, cliquez sur **Modifier le texte** :
le mail passe dans un éditeur. Ce que vous y changez ne vaut que pour ce mail — le modèle de mail reste tel
quel. L'e-mail part dans la langue du client, comme le devis lui-même.

Si le modèle de mail contient le lien vers le devis en ligne, le client reçoit ce lien dans le mail :

- Si le devis est déjà en ligne, c'est ce lien-là.
- S'il n'est pas encore en ligne, si le lien est expiré, ou si le devis a changé depuis sa mise en ligne, la fenêtre indique : *Cet e-mail contient le lien
  vers le devis en ligne. À l'envoi, Nimble met le devis en ligne.* Cela se fait seulement quand vous cliquez
  sur **Envoyer**, et uniquement si le lien figure encore dans le mail.

Après l'envoi, quatre choses se produisent :

- Si le devis était en **Brouillon**, il passe automatiquement à **Envoyé**.
- Une copie du PDF envoyé est ajoutée aux **Pièces jointes** du devis, avec l'adresse.
- La fiche affiche **Envoyé le**, avec la date et l'adresse.
- Le mail lui-même figure sous **E-mails** sur le devis, tel qu'il est parti.

!!! tip "Déjà remis vous-même ? Utilisez Marquer comme envoyé"
    Si vous avez remis le devis par courrier ou depuis votre propre messagerie, utilisez **Marquer comme
    envoyé**. Ce bouton change le statut et n'envoie rien. La fiche affiche **Envoyé le**, et le devis entre dans le suivi à
    votre nom.

!!! warning "Devis trop volumineux"
    Au-delà de 10 Mo, Nimble refuse d'envoyer. Au-dessus, l'e-mail partirait sans le devis. Mieux vaut un
    devis qui ne part pas qu'un devis qui arrive vide.

### Joindre des fiches techniques

Avec la fonction **Fiches techniques avec le devis** activée, la fenêtre **Envoyer le devis par e-mail** affiche les fiches techniques des
articles du devis. Pour un article de devis avec une composition, ce sont aussi les fiches de ses composants. Chaque fiche n'y
figure qu'une fois. Pour indiquer qu'un PDF est une fiche, voir [Une fiche technique pour un
article](../inventory/articles.md#une-fiche-technique-pour-un-article).

![La fenêtre Envoyer le devis par e-mail avec, sous l'objet, les fiches techniques des articles du devis, chacune avec une case et sa taille.](../images/offerte-mail-fiches-fr.png)

- Les fiches sont **cochées**. Décochez celles qui ne doivent pas partir.
- Une fiche de plus de **10 Mo** ne peut pas partir par e-mail. Avec le devis, le maximum est de **22 Mo**. Ce qui ne passe pas
  est décoché, avec la raison.
- Dans les **Pièces jointes** du devis, la copie enregistrée indique quelles fiches sont parties.

Les fiches partent avec l'e-mail. Elles ne figurent pas sur le devis en ligne.

## Proposer le devis en ligne

Avec **Plus…** → **Proposer en ligne**, Nimble publie le devis sur une page à part. Le client peut l'y consulter et
l'accepter ou le refuser. Les modifications non enregistrées sont d'abord enregistrées.

- Le lien figure ensuite sur la fiche sous **Proposé en ligne**. Transmettez-le vous-même, ou placez la
  variable `{{online_link}}` dans votre [modèle de mail](../settings/mail-templates.md#le-lien-vers-le-devis-en-ligne) :
  le client reçoit alors le lien dans le mail.
- Le lien est valable jusqu'à la date indiquée sous **Valable jusqu'au**. Sans date, il est valable trente
  jours.
- Si **Valable jusqu'au** est dans le passé, Nimble refuse de mettre le devis en ligne et vous lisez
  pourquoi.
- Si le client accepte ou refuse en ligne, Nimble adapte le statut du devis. Si vous avez entre-temps déjà
  mis le devis sur Accepté ou Refusé, votre décision est conservée.
- Si le client accepte en ligne un devis sans projet, Nimble en crée un, comme décrit ci-dessous.
- **Vous êtes averti.** La **cloche** en haut à droite affiche *2 devis ont reçu une réponse en ligne du
  client* — à qui peut modifier les devis. La notification disparaît dès que quelqu'un ouvre le devis.
- **Et par e-mail :** la personne qui a envoyé le devis, et l'adresse de **Réponses en ligne aux devis vers**
  sur la [Fiche d'entreprise](../settings/company-profile.md#reponses-en-ligne-aux-devis-vers). L'e-mail reprend
  le devis, le client, le nom qu'il a indiqué, en cas d'acceptation les options qu'il a choisies et, en cas de
  refus, son motif, avec un lien vers le devis. Un devis envoyé avant la version 0.5.108 ne connaît pas son
  expéditeur : l'e-mail part alors uniquement vers la fiche d'entreprise.
- **Le lien ne fonctionne qu'une fois.** Une fois que le client a répondu, le lien n'affiche plus le formulaire, mais
  un message l'invitant à contacter sa personne de contact. S'il doit répondre à nouveau, proposez à nouveau le devis
  en ligne. Un lien déjà envoyé avant la version 0.5.121 continue de fonctionner comme avant, jusqu'à ce que vous
  proposiez à nouveau le devis.

**Si vous modifiez le devis alors qu'il est en ligne**, la page continue d'afficher l'ancien contenu jusqu'à ce que vous
choisissiez **Plus…** → **Proposer à nouveau en ligne**. La fiche le signale tant que c'est le cas, et le message disparaît
dès que la page correspond de nouveau. Une modification que le client ne voit pas, comme une note interne, ne donne pas de
message. Pour un lien antérieur à la version 0.5.121, Nimble ne peut pas le voir. Le lien reste le même : qui a déjà reçu le mail
voit le nouveau contenu. Si le client avait encore l'ancienne page ouverte et y répond, Nimble ne l'applique pas et vous en êtes averti,
comme décrit ci-dessous.

Si le client accepte un montant qui ne figure plus sur le devis, Nimble ne passe pas le devis sur Accepté. Vous recevez un message avec
le montant qu'il a vu et le montant actuel.

**Plus…** → **Retirer la version en ligne** supprime la page. Le lien ne fonctionne plus, pas même celui déjà envoyé. Si vous
supprimez le devis, ou si le client a reçu une version plus récente, Nimble retire lui-même l'ancien lien, dans le quart d'heure.

### Savoir quand le client a ouvert le devis

Si la fonction **Devis ouvert** est activée sur la page [Fonctions](../administration/features.md), vous savez quand le client a
consulté le devis en ligne. Vous appelez ainsi au bon moment, et pas une semaine trop tard.

- **Sur la fiche**, le bloc Données du devis comporte la ligne **Ouvert** : *Pas encore ouvert*, *1 fois, le 08/12/2026 à 10:14*
  ou *3 fois, la première le …, la dernière le …*.
- **Par e-mail :** quand le client ouvre le devis pour la première fois, les mêmes personnes reçoivent un e-mail que pour une
  [réponse en ligne](#proposer-le-devis-en-ligne) : la personne qui a envoyé le devis, et l'adresse de **Réponses en ligne aux devis
  vers** sur la fiche entreprise. Une deuxième ou troisième ouverture ne donne pas de nouvel e-mail ; le nombre figure sur la fiche.
- **Dans la liste :** avec **Choisir les colonnes**, vous affichez la colonne **Première ouverture**.
- **Dans l'Historique** du devis figure *Première ouverture en ligne* avec le moment.
- **Plus…** → **Voir comme le client** affiche le devis en ligne tel que le client le voit. Votre propre visite ne compte pas.

Bon à savoir :

- Nimble sait **que** la page a été ouverte, pas **qui** l'a lue. Si le client a transmis le lien, cette ouverture compte aussi.
- **Proposer à nouveau en ligne** avec un autre contenu, par exemple un autre montant, recommence à zéro : la fiche affiche alors
  *Pas encore ouvert*, et la première ouverture de la nouvelle version donne à nouveau un e-mail. Si vous proposez à nouveau le même
  contenu, le compteur reste.
- Si vous activez la fonction, Nimble récupère les ouvertures des dernières semaines et les affiche sur la fiche. Vous ne recevez un
  e-mail que pour une ouverture des trois derniers jours.
- Si ADM One ne répond pas, la fiche n'affiche pas de ligne **Ouvert**. Elle revient dès qu'ADM One répond à nouveau.

!!! note "Mentionnez-le dans votre déclaration de confidentialité"
    L'ouverture d'un devis en ligne est enregistrée : le moment et le nombre de fois, rien sur la personne qui l'a consulté.
    Mentionnez-le dans la déclaration de confidentialité que vous remettez à vos clients.

### Une réponse en ligne que Nimble ne traite pas

Il arrive que le client réponde en ligne, voie une confirmation, et que Nimble n'applique pourtant pas sa réponse :

- Le devis était déjà décidé ou clôturé, par exemple parce que vous l'aviez entre-temps mis sur Accepté.
- Le client avait encore un onglet ouvert avec une **version antérieure** de la page, d'avant que vous proposiez à
  nouveau le devis.
- Le client a choisi une option qui ne figure plus sur le devis.
- Une autre version du devis est déjà facturée.

Le devis ne change pas. Le client pense toutefois que c'est réglé : Nimble vous avertit donc comme pour une réponse
normale, par la cloche et par e-mail. Sur la fiche, un bloc de couleur *Réponse en ligne du client non traitée* indique
quand il a répondu, ce qu'il a choisi et pourquoi cela n'a pas abouti. Contactez le client. Si le devis est encore
ouvert et qu'il doit répondre à nouveau, proposez-le à nouveau en ligne : le bloc disparaît et le lien se rouvre.

### Les options sur le devis en ligne

Si le devis comporte des [lignes en option](#les-champs-dune-ligne), le client les choisit lui-même sur la page
en ligne.

- En haut figure le devis avec son total sans options, marqué *Inclus* : le client ne peut pas le décocher. En
  dessous, chaque option apparaît par bloc avec une case à cocher, sa description, la quantité et son montant TVA
  comprise.
- Les options sont **décochées**. Si le client en coche une, la page ajoute son montant au total.
- S'il accepte, les options qu'il a cochées deviennent des **lignes ordinaires** du devis : elles comptent dans le
  total, sur la facture et dans l'état d'avancement. Les options qu'il n'a pas choisies restent en option.
  L'Historique montre les lignes ainsi modifiées, et le journal d'audit cite les options choisies.
- Une option choisie porte sur le devis le badge **option choisie**. Si le client change d'avis par la suite, voir
  [Choisir les options après l'acceptation](#choisir-les-options-apres-lacceptation).

!!! warning "Si vous modifiez les options alors que le devis est en ligne"
    Si vous supprimez une option ou décochez **option** alors que le devis est en ligne, et que le client choisit
    justement cette option, Nimble ne passe **pas** le devis en Accepté. C'est [une réponse que Nimble ne
    traite pas](#une-reponse-en-ligne-que-nimble-ne-traite-pas). Contactez le client et enregistrez vous-même sa réponse.
    Si vous adaptez les options, choisissez aussitôt **Plus…** → **Proposer à nouveau en ligne** : le lien reste le
    même et affiche dès lors les nouvelles options.

## Faire signer le devis

Si votre entreprise a un contrat OKSign, lié dans ADM One, la fiche du devis affiche un bloc **Signature via
OKSign**. Le client signe alors le PDF du devis avec une vraie signature, par exemple pour de gros travaux. C'est une
deuxième voie à côté du devis en ligne : vous choisissez par devis.

Cliquez dans le bloc sur **Faire signer**. La fenêtre montre qui peut signer : le client lui-même et ses personnes
de contact. Choisissez le signataire et cliquez sur **Envoyer pour signature**.

- OKSign demande au signataire une **adresse e-mail** et un **numéro de GSM**. S'il en manque un, ou si le numéro est
  un fixe, c'est indiqué à côté de la personne et vous ne pouvez pas la choisir. Complétez la relation ou la
  personne de contact.
- Le signataire reçoit un e-mail avec un lien personnel, issu du [modèle d'e-mail](../settings/mail-templates.md)
  **Devis à signer (OKSign)**. La page de signature est dans sa langue.
- En bas du PDF figure un cadre **Pour accord** avec son nom : c'est là qu'il signe.
- Si le devis était en brouillon, il passe à **Envoyé**.

Ce n'est pas possible pour :

- un devis avec des **options** : proposez-le [en ligne](#proposer-le-devis-en-ligne), le client y coche les options ;
- un devis qui est **en ligne** : retirez d'abord le devis en ligne ;
- un devis déjà accepté, refusé ou remplacé ;
- un devis avec une ligne sans prix unitaire.

Tant qu'une demande est en attente, le bloc affiche le lien du signataire. Vous pouvez alors :

- **Renvoyer** — le même lien une nouvelle fois ;
- **Vérifier l'état** — vérifie tout de suite s'il a signé ;
- **Retirer** — si le client dit non, ou si vous voulez modifier le devis. OKSign supprime le document et le lien ne
  fonctionne plus. OKSign n'a pas de bouton pour refuser : notez ensuite un refus avec **Refuser**.

**Dès que le client a signé**, Nimble passe le devis à **Accepté**. Sous le message en haut, vous lisez *signé par
le client via OKSign*, et le PDF signé se trouve dans les **Pièces jointes**. Vous êtes averti comme pour une réponse
en ligne : par la cloche et par e-mail. Nimble vérifie l'état quand vous ouvrez le devis, et chaque matin.

!!! warning "Si vous modifiez le devis après son envoi pour signature"
    Le client signe le document tel qu'il est parti. Si vous modifiez le devis ensuite, Nimble ne le passe **pas**
    automatiquement à Accepté après la signature : le bloc indique *Signé, mais PAS accepté*. Consultez le PDF signé
    et enregistrez la décision vous-même, ou retirez la demande avant que le client signe et renvoyez le devis.

## Le suivi du devis

| Statut | Ce que vous pouvez faire |
|---|---|
| **Brouillon** | Modifier, envoyer par e-mail, proposer en ligne, ou **Marquer comme envoyé** |
| **Envoyé** | Encore modifier (voir [Modifier un devis envoyé](#modifier-un-devis-envoye)), ou enregistrer la réponse avec **Marquer comme accepté** ou **Refuser** |
| **Accepté** | **Facturer**, **Choisir les options** sous **Plus…**, ou créer une **Nouvelle version** sous **Plus…** |
| **Refusé** | **Marquer comme envoyé** si le client revient, ou créer une **Nouvelle version** sous **Plus…** |
| **Remplacé** | Plus rien : une version plus récente du même devis a été acceptée. Elle reste conservée pour vérifier ce que le client a reçu auparavant |

!!! warning "Un devis accepté ou refusé est clôturé"
    Dès que le client a répondu, le document est figé. En haut figure *Ce devis est clôturé et ne peut plus
    être modifié.* Les champs, blocs et lignes ne sont pas modifiables, et en bas ne figurent ni
    Enregistrer ni Annuler : vous revenez avec **Vers la liste** en haut. C'est voulu : le client a reçu un prix, et celui-ci ne doit pas changer en
    silence.

    Si une modification s'impose malgré tout, cliquez sous **Plus…** sur **Nouvelle version**. Vous obtenez une copie avec
    les lignes actuelles, en Brouillon, avec un numéro de version de plus. Sa validité est celle d'un nouveau devis : le nombre de jours
    indiqué sur votre [fiche d'entreprise](../settings/company-profile.md).
    L'ancienne version subsiste, ce qui vous permet de vérifier ce que le client a reçu.

    Le numéro suit la version la plus élevée, même archivée : son numéro n'est pas réutilisé. Après
    `…-v2` et une v3 archivée, vous obtenez donc `…-v4`.

Un devis accepté ne change pas de statut, pas même sur le tableau. Un devis refusé, si : remettez-le avec
**Marquer comme envoyé**.

### Modifier un devis envoyé

Si vous enregistrez un devis au statut **Envoyé**, la fenêtre **Ce devis a déjà été envoyé** s'ouvre d'abord. Si vous
modifiez le devis, il ne correspond en effet plus à ce que le client a reçu. Vous choisissez :

- **Créer une nouvelle version** (le bouton principal) : le devis envoyé reste tel que le client l'a reçu, et la
  nouvelle version reprend vos modifications. Elle s'ouvre aussitôt, en Brouillon et avec un numéro de version de
  plus, comme toute [nouvelle version](#versions-et-variantes).
- **Annuler** : rien n'est enregistré. Vos modifications restent à l'écran.
- **Modifier quand même celui-ci** : enregistre les modifications sur le devis envoyé lui-même, par exemple pour
  corriger une faute de frappe avant que le client ne réagisse. Tant que vous restez sur la fiche, Nimble ne pose
  plus la question.

### Une tâche de suivi et un rappel

Si vous cochez **Ne pas suivre** dans les données du devis, Nimble ne crée pas de tâche de suivi pour ce devis.

Si le suivi des devis est activé, Nimble crée la nuit une tâche **Suivre le devis** pour la personne qui l'a envoyé par e-mail ou passé sur Envoyé, dès qu'un devis
reste une semaine sur **Envoyé** sans réponse. Par défaut, il est désactivé. La tâche figure sous **Journal** › **Tâches** du devis et dans votre [liste de tâches](../crm/tasks.md). Si vous
renvoyez le devis, le compte recommence. L'activation, et après combien de jours, se règlent dans
[Suivi](../administration/lead-follow-up.md).

Nimble n'envoie rien au client. Pour lui rappeler le devis, cliquez sur **Plus…** → **Envoyer un rappel**. La fenêtre d'envoi s'ouvre
avec le texte du rappel et le devis en pièce jointe ; adaptez le texte et cliquez sur **Envoyer**. Ce texte se règle dans
[Modèles de mail](../settings/mail-templates.md), sous *Rappel d'un devis*.


Avec la fonction **Rappel au client pour un devis sans réponse** activée, ce rappel part de lui-même, une seule fois, après le nombre
de jours que vous choisissez dans [Suivi](../administration/lead-follow-up.md#rappel-au-client-pour-un-devis-sans-reponse). Avec la
fonction **Présenter personnellement les gros devis** activée, le vendeur reçoit pour un gros devis une tâche pour le présenter
personnellement (voir [Suivi](../administration/lead-follow-up.md#presenter-personnellement-les-gros-devis)).

### Noter un moment de suivi

Avec la fonction **Moments de suivi sur les devis** activée, l'onglet **Notes** du devis porte le bouton **Moment de suivi**, à côté
de la note ordinaire. La fenêtre demande :

| Champ | Ce que vous indiquez |
|---|---|
| **Canal** | Comment vous avez parlé au client, par exemple par téléphone ou par e-mail |
| **Ce qui a été dit** | La conversation en quelques phrases |
| **Objection du client** | Ce qui le retient, par exemple le prix ou le calendrier |
| **Prochaine étape** | Ce que vous allez faire maintenant |
| **Date** | Facultative. Avec une date, la prochaine étape apparaît comme tâche dans votre liste |

Le moment de suivi figure ensuite comme note sous **Notes**, avec l'objection et la prochaine étape.

### Enregistrer la réponse du client

Si vous cliquez sur **Marquer comme accepté** ou **Refuser**, ou si vous faites glisser une carte du tableau
vers **Accepté** ou **Refusé**, Nimble vous demande d'abord les données ci-dessous :

![La fenêtre Accepter le devis : l'explication que ces données figurent sur le devis comme preuve de l'accord, les
champs Date de la décision et Qui chez le client, et les boutons Accepter et Annuler.](../images/offerte-beslissing-aanvaard-fr.png)

| Champ | Ce que vous indiquez |
|---|---|
| **Date de la décision** | Le jour où le client a décidé. Aujourd'hui par défaut ; si le client a appelé lundi et que vous le notez mercredi, indiquez lundi |
| **Qui chez le client** | La personne qui a dit oui ou non. Facultatif |
| **Motif** | Uniquement pour un refus : un motif de la liste [Motifs de perte](../administration/loss-reasons.md), si vous le connaissez. Les motifs reviennent dans les [statistiques](statistics.md#conversion) |
| **Précision** | Uniquement pour un refus : une explication libre |

Le motif et la précision sont facultatifs, sauf si la fonction **Motif obligatoire pour un devis refusé** est activée (voir
[Fonctions](../administration/features.md)). **Motif** reçoit alors un astérisque et vous en choisissez un dans la liste ; si votre
entreprise n'a pas de motifs de perte, c'est **Précision** qui reçoit l'astérisque et que vous complétez. Si vous cliquez sur
**Refuser** sans motif, ce qui manque s'affiche en rouge sous le champ et Nimble n'enregistre rien. Si le client refuse lui-même en
ligne, le motif reste libre : il ne le choisit pas dans votre liste.

Ensuite, sous le message en haut du devis, figure par exemple *Accepté le 22/09/2026 par Jan Piret — noté
par un collaborateur.* Si le client décide en ligne, vous lisez *en ligne, par le client* ; s'il a signé via
[OKSign](#faire-signer-le-devis), *signé par le client via OKSign*. **Annuler** laisse
le devis tel quel ; sur le tableau, la carte revient à sa place.

Si vous remettez un devis refusé avec **Marquer comme envoyé**, ce refus est annulé. Le Journal conserve ce
qui figurait auparavant.

### La transmission après l'acceptation

Avec la fonction **Transmission après un devis accepté** activée, le vendeur reçoit une tâche **Préparer la transmission** dès qu'un
devis est accepté, manuellement, en ligne ou par signature. Sans vendeur, elle va à la personne qui a envoyé le devis. La tâche échoit
deux jours ouvrables plus tard. La transmission elle-même se consigne dans l'onglet [Transmission](../work/projects.md#onglet-transmission)
du projet.

### Choisir les options après l'acceptation

Si le client ne choisit ses options qu'après son accord, ou s'il change d'avis, vous l'enregistrez sur le devis accepté.
Choisissez **Choisir les options** sous **Plus…**. Vous le voyez si vous pouvez modifier les devis et que le devis a au moins
une ligne qui est ou était une option.

La fenêtre **Choisir les options** affiche chaque ligne qui est ou était une option, avec une case à cocher, la description
et le montant. En dessous figure le total des options cochées : *Options choisies au total : … € HTVA.* Cliquez sur
**Enregistrer**.

- Une option **cochée** devient une ligne ordinaire. Elle compte dans le total du devis, dans le budget du projet et dans la
  proposition de matériel. La ligne porte le badge **option choisie**.
- Une option que vous **décochez** redevient une option et ne compte pas. Cela vaut aussi pour une option que le client a
  choisie en ligne lors de l'acceptation.
- Le journal d'audit cite les options choisies par leur nom.

Le choix est possible tant qu'aucune facture n'a été créée à partir du devis et que le projet n'est pas facturé par état
d'avancement. Une facture d'acompte n'entre pas en compte. Si ce n'est pas possible, la fenêtre indique pourquoi : une
option que le client choisit encore à ce moment se facture comme [travail supplémentaire](../work/extra-work.md).

Si un acompte a déjà été facturé, le devis ne peut pas descendre sous cet acompte en décochant des options, par taux de TVA :
la facture finale serait négative. Nimble refuse et indique le montant d'acompte en trop. Créditez d'abord l'acompte, ou une
partie, puis choisissez à nouveau.

## Le travail accepté est lié à un projet

Un devis accepté appartient à un projet : le carnet de commandes, le planning et le post-calcul se calculent par
projet. Si vous acceptez un devis sans projet — avec **Marquer comme accepté**, sur le tableau, ou parce que le client
l'accepte en ligne — Nimble en crée un lui-même :

| | Ce que reçoit le nouveau projet |
|---|---|
| **Numéro** | Le numéro suivant de votre série de projets. Si vous n'avez pas défini de série, le numéro du devis |
| **Nom** | L'**Objet** du devis, si vous utilisez cette fonction. Sinon, la première ligne de la note sur le devis. Si elle est vide aussi, le nom du client et le numéro du devis |
| **Client** et **adresse du chantier** | Le client du devis, et l'adresse choisie sur le devis. Si vous n'en avez pas choisi, ou une adresse de facturation, l'adresse principale du client |
| **Préparation** | La liste standard de votre [préparation du chantier](../administration/site-preparation.md) |

Si une autre version ou variante du même devis est déjà liée à un projet, le devis rejoint ce projet. Nimble indique
à quel projet le devis est lié. Complétez ensuite sur la fiche du projet ce qui manque encore, comme
le responsable et la phase, et vérifiez l'adresse du chantier.

### Commander à l'atelier

Si la fonction **Ordres de fabrication** est activée sur la page [Fonctions](../administration/features.md), chaque
ligne ordinaire d'un devis accepté avec un projet porte une clé : **Commander à l'atelier**. Un titre, une ligne vide
ou une option que le client n'a pas choisie n'en a pas. Vous ne voyez la clé que si vous pouvez modifier le travail.

Cliquez dessus, et la fenêtre **Nouvel ordre de fabrication** s'ouvre avec le projet, la description et la quantité de
la ligne déjà remplis. Si l'article a une composition, elle va sur l'ordre comme matériel prévu.

Le numéro de l'ordre figure ensuite à côté de la ligne. Cliquez dessus pour ouvrir l'ordre. Tant que cet ordre n'est
pas annulé, la ligne ne porte plus de clé. Tout sur l'ordre lui-même se trouve dans
[Ordres de fabrication](../work/production-orders.md).

## Facturer

Sur un devis accepté, **Facturer** crée un brouillon de facture avec les lignes du devis et l'ouvre
aussitôt. Le projet et **Votre référence** suivent. Le numéro de facture n'est attribué qu'à la finalisation — voir [Factures](invoices.md).

Si ce n'est pas possible, le bouton est grisé et la raison figure à côté :

- *Ce devis a déjà été facturé.* Un brouillon de facture que vous avez supprimé n'entre pas en compte : le devis peut à
  nouveau être facturé, aussi avec un acompte.
- *Ce devis ne contient aucune ligne facturable.* — par exemple lorsqu'il ne contient que des lignes en
  option.
- *Ce projet est facturé par état d'avancement.* — le travail restant se facture via un état suivant ; voir
  [États d'avancement](progress-reports.md).

### Facturer un acompte

Si vous demandez un acompte à la commande, vous le facturez avant que le travail soit terminé :

1. Ouvrez le devis accepté et choisissez **Facture d'acompte** sous **Plus…**. Ou partez des factures : dans
   **Facturer un devis**, choisissez **Facture d'acompte** sous **Type**, et le devis s'ouvre avec cette fenêtre.
2. Sous **Acompte en**, choisissez un **Pourcentage du devis** (30 % par défaut) ou un **Montant fixe (HTVA)**.
   La fenêtre affiche aussitôt le montant HTVA et TVAC.
3. Cliquez sur **Créer l'acompte**. Nimble crée un brouillon de facture « Acompte 30 % sur le devis … » et l'ouvre.
   Finalisez-la et envoyez-la comme toute facture.

Si le devis porte plus d'un taux de TVA, Nimble répartit l'acompte dans la même proportion sur ces taux : une ligne
par taux, avec le code TVA du devis. Le cocontractant et la mention à 6 % suivent ainsi.

À côté de **Facturer** figurent les acomptes du devis, avec un lien vers chacun. Vous pouvez en créer plusieurs, tant
qu'ensemble ils ne dépassent pas le montant du devis.

Une fois le travail terminé, vous cliquez comme d'habitude sur **Facturer**. Le brouillon de facture contient toutes
les lignes du devis et, en bas, par acompte et par taux de TVA, une ligne **Déduction facture d'acompte F-… du …**
avec un montant négatif. Le total est ce que le client doit encore payer, et le document indique en une phrase le
montant déjà facturé en acompte.

- Seule une facture d'acompte **finalisée** est déduite. S'il en reste une en brouillon, Nimble vous demande si vous
  voulez facturer quand même.
- Un acompte déjà déduit ne peut plus être crédité. Créditez d'abord la facture qui le déduit ; l'acompte est alors
  libéré.
- Un projet facturé par état d'avancement ne reçoit pas d'acompte : les états ne le déduiraient jamais.
- Si le devis avait déjà un acompte émis avant que le projet soit facturé par état, il ne figure pas sur l'état et
  vous le facturez avec **Facturer** ; voir [Un devis avec un acompte](progress-reports.md#un-devis-avec-un-acompte).
- Un acompte appartient à l'**offre**, pas à une seule version. Si vous créez une nouvelle version (v2) après un
  acompte et que le client l'accepte, l'acompte figure aussi sur la v2 et la facture de la v2 le déduit. Une autre
  **variante** (A, B) ne le reprend pas : c'est une autre proposition.


### Un échéancier de facturation

!!! info "Uniquement avec la fonction Échéancier de facturation"
    Le champ **Échéancier de facturation** n'apparaît sur le devis et sur la fiche de l'entreprise que si la fonction
    **Échéancier de facturation** est activée sur la page [Fonctions](../administration/features.md). Si elle est désactivée,
    Nimble ne prépare rien. Un échéancier déjà enregistré reste enregistré : si vous réactivez la fonction, Nimble reprend là où il
    en était.

Un échéancier de facturation permet à Nimble de préparer les factures d'un devis accepté au bon moment :

- **À l'acceptation** : un acompte, un pourcentage du devis ou un montant fixe HTVA.
- **Au début** : un acompte le premier jour où le projet figure sur le [planning](../work/planning.md).
- **Solde à la réception** : la facture finale, qui déduit les acomptes, à la date de réception du projet.

Si le client accepte un deuxième devis sur un projet déjà en cours, son échéancier attend son propre travail : seuls un jour planifié
ou une réception à partir du jour de l'acceptation comptent.

À chaque moment, Nimble prépare la facture **en brouillon**, avec une tâche **Facture à émettre** pour le responsable du projet
(sinon pour la personne qui a envoyé le devis). Vous l'émettez vous-même. Dès que vous finalisez la facture, Nimble clôture cette
tâche automatiquement.

Sur le devis, vous choisissez sous **Échéancier de facturation** :

- **Standard de l'entreprise** : l'échéancier de la [fiche d'entreprise](../settings/company-profile.md). Si l'entreprise n'en a pas,
  il est indiqué que la facturation se fait en une fois.
- **Échéancier propre** : un échéancier pour ce seul devis. Un échéancier incorrect (plus de 100 % au total) est signalé avant
  l'enregistrement.
- **Pas d'échéancier** : Nimble ne prépare rien.

Le bouton choisi est rempli en bleu.

Lors de l'acceptation, l'échéancier est fixé sur le devis : si quelqu'un modifie ensuite le standard sur la fiche d'entreprise, aucun
devis accepté ne change plus. Un devis accepté sans échéancier n'en reçoit pas non plus par la suite.

Sous le champ figurent les étapes déjà préparées, avec un lien vers la facture, ou la raison pour laquelle une étape n'a pas pu avoir
lieu.

!!! info "Ce qui est déjà facturé compte"
    - Chaque étape n'a lieu qu'une fois, même si le devis est reconfirmé.
    - Un acompte déjà présent, même fait à la main ou encore en brouillon, est pris en compte : l'étape complète jusqu'à l'échéancier.
      S'il y a déjà 30 % et que l'étape demande 30 %, Nimble ne crée rien et note *Déjà couvert*.
    - La facture finale attend qu'aucun acompte ne soit plus en brouillon, car elle ne déduit que les acomptes finalisés.
    - Si une étape n'est pas possible (par exemple pour un projet facturé par état d'avancement), la raison figure sous le champ et
      le responsable du projet reçoit une tâche **Facture non préparée**. Nimble ne réessaie pas cette étape.
    - Si une étape échoue à cause d'une brève panne, Nimble la réessaie automatiquement la nuit suivante.

Si vous émettez une facture qui fait dépasser au projet le montant convenu, Nimble vous le signale d'abord, avec le montant en trop,
et vous demande si vous voulez l'**émettre quand même**. Les travaux supplémentaires sans devis existent : Nimble avertit donc, mais ne
refuse pas.

## Versions et variantes

Si le devis fait partie d'une série, des boutons avec les montants côte à côte figurent en haut de l'onglet
Devis. Cliquez-en un pour ouvrir ce devis ; celui que vous consultez est mis en couleur.

- Les **versions** (v1, v2, v3) sont des propositions successives pour la même demande. La plus élevée fait
  foi et porte la mention *actuelle*.
- Les **variantes** sont des réponses différentes à la même demande — par exemple « A — douche à
  l'italienne » à côté de « B — baignoire ». Chaque variante a ses propres numéros de version, et donc sa
  propre mention *actuelle*.

Chaque bouton indique aussi le statut de cette version.

### Créer une variante

Pour laisser le client choisir entre deux exécutions, par exemple une toiture en EPDM à côté d'une en bitume, créez une variante.
C'est possible avec la fonction **Variantes d'un devis** activée sur la page [Fonctions](../administration/features.md).

1. Ouvrez le devis de départ et choisissez **Plus…** → **Nouvelle variante**.
2. Si ce devis n'a pas encore de nom, la fenêtre en demande d'abord un pour lui. Nimble propose *Variante A*.
3. Donnez un nom à la nouvelle variante. Nimble propose la première lettre libre, par exemple *Variante B*.
4. Cliquez sur **Créer la variante**.

La nouvelle variante s'ouvre aussitôt. C'est une copie avec tous les blocs et toutes les lignes, en Brouillon et en version 1, pour le
même client, le même projet et le même lead. Son numéro est celui du devis suivi d'une lettre, par exemple `OFF-2026-0012-B` ; la
fenêtre indique lequel. La lettre d'une variante dans la corbeille reste prise. Vous pouvez encore modifier le numéro sur la nouvelle
variante.

Chaque variante a ensuite ses propres versions. Le client en choisit une : si vous acceptez une variante, les autres restent telles quelles.

### Renommer une variante

Choisissez **Plus…** → **Renommer la variante**, tapez le nouveau nom et cliquez sur **Renommer**. Le nom vaut pour toutes les
versions de la variante.

- Deux variantes du même devis ne peuvent pas porter le même nom. Les majuscules et les espaces n'y comptent pas.
- Un nom compte 120 caractères au maximum.
- Si une version de la variante a déjà été envoyée, le nom ne peut plus changer : il figure sur le PDF que le client a reçu. Créez
  plutôt une nouvelle variante.

Si la fonction est désactivée, les deux actions disparaissent du menu. Les variantes qui existent déjà restent sur la fiche et le PDF.

### Lorsqu'une nouvelle version est acceptée

Il n'y a qu'un seul accord valable par devis. Lorsqu'une nouvelle version est acceptée — avec le bouton, ou
par le client en ligne — la version acceptée précédente de la même variante passe à **Remplacé**. Elle reste
conservée, mais ne compte plus dans le montant *Convenu* du projet, et ne peut pas être facturée.

!!! warning "Si une version précédente est déjà facturée, une nouvelle ne peut pas être acceptée"
    Nimble refuse alors avec le message *La version … de ce devis a déjà été facturée.* Une modification
    après facturation passe par des [travaux supplémentaires](../work/extra-work.md) ou une note de crédit,
    pas par une nouvelle version — sinon vous facturez deux fois le même travail. Un **acompte** ne compte pas
    comme facturation : il suit la nouvelle version (voir *Facturer un acompte*).

    Si le client accepte une telle version en ligne, elle n'est pas appliquée. Vous la retrouvez dans le
    journal d'audit sous *Acceptation bloquée*.

![Les boutons de version au-dessus d'un devis, avec le montant par version et la mention actuelle sur la plus récente.](../images/offerte-versies-fr.png)

### Comparer deux versions

Avec la fonction **Comparer les versions d'un devis** activée, vous voyez ce qui a changé entre deux versions.

1. Ouvrez le devis et choisissez **Plus…** → **Comparer les versions**.
2. Choisissez sous **De** la version la plus ancienne et sous **Vers** la plus récente. **Inverser** les échange.
3. Les lignes restées identiques sont d'abord masquées. Décochez **Uniquement les différences** pour les afficher aussi.

![Deux versions d'un devis côte à côte : en haut l'écart sur le total, en dessous par ligne si elle est nouvelle, supprimée ou modifiée, avec la quantité, le prix et le montant des deux versions.](../images/offerte-vergelijken-fr.png)

En haut figure l'écart sur le total, hors TVA et TVA comprise. En dessous, chaque ligne indique si elle est **Nouveau**, **Supprimé** ou
**Modifié**, avec la quantité, le prix et le montant des deux versions. Avec le droit sur les marges, vous voyez aussi le prix de revient et la
marge. Vous ne pouvez rien modifier ici, et le client ne voit pas cet écran.

## Erreurs fréquentes

!!! warning
    - **Une ligne sans code TVA** calcule 0 % de TVA. Vérifiez que les
      [codes TVA](../administration/vat-codes.md) sont complétés dans l'administration.
    - **Vouloir qu'une ligne en option compte dans le total** — ce n'est pas le cas, et c'est voulu. Si vous
      souhaitez inclure le montant, décochez **option**.
    - **Vouloir modifier un devis accepté** — créez une nouvelle version plutôt que de retoucher l'ancienne.
    - **Vouloir supprimer un devis accepté** — ce n'est pas possible : le client l'a accepté. S'il n'est
      plus correct, créez une nouvelle version ; l'ancienne devient *Remplacé* dès que la nouvelle est
      acceptée.
    - **Deux fois le même numéro** — si vous modifiez le numéro à la main, choisissez-en un qui n'existe pas
      encore.

!!! info "Droits par action"
    Avec la fonction **Droits par action** activée, l'envoi demande le droit **Envoyer des documents** et l'approbation le droit
    **Approuver et finaliser**, en plus du droit de modification. Sans ce droit, vous ne voyez pas le bouton. Voir
    [Envoyer et approuver](../administration/roles.md#envoyer-et-approuver).

## Voir aussi

- [Factures](invoices.md) — ce qui suit un devis accepté
- [Articles](../inventory/articles.md) — le catalogue d'où proviennent vos lignes
- [Accords de prix](price-agreements.md) — charger les prix convenus par client
- [Relations](../relations.md) — vos clients et leur langue des documents
- [Codes TVA](../administration/vat-codes.md) — les taux et leur mention légale
- [Statuts de devis](../administration/quote-status.md) — modifier le texte des quatre statuts
- [Modèles de documents](../settings/document-templates.md) — en-tête, formule d'appel et conditions
- [Travailler avec une fiche](../fiches.md) — onglets, enregistrement et suppression
- [Filtrer les listes](../lijsten-filteren.md) — l'entonnoir et le générateur de filtres
- [Lorsque votre compte est limité](../getting-started/account-restricted.md) — quand créer ou envoyer un devis n'est pas possible
