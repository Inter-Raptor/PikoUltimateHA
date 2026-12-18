# Puiko 0.8.0 · Guide d’essai du YAML et des cases

**Cette version remplace Puiko Ultimat sur ton instance.** Elle conserve le domaine pikoultimateha. Elle ne modifie pas PikoLife classique. Pour comparer deux versions simultanément, utilise une instance de test.

[Télécharger le ZIP de test](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.8.0/downloads/Puiko-Ultimat-0.8.0-test.zip) · [Exemple complet](maison.yaml) · [Consignes pour une IA](AI-GUIDE.md) · [Catalogue des animations](animations.json)

## 1. Installer ou mettre à jour

1. Fais une sauvegarde complète de Home Assistant, télécharge-la sur ton PC et garde l’ancien ZIP. Les dix versions de réglages ne remplacent pas cette sauvegarde.
2. Télécharge le ZIP de test ci-dessus, décompresse-le sur ton ordinateur. Avec Samba ou un gestionnaire de fichiers, ouvre dans Home Assistant le dossier qui contient configuration.yaml. Crée custom_components s’il manque.
3. Copie uniquement le dossier pikoultimateha de l’archive dans custom_components. Pour une mise à jour, remplace le dossier de code précédent, sans supprimer l’entrée d’intégration dans Home Assistant. Vérifie la présence de /config/custom_components/pikoultimateha/manifest.json et du dossier frontend/thumbs.
4. Redémarre Home Assistant et attends la reconnexion. Lors d’une première installation, ouvre **Paramètres → Appareils et services → Ajouter une intégration** et cherche **Puiko Ultimat**. Pour une mise à jour, garde l’intégration existante.
5. Avec un compte administrateur, ouvre **Puiko · Réglages** et vérifie que l’onglet **YAML** apparaît. Actualise avec Ctrl + F5 ou ferme complètement l’application mobile. Dans Outils de développement → États, regarde si le capteur Puiko indique puiko_version 0.8.0.

### Variante Terminal & SSH sur Home Assistant OS

Dépose le ZIP entier à côté de configuration.yaml. Après la sauvegarde, exécute la commande suivante. Elle copie uniquement le composant et écrase ses fichiers portant le même nom.

```sh
cd /config && unzip -o Puiko-Ultimat-0.8.0-test.zip 'custom_components/pikoultimateha/*' && ha core check
```

En cas d’erreur, rétablis la sauvegarde ou corrige la configuration avant de redémarrer. Après succès, reprends à l’étape 4.

### Ajouter la carte à un tableau de bord personnel

Le panneau latéral fonctionne seul. Pour ajouter une carte Lovelace, ouvre Paramètres → Tableaux de bord → ⋮ → Ressources en mode avancé. Ajoute le module JavaScript suivant ou remplace l’adresse de la ressource Puiko Ultimat existante sans créer de doublon.

```text
/puiko-ultimat-assets/pikoultimateha.js?v=080
```

Recharge la page, modifie le tableau de bord, choisis Ajouter une carte → Manuel puis colle le contenu indiqué dans **Ma carte**. Voici un exemple si le capteur porte son nom par défaut.

```yaml
type: custom:puiko-ultimat-card
entity: sensor.puiko_ultimat
```

Ce petit bloc Lovelace sert uniquement à afficher Puiko. Tous les exemples suivants vont dans **Puiko · Réglages**. Ne les colle pas dans configuration.yaml.

## 2. Commencer par un export

Dans **YAML → Ouvrir toute la configuration**, clique sur **Exporter**. Le fichier contient les réglages, les règles dans leur ordre de priorité et la disposition commune. Les niveaux instantanés, le journal et l’historique des sauvegardes restent dans Home Assistant.

![Éditeur avec numéros de ligne et résumé](editeur.png)

| Tu veux modifier… | Où aller | Contenu attendu |
|---|---|---|
| Toute la maison | YAML → Ouvrir toute la configuration | Racine puiko et version 1 |
| Animal et jauges | Animal → Modifier en YAML | Objet animal seul |
| Réactions ou alertes | Onglet concerné → YAML de la liste | Liste commençant par un tiret |
| Quelques règles | Cocher les titres → YAML de la sélection | Liste à fusionner ou à copier |
| Une règle | Bouton YAML sur sa ligne, ou + Par YAML | Objet sans tiret initial |
| Toutes les cases | Ma carte → YAML de toutes les cases | Objet avec layout, slots et elements |
| Une case | Configurer → YAML | Objet de case seul |

Dans un formulaire, remplis d’abord les champs obligatoires, notamment la source d’une réaction. **Vers le formulaire** reporte ton brouillon valide dans les champs graphiques. Enregistre ensuite. Depuis une liste, le bouton **YAML** permet aussi de vérifier et enregistrer directement.

**Copier** récupère tout le contenu. Pour remplacer un texte, sélectionne tout avant de coller. Si le presse-papiers est bloqué sur une adresse HTTP locale, utilise Ctrl+A puis Ctrl+C ou Ctrl+V dans le champ, ou les boutons Exporter et Importer. Les commentaires YAML et la mise en forme du texte sont régénérés à partir des valeurs enregistrées.

## 3. Un seul frigo, trois repas

Dans **Réactions → + Par YAML**, remplace le texte par ce bloc. Remplace binary_sensor.frigo par ton contact d’ouverture. Pour essayer sans matériel, utilise une entrée interrupteur et son identifiant input_boolean.

```yaml
label: Frigo
animations: [pizza, burger, sandwich]
message: Bon appétit !
mode: hold
gain_mode: instant
amount: 10
groups:
  - - entity: binary_sensor.frigo
      target: "on"
```

Clique sur **Vérifier**, lis le résumé, enregistre et confirme. Ouvre puis ferme le contact. Puiko prend un plat, gagne dix points de faim dans la limite de 100 et range le repas à la fermeture. Un nouveau tirage attend la prochaine activation. À deux choix les plats alternent. Toutes les cartes partagent le même tirage. Une condition déjà vraie peut lancer la règle dès sa création ou après modification.

Pour créer une deuxième règle, ouvre **YAML** sur la première, change label et entity, choisis **Ajouter une copie** puis vérifie. La copie reçoit un nouvel identifiant.

## 4. Une cafetière ou une bouilloire

Chaque groupe est une alternative OU. Les conditions à l’intérieur doivent être vraies ensemble (ET). Un identifiant ne peut figurer qu’une fois par règle.

```yaml
label: Café du matin
animations: [coffee, tea]
message: Pause boisson
amount: 15
delay: 5
seconds: 12
mode: once
groups:
  - - {entity: sensor.cafetiere_power, op: gt, target: 20}
    - {entity: light.cuisine, target: "on"}
  - - {entity: sensor.bouilloire_power, op: gt, target: 400}
    - {entity: binary_sensor.placard, target: "on"}
```

Vérifie les unités en watts et les états bruts dans Outils de développement → États. La première condition du premier groupe valide fournit la valeur et l’unité du message.

## 5. Une douche qui dure tant qu’une lumière reste allumée

```yaml
label: Salle de bain
animations: [wash, bath]
message: À la douche
gain_mode: minute
amount: 2
mode: hold
groups:
  - - {entity: light.plafond_sdb, target: "on"}
  - - {entity: light.miroir, target: "on"}
```

Deux lumières simultanées ne doublent pas le gain. Après 90 secondes, la propreté gagne trois points si cette réaction reste prioritaire et la jauge a assez de place. Pour dormir tant que le téléphone est branché, utilise animations [sleep], gain_mode hour, amount 12 et un capteur de branchement qui reste actif même à 100 %.

## 6. Une température élevée qui revient toutes les dix minutes

Dans **Alertes → + Par YAML**, essaie le bloc suivant avec ton capteur.

```yaml
label: Placard PC
animations: [info]
icon: "💻"
message: "Placard à {valeur} {unité}"
mode: repeat
repeat: 10
seconds: 15
groups:
  - - {entity: sensor.temperature_placard, op: gt, target: 40}
```

Le message revient pendant quinze secondes toutes les dix minutes si la mesure reste au-dessus de 40. Une alerte s’affiche en parallèle d’une réaction. Dans chaque liste, la première règle à afficher gagne. Les rappels ne redonnent pas de points instantanés. Les alertes ludiques ne remplacent pas les dispositifs de sécurité.

## 7. Configurer les boutons et les jauges

Dans **Ma carte**, choisis une disposition et quatre ou huit cases. Enregistre la disposition. Configure ensuite chaque case ou ouvre **YAML de toutes les cases** pour coller cet exemple.

```yaml
layout: right
slots: 4
elements:
  - type: gauge
    name: Maison
    entity: sensor.puissance_maison
    min: 0
    max: 9000
    tap: navigate
    path: /energy
    hold: more-info
  - type: toggle
    name: Salon
    icon: mdi:lightbulb
    entity: light.salon
    tap: toggle
    hold: more-info
  - type: value
    name: Bureau
    entity: sensor.temperature_bureau
    tap: more-info
  - type: button
    name: Soir
    icon: mdi:weather-night
    tap: run
    target: scene.soir
    confirm: true
```

Pour changer uniquement le deuxième bouton, ouvre son YAML et colle un seul élément, sans le tiret initial, sans layout ni slots. Dans le panneau de réglages, les commandes des cases sont neutralisées. Teste les actions dans la vue Puiko Ultimat ou sur la carte personnelle. La couleur dépend de l’état reçu, même si tu as utilisé un interrupteur physique.

- **layout** accepte "off", left, right, top, bottom. Le mode "off" masque les cases sans les effacer. En mode latéral, les cases se remplissent ligne par ligne. Le tableau est partagé entre les écrans.
- **slots** accepte 4 ou 8. **elements** est une liste ordonnée. Utilise `{type: empty}` pour laisser un trou. Pour réduire le tableau à quatre cases, retire d’abord les entrées excédentaires dans le YAML.
- **type** accepte value, bar, gauge, button, toggle et empty. **entity** fournit la valeur. **min** et **max** règlent l’échelle. **name** et **icon** personnalisent le titre et l’icône mdi.
- **state_entity** fournit le retour d’état, **active_state** vaut "on" par défaut. **target** désigne l’appareil commandé. Sans précision, les deux reprennent entity.
- **tap** et **hold** choisissent l’appui simple et long (au moins 550 ms, à la relâche). Actions disponibles — none, more-info, navigate avec path local, toggle (light, switch, fan, input_boolean), press (button, input_button), run (scene ou script). Choisis explicitement tap pour un interrupteur en YAML. **confirm** à true demande confirmation.
- Vérifie les cibles avant de valider un fichier reçu. Un script peut commander de vrais appareils. Le YAML exporté peut révéler des noms et des habitudes. Retire les éléments privés avant partage.

## 8. Enregistrer et revenir en arrière

**Vérifier** n’applique rien. Corrige les erreurs de syntaxe indiquées et vérifie les changements de valeurs, l’ordre, les suppressions et les entités absentes. Une entité absente peut correspondre à un appareil encore à installer. Les listes proposent remplacement, ajout de copies ou fusion par id. La fusion conserve l’ordre existant et ajoute les nouveaux identifiants en fin de liste. Pour réordonner toute une liste, conserve ses id et choisis le remplacement.

Dans **YAML → Historique**, ouvre une date, vérifie le contenu puis enregistre pour le restaurer. Les dix dernières configurations sont conservées dans l’entrée d’intégration. Une suppression de l’intégration les efface. Une restauration des réglages ne remonte pas le temps de jeu. Si un autre administrateur a modifié la configuration, copie ton brouillon, recharge puis vérifie à nouveau.

## 9. Limites de l’essai

Cette version inclut les cases fixes, les appuis simples et longs, les commandes listées et le retour d’état. Les graphiques historiques, la disposition flottante, le double appui et l’envoi de données vers une IA ne sont pas inclus. Les commandes de carte sont soumises aux permissions Home Assistant. Le test navigateur utilise des entités simulées. Vérifie sur ton installation avant un usage quotidien.
