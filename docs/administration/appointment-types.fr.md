# Types de rendez-vous

Les **types de rendez-vous** vous permettent de donner un type à chaque rendez-vous : une prise de contact, une visite sur place, une
prise de mesures, une visite au showroom … Le type suit le titre dans l'[agenda](../crm/agenda.md), pour voir d'un coup d'œil de
quel rendez-vous il s'agit. Vous choisissez vous-même les types dont vous avez besoin.

!!! info "Une fonction que vous activez"
    La tuile n'apparaît que si la fonction **Type de rendez-vous** est activée sur la page [Fonctions](features.md). Lorsque vous
    l'activez, Nimble prépare six types : Prise de contact, Visite sur place, Prise de mesures, Visite au showroom, Par téléphone et En
    ligne. Adaptez-les ou ajoutez-en.

## Ouvrir l'écran

1. Cliquez en bas de la barre latérale sur **Administration**.
2. Dans le groupe **Leads**, cliquez sur la tuile **Types de rendez-vous**.

Vous avez besoin du même droit que pour les sources de leads.

![La liste Types de rendez-vous avec les six types que Nimble prépare à l'activation : Prise de contact, Visite sur place, Prise de mesures, Visite au showroom, Par téléphone et En ligne, chacun avec un ordre de 10 à 60, un code et un nom en néerlandais et en français.](../images/afspraak-soorten-fr.png)

## Où le type est utilisé

- Dans la fenêtre d'un **rendez-vous**, le champ **Type** figure à côté du titre. Il n'est pas obligatoire.
- Dans l'**agenda**, le type suit le titre, par exemple *Salle de bain Peeters · Visite sur place*.
- Dans l'onglet **Rendez-vous** d'un lead, d'une relation ou d'un projet, le type figure comme étiquette à côté du titre.

Un rendez-vous qui apparaît pour vous comme **Occupé** n'affiche pas de type : lui aussi en dit long sur le rendez-vous d'un collègue.

## Ajouter ou modifier un type

Cliquez sur **Nouvelle valeur**, ou double-cliquez sur une ligne existante. Une fenêtre s'ouvre avec les champs ci-dessous et les
boutons **Enregistrer** et **Annuler** ; pour une valeur existante, **Supprimer** se trouve aussi à droite.

| Champ | Remarque |
|---|---|
| **Ordre** | Détermine la place dans la liste de choix ; le plus petit nombre en haut |
| **Code** | Votre propre clé courte, obligatoire et unique. Pour une nouvelle valeur, Nimble le remplit pendant que vous tapez le nom, voir [Données de base](master-data.md#creer-ou-modifier-une-valeur) |
| **Nom (NL)** et **Nom (FR)** | Le nom dans la langue de base de votre entreprise est obligatoire. Si l'autre langue reste vide, le nom apparaît dans la langue de base |

Un autre nom change aussitôt sur chaque rendez-vous qui porte ce type.

## Supprimer un type

**Supprimer** archive le type : il disparaît de la liste de choix, mais un rendez-vous qui le porte déjà le garde. Si vous ouvrez un tel
rendez-vous, le type y figure suivi de *(archivé)*. Vous le récupérez via la [corbeille](recycle-bin.md).

## Désactiver la fonction

Si vous désactivez la fonction, la tuile, le champ dans la fenêtre et le type dans l'agenda et sur la fiche disparaissent. Le type reste
enregistré sur chaque rendez-vous, même si vous modifiez ou déplacez le rendez-vous entre-temps : si vous réactivez la fonction, tout
réapparaît.

## Voir aussi

- [Agenda](../crm/agenda.md)
- [Fonctions](features.md)
- [Sources de leads](lead-sources.md)
