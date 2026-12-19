# Puiko 0.9.8 · Boutons et plein écran

[Installation et mise à jour](FR.md) · [Exemple de cinq boutons](buttons.yaml)

![Cinq commandes rondes à côté du dinosaure](round.png)

## Agrandir Puiko

Dans la barre latérale, ouvre **Puiko Ultimat**. La carte se centre et utilise la hauteur ou la largeur disponible. Clique sur **⛶** pour masquer l’en-tête et demander le plein écran au navigateur. Pour revenir, utilise la petite touche en haut à droite ou Échap en plein écran. Le jeu reste carré. Des marges peuvent donc rester sur un écran large.

Sur un tableau de bord personnel, choisis une vue **Panneau** à une seule carte. Garde le YAML de **Ma carte** avec ton identifiant de capteur et ajoute cette ligne au même niveau que `type` et `entity` pour limiter la hauteur à celle du navigateur.

```yaml
fit_screen: true
```

Une vue en sections peut limiter la largeur de la carte. Pour les anciennes cartes, remplace le numéro de version de la ressource existante par `?v=098`, puis actualise sans cache.

## Créer la colonne

1. Dans **Puiko · Réglages → Ma carte**, copie d’abord **YAML de toutes les cases** pour garder ta disposition. La mise à jour seule conserve les cases.
2. Choisis **À droite**, puis **5** et **Enregistrer la disposition**. Les formats 4, 5, 8 et 10 donnent une ou deux rangées ou colonnes. Une case vide réserve sa place.
3. Clique sur **Configurer**. Choisis le type bouton, un nom court, la forme ronde, puis une couleur et une icône pour chaque état. Clique sur **Choisir** ou saisis un code tel que `mdi:lightbulb`. Tu peux masquer le titre ou la valeur. L’entité de retour peut être différente de la cible. Une donnée manquante apparaît en gris.
4. Ouvre **Appui court**, **Appui long** ou **Double appui**. Pour une ancienne case, choisis **Personnaliser** si nécessaire. Sélectionne **Action Home Assistant**, cherche l’action et ajoute ses cibles et paramètres. Pour un distributeur avec `number.set_value`, choisis son entité puis ajoute le paramètre `value` avec le nombre 1. Active la confirmation.
5. Pour les volets, choisis **Selon les conditions**. Mets chaque volet dans le même groupe ET, attribut `current_position`, égal à 100. Choisis `cover.close_cover` si vrai et `cover.open_cover` sinon, avec tous les volets dans chaque cible. Un groupe OU permet une autre combinaison. Une donnée inconnue bloque les deux branches. Un volet sans position nécessite une condition sur son état, moins précise.
6. Enregistre. Les commandes domotiques des cases sont bloquées dans l’aperçu des réglages. Utilise la vue du jeu uniquement quand tu souhaites vraiment agir.

## Copier du YAML

Pour toute la colonne, remplace les identifiants fictifs de [buttons.yaml](buttons.yaml), puis utilise **Ma carte → YAML de toutes les cases → Vérifier**. Relis et enregistre. Cette opération remplace la disposition et les cases, en conservant les réglages de l’animal et les règles. Pour une seule case, ouvre son éditeur YAML. Un bloc d’action seul remplace cette case. Pour conserver le style, ajoute les actions à son YAML actuel.

```yaml
type: button
name: Bureau
shape: round
icon: mdi:desk-lamp
color: '#2468c9'
state_entity: light.bureau
active_state: 'on'
active_color: '#ffd04a'
active_icon: mdi:lightbulb-on
show_value: false
tap_action:
  action: perform-action
  perform_action: light.toggle
  target:
    entity_id: light.bureau
hold_action:
  action: more-info
  entity: light.bureau
double_tap_action:
  action: perform-action
  perform_action: light.turn_off
  target:
    entity_id: light.bureau
  confirmation:
    text: Éteindre le bureau ?
```

L’appui long se déclenche au relâchement après 550 ms. Un double appui configuré laisse 320 ms pour le deuxième geste. Le délai facultatif `cooldown` en secondes limite les répétitions après succès sur le même navigateur. Il ne coordonne pas plusieurs appareils.

Les actions reconnues sont `perform-action`, `call-service`, `toggle`, `more-info`, `navigate` (chemin interne), `none` et la condition Puiko `conditional`. Les groupes de conditions sont des listes de listes avec `entity`, `attribute` facultatif, `op` (eq, ne, gt, ge, lt, le, in) et `value`. Utilise `then` et `else` pour les actions. `active_conditions` applique les mêmes groupes à l’apparence.

La liste dépend des actions annoncées par Home Assistant. La structure, les identifiants et certaines valeurs sont contrôlés avant enregistrement. Home Assistant vérifie les droits du compte qui clique et les contraintes propres au service lors de l’appel. Une action proposée peut donc être refusée. Les modèles Jinja et les cartes Lovelace complètes ne sont pas interprétés. Ne colle aucun secret dans la configuration partagée.
