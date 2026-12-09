# Le projet dans l'app

L'écran **Projet** affiche ce que vous devez savoir d'un projet sur le chantier : le chantier, le client et ses
personnes de contact, la préparation, les points de réception, les ordres de travail, les documents et les notes. Les
montants n'y figurent pas. Vous y ajoutez aussi des photos, des tâches et des points de réception.

## Ouvrir le projet

Dans [Aujourd'hui](vandaag.md), touchez la carte d'un chantier. Qui n'est pas collaborateur ouvre aussi un projet via
**Projets** dans le menu.

![L'écran Projet sur une tablette pour P2026-001 : le statut Actif et la période, le Chantier avec l'adresse et Itinéraire, le Client avec ses personnes de contact et un bouton pour appeler et envoyer un e-mail, la Préparation Pas prêt avec 5 sur 7 points obligatoires cochés, Tâches avec Ajouter une tâche, quatre Points de réception avec Ajouter un point et à droite de chaque point une icône d'appareil photo (la première avec 1 photo), les Ordres de travail, et en bas à droite le bouton Photo.](../images/app-project-fr.png){ width="560" }

## Chantier, client et personnes de contact

- **Chantier** — l'adresse du chantier, avec **Itinéraire** vers votre app de cartes.
- **Client** et **Personnes de contact** — avec un bouton pour appeler et un bouton pour envoyer un e-mail, s'il y a
  un numéro ou une adresse.

## Préparation

Vous voyez ici si le chantier est **Prêt à démarrer** et combien de points obligatoires sont cochés. Si vous êtes le
responsable d'un point, une case figure à côté et vous la cochez quand le point est en ordre. Les autres points, vous
les voyez seulement.

## Points de réception

Les points qui doivent encore être réglés à la réception. Toute personne qui voit le projet peut les cocher.

Ajouter un point :

1. Touchez **Ajouter un point**.
2. Décrivez sous **Quoi** ce qu'il faut faire.
3. Cochez **À mon nom** si vous vous en chargez vous-même. Sinon, il reste sans responsable et le bureau l'attribue.
4. Choisissez éventuellement une date sous **Pour le**.
5. Touchez **Enregistrer**.

Un point dont le délai est dépassé apparaît en rouge. Les points cochés restent visibles encore 14 jours.

Une photo à un point, par exemple pour prouver qu'il est en ordre : touchez l'**icône d'appareil photo** à droite du
point, prenez ou choisissez la photo et touchez **Envoyer**. Il n'y a pas de dossier à choisir : la photo appartient au
point. Le chiffre sur l'icône indique combien de photos le point a déjà. Même sans connexion : la photo part dès que le
réseau revient. Vous les consultez dans le back-office, sur la fiche du projet.

## Tâches

Les tâches de ce projet qui vous sont attribuées ou que vous avez créées. Avec **Ajouter une tâche**, vous créez une
nouvelle tâche pour ce projet : voir [Tâches et Mes heures](taken-en-uren.md).

## Ordres de travail, documents et notes

- **Ordres de travail** — les ordres de travail du projet avec leur état.
- **Documents** — les plans et autres fichiers du projet, par dossier. Touchez un document pour l'ouvrir. Avec le
  petit bouton à côté, vous le gardez **hors ligne** : il s'ouvre alors aussi sans connexion.
- **Notes** — les notes les plus récentes du bureau. Les plus anciennes se trouvent dans Nimble au bureau.

## Retour de matériel

Cette partie ne s'applique que si la fonction **Retour de chantier** est activée sur la page
[Fonctions](../administration/features.md), et que vous faites partie, comme collaborateur, d'une équipe sur le projet.
La section **Retour de matériel** figure alors sous les ordres de travail.

S'il reste du matériel sur le chantier, vous l'enregistrez ici en retour. Le stock est réalimenté et le projet ne porte
plus ce coût.

![Retour de chantier dans l'app : vers Bestelwagen sanitair, la liste de ce que le projet a consommé, et en bas Automaat 16 A curve C avec 6 st et l'avertissement Selon Nimble, ce projet a consommé 4 st, une case Motif et le bouton Enregistrer le retour.](../images/app-retour-fr.png){ width="320" }

1. Touchez **Enregistrer un retour**. L'écran **Retour de chantier** s'ouvre.
2. En haut, **Vers** indique où va le matériel : par défaut votre camionnette, si vous en avez une. Vous pouvez aussi
   choisir un dépôt. Si la fonction **Emplacements de stock** est désactivée, il est indiqué *Vers le dépôt* et il n'y
   a rien à choisir.
3. La liste montre ce que le projet a consommé selon Nimble, avec ce qui est déjà revenu, par exemple *180 m consommé ·
   12 m déjà retourné*. Si l'article n'y figure pas, cherchez-le par nom, code ou EAN, ou touchez l'**icône de scan** et
   scannez le code-barres.
4. Touchez l'article et indiquez la **Quantité**. Un **Motif** est facultatif.
5. Touchez **Enregistrer le retour**.

Il est indiqué par exemple *Retour enregistré : 6 × Automaat 16 A curve C.*, et *déjà retourné* s'adapte pour
l'article. L'écran reste ouvert, pour que vous puissiez enregistrer tout de suite l'article suivant. Avec la croix en
haut à gauche, vous revenez au projet.

- Si vous ramenez plus que ce que le projet a consommé selon Nimble, vous recevez un avertissement, par exemple *Selon
  Nimble, ce projet a consommé 4 st*. Vous pouvez quand même continuer : ce que vous avez en main compte.
- Si Nimble refuse le retour, par exemple parce que l'article n'est entre-temps plus actif, la raison s'affiche en
  rouge à l'écran.
- Corriger ou annuler un retour, c'est le bureau qui le fait, sur la fiche du projet (voir
  [Retour de chantier](../work/projects.md#retour-de-chantier)).

**Sans connexion**, vous pouvez aussi enregistrer un retour. Vous choisissez alors parmi ce que le projet a consommé ;
la recherche dans tous les articles n'est possible qu'avec une connexion. Après le bouton, il est indiqué *Enregistré
sur votre appareil. Nimble l'enregistre dès qu'il y a du réseau, à l'heure de maintenant.* Le retour attend dans
[Pas encore envoyé](zonder-bereik.md#pas-encore-envoye) et est enregistré au moment où vous avez touché le bouton, pas
au moment où il part.

## Ajouter une photo

![L'écran Projet avec en bas une fenêtre de choix avec Prendre une photo et Choisir dans la galerie.](../images/app-foto-fr.png){ width="560" }

1. En bas à droite, touchez **Photo**.
2. Choisissez **Prendre une photo** ou **Choisir dans la galerie**.
3. Choisissez le **Dossier** de la photo et indiquez éventuellement une **Description**, par exemple *fuite sous le
   lavabo, à gauche*.
4. Touchez **Envoyer**.

**Photo enregistrée.** s'affiche. La photo rejoint les documents du projet, même si vous n'avez pas de connexion
maintenant : elle part dès que la connexion revient.

## Erreurs fréquentes

!!! warning "Nimble n'a pas accès à l'appareil photo"
    Si vous n'avez pas donné à l'app l'accès à l'appareil photo ou aux photos, un message s'affiche. Activez-le dans
    les réglages de votre appareil, sous Nimble.

!!! warning "Un point de la préparation n'a pas de case"
    Vous ne cochez que les points dont vous êtes le responsable. Si *Ce point n'a pas pu être mis à jour* s'affiche,
    actualisez l'écran : quelqu'un d'autre en est peut-être devenu le responsable.

!!! warning "La photo ne peut pas être envoyée"
    L'app envoie les photos en JPEG ou PNG. Choisissez une autre photo, ou reprenez-la avec **Prendre une photo**.

## Voir aussi

- [Aujourd'hui](vandaag.md) — c'est de là que vous ouvrez le projet
- [Tâches et Mes heures](taken-en-uren.md)
- [Projets](../work/projects.md) — le projet tel que le bureau le voit
