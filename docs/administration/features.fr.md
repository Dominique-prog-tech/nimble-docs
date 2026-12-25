# Fonctions

La page **Fonctions** vous permet d'activer ce que votre entreprise utilise dans Nimble. Ce qui est désactivé n'apparaît
pour personne dans votre entreprise : ni tuile, ni onglet, ni champ, ni colonne, ni bouton de cette fonction. Nimble reste
ainsi clair pour ceux qui n'ont pas besoin d'une fonction.

## Ouvrir l'écran

1. Cliquez sur **Administration** en bas de la barre latérale.
2. Dans le groupe **Entreprise**, cliquez sur la tuile **Fonctions**.

Vous voyez la page si vous pouvez consulter la fiche d'entreprise.

![La page Fonctions sur l'onglet Général. En haut, les onglets Général 8/8, CRM 7/7, Vente 28/28, Achats 6/6, Travail 20/20 et Stock 5/5 : le nombre indique combien de fonctions de ce thème sont activées. Sur l'onglet Général figurent Type de pièce jointe, Prévenir le responsable hiérarchique, Importer des données, Exporter toutes les données, Droits par action, Tableau de bord personnalisable, Assistants IA et E-mails depuis Outlook, chacune avec un interrupteur, ici toutes activées, avec son nom en gras et une phrase d'explication en dessous.](../images/functies-fr.png)

## Activer ou désactiver une fonction

Les fonctions sont classées par thème, chacun sur son propre onglet : **Général**, **CRM**, **Vente**, **Achats**, **Travail** et
**Stock**. Chaque onglet indique combien de ses fonctions sont activées, par exemple *Vente 5/16*. Chaque fonction a un interrupteur, son nom
et une phrase d'explication. Lisez cette phrase avant d'activer une fonction.

Si vous connaissez le nom d'une fonction mais pas son thème, tapez dans le champ de recherche au-dessus des onglets. Les onglets
font alors place à une seule liste avec toutes les fonctions dont le nom ou l'explication contient chaque mot tapé, avec le thème à
côté du nom. Les majuscules et les accents ne comptent pas. Videz le champ de recherche pour revoir les onglets.

- Cliquez sur l'**interrupteur** d'une fonction. Il n'y a pas de bouton **Enregistrer** : le clic enregistre
  immédiatement.
- Le réglage s'applique immédiatement à toute votre entreprise. La page se recharge, pour que le menu et les tuiles
  affichent le nouveau réglage. Vous restez sur le même onglet.
- Si l'enregistrement échoue, l'interrupteur revient en arrière et un message en indique la raison.
- Chaque fonction est **désactivée** par défaut.
- Chaque activation ou désactivation figure dans le [journal d'audit](audit-log.md).

## Ce que signifie désactivé

- **Personne ne voit la fonction.** Pas de tuile dans l'Administration, pas d'onglet, de champ, de colonne ni de bouton
  sur une fiche ou dans une liste. L'application mobile ne l'affiche pas non plus.
- **La tournée automatique de la fonction ne s'exécute pas.** Elle ne figure donc pas non plus dans
  [Suivi](lead-follow-up.md#le-journal-des-tournees).
- **Désactiver n'efface rien.** Ce qui a déjà été saisi est conservé. Si vous réactivez la fonction plus tard, tout est
  encore là.
- **Si quelqu'un ouvre l'adresse d'un écran d'une fonction désactivée**, il lit *Cette fonction est désactivée.* Celui
  qui peut activer les fonctions voit en dessous le lien **Activez-la dans Administration › Fonctions**.

## Qui peut activer une fonction

Seul qui peut modifier la **fiche d'entreprise** peut activer ou désactiver une fonction. Celui qui peut seulement
consulter la fiche d'entreprise voit l'état de chaque fonction, avec en haut *Vous pouvez consulter les fonctions, mais
pas les activer ou les désactiver. Il faut pour cela le droit de modifier la fiche d'entreprise.* Vous attribuez les
droits dans [Rôles](roles.md).

Trois fonctions déterminent elles-mêmes ce que les rôles peuvent faire : **Droits par action**, **Masquer les rendez-vous des
autres** et **Un vendeur ne voit que ses propres ventes**. Si vous en désactivez une, un rôle peut plus qu'avant, sans que personne ne
touche aux rôles. Seul qui peut aussi gérer les **rôles** peut donc les activer ou les désactiver. Celui qui peut seulement modifier la fiche d'entreprise voit leur
interrupteur figé, avec en dessous *Cette fonction détermine ce que les rôles peuvent faire : seul qui gère les rôles peut
l'activer ou la désactiver.*

## Les fonctions

| Fonction | Groupe | Ce qu'elle fait | En savoir plus |
|---|---|---|---|
| **Importer des données** | Général | Importez vos relations, personnes de contact, articles et projets depuis Excel ou CSV, par exemple lors du passage depuis un autre logiciel. Vous voyez d'abord ce qui va se passer, tout est enregistré en une fois, et un import peut être annulé | [Importer des données](data-import.md) |
| **Exporter toutes les données** | Général | Récupérez toutes les données de votre entreprise dans Excel, avec ou sans les annexes. Seules les personnes qui en ont le droit peuvent exporter, et chaque export figure dans le journal | [Exporter toutes les données](data-export.md) |
| **Droits par action** | Général | L'envoi et l'approbation demandent un droit propre, en plus du droit de modifier. Un collaborateur prépare ainsi un devis ou une facture, et un collègue l'envoie ou l'approuve. À la première activation, chaque rôle qui le peut à ce moment reçoit le droit | [Envoyer et approuver](roles.md#envoyer-et-approuver) |
| **Type de pièce jointe** | Général | Donnez un type aux pièces jointes et aux photos, comme situation existante, détail ou risque : vous le choisissez au chargement, le modifiez et filtrez dessus. Vous gérez la liste vous-même | [Types de pièces jointes](attachment-types.md) |
| **Prévenir le responsable hiérarchique** | Général | Lorsqu'un lead est perdu, qu'un client refuse un devis ou qu'un projet dépasse le délai de sa phase, le responsable hiérarchique du responsable reçoit une tâche **Pour info** | [Responsables hiérarchiques](supervisors.md) |
| **Tableau de bord personnalisable** | Général | Chaque utilisateur choisit quels blocs il voit sur son tableau de bord et dans quel ordre, partout où il se connecte. Quatre blocs s'ajoutent : chiffre d'affaires par client, conversion par source, motifs de perte et devis par vendeur, chacun avec sa propre période | [Organiser vous-même le tableau de bord](../getting-started/dashboard.md#organiser-vous-meme-le-tableau-de-bord) |
| **Assistants IA** | Général | Vos collaborateurs relient ChatGPT ou Claude à Nimble et posent en langage courant des questions sur les clients, les articles et les devis. L'assistant ne fait que lire, avec les droits du collaborateur. Un administrateur donne d'abord son accord | [Assistants IA](ai-assistants.md) |
| **E-mails depuis Outlook** | Général | Vos collaborateurs placent depuis Outlook un e-mail, uniquement ses pièces jointes ou les deux dans un projet ou une relation, avec le complément Nimble pour Outlook. Ils se connectent avec leur propre compte et ne voient que ce qu'ils peuvent voir dans Nimble | [E-mails depuis Outlook](../getting-started/outlook.md) |
| **Masquer les rendez-vous des autres** | CRM | Sans le droit **Voir le détail des rendez-vous des autres**, le rendez-vous d'un collègue apparaît comme **Occupé** : avec son heure, mais sans titre, client ni lieu. Un rendez-vous que vous marquez **Privé** n'est visible que par ses participants | [Masquer les rendez-vous des autres](../crm/agenda.md#masquer-les-rendez-vous-des-autres) |
| **Numéros de semaine dans l'agenda** | CRM | La barre de dates de l'agenda affiche aussi la semaine, par ex. *30 novembre 2026 - 4 décembre 2026 · semaine 49* ; en vue mensuelle, les semaines du mois. Les semaines commencent le lundi, comme d'usage en Belgique | [Numéros de semaine](../crm/agenda.md#numeros-de-semaine) |
| **L'agenda retient votre choix** | CRM | Les personnes cochées dans **Agenda de**, le groupe, **Ensemble** ou **Par personne** et l'affichage sont conservés pour chaque utilisateur, même sur un autre appareil. L'agenda s'ouvre toujours sur aujourd'hui | [L'agenda retient votre choix](../crm/agenda.md#lagenda-retient-votre-choix) |
| **Type de rendez-vous** | CRM | Chaque rendez-vous reçoit un type : prise de contact, visite sur place, prise de mesures, visite au showroom … Le type figure à côté du titre dans la fenêtre, après le titre dans l'agenda et comme étiquette sur la fiche. L'entreprise gère la liste dans **Types de rendez-vous** | [Type de rendez-vous](../crm/agenda.md#type-de-rendez-vous) |
| **Statut du rendez-vous** | CRM | Chaque rendez-vous reçoit un statut : planifié, confirmé, effectué ou non honoré. Un rendez-vous confirmé reçoit une coche dans l'agenda, un rendez-vous non honoré y figure en gris ; sur la fiche, le statut figure comme étiquette, avec le nombre de fois où le client ne s'est pas présenté | [Statut du rendez-vous](../crm/agenda.md#statut-du-rendez-vous) |
| **Chiffres sur la fiche client** | CRM | Affiche en haut de la fiche client le nombre de devis, de projets et de factures ainsi que le montant encore dû. Un clic ouvre la liste de ce client. Chacun ne voit que les chiffres auxquels il a droit. | [Chiffres en haut de la fiche client](../relations.fr.md#chiffres-en-haut-de-la-fiche-client) |
| **Attribuer les leads automatiquement** | CRM | Choisissez sur l'écran Suivi un vendeur fixe par source de lead. Un nouveau lead de cette source le reçoit comme responsable et vendeur, sauf si quelqu'un a déjà été choisi à la création. | [Attribuer les leads automatiquement](lead-follow-up.md#attribuer-les-leads-automatiquement) |
| **Échéancier de facturation** | Vente | Nimble prépare en brouillon les factures d'un devis accepté au bon moment : un acompte à l'acceptation et au début des travaux, puis le solde à la réception | [Un échéancier de facturation](../sales/quotes.md#un-echeancier-de-facturation) |
| **Adresse comptable** | Vente | Chaque nuit, l'adresse de votre comptabilité reçoit chaque facture et note de crédit émise, en pdf et en facture électronique. Y compris ce qui est parti par Peppol | [Adresse comptable](../settings/company-profile.md#adresse-comptable) |
| **Adresse e-mail de facturation par client** | Vente | Un client reçoit une deuxième adresse e-mail pour les factures, par exemple celle de sa comptabilité, sur sa fiche ou sur une adresse de facturation. Quand vous envoyez une facture, une note de crédit ou un rappel par e-mail, Nimble propose cette adresse. Un devis part à l'adresse e-mail habituelle | [L'adresse e-mail pour les factures](../relations.md#ladresse-e-mail-pour-les-factures) |
| **Envoi automatique des rappels** | Vente | Les jours ouvrables, les rappels que vous choisissez partent d'eux-mêmes, avec la facture en pdf. Uniquement si la banque a été récupérée ce jour-là et qu'aucun paiement n'attend d'être pointé. La mise en demeure, vous l'envoyez toujours vous-même | [Envoi automatique](../sales/reminders.md#envoi-automatique) |
| **Fiches techniques avec le devis** | Vente | Indiquez dans un article qu'un PDF est la fiche technique, aussi pour plusieurs articles à la fois. Lorsque vous envoyez un devis par e-mail, les fiches de ses articles sont prêtes à être jointes ; vous décochez celles qui ne doivent pas partir | [Joindre des fiches techniques](../sales/quotes.md#joindre-des-fiches-techniques) |
| **Devis ouvert** | Vente | Lorsque le client ouvre un devis en ligne pour la première fois, vous recevez un e-mail, comme pour une réponse en ligne. La fiche indique combien de fois et quand il a été ouvert. L'ouverture est enregistrée : le moment et le nombre de fois, rien sur la personne qui l'a consulté. Mentionnez-le dans votre déclaration de confidentialité | [Savoir quand le client a ouvert le devis](../sales/quotes.md#savoir-quand-le-client-a-ouvert-le-devis) |
| **Motif obligatoire pour un devis refusé** | Vente | Quiconque met un devis sur refusé indique pourquoi : un motif de la liste des motifs de perte, ou sans liste une précision. Si le client refuse lui-même en ligne, le motif reste libre | [Enregistrer la réponse du client](../sales/quotes.md#enregistrer-la-reponse-du-client) |
| **Présenter personnellement les gros devis** | Vente | Lorsqu'un devis part à partir d'un montant que vous choisissez, le vendeur reçoit une tâche pour le présenter personnellement au client dans les deux jours ouvrables. Vous réglez le montant sur l'écran Suivi. | [Présenter personnellement les gros devis](lead-follow-up.md#presenter-personnellement-les-gros-devis) |
| **Rappel au client pour un devis sans réponse** | Vente | Si le client ne répond pas à un devis envoyé, il reçoit après quelques jours (à régler sur l'écran Suivi) un seul rappel par e-mail, avec le devis en pièce jointe. Les jours ouvrables, pendant les heures de bureau. | [Rappel au client](lead-follow-up.md#rappel-au-client-pour-un-devis-sans-reponse) |
| **Transmission après un devis accepté** | Vente | Lorsqu'un devis est accepté, manuellement, en ligne ou par signature, le vendeur reçoit une tâche pour préparer la transmission vers l'exécution dans les deux jours ouvrables. | [La transmission après l'acceptation](../sales/quotes.md#la-transmission-apres-lacceptation) |
| **Moments de suivi sur les devis** | Vente | Un bouton Moment de suivi dans l'onglet Notes du devis. En plus du canal et de ce qui a été dit, vous notez l'objection du client et la prochaine étape. Si cette étape reçoit une date, elle apparaît aussitôt comme tâche dans votre liste. | [Noter un moment de suivi](../sales/quotes.md#noter-un-moment-de-suivi) |
| **Facture d'un état d'avancement par poste** | Vente | La facture issue d'un état d'avancement reprend chaque poste qui progresse dans cet état, avec la quantité, le prix unitaire et la TVA, sous les titres du devis. Désactivée, elle compte une ligne par taux de TVA. | [Facturer](../sales/progress-reports.md#facturer) |
| **Variantes d'un devis** | Vente | Créez à partir d'un devis une variante qui figure à côté, comme une exécution en EPDM à côté d'une en bitume. Chaque variante reçoit son propre nom et son propre code, le client en choisit une, et vous renommez une variante tant qu'elle n'est pas envoyée. | [Créer une variante](../sales/quotes.md#creer-une-variante) |
| **Comparer les versions d'un devis** | Vente | Mettez deux versions d'un devis côte à côte : quelles lignes ont été ajoutées, supprimées ou modifiées en quantité, prix ou remise, et l'effet sur le total | [Comparer deux versions](../sales/quotes.md#comparer-deux-versions) |
| **Approbation sous la marge minimale** | Vente | Si la marge d'un devis passe sous la limite inférieure de la fiche de l'entreprise, il ne part chez le client qu'après l'approbation d'une personne autorisée. Le vendeur la demande sur le devis | [Approbation sous la marge minimale](../sales/quotes.md#approbation-sous-la-marge-minimale) |
| **Pièces jointes à la facture électronique** | Vente | Dans la fenêtre de la facture électronique, cochez les pièces jointes de la facture qui l'accompagnent, par exemple un état d'avancement, un métré ou des photos. Elles partent avec la facture via Peppol, vers l'adresse comptable et dans l'e-mail au client. | [Joindre des documents](../sales/invoices.md#joindre-des-documents) |
| **TVA par ligne sur le document** | Vente | La facture, la note de crédit et l'état d'avancement reçoivent une colonne TVA avec le code TVA de chaque ligne, comme 21%, 6% ou MC. Le client et son comptable voient ainsi par ligne quelle TVA vous appliquez | [TVA, projet et chantier sur le document](../sales/invoices.md#tva-projet-et-chantier-sur-le-document) |
| **Facturer les travaux supplémentaires** | Vente | Portez les travaux supplémentaires approuvés sur une nouvelle facture depuis le projet, ou ajoutez-les à une facture encore en brouillon. Nimble les marque comme facturés dès que la facture est définitive, aussi via un état d'avancement. | [Facturer les travaux supplémentaires](../work/extra-work.md#facturer-les-travaux-supplementaires) |
| **Remises** | Vente | Accordez une remise sur une ligne, en pour cent, ou sur l'ensemble, en pour cent ou en montant. Sur les devis, les factures et les états d'avancement. Votre client voit la remise sur le document et Nimble calcule la TVA par taux. | [Accorder une remise](../sales/quotes.md#accorder-une-remise) |
| **Projet et chantier sur la facture** | Vente | Si une facture est liée à un projet, le projet et l'adresse du chantier figurent sur le document, sous les dates | [TVA, projet et chantier sur le document](../sales/invoices.md#tva-projet-et-chantier-sur-le-document) |
| **Modèle de facture personnalisé** | Vente | Placez votre propre en-tête, une introduction et vos conditions de facturation sur chaque nouvelle facture. Votre en-tête figure aussi sur l'état d'avancement. Une facture émise garde le texte de ce moment. | [Le modèle de facture](../settings/document-templates.md#le-modele-de-facture) |
| **TVA par client** | Vente | Indiquez sur la fiche client quel code TVA s'applique, par exemple l'autoliquidation. Chaque nouveau devis et chaque nouvelle facture le reprend. Pour un nouveau client avec un numéro de TVA belge, Nimble demande s'il s'agit d'autoliquidation | [TVA sur les devis et factures](../relations.md#bloc-tva-sur-les-devis-et-factures) |
| **Confirmer à 0 % de TVA sans mention** | Vente | Si un code TVA applique 0 % sans mention légale, comme un taux zéro, Finaliser et l'approbation d'un état d'avancement demandent d'abord une confirmation, avec le conseil de choisir le code d'autoliquidation en cas de TVA autoliquidée | [Finaliser](../sales/invoices.md#finaliser) |
| **Objet sur les devis** | Vente | Donnez un objet à un devis, par exemple *Remplacement de la chaudière*. Vous le reconnaissez ainsi dans la liste, sur le tableau et dans la recherche quand un client en a plusieurs. Si le client accepte, il devient le nom du projet. L'objet ne figure pas sur le document du client | [Créer un devis](../sales/quotes.md) |
| **Aperçu des ventes par vendeur** | Vente | Un onglet Aperçu des ventes dans Statistiques : par vendeur, ce qu'il a vendu par mois, ses devis en cours, la part de ses devis décidés qui ont été acceptés (aussi par source de lead) et la valeur moyenne de ses commandes. Chaque chiffre ouvre les devis qui le composent | [Aperçu des ventes](../sales/statistics.md#apercu-des-ventes) |
| **Un vendeur ne voit que ses propres ventes** | Vente | Sans le droit Voir toutes les ventes, un utilisateur ne voit que les leads, devis et projets dont il est le vendeur, ainsi que les leads sans vendeur. L'aperçu des ventes ne montre alors que lui-même, et les chiffres de toute l'entreprise disparaissent | [Uniquement ses propres ventes](roles.md#uniquement-ses-propres-ventes) |
| **Décision attendue sur les devis** | Vente | Sur un devis, le vendeur note quand le client devrait décider. L'aperçu des ventes montre par mois combien de devis attendent une décision et pour quel montant, avec à part ce qui est déjà dépassé | [Décisions attendues](../sales/statistics.md#decisions-attendues) |
| **Le lead suit le devis** | Vente | Un lead passe de lui-même à une phase suivante quand un devis est créé à partir de lui, et passe à Perdu quand tous ses devis sont refusés. Vous choisissez la phase dans Suivi | [La phase du lead suit](lead-follow-up.md#la-phase-du-lead-suit) |
| **Relevé de mesures** | Vente | Notez chez un lead ou un client ce que vous mesurez sur place, sur une fiche avec vos propres champs comme la superficie ou la rive de toiture. Un modèle de devis y reprend ses quantités, avec un supplément pour les chutes si vous le souhaitez. | [Relevé de mesures](../crm/opmeting.md) |
| **Demandes de prix** | Achats | Demande les mêmes postes d'un devis ou d'un projet à plusieurs fournisseurs ou sous-traitants, chacun dans son propre e-mail. Vous enregistrez la réponse de chacun, comparez les prix et reprenez le prix choisi dans le devis ou dans une commande | [Demandes de prix](../purchasing/price-requests.md) |
| **Suivi des achats** | Achats | Montre quelles livraisons ont dépassé leur date prévue, avec une carte sur le tableau de bord. La tournée du matin crée une tâche pour une livraison en retard, et une tâche pour commander le matériel quand un chantier qui démarre bientôt n'a pas encore tout commandé | [Livraisons en retard](../purchasing/purchase-orders.md#livraisons-en-retard) |
| **Fichier de paiement (SEPA)** | Achats | Choisissez les factures d'achat approuvées que vous payez et créez-en un seul fichier SEPA, à charger dans votre banque. Nimble retient quelles factures se trouvent dans le fichier jusqu'à leur paiement ; le fournisseur reçoit son compte sur la fiche relation | [Payer](../purchasing/payments.md) |
| **Lignes sur les factures d'achat** | Achats | Encodez une facture d'achat reçue par e-mail avec ses lignes et la TVA par ligne, ou laissez l'IA les proposer à partir du pdf. Chaque ligne peut être répartie sur des projets, et par fournisseur vous choisissez la TVA que vous comptabilisez par défaut, comme l'autoliquidation | [Saisir les lignes](../purchasing/purchase-invoices.md#saisir-les-lignes) |
| **Réclamations** | Achats | Notez à chaque réception, par ligne, si quelque chose s'est mal passé : un manque, des dégâts ou un mauvais article. La commande reçoit alors Réclamation ouverte, vous envoyez un e-mail au fournisseur depuis la commande et clôturez la réclamation quand c'est réglé | [Réclamations](../purchasing/purchase-orders.md#reclamations) |
| **Retour au fournisseur** | Achats | Retournez du matériel d'une commande reçue. Le stock diminue. Pour un remplacement, la quantité est de nouveau ouverte sur la commande ; pour une note de crédit, le retour reste visible jusqu'à ce que vous cochiez qu'elle est arrivée | [Retour au fournisseur](../purchasing/purchase-orders.md#retour-au-fournisseur) |
| **Types de travail** | Travail | Classe le travail par métier, par exemple le montage ou le sanitaire. Un service compte ses heures dans un type de travail, chaque collaborateur indique ses spécialités, et vous suivez sur le projet les heures par type de travail | [Types de travail](work-types.md) |
| **Capacité** | Travail | Une vue du planning qui met, semaine par semaine, le travail planifié en regard des heures disponibles de vos équipes, avec la charge de travail en semaines. Avec **Types de travail** activé, la répartition par type de travail s'y ajoute | [Planning](../work/planning.md) |
| **Avertir en cas de capacité insuffisante** | Travail | Si, dans l'une des semaines à venir, plus de travail est planifié que vos équipes ne peuvent en assurer, le planificateur reçoit chaque matin une tâche par semaine trop chargée. Quand la semaine est de nouveau en ordre, Nimble coche la tâche. Vous choisissez le planificateur sous Suivi | [Capacité insuffisante](lead-follow-up.md#capacite-insuffisante) |
| **Délai d'exécution** | Travail | Montre sur chaque projet combien de jours ouvrables le chantier était prévu et combien il a réellement duré, du premier bon de travail à la réception, et de combien il a duré plus ou moins que prévu | [Le délai d'exécution](../work/projects.md#le-delai-dexecution) |
| **Début de chantier au client** | Travail | Quand un chantier reçoit son premier jour planifié ou qu'il est déplacé, le responsable du projet reçoit une tâche et choisit sur la fiche de projet si le client reçoit un e-mail avec la nouvelle date de début | [Le début de chantier au client](../work/projects.md#le-debut-de-chantier-au-client) |
| **La phase du projet suit** | Travail | Fait passer un projet automatiquement à un statut de production suivant lorsqu'il se passe quelque chose : un devis accepté, la première commande, le début du chantier, la réception ou la facture finale. Vous choisissez le statut par événement sous Suivi. Uniquement vers l'avant, et chaque changement reçoit une note avec la raison | [La phase du projet suit](lead-follow-up.md#la-phase-du-projet-suit) |
| **Matériel** | Travail | Suit où se trouvent vos échafaudages, machines, outils et véhicules : remis à qui, sur quel projet, et quand ils sont revenus. Pour chaque pièce un historique et les contrôles, et sur le projet et le collaborateur ce qui s'y trouve | [Matériel](../work/equipment.md) |
| **Ordres de fabrication** | Travail | Commandez à votre propre atelier ce qu'il fabrique sur mesure pour un chantier. Nimble en fait un ordre de travail pour l'équipe de l'atelier, les heures et le matériel vont sur des bons de travail ordinaires, et pour chaque ordre vous voyez ce qu'il a coûté et rapporté. Sur un devis accepté, vous commandez ligne par ligne | [Ordres de fabrication](../work/production-orders.md) |
| **Approbation des heures** | Travail | Un responsable approuve sur le relevé des heures les heures d'un collaborateur sur une période. Les heures approuvées sont figées jusqu'au retrait de l'approbation, et seules les heures approuvées vont sur une facture en régie | [Approuver les heures](../work/timesheet.md#approuver-les-heures) |
| **Post-calcul par groupe d'articles** | Travail | Sur la fiche du projet, vous voyez par groupe d'articles, comme le sanitaire ou le carrelage, combien de matériel était budgété et combien a réellement été consommé et acheté, avec l'écart en euros et en pour cent. Si un groupe d'articles dépasse le budget, le responsable du projet reçoit une tâche | [Post-calcul par groupe d'articles](../work/projects.md#post-calcul-par-groupe-darticles) |
| **Accords importants avec le client** | Travail | Lors du transfert d'un projet, la vente note ce qui a été convenu avec le client et ne peut pas être oublié, comme "ne pas travailler avant 9 heures" ou "le chien est dans le jardin". Cela apparaît alors comme une barre bien visible en haut du projet, des ordres de travail et des bons de travail. | [Accords importants avec le client](../work/projects.md#accords-importants-avec-le-client) |
| **Renvoyer une transmission** | Travail | Dans l'onglet Transmission d'un projet, la direction de projet peut renvoyer un dossier transmis à la vente, avec un motif. La date de transmission disparaît, le motif s'affiche en haut de la note de transmission et le vendeur reçoit une tâche. | [Renvoyer à la vente](../work/projects.md#renvoyer-a-la-vente) |
| **Prêt avant de démarrer** | Travail | Si vous passez un ordre de travail sur En cours, ou un projet dans la phase qui marque pour vous le début du chantier, alors que la préparation n'est pas terminée, Nimble demande pourquoi. Le motif est ajouté en note au projet. Rien n'est bloqué | [Démarrer quand même](../work/projects.md#demarrer-quand-meme) |
| **Check-list par phase du projet** | Travail | Donnez à un point de la préparation du chantier une phase avant laquelle il doit être prêt, comme l'attestation de contrôle avant la réception. Si un projet passe à cette phase alors que des points obligatoires sont encore ouverts, Nimble demande pourquoi | [Des points pour une phase ultérieure](../work/projects.md#des-points-pour-une-phase-ulterieure) |
| **Indexer les contrats d'entretien** | Travail | Choisissez par contrat d'entretien si le prix augmente chaque année, avec un pourcentage fixe ou à indiquer chaque année. Trente jours avant l'anniversaire, le responsable reçoit une tâche. Vous appliquez ou passez : Nimble n'augmente jamais seul | [Indexer le prix chaque année](../work/maintenance.md#indexer-le-prix-chaque-annee) |
| **Parties d'un projet** | Travail | Notez sur un projet qui y participe en plus du client, comme l'architecte, le bureau d'études ou le coordinateur de sécurité, chacun avec un rôle. Sur la fiche de cette relation, vous voyez à quels projets elle participe | [Les parties d'un projet](../work/projects.md#les-parties-dun-projet) |
| **Clôturer financièrement des projets** | Travail | Enregistrez le post-calcul d'un projet, pour que la marge ne bouge plus avec les prix d'achat. Vous clôturez un projet terminé dès qu'il est réceptionné, post-calculé, entièrement facturé et payé, ou avec un motif. La liste des projets reçoit le filtre À clôturer | [Onglet Clôture](../work/projects.md#onglet-cloture) |
| **Cause d'un écart de marge** | Travail | Choisissez, en enregistrant le post-calcul, pourquoi un projet a coûté plus ou moins que l'estimation. Dans Statistiques, vous voyez par cause le nombre de projets et le montant. Fonctionne avec Clôturer financièrement des projets : activez aussi cette fonction | [Causes d'un écart de marge](margin-causes.md) |
| **Corriger le matériel des bons de travail** | Travail | Corrigez au bureau le matériel d'un bon de travail enregistré : une autre quantité, une ligne retirée ou un article oublié ajouté. Le stock suit, et le bon montre qui a corrigé quoi et pourquoi | [Corriger le matériel](../work/work-sheets.md#corriger-le-materiel) |
| **Annuler des projets** | Travail | Si un projet ne se fait pas, vous le mettez sur Annulé. Il ne compte alors plus dans le carnet de commandes, les travaux en cours et la capacité, et il ne reçoit plus de nouveaux ordres de travail. Rien n'est effacé. | [Annuler un projet](../work/projects.md#annuler-un-projet) |
| **Réservation de stock** | Stock | Met du matériel du magasin de côté pour un projet. L'état du stock et les articles montrent ce qui est réservé et ce qui reste libre, et un bon de travail qui prend ce qui est réservé pour un autre projet reçoit un avertissement | [Réserver du matériel](../work/projects.md#reserver-du-materiel) |
| **Bon de livraison après le premier jour de travail** | Stock | Le matin après le premier jour de travail d'un projet, un bon de livraison est prêt avec les articles en stock qui ne sont pas encore partis sur le chantier, avec une tâche pour le responsable. Le stock ne diminue qu'avec **Livrer**. **Créer un bon de livraison** ne propose alors plus que ce qui n'a pas été livré ou consommé | [Le bon de livraison après le premier jour de travail](../inventory/delivery-notes.md#le-bon-de-livraison-apres-le-premier-jour-de-travail) |
| **Emplacements de stock** | Stock | Suit le stock par entrepôt et par camionnette. Vous transférez du matériel d'un endroit à l'autre et voyez par article ce qui se trouve où. Un bon de travail prend le matériel dans la camionnette du technicien, sinon dans l'entrepôt | [Emplacements de stock](../inventory/stock-locations.md) |
| **Proposition de commande depuis le stock** | Stock | Place les articles qui passent sous leur minimum sur l'écran À commander, par fournisseur préféré. **Créer la commande** remplit une nouvelle commande que vous vérifiez et enregistrez. Ce qui est en route ou dans un brouillon est pris en compte | [Commander pour le stock](../purchasing/to-order.md#commander-pour-le-stock) |
| **Retour de chantier** | Stock | Remettez en stock le matériel qui revient inutilisé d'un chantier, depuis l'onglet Matériel du projet ou dans l'app. La consommation du projet diminue d'autant : le post-calcul et le tableau de bord ne comptent que ce qui est vraiment resté sur le chantier | [Projets](../work/projects.md#retour-de-chantier) |

Ce qui se passe si vous désactivez une fonction après l'avoir utilisée :

- **Échéancier de facturation** : le champ disparaît du devis et de la fiche d'entreprise, un devis accepté à ce moment-là
  n'enregistre pas d'échéancier, et la tournée de nuit ne fait rien. Un échéancier déjà enregistré reste en place.
- **Adresse comptable** : plus rien ne part vers la comptabilité. L'adresse reste enregistrée. Une facture déjà partie
  vers la comptabilité reste figée : elle ne peut plus repasser en brouillon. Si vous réactivez la fonction, Nimble
  reprend là où il en était ; ce qui est déjà parti ne repart pas une seconde fois.
- **Adresse e-mail de facturation par client** : le champ disparaît de la fiche de relation et des adresses de facturation,
  et une facture, une note de crédit ou un rappel propose de nouveau l'adresse e-mail habituelle. Les adresses restent
  enregistrées et reviennent quand vous réactivez la fonction.
- **Envoi automatique des rappels** : plus rien ne part de lui-même et la banque n'est plus récupérée qu'avec le bouton. La phrase
  en haut et les lignes sur les cartes de Rappels, les champs de la fiche entreprise et la case de la fiche relation disparaissent,
  et le compteur compte à nouveau tout ce qui est dû. Les paramètres et la case restent enregistrés. Si vous activez la fonction,
  **Automatique à partir du** devient le jour même, même si vous l'aviez déjà activée : ce qui est échu pendant que la fonction était
  désactivée ne part pas de lui-même. La première fois, le premier et le deuxième rappel sont aussi cochés ; ensuite, votre choix reste.
- **Réservation de stock** : les réservations restent enregistrées, mais ne comptent plus. Si vous réactivez la fonction,
  elles réapparaissent, avec ce qui a été consommé entre-temps.
- **Bon de livraison après le premier jour de travail** : la tournée du matin ne prépare plus de bons de livraison et disparaît du
  Suivi, et **Créer un bon de livraison** reprend de nouveau la quantité complète du projet. Les bons de livraison et les tâches
  déjà prêts restent en place. Si vous réactivez la fonction, chaque projet qui a alors déjà un bon de travail compte comme vu :
  seul un projet qui commence ensuite son premier jour de travail reçoit encore un bon de livraison.
- **Emplacements de stock** : l'écran disparaît de la barre latérale, et les champs sur le bon de travail, le bon de livraison et
  la commande ainsi que les emplacements sur l'onglet **Stock** d'un article disparaissent. Le stock total reste le même. Les
  emplacements et les mouvements sont conservés et reviennent quand vous réactivez la fonction.
- **Proposition de commande depuis le stock** : la partie **Pour le stock** disparaît de À commander, et la tuile **À recommander** ouvre
  à nouveau la liste Commandes. Les commandes créées ainsi restent.
- **Retour de chantier** : la ligne et la fenêtre sur l'onglet **Matériel** d'un projet disparaissent, tout comme la section **Retour de matériel** dans l'app. Les retours enregistrés
  restent en stock et continuent de réduire la consommation de leur projet.
- **Demandes de prix** : la liste disparaît de la barre latérale, l'onglet du journal du devis et du projet, et la tournée du
  matin ne crée plus de tâches de suivi. Sur un devis, **Demande de prix à un fournisseur…** envoie alors de nouveau sans
  numéro propre. Les demandes restent enregistrées, et un prix de revient déjà repris dans un devis reste en place.
- **Suivi des achats** : la colonne **Prévue**, la mention sur la commande, la carte du tableau de bord et le bloc **Achats** dans
  Suivi disparaissent, et la tournée du matin ne crée plus de tâches. Les tâches existantes restent en place.
- **Délai d'exécution** : la ligne disparaît de la fiche de projet et du dossier de projet. Rien n'est enregistré : la
  fonction calcule avec les dates qui existent déjà.
- **Début de chantier au client** : le bandeau de la fiche de projet et les deux modèles des Modèles de mail disparaissent, et la
  tournée du quart d'heure ne crée plus de tâches. Ce que le client connaît reste enregistré. Si vous réactivez la fonction, le
  début qui figure alors est considéré comme connu.
- **La phase du projet suit** : le bloc **La phase du projet suit** disparaît du Suivi, et plus aucun projet n'avance de lui-même.
  Les choix restent enregistrés. Si vous réactivez la fonction, ce que chaque projet a alors déjà atteint compte comme vu : seul ce
  qui se passe ensuite déplace un projet.
- **Matériel** : **Matériel** disparaît de la barre latérale, ainsi que la tuile **Types de matériel** de l'Administration, l'onglet
  **Matériel** du journal du projet et du collaborateur, et le bloc **Parc de matériel** du Suivi. La tournée du matin ne crée plus de
  tâches. Le registre, les mouvements et les contrôles restent enregistrés. Si vous réactivez la fonction, chaque pièce revient là où
  son dernier mouvement l'a mise.
- **Ordres de fabrication** : **Ordres de fabrication** disparaît de la barre latérale, ainsi que la clé et les numéros
  des lignes de devis, la ligne **Production propre** du projet et du post-calcul, le signal matériel sur le planning, et le bloc de l'atelier de la fiche
  entreprise. Les ordres restent enregistrés. Leurs ordres de travail et bons de travail sont des ordres de travail et bons
  de travail ordinaires : ils restent sur le planning et dans le post-calcul, et le travail de l'atelier ne compte
  toujours pas comme le début du chantier.
- **Approbation des heures** : les colonnes **Approuvé** et **Statut**, les boutons et les signaux du relevé des heures, le verrou du
  bon de travail, le champ de la fiche entreprise et le cadre jaune de la fenêtre de régie disparaissent. Toutes les heures vont à
  nouveau sur une facture en régie et sont à nouveau modifiables sur le bon de travail. Les approbations restent enregistrées. Si vous
  réactivez la fonction, elles valent à nouveau, sauf pour les heures qui ont changé entre-temps : elles sont *À approuver*. Si vous
  activez la fonction alors que **Approbation des heures à partir du** est vide sur la fiche entreprise, Nimble y met le jour même.
- **Post-calcul par groupe d'articles** : le bloc disparaît de la fiche du projet et la tournée du matin ne crée plus de tâche
  *Matériel dépassé*. Les tâches existantes sont conservées. La fonction calcule avec ce qui figure déjà sur les devis, les bons
  de travail et les factures d'achat.
- **Avertir en cas de capacité insuffisante** : la tournée du matin ne crée plus de tâches et le bloc **Capacité insuffisante**
  disparaît de Suivi. Le planificateur et le nombre de semaines restent enregistrés, tout comme les tâches déjà créées.
- **Fichier de paiement (SEPA)** : **Payer** disparaît de la barre latérale, le bouton **Payer** des factures d'achat, **Dans un
  fichier de paiement** et l'avertissement sur un autre compte des factures, et le bloc **Paiement** de la fiche relation. Si quelqu'un
  ouvre l'adresse de Payer, la page indique que la fonction est désactivée. Les fichiers et les comptes des fournisseurs restent
  enregistrés. Une facture qui se trouvait dans un fichier ouvert y figure à nouveau dès que vous réactivez la fonction, jusqu'à son
  paiement ou au retrait du fichier.
- **Lignes sur les factures d'achat** : l'onglet **Lignes** disparaît d'une facture qui ne vient pas de Peppol, et avec lui
  les lignes dans l'onglet Projets ; le bloc **Factures d'achat** disparaît de la fiche relation, et l'IA ne lit plus les lignes.
  Les lignes, leur répartition sur des projets et la TVA par fournisseur restent enregistrées et réapparaissent quand vous
  réactivez la fonction.
- **Réclamations** : les colonnes **Problème** et **Remarque** de la fenêtre de réception, le rouge, la carte et les boutons de la
  commande, la colonne de la liste et le modèle des Modèles de mail disparaissent. Les problèmes et les réclamations clôturées
  restent enregistrés et réapparaissent quand vous réactivez la fonction.
- **Tableau de bord personnalisable** : le bouton **Modifier la disposition** et les quatre nouveaux blocs disparaissent, et tout le
  monde voit de nouveau le tableau de bord comme avant. La disposition de chaque utilisateur reste enregistrée et revient quand vous
  réactivez la fonction.
- **Assistants IA** : la tuile de l'administration de la plateforme et **Mes connexions IA** dans les préférences disparaissent, et
  Nimble refuse tout assistant, même déjà relié. L'accord et les connexions restent enregistrés : si vous réactivez la fonction, la
  même connexion fonctionne à nouveau.
- **Importer des données** : la tuile de l'Administration et les boutons des listes de relations, de personnes de contact, d'articles
  et de projets disparaissent. Ce qui a été importé reste des données ordinaires, et les imports précédents restent enregistrés. Si
  vous réactivez la fonction, ils réapparaissent et vous pouvez encore annuler un import.
- **Droits par action** : les droits **Envoyer des documents** et **Approuver et finaliser** ne comptent plus. Qui peut modifier un domaine
  peut à nouveau y envoyer et approuver, aussi dans l'application mobile. Les coches des rôles restent enregistrées. Si vous réactivez la
  fonction, elles s'appliquent à nouveau : seule la première activation ajoute le droit aux rôles.
- **Fiches techniques avec le devis** : la colonne **Fiche technique** des pièces jointes d'un article et les fiches de la fenêtre
  **Envoyer le devis par e-mail** disparaissent. Les fichiers restent comme pièces jointes, et ce que vous avez coché reste enregistré.
- **Devis ouvert** : plus aucun e-mail, et la ligne **Ouvert**, le bouton **Voir comme le client** et la colonne **Première ouverture**
  disparaissent. Ce qui a déjà été noté reste enregistré, et l'Historique continue d'afficher ce qui s'est passé. Si vous réactivez la
  fonction, tout revient, avec les ouvertures intervenues entre-temps ; vous ne recevez un e-mail que pour une ouverture des trois
  derniers jours.
- **Motif obligatoire pour un devis refusé** : l'astérisque et le message disparaissent de la fenêtre **Refuser le devis** ; un motif
  n'est à nouveau plus obligatoire. Ce qui a déjà été complété reste enregistré.
- **Masquer les rendez-vous des autres** : toute personne qui peut voir l'agenda voit à nouveau chaque rendez-vous en détail, et la case
  **Privé** disparaît de la fenêtre. Ce qui était privé reste enregistré ainsi, et le droit reste attribué aux rôles. Si vous réactivez
  la fonction, elle s'applique à nouveau.
- **Numéros de semaine dans l'agenda** : la barre de dates de l'agenda n'affiche à nouveau que les dates.
- **L'agenda retient votre choix** : l'agenda s'ouvre à nouveau sur votre propre agenda, **Ensemble** et par **Semaine de travail**. Votre
  dernier choix reste enregistré : si vous réactivez la fonction, l'agenda s'y ouvre à nouveau.
- **Type de rendez-vous** : le champ **Type** dans la fenêtre, le type dans l'agenda et sur la fiche et la tuile **Types de rendez-vous**
  disparaissent. Le type reste enregistré sur chaque rendez-vous, même si vous modifiez ou déplacez le rendez-vous entre-temps, et
  réapparaît lorsque vous réactivez la fonction. À la première activation, une liste vide reçoit six types pour commencer.
- **Statut du rendez-vous** : le champ **Statut** dans la fenêtre, la coche et le bloc gris dans l'agenda, et l'étiquette et le compteur
  sur la fiche disparaissent. Le statut reste enregistré sur chaque rendez-vous, même si vous modifiez ou déplacez le rendez-vous
  entre-temps, et réapparaît lorsque vous réactivez la fonction.
- **Type de pièce jointe** : le choix au chargement, la modification et le filtre des onglets de pièces jointes et la tuile **Types de
  pièces jointes** disparaissent. Le type reste enregistré sur chaque pièce jointe et réapparaît lorsque vous réactivez la fonction. À la
  première activation, une liste vide reçoit six types pour commencer.
- **Prévenir le responsable hiérarchique** : la tuile **Responsables hiérarchiques** disparaît et aucune tâche **Pour info** n'est plus
  créée. Qui est le responsable de qui et les coches restent enregistrés, tout comme les tâches déjà créées.
- **E-mails depuis Outlook** : le volet dans Outlook permet encore de se connecter, mais ne trouve plus de projets ni de relations et
  ne lie rien. Ce qui est déjà lié reste dans le projet ou la relation.
- **Facture d'un état d'avancement par poste** : une nouvelle facture issue d'un état compte à nouveau une ligne par taux de TVA.
  Une facture qui existe déjà garde ses lignes.
- **Variantes d'un devis** : **Nouvelle variante** et **Renommer la variante** disparaissent du menu du devis. Les variantes qui
  existent déjà restent sur la fiche et le PDF, avec leur nom.
- **Comparer les versions d'un devis** : **Comparer les versions** disparaît du menu du devis. Les versions elles-mêmes restent.
- **Approbation sous la marge minimale** : le bloc disparaît et chaque devis peut de nouveau partir directement chez le client. Ce qui a été
  approuvé ou refusé, et par qui, reste enregistré.
- **Pièces jointes à la facture électronique** : les cases disparaissent de la fenêtre de la facture électronique, et la facture
  électronique et l'e-mail ne contiennent plus que la facture elle-même. Vos choix restent enregistrés et s'appliquent à nouveau
  quand vous réactivez la fonction.
- **Corriger le matériel des bons de travail** : le crayon, la liste **Corrections** et l'ajout sur un bon enregistré disparaissent, et
  le bon indique à nouveau que le matériel ne se modifie plus. Ce qui a déjà été corrigé reste dans le stock et sur le bon, et les
  corrections réapparaissent quand vous réactivez la fonction.
- **Retour au fournisseur** : la carte sur la commande, le bouton, **Note de crédit attendue** dans la liste et la colonne **Retour**
  disparaissent. Ce qui est déjà enregistré reste exact : le stock ne change pas, et ce qui attend un remplacement reste ouvert sur la
  commande.
- **Parties d'un projet** : la carte **Parties** du projet, le bloc de la fiche de relation et la tuile **Rôles sur un projet**
  disparaissent. Les parties et leurs rôles restent enregistrés.
- **Cause d'un écart de marge** : le champ à l'enregistrement, l'onglet **Causes** des Statistiques et la tuile disparaissent. Les causes choisies
  restent enregistrées.
- **Check-list par phase du projet** : le champ **Requis avant la phase** disparaît, et Nimble ne demande plus de motif pour une phase.
  Chaque point obligatoire compte de nouveau pour être prêt à démarrer. Les phases choisies restent enregistrées.
- **Indexer les contrats d'entretien** : le champ et la question sur le contrat disparaissent, et il n'y a plus de tâches. Un nouveau prix que
  vous avez déjà appliqué entre en vigueur comme prévu.
- **Facturer les travaux supplémentaires** : les boutons sur le projet et sur la facture disparaissent, et la liste des travaux
  supplémentaires perd la colonne **Figure sur**. Les travaux déjà portés sur une facture y restent liés et gardent leur état.
- **Remises** : la colonne **Remise** et le champ **Remise globale** disparaissent. Un devis ou une facture qui porte déjà une remise la
  garde : les champs y restent visibles et le montant ne change pas.
- **Aperçu des ventes par vendeur** : l'onglet **Aperçu des ventes** disparaît des Statistiques, et la liste des devis perd la colonne
  **Vendeur**. Un lien vers un clic sur un chiffre affiche alors simplement toute la liste. Rien n'est enregistré, rien ne se perd donc.
- **Un vendeur ne voit que ses propres ventes** : chacun voit de nouveau tous les leads, devis et projets et les chiffres de toute
  l'entreprise. Le droit **Voir toutes les ventes** reste sur les rôles et compte de nouveau quand vous activez la fonction.
- **Décision attendue sur les devis** : le champ sur le devis, la colonne dans la liste des devis et le bloc dans l'aperçu des ventes
  disparaissent. Les dates restent enregistrées sur les devis et reviennent quand vous réactivez la fonction.
- **Le lead suit le devis** : un devis nouveau ou refusé ne déplace plus le lead, et les deux choix disparaissent de Suivi. Ils restent
  enregistrés. Le choix après un devis envoyé existait avant cette fonction et continue de fonctionner.
- **Relevé de mesures** : l'onglet du lead et du client, le relevé sur le devis et le projet, le message quand une mesure change, la tuile
  **Fiches de relevé** et le bouton **Mesures** disparaissent, et un modèle donne ses
  quantités fixes. Les relevés, les fiches et les mesures liées restent enregistrés.

## Voir aussi

- [Administration](platform-management.md)
- [Fiche d'entreprise](../settings/company-profile.md)
- [Rôles](roles.md)
