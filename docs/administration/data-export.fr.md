# Exporter toutes les données

Avec **Exporter toutes les données**, vous récupérez toutes les données de votre entreprise dans Excel. C'est pratique comme copie
personnelle, pour un contrôle, ou pour utiliser vos données dans un autre logiciel. Vous obtenez un fichier zip, avec ou sans les annexes.

!!! info "Une fonction que vous activez"
    Cet écran n'apparaît que si la fonction **Exporter toutes les données** est activée sur la page [Fonctions](features.md), dans le
    groupe **Général**. Il faut aussi le droit **Exporter toutes les données**, dans la catégorie **Administration de la plateforme** des
    [Rôles](roles.md). Un administrateur possède ce droit d'office.

![L'écran Exporter toutes les données avec l'explication, la case Avec les annexes, le bouton Créer un export et, en dessous, la liste des exports](../images/gegevens-exporteren-fr.png)

## Ouvrir l'écran

1. Cliquez sur **Administration** en bas de la barre latérale.
2. Dans le groupe **Entreprise**, cliquez sur la tuile **Exporter toutes les données**.

## Créer un export

1. Cochez **Avec les annexes** si vous voulez aussi les fichiers eux-mêmes, comme les photos, les plans et les factures des fournisseurs.
   Le fichier zip devient alors beaucoup plus volumineux et l'export prend plus de temps.
2. Cliquez sur **Créer un export**.
3. Continuez à travailler ou fermez l'écran. La cloche en haut vous prévient dès que l'export est prêt.
4. Dans la liste **Exports**, cliquez sur **Télécharger**.

Un seul export tourne à la fois. Si l'état est **En file d'attente**, le vôtre commence dès que le précédent est terminé.

## Ce que vous obtenez

Le fichier zip contient un fichier Excel par sujet. Dans chaque fichier, les listes se trouvent sur des feuilles séparées. Un devis se trouve donc sur la
feuille **Devis**, et ses lignes sur la feuille **Lignes de devis**, avec le numéro du devis.

| Fichier Excel | Contenu |
|---|---|
| **Relations** | Relations, adresses, personnes de contact et accords de prix |
| **Leads** | Les leads |
| **Articles et stock** | Articles, fournisseurs, prix, compositions, mouvements et état du stock |
| **Devis** | Devis avec leurs lignes, suivis et signatures |
| **Projets** | Projets, listes de matériel, jalons, points de réception et post-calculs |
| **Service et entretien** | Contrats d'entretien, visites, installations et demandes de service |
| **Planning et bons de travail** | Ordres de travail, planning, bons de travail, heures, matériel, dépenses et absences |
| **Factures** | Factures, paiements, rappels, états d'avancement et bons de livraison |
| **Achats** | Demandes de prix, commandes, réceptions et factures d'achat |
| **Collaborateurs et équipement** | Collaborateurs, équipes, équipement et contrôles |
| **Agenda, tâches et notes** | Rendez-vous, tâches, notes, e-mails envoyés et la liste de toutes les annexes |
| **Listes de choix** | Les listes de choix de votre entreprise |

Les numéros devant les noms de fichiers fixent leur ordre. Si vous n'utilisez pas une partie, la feuille est présente mais vide. Les données archivées sont incluses. Avec les annexes, vous trouvez aussi un dossier **Annexes**,
avec un sous-dossier par dossier. Le fichier **LISEZ-MOI** indique quand l'export a été créé, ce qu'il contient et si des fichiers manquent.

### Ce qui n'y figure pas

- Les mots de passe et les clés, et les liens avec lesquels un client ouvre un devis en ligne.
- Les rendez-vous privés.
- Les paramètres et les modèles de documents.
- Le journal des modifications.

## Combien de temps le fichier reste disponible

Le fichier reste disponible **7 jours**. La colonne **Téléchargeable jusqu'au** indique la date limite. Ensuite, Nimble supprime le fichier, car il contient
des données personnelles et des prix. La ligne reste dans la liste. Si vous en avez encore besoin plus tard, créez un nouvel export.

Chaque export et chaque téléchargement figure dans le [Journal d'audit](audit-log.md), avec le nom de la personne.

## Si votre compte est en lecture seule

Vous pouvez alors toujours créer et télécharger un export, même si la fonction n'était pas encore activée. Vous gardez ainsi toujours accès à vos
propres données. Le droit **Exporter toutes les données** reste nécessaire. Voir
[Lorsque votre compte est limité](../getting-started/account-restricted.md).

## Erreurs fréquentes

!!! warning
    - **Accorder le droit trop largement.** Qui peut exporter obtient toutes les données, y compris les prix, les marges et les données des
      collaborateurs. N'accordez ce droit qu'aux personnes autorisées à tout voir.
    - **Laisser traîner le fichier.** Conservez-le en lieu sûr et supprimez-le lorsque vous n'en avez plus besoin.
    - **Vouloir réimporter l'export.** Il sert à consulter ou à utiliser ailleurs. Pour importer dans Nimble, utilisez le modèle
      de l'écran [Importer des données](data-import.md).

## Voir aussi

- [Fonctions](features.md)
- [Importer des données](data-import.md)
- [Rôles](roles.md)
- [Journal d'audit](audit-log.md)
