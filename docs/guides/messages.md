# Alertes et messages

[Accueil](../../README.md) · [Flux Node-RED à télécharger](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/main/Puiko-Node-RED.json)

## Choisir la bonne fonction

| Objectif | Menu |
|---|---|
| Faire boire Puiko quand la machine chauffe | Réactions |
| Montrer une température tant qu’elle reste trop élevée | Alertes |
| Afficher « La lessive est terminée » pendant 20 secondes | Action `pikoultimateha.message` |

## Créer une alerte de température

![Choix de l’icône dans une famille](../../apercus/icone3.png)

1. Dans **Puiko · Réglages → Alertes**, clique sur **Ajouter une alerte**. Nomme-la « PC chaud ».
2. Choisis **Informatique** puis l’ordinateur parmi les 128 icônes réparties en huit familles.
3. Recherche le capteur de température et sélectionne-le. Vérifie que la valeur est en degrés Celsius. Une mesure de puissance en watts ne donnera pas la température du processeur.
4. Sélectionne **Supérieur à** et saisis `75` pour cet exemple. Choisis un seuil adapté à ce que tu mesures. Avec une plage 75 à 95, l’alerte disparaîtrait au-dessus de 95.
5. Écris `Température du PC · {valeur} {unité}`. Utilise les boutons Valeur et Unité pour insérer les marqueurs. Pour une mesure de 82 °C, la bulle affiche « Température du PC · 82 °C ».
6. Choisis **En continu** pour garder la valeur visible ou **À intervalles réguliers**, toutes les 10 minutes pendant 15 secondes. Utilise **Tester l’alerte** pour vérifier le rendu, puis enregistre.
7. Si la température repasse sous le seuil ou revient à 75, le rappel s’arrête. Pour vérifier le déclenchement sans faire chauffer l’appareil, baisse provisoirement le seuil sous la valeur actuelle puis rétablis-le.

Les valeurs et messages sont accessibles aux personnes autorisées à voir Puiko. Évite les informations confidentielles. Pour la fumée, les fuites ou d’autres dangers, garde tes dispositifs d’alarme et tes notifications habituelles. Un panneau fermé ne te préviendra pas.

## Tester un message immédiat

![Message du four pendant le repas](../../apercus/message3.png)

Dans **Alertes**, choisis une durée par défaut et clique sur **Enregistrer la durée**. Écris un message dans **Tester sur Puiko** puis clique sur **Envoyer**. Ce test est visible sur les écrans du foyer. Le champ durée vide utilise le réglage enregistré.

## Depuis une automatisation Home Assistant

Pour essayer une fois, ouvre **Outils de développement → Actions**, passe en mode YAML et exécute cet exemple. Dans une automatisation existante, ajoute l’action après le déclencheur et les éventuelles conditions. Si tu utilises l’éditeur graphique, cherche **Puiko Ultimat → Afficher un message**.

```yaml
action: pikoultimateha.message
data:
  message: "La lessive est terminée"
  icon: "🧺"
  duration: 20
```

Seul le champ `message` est obligatoire. Pour utiliser la durée enregistrée, supprime la ligne `duration`. Exemple dynamique à adapter avec ton identifiant réel dans l’éditeur YAML de Home Assistant

```yaml
action: pikoultimateha.message
data:
  message: "Température PC · {{ states('sensor.temperature_pc') }} °C"
  icon: "💻"
```

Le formulaire d’alerte utilise les marqueurs `{valeur}` et `{unité}`. Dans une automatisation, c’est Home Assistant qui prépare le texte avant l’envoi.

## Depuis Node-RED

1. Vérifie que Node-RED dispose de `node-red-contrib-home-assistant-websocket` et que l’action fonctionne dans Home Assistant.
2. Enregistre [Puiko-Node-RED.json](../../Puiko-Node-RED.json). Dans Node-RED, utilise le menu **Importer**, sélectionne le JSON et confirme.
3. Ouvre le nœud **Puiko • Afficher**. Choisis ton serveur Home Assistant existant. Vérifie l’action `pikoultimateha.message` et le champ Data en JSONata avec l’expression `payload`.
4. Déploie. Appuie sur le bouton d’injection **Durée par défaut** puis sur **20 secondes**. Les deux messages doivent défiler.
5. Pour reprendre la valeur d’un capteur, relie un nœud Function au nœud Action importé. Si la température arrive sous forme de nombre dans `msg.payload`, utilise ce code.

```js
msg.payload = {message: "PC à " + msg.payload + " °C", icon: "💻", duration: 15}
return msg
```

La durée initiale est de 12 secondes. Les limites sont de 1 à 3 600 secondes et 160 caractères. La file contient jusqu’à 20 messages, affichage compris. Le signalement critique peut suspendre le décompte. Les messages expirent même si personne ne regarde. Un rechargement de l’intégration vide la file. Le flux est fourni comme exemple à vérifier sur ton serveur.
