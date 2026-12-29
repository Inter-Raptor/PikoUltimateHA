# Puiko 1.0.1 · Boutons et plein écran

[Installation et mise à jour](FR.md) · [Exemple de cinq boutons](buttons.yaml)

Exemple de la disposition précédente. Le nouveau fichier YAML remplace Stop par Aspi.

![Cinq commandes rondes à côté du dinosaure](round.png)

## Agrandir Puiko

Dans la barre latérale, ouvre **Puiko Ultimat**. La carte se centre et utilise la hauteur ou la largeur disponible. Clique sur **⛶** pour masquer l’en-tête et demander le plein écran au navigateur. Pour revenir, utilise la petite touche en haut à droite ou Échap en plein écran. Le jeu reste carré. Des marges peuvent donc rester sur un écran large.

Sur un tableau de bord personnel, choisis une vue **Panneau** à une seule carte. Garde le YAML de **Ma carte** avec ton identifiant de capteur et ajoute cette ligne au même niveau que `type` et `entity` pour limiter la hauteur à celle du navigateur.

```yaml
fit_screen: true
```

Une vue en sections peut limiter la largeur de la carte. Pour les anciennes cartes, remplace le numéro de version de la ressource existante par `?v=101`, puis actualise sans cache.

## Format panoramique (branche de développement)

Le format de chaque carte peut être choisi indépendamment dans son YAML. Le carré reste le format par défaut. Pour un tableau de bord tactile avec peu de hauteur :

```yaml
type: custom:puiko-ultimat-card
entity: sensor.puiko_ultimat
layout: landscape
height: 180px
```

La scène 3D occupe environ 60 % de la largeur à gauche, sans étirer l’animal. La météo, les cinq jauges empilées et les commandes occupent les 40 % à droite. Le journal, la garde-robe et les cadeaux s’ouvrent dans un panneau agrandi. `height` accepte un nombre de pixels ou une chaîne en `px` (150 à 360 px, 180 px par défaut ; augmenter la hauteur pour rendre les jauges plus faciles à toucher). Le format panoramique ne montre pas les cases domotiques facultatives et ignore `fit_screen`. Les réglages partagés et les autres cartes restent inchangés. Cette option nécessite le frontend de cette branche ; elle n’est pas comprise dans l’archive 1.0.1 publiée.

## Créer la colonne

1. Dans **Puiko · Réglages → Ma carte**, copie d’abord **YAML de toutes les cases** pour garder ta disposition. La mise à jour seule conserve les cases.
2. Choisis **À droite**, puis **5** et **Enregistrer la disposition**. Les formats 4, 5, 8 et 10 donnent une ou deux rangées ou colonnes. Une case vide réserve sa place.
3. Clique sur **Configurer**. Choisis le type bouton, un nom court, la forme ronde, puis une couleur et une icône pour chaque état. Clique sur **Choisir** ou saisis un code tel que `mdi:lightbulb`. Tu peux masquer le titre ou la valeur. L’entité de retour peut être différente de la cible. Une donnée manquante apparaît en gris.
4. Ouvre **Appui court**, **Appui long** ou **Double appui**. Pour une ancienne case, choisis **Personnaliser** si nécessaire. Sélectionne **Action Home Assistant**, cherche l’action et ajoute ses cibles et paramètres. Pour un distributeur avec `number.set_value`, choisis son entité puis ajoute le paramètre `value` avec le nombre 1. Active la confirmation.
5. Pour les volets, choisis **Cycle des volets** et ajoute chaque volet comme cible. Laisse le nom vide pour voir la prochaine commande. Pendant le mouvement, un appui arrête le groupe. Après cet arrêt, un nouvel appui inverse le sens. Si tous les volets immobiles sont à 95 % ou plus, le bouton propose de fermer. Si tous sont fermés, il propose d’ouvrir. Le fichier ajoute aussi un arrêt par appui long.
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

## Cycle et aspirateur

Dans [buttons.yaml](buttons.yaml), remplace les volets dans les deux gestes et le robot dans la condition, le retour d’état et les deux actions. Pour conserver le reste de ta configuration, utilise uniquement le YAML de toutes les cases.

Quand le bouton indique **Arrêter**, le modèle fourni envoie la commande dès le contact, même si Home Assistant n’a pas encore répondu au départ. Le cycle conserve les gestes personnalisés si un double appui, une confirmation ou un autre appui long est prévu. Le délai physique des moteurs dépend du réseau et des appareils.

Le cycle Puiko utilise `action: cover-cycle` et une liste `target.entity_id` de volets. La commande de groupe est mémorisée dans le navigateur après un appel réussi. Si les appareils ne signalent aucun mouvement, Puiko propose l’arrêt pendant 30 secondes au maximum après une commande de déplacement, sauf si la destination est déjà atteinte. Après un arrêt, le sens inverse est prioritaire pendant trois secondes pour absorber les retards de retour d’état. Les appareils doivent rester disponibles. La mémoire du bouton est locale au navigateur. Elle ne suit pas les appuis depuis un autre écran.

Le bouton Aspi envoie `vacuum.return_to_base` pendant un nettoyage, une pause ou un retour déjà en cours. Sinon, il envoie `vacuum.start` si l’entité est disponible. L’icône de maison indique le retour. Les commandes dépendent des capacités de chaque modèle.
