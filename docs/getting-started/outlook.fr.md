# E-mails depuis Outlook

Avec le complément **Nimble** dans Outlook, vous placez un e-mail, ou uniquement ses pièces jointes, dans un projet ou une
relation dans Nimble, sans le télécharger puis le recharger. Vous ouvrez l'e-mail dans Outlook, choisissez le projet ou la
relation, et cliquez sur **Lier**.

<!-- Source : adm-nimble src/Host/Nimble.Host.Web/Outlook/NimbleOutlookDoelen.cs et OutlookAanmelding.cs, et le volet de
     Adm.AppKit.Outlook (AppKit 0.527.0, NB-237). Les phrases citées du volet viennent de paneel-logica.js de cette version, lues
     dans l'application en cours d'exécution le 14/12/2026. Pour citer une nouvelle phrase, vérifiez-la là. -->

!!! info "Une fonction que votre entreprise active"
    Cela ne fonctionne que si la fonction **E-mails depuis Outlook** est activée sur la page [Fonctions](../administration/features.md).
    Si elle est désactivée, vous pouvez vous connecter dans le volet, mais il ne trouve aucun projet ni aucune relation : il
    affiche *Aucun résultat.*

## Pour qui

Le complément est destiné à ceux qui travaillent avec Nimble **au bureau**. Vous vous connectez avec votre **compte Nimble
habituel**, le même que sur l'ordinateur. Aucun accès à l'application n'est nécessaire sur une fiche de collaborateur. Un compte
qui n'a que l'application mobile (collaborateur de terrain) et un compte du portail client ne peuvent pas se connecter au
complément.

## Ajouter le complément

Vous le faites une seule fois. Ensuite, **Nimble** figure parmi les applications d'Outlook, sur chaque ordinateur où vous
travaillez avec le même compte Microsoft 365.

Nimble ne figure pas encore dans la boutique d'Outlook (**Applications** → **Obtenir des compléments**). En attendant, ajoutez-le
ainsi :

1. **Enregistrez le fichier du complément** sur votre ordinateur. Cliquez avec le bouton droit sur cette adresse et choisissez
   **Enregistrer le lien sous…** (le nom de ce choix varie un peu selon le navigateur) :
   [https://nimble.digitalcloud.be/outlook/manifest.xml](https://nimble.digitalcloud.be/outlook/manifest.xml)
2. Ouvrez dans votre navigateur l'adresse [https://aka.ms/olksideload](https://aka.ms/olksideload). Connectez-vous avec votre compte Microsoft 365 si on
   vous le demande. La fenêtre **Compléments pour Outlook** s'ouvre.
3. À gauche, choisissez **Mes compléments**. En bas, sous **Compléments personnalisés**, cliquez **Ajouter un complément
   personnalisé** → **Ajouter à partir d'un fichier…** et choisissez le fichier de l'étape 1.
4. Fermez la fenêtre. Ouvrez un e-mail et cliquez **Applications** : **Nimble** y figure maintenant.

!!! warning "Deux chemins qui ne fonctionnent pas"
    **Ajouter à partir d'une URL…** est grisé dans cette fenêtre : Microsoft ne permet plus ce choix. Et **Applications** →
    **Obtenir des compléments** dans Outlook même ne propose pas de complément personnalisé. Utilisez donc l'adresse de l'étape 2.

<!-- Mesuré le 15/12/2026 en néerlandais (voir la page NL) ; les noms des menus en français sont ceux de Microsoft, non mesurés.
     Microsoft les change parfois. -->

Votre administrateur Microsoft 365 peut aussi ajouter le complément en une fois pour toute l'entreprise, dans le centre
d'administration Microsoft 365, avec le fichier ou l'adresse de l'étape 1.

Le complément fonctionne dans Outlook sur le web, le nouvel Outlook pour Windows, Outlook classique pour Windows (Microsoft 365)
et Outlook pour Mac.

## Se connecter

La première fois que vous ouvrez **Nimble** dans Outlook, le volet demande, sous **Nom d'utilisateur ou e-mail**, votre nom
d'utilisateur ou votre adresse e-mail Nimble, et votre **Mot de passe**. Cliquez sur **Se connecter**.

Si vous avez activé la [vérification en deux étapes](tweestapsverificatie.md), le volet demande ensuite un **code** : celui de
votre application d'authentification, ou le code que Nimble envoie par e-mail (avec **Envoyer un nouveau code**, vous en demandez
un nouveau). Cliquez sur **Confirmer**. Si vous n'avez pas l'application ou votre e-mail sous la main, cliquez sur **J'utilise un
code de récupération** et saisissez l'un de vos codes de récupération.

Vous restez ensuite connecté. Le volet indique avec quel compte vous êtes connecté ; **Se déconnecter** vous déconnecte.

## Lier un e-mail

1. Ouvrez l'e-mail dans Outlook.
2. Cliquez sur **Applications** → **Nimble**. Le volet s'ouvre à droite.
3. Choisissez sous **Que voulez-vous lier ?** :
    - **L'e-mail complet** : l'e-mail arrive dans l'onglet **E-mails** du projet ou de la relation, avec l'objet, l'expéditeur, les
      destinataires, la date et le texte. Le fichier original de l'e-mail s'ajoute dans l'onglet **Pièces jointes**, avec la
      description *E-mail depuis Outlook* : ainsi, les pièces jointes de l'e-mail sont conservées.
    - **Uniquement les pièces jointes** : les fichiers que vous cochez arrivent dans l'onglet [Pièces jointes](../bijlagen.md).
    - **L'e-mail et les pièces jointes** : les deux.
4. Choisissez sous **Où va-t-il ?** le projet ou la relation. En haut figurent les **suggérés** : les projets en cours du client
   qui a l'adresse e-mail de l'expéditeur, les plus récents d'abord, et en dessous ce client ou fournisseur lui-même. Nimble
   reconnaît l'adresse sur la fiche de la relation, dans l'adresse e-mail pour les factures, dans l'une de ses adresses et chez
   ses personnes de contact.
   Si le bon n'y figure pas, recherchez par numéro de projet, nom de projet, nom du client ou nom d'une relation. Vous trouvez
   aussi les projets terminés, en bas.
5. Cliquez sur **Lier**.

Le volet indique ensuite ce qui s'est passé, par exemple *Lié à …* ou *2 pièces jointes liées à …*. Le lien en dessous ouvre le
projet ou la relation dans Nimble.

Dans l'onglet **E-mails**, un e-mail de votre entreprise figure comme envoyé et un e-mail de quelqu'un d'autre comme reçu. Est de
votre entreprise un e-mail d'un utilisateur de votre entreprise ou de l'adresse e-mail de la
[fiche d'entreprise](../settings/company-profile.md).

Ce qui vient d'Outlook figure sur un projet sous **Sans dossier** et n'est pas visible dans le
[portail pour vos clients](../crm/portaal-voor-klanten.md#partager-des-documents). Partager un document avec le client, vous le
faites vous-même, comme pour toute pièce jointe.

### Déjà lié

Si vous ouvrez un e-mail déjà lié, le volet indique sous **Déjà lié :** où il se trouve. Si vous liez à nouveau le même e-mail au
même projet ou à la même relation, il affiche *Cet e-mail était déjà lié à …* et ne l'ajoute pas une seconde fois. Les pièces
jointes, elles, sont ajoutées à nouveau si vous les liez encore.

## Qui voit et peut faire quoi

| Pour… | il vous faut… |
|---|---|
| voir et rechercher des projets | **Voir les projets** |
| voir et rechercher des relations | **Voir les relations** |
| lier quelque chose à un projet | **Voir les projets** et **Modifier les projets** |
| lier quelque chose à une relation | **Voir les relations** et **Modifier les relations** |

Le rôle intégré **Utilisateur** peut seulement consulter : il permet de rechercher, mais pas de lier. Donnez à ceux qui veulent
lier des e-mails un rôle avec **Modifier les projets** ou **Modifier les relations**, ou le rôle **Administrateur**. Après un
changement de rôle, cliquez en bas du volet sur **Se déconnecter** et reconnectez-vous.

Si vous pouvez voir un projet ou une relation, mais rien y ajouter, le volet affiche *Vous ne pouvez rien ajouter ici.* Vous
attribuez les droits dans [Rôles](../administration/roles.md). Le [journal d'audit](../administration/audit-log.md) note chaque
liaison.

## Erreurs fréquentes

!!! warning "L'e-mail est trop volumineux"
    Une pièce jointe peut faire au maximum **25 Mo**. Pour **l'e-mail complet**, c'est l'e-mail avec toutes ses pièces jointes qui
    compte, et un e-mail grossit d'environ un tiers en chemin. Choisissez alors **Uniquement les pièces jointes**.

!!! warning "Aucun résultat, même pour un numéro de projet qui existe"
    La fonction **E-mails depuis Outlook** est-elle activée sur la page [Fonctions](../administration/features.md) ? Et pouvez-vous
    voir les projets et les relations ?
    Si vous ne voyez que [vos propres ventes](../administration/roles.md#uniquement-ses-propres-ventes), vous ne trouvez ici aussi
    que les projets dont vous êtes le vendeur.

!!! warning "La connexion a échoué, avec le bon mot de passe"
    Un compte qui n'a que l'application mobile ou un compte du portail client ne peut pas se connecter dans Outlook. Un compte
    désactivé non plus.

## Voir aussi

- [Pièces jointes](../bijlagen.md)
- [L'onglet E-mails](../fiches.md#longlet-e-mails)
- [Fonctions](../administration/features.md)
