# Ordres de fabrication

Avec un **ordre de fabrication**, vous commandez à votre propre atelier ce qu'il doit fabriquer sur mesure pour un
projet : un meuble de salle de bain, un escalier, une armoire. Vous indiquez ce que l'atelier fabrique, combien de
pièces et pour quand elles doivent être prêtes. Nimble en fait aussitôt un ordre de travail pour l'équipe de l'atelier.
L'atelier inscrit ses heures et son matériel sur des bons de travail ordinaires, et sur l'ordre vous voyez ce qu'il a
coûté et ce qu'il a rapporté.

!!! info "Une fonction"
    Les ordres de fabrication n'apparaissent dans la barre latérale que si la fonction **Ordres de fabrication** est
    activée sur [Fonctions](../administration/features.md). Elle est désactivée par défaut.

## Ouvrir l'écran

Dans la barre latérale, sous **Travail**, cliquez sur **Ordres de fabrication**.

![La liste Ordres de fabrication avec trois ordres pour le même projet : un en fabrication, un demandé et un terminé, avec la case Aussi terminés et annulés cochée](../images/productieopdrachten-lijst-fr.png)

## La liste

| Colonne | Ce qu'elle affiche |
|---|---|
| **Numéro** | Le numéro de l'ordre |
| **Statut** | Où en est l'ordre (voir plus bas) |
| **Que fabrique l'atelier** | Ce qui est fabriqué |
| **Quantité** | Combien de pièces |
| **Projet** | Pour quel projet |
| **Prêt pour** | Pour quand ce doit être prêt. En rouge si cette date est dépassée et que l'ordre est encore ouvert |
| **Équipe** | L'équipe de l'ordre de travail |
| **Ordre de travail** | L'ordre de travail de l'ordre de fabrication. Cliquez dessus pour l'ouvrir |

Si vous avez le droit **Voir les marges et prix de revient**, cinq colonnes s'y ajoutent : **Heures**, **Coût**,
**Valeur**, **Marge** et **Marge %**. **Coût** reste vide tant que rien ne figure sur les bons de travail.

En haut figure le travail ouvert, avec la date **Prêt pour** la plus proche en premier. Les ordres sans date viennent
après. Les ordres terminés ou annulés s'affichent avec la case **Aussi terminés et annulés en** une année. Les flèches
permettent de choisir l'année.

### Le résumé de l'année

Avec ce même droit, l'icône d'information à côté du titre montre ce que l'atelier a clôturé cette année-là : combien
d'ordres, combien d'heures, le coût, la valeur et la marge. Un ordre sans ligne de devis, sans coût ou annulé ne compte pas pour la valeur et la
marge. La phrase indique alors pour combien d'ordres ces chiffres valent.

### Les statuts

| Statut | Quand |
|---|---|
| **Demandé** | L'ordre est créé, mais l'ordre de travail n'est pas encore au planning |
| **Planifié** | L'ordre de travail a un jour sur le planning |
| **En fabrication** | Un bon de travail figure sur l'ordre de travail, ou l'ordre de travail est **En cours** |
| **Terminé** | Quelqu'un a signalé l'ordre terminé |
| **Annulé** | Quelqu'un a annulé l'ordre |

Les trois premiers suivent l'ordre de travail d'eux-mêmes. **Terminé** et **Annulé**, vous les posez vous-même, avec un
bouton sur la fiche.

## Un nouvel ordre de fabrication

Il y a deux chemins.

### Depuis la liste

Cliquez sur **Nouvel ordre de fabrication**. Dans la fenêtre, vous indiquez :

| Champ | Ce que vous indiquez |
|---|---|
| **Projet** | Pour quel projet l'atelier travaille. Obligatoire |
| **Que fabrique l'atelier** | Une description courte, p. ex. *Meuble de salle de bain chêne 120 cm*. Obligatoire |
| **Quantité** | Combien de pièces. Obligatoire |
| **Prêt pour** | Pour quand ce doit être prêt |
| **Équipe** | L'équipe qui le fabrique. **Choisir plus tard** le laisse ouvert |

Nimble propose l'équipe et la date :

- l'**équipe** est l'équipe de l'atelier sur la [fiche entreprise](../settings/company-profile.md#ordres-de-fabrication) ;
- **Prêt pour** tombe un certain nombre de jours ouvrables avant le premier jour de chantier planifié du projet. Sous le
  champ figurent le nombre de jours et le début de chantier. Si le projet n'a pas encore de début de chantier, vous
  indiquez vous-même une date.

Cliquez sur **Nouvel ordre de fabrication** en bas de la fenêtre. La fiche de l'ordre s'ouvre, et l'ordre de travail
figure sur le planning sous **À planifier**.

### Depuis un devis accepté

Sur un devis accepté avec un projet, chaque ligne ordinaire porte une clé : **Commander à l'atelier**. Cliquez dessus,
et la fenêtre s'ouvre avec le projet, la description et la quantité de la ligne déjà remplis.

Si l'article de cette ligne a une composition, l'ordre la reprend comme matériel prévu : par pièce, fois la quantité. Si
vous modifiez la quantité dans la fenêtre, le matériel prévu suit. Vous l'adaptez ensuite sur la fiche.

Sur le devis, le numéro de l'ordre figure ensuite à côté de la ligne. Cliquez dessus pour ouvrir l'ordre. Tant que cet
ordre n'est pas annulé, la ligne ne porte plus de clé.

Le fonctionnement du devis lui-même est décrit dans [Devis](../sales/quotes.md#commander-a-latelier).

## La fiche

![La fiche d'un ordre de fabrication terminé pour un meuble de salle de bain, avec les cartes Ordre, Prévu et consommé, Coût et marge et Ordre de travail](../images/productieopdracht-fiche-fr.png)

En haut figurent le numéro, ce que l'atelier fabrique et le statut. Si la date **Prêt pour** est dépassée alors que
l'ordre est encore ouvert, **En retard** s'y ajoute.

### Ordre

Vous y trouvez le projet et, si l'ordre vient d'un devis, le devis et la ligne. Si cette ligne ne figure plus sur le
devis ou est devenue une option, la fiche le signale.

En dessous, vous adaptez ce que l'atelier fabrique, la **Spécification** (dimensions, finition, ce qui ne figure pas
sur le plan), la **Quantité**, **Prêt pour** et le **Responsable**. **Demandé le** est le jour où l'ordre a été créé.

### Prévu et consommé

Ce dont l'atelier a besoin, à côté de ce que les bons de travail de l'ordre de travail ont déjà consommé :

| Colonne | Ce qu'elle affiche |
|---|---|
| **Article** | Le matériel ou le service |
| **Prévu** | La quantité nécessaire. Vous adaptez ce chiffre |
| **Unité** | L'unité de l'article |
| **Consommé** | La quantité qui figure sur les bons de travail |

Avec **Ajouter un article**, vous ajoutez un article. Ce qui figure sur un bon de travail sans être prévu porte la
mention **non prévu** après son nom. Sous le tableau figure le nombre d'heures travaillées sur les bons de travail.

### Coût et marge

Seul celui qui a le droit **Voir les marges et prix de revient** voit cette carte.

- **Coût total** : les heures et le matériel des bons de travail, avec le coût horaire du collaborateur et le prix
  d'achat du jour, hors TVA.
- **Valeur de vente** : la valeur de la ligne du devis.
- **Marge** : la valeur de vente moins le coût. Elle n'apparaît que lorsque l'ordre est terminé. Jusque-là, seule une
  partie du coût fait face à la valeur entière.

Sous les chiffres figure un message s'il manque quelque chose :

- pas de ligne de devis : pas de valeur de vente, donc pas de marge ;
- rien encore sur les bons de travail : pas encore de coût ;
- des heures sans coût horaire, des pièces sans prix d'achat ou des heures sur un bon de travail sans collaborateur :
  le coût est trop bas. Indiquez le coût horaire sur la fiche du collaborateur, ou le prix d'achat sur la fiche
  article.

### Ordre de travail

L'ordre de travail de l'ordre de fabrication, avec son statut, l'équipe, le jour planifié (ou *à planifier*) et le
nombre de bons de travail. Cliquez sur le numéro pour l'ouvrir.

L'atelier planifie l'ordre de travail sur le [planning](planning.md) et inscrit les heures et le matériel sur des
[bons de travail](work-sheets.md), comme pour tout autre ordre de travail. Ce coût va sur le projet. L'ordre de travail
indique pour quel ordre de fabrication il a été créé. Le projet d'un tel ordre de travail est fixe.

## Signaler terminé

Quand la pièce est fabriquée, cliquez en haut sur **Signaler terminé**. L'ordre reçoit le statut **Terminé** avec la
date, et l'ordre de travail passe à **Terminé**.

## Annuler un ordre

Cliquez sur **Annuler l'ordre** et indiquez un **Motif**.

- Ce qui figure déjà sur des bons de travail reste un coût pour le projet : c'est fabriqué. Aucun revenu n'y fait face.
- Un ordre de travail sans bon de travail va à la corbeille, pour qu'il ne figure plus sur le planning.

Un ordre annulé fait revenir la clé sur la ligne du devis : vous pouvez commander la même ligne une nouvelle fois à
l'atelier.

## Rouvrir

Un ordre terminé ou annulé ne se modifie plus. Cliquez sur **Rouvrir** pour le remettre ouvert. L'ordre de travail
suit : avec des bons de travail sur **En cours**, sinon sur **À démarrer**. Un ordre de travail qui était allé à la
corbeille lors de l'annulation revient.

!!! note "Enregistrer d'abord"
    **Signaler terminé**, **Annuler l'ordre** et **Rouvrir** ne fonctionnent qu'une fois vos modifications
    enregistrées.

## Supprimer un ordre

Tant qu'aucun bon de travail ne figure sur l'ordre de travail, vous pouvez envoyer un ordre à la corbeille avec
**Supprimer**. Si du travail y figure déjà, annulez l'ordre.

## Sur d'autres écrans

- **Projet, onglet Matériel** : combien d'ordres de fabrication le projet a et combien sont terminés.
- **Projet, bloc Post-calcul** et le **dossier de projet** : quelle partie du coût vient de la production propre, et
  combien d'heures.
- **[Facturer en régie](projects.md#facturer-en-regie)** : les heures sur l'ordre de travail d'un ordre de fabrication portent
  la mention **Production propre** et ne sont pas cochées. La pièce a généralement déjà un prix sur le devis.
- **[Planning](planning.md)** : si le chantier commence bientôt alors qu'un ordre est encore ouvert, il reçoit le
  signal **Matériel : pas tout reçu** : la pièce est encore à l'atelier. Le travail de l'atelier ne compte pas comme le début du chantier.

## Erreurs fréquentes

!!! warning "Pas de date Prêt pour"
    Un ordre sans **Prêt pour** n'est jamais **En retard**, et figure dans la liste après les ordres avec une date.
    Donnez un début de chantier au projet, et Nimble propose la date lui-même.

!!! warning "Le coût est trop bas"
    Le coût vient des bons de travail. S'il manque le coût horaire d'un collaborateur ou le prix d'achat d'un article,
    cette partie compte pour zéro. La carte **Coût et marge** indique ce qui manque.

## Voir aussi

- [Ordres de travail](work-orders.md) : l'ordre de travail de l'atelier
- [Bons de travail](work-sheets.md) : inscrire les heures et le matériel
- [Planning](planning.md) : planifier l'ordre de travail
- [Devis](../sales/quotes.md#commander-a-latelier) : commander depuis une ligne de devis
- [Données de l'entreprise](../settings/company-profile.md#ordres-de-fabrication) : l'équipe de l'atelier et les jours ouvrables
- [Fonctions](../administration/features.md) : activer la fonction
