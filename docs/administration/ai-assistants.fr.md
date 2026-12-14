# Assistants IA

Avec **Assistants IA**, vous décidez si vos collaborateurs peuvent relier un assistant IA comme ChatGPT ou Claude à Nimble. Un collaborateur pose
alors en langage courant des questions sur les clients, les articles et les devis, et l'assistant cherche la réponse dans Nimble.

!!! info "Une fonction que vous activez"
    La tuile n'apparaît que si la fonction **Assistants IA** est activée sur la page [Fonctions](features.md).

## Ouvrir l'écran

1. Cliquez en bas de la barre latérale sur **Administration de la plateforme**.
2. Dans le groupe **Données et accès**, cliquez sur la tuile **Assistants IA**.

Vous avez besoin du droit **Gérer les assistants IA**. Par défaut, seul l'administrateur a ce droit.

## L'accord

Tant que l'accord est désactivé, personne de votre entreprise ne peut relier un assistant.

1. Lisez le **texte de l'accord**. Il indique quels assistants sont disponibles, ce qu'ils peuvent lire et combien de temps une
   connexion reste valable.
2. Activez l'accord. Dès ce moment, chaque collaborateur peut relier son propre assistant.

Seul un administrateur de votre propre entreprise peut activer l'accord.

## Confirmer un nouvel assistant

Votre accord vaut pour les assistants qui figuraient dans le texte de l'accord au moment où vous l'avez donné. Si un assistant
s'ajoute plus tard, vous devez d'abord le confirmer vous-même. Ce qu'un assistant récupère est transmis à son fournisseur, et celui-ci
ne figurait pas encore dans le texte que vous avez lu.

1. L'écran indique quel assistant s'est ajouté après votre accord et affiche le texte avec tous les assistants.
2. Lisez le texte et confirmez avec la case à cocher.

Tant que vous n'avez pas confirmé, Nimble refuse le nouvel assistant : un collaborateur qui le relie reçoit le message que votre
organisation ne l'a pas encore autorisé. Les assistants que vous avez déjà autorisés continuent de fonctionner, et confirmer ne retire
aucune connexion.

## Ce qu'un assistant peut faire

- Un assistant **ne fait que lire**. Il ne crée et ne modifie rien.
- Il ne lit que ce que le collaborateur peut voir lui-même : les clients avec le droit sur les relations, les articles avec le droit
  sur le stock, les devis avec le droit sur les devis.
- Les prix d'achat, les coûts horaires, les marges et les données bancaires ne sont jamais transmis à un assistant.

## Qui est connecté

En bas figure chaque connexion de votre entreprise : quel collaborateur, quel assistant et depuis quand. Avec **Retirer**, vous arrêtez
une connexion immédiatement. Le collaborateur peut ensuite se reconnecter, tant que l'accord est activé.

## Erreurs fréquentes

!!! warning "Désactiver l'accord retire tout"
    Si vous désactivez l'accord, **toutes** les connexions de votre entreprise sont définitivement retirées. Pour arrêter un seul
    collaborateur, retirez uniquement sa connexion.

Chaque connexion et chaque retrait figurent dans le [journal d'audit](audit-log.md).

## Voir aussi

- [Mes connexions IA](../getting-started/ai-connections.md)
- [Fonctions](features.md)
- [Rôles](roles.md)
