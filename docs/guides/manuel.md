# Puiko Ultimat · Manuel illustré 1.0.0

[Guide 1.0 et commande SSH](../v09/FR.md#installation) · [Boutons et plein écran](../v09/BUTTONS.md) · [YAML](../v08/README.md)

[Accueil](../../README.md) · [Galerie des réactions](../animations/README.md)

Commence par le premier chapitre si tu découvres Puiko. Pour une installation existante, va directement au chapitre 7.

1. [Installer Puiko et réussir sa première réaction](#etape-1)
2. [Régler le rythme de vie et les réactions](#etape-2)
3. [Sept idées à reproduire chez toi](#etape-3)
4. [Alertes et messages](#etape-4)
5. [Ajouter Puiko à ton tableau de bord personnel](#etape-5)
6. [Relier la météo au décor](#etape-6)
7. [Mettre à jour, dépanner et désinstaller Puiko](#etape-7)

<a id="etape-1"></a>

## 1. Installer Puiko et réussir sa première réaction

### 1. Choisir le bon fichier

Télécharge **[Puiko-Ultimat-1.0.0.zip](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/main/downloads/Puiko-Ultimat-1.0.0.zip)**. Le bouton vert Code de GitHub télécharge tout le dépôt, avec une arborescence différente.

Prévois un compte administrateur et une sauvegarde récente de Home Assistant. Si tu as seulement PikoLife classique, suis la première installation. Si tu as déjà le dossier `custom_components/pikoultimateha`, lis [la mise à jour](mise-a-jour.md).

### 2. Installer les fichiers par une seule des deux méthodes

#### Méthode A · Avec un gestionnaire de fichiers

1. Décompresse le ZIP sur ton ordinateur. Ouvre le dossier `custom_components` de l’archive.
2. Ouvre le dossier de configuration de Home Assistant avec le partage Samba ou un éditeur qui permet de copier des dossiers. C’est le dossier qui contient `configuration.yaml`. Tu n’as rien à modifier dans ce fichier.
3. Dans ce dossier, ouvre `custom_components` ou crée-le s’il manque.
4. Copie uniquement le dossier **pikoultimateha** complet dedans. Conserve les autres dossiers présents.
5. Contrôle le résultat. Tu dois retrouver cette structure, avec un seul niveau `custom_components`.

```text
/config/
├── configuration.yaml
└── custom_components/
    └── pikoultimateha/
        ├── manifest.json
        ├── __init__.py
        ├── config_flow.py
        ├── engine.py
        ├── sensor.py
        ├── services.yaml
        ├── strings.json
        ├── translations/
        └── frontend/
            ├── panel.js
            ├── piko-stage.html
            └── pikoultimateha.js
```

#### Méthode B · Avec Terminal & SSH sur Home Assistant OS

1. Dépose le ZIP entier, sans le décompresser, à côté de `configuration.yaml`. Vérifie le nom, notamment l’absence de « (1) ».
2. Ouvre Terminal & SSH. Si tu ne l’as pas, tu peux utiliser la méthode A. Le terminal doit disposer de la commande `unzip`.
3. Copie cette ligne complète puis appuie sur Entrée.

```sh
cd /config && test ! -e custom_components/pikoultimateha && unzip -n Puiko-Ultimat-1.0.0.zip 'custom_components/pikoultimateha/*' && test -f custom_components/pikoultimateha/manifest.json && echo "Puiko copié"
```

Attends **Puiko copié**. Si rien ne s’affiche, le dossier existe peut-être déjà. En cas d’erreur, consulte [le dépannage](mise-a-jour.md) avant de poursuivre.

### 3. Faire apparaître Puiko dans la barre latérale

1. Redémarre Home Assistant depuis les paramètres. Cela interrompt brièvement les automatisations. Attends que l’interface revienne, puis actualise-la.
2. Va dans **Paramètres → Appareils et services → Ajouter une intégration**.
3. Recherche **Puiko Ultimat**, sélectionne-le et valide une seule fois.
4. Recharge la page si nécessaire. Ouvre **Puiko Ultimat** pour voir le jeu. Ouvre **Puiko · Réglages** avec ton compte administrateur pour le configurer.

Tu peux t’arrêter ici si tu veux seulement jouer. Les deux panneaux sont intégrés. La carte Lovelace est facultative.

### 4. Choisir ton animal

![Onglet Animal de Puiko](../../apercus/reglages.png)

Dans **Animal**, saisis un prénom, choisis Dinosaure, Chaton ou Capybara et garde les soins autonomes pour commencer. Laisse la météo vide si tu n’as pas d’entité météo. Descends jusqu’à **Enregistrer**.

Sur le jeu, appuie sur la pomme. L’animal mange et la barre Faim remonte, sauf si elle est déjà pleine. Le bouton Journal permet de lire les niveaux. Un clic sur la lune lance la sieste, un second réveille l’animal.

### 5. Tester une lumière déjà présente chez toi

Choisis une lumière dont tu peux changer l’état facilement. Pour que le test soit clair, commence avec la lumière éteinte.

1. Ouvre **Puiko · Réglages → Réactions → Ajouter une réaction**.
2. Donne-lui le nom **Douche test**. Sélectionne **Hygiène → Douche**.
3. Appuie sur **Tester l’animation**. Pendant 9 secondes, tu vois le rendu sans changer les points. Tu peux arrêter le test.
4. Dans la recherche, tape le nom de ta lumière puis clique sur le résultat. Vérifie que son identifiant apparaît dans la règle.
5. Sélectionne **État exact** et écris `on` en minuscules. Choisis **Par minute d’activité** et **2**. L’affichage continu est automatique.
6. Laisse le délai à zéro et enregistre. Vérifie que **Douche test** apparaît dans ta liste.
7. Allume la lumière. La douche doit démarrer. Éteins-la au bout d’une minute. La douche doit s’arrêter et la propreté doit avoir gagné deux points si elle était au-dessous de 99 %.

![Réglages du gain progressif](../../apercus/gain06.png)

Si le test échoue, vérifie l’état brut de l’entité dans **Outils de développement → États**. `on` et `off` sont les valeurs utilisées par une lumière classique, même si les textes affichés sont traduits. Vérifie aussi qu’aucune réaction plus haute dans la liste n’est active.

Pour essayer sans installer de capteur, crée une entrée de type **Interrupteur** dans **Paramètres → Appareils et services → Entrées**. Utilise son identifiant `input_boolean.…` à la place de la lumière. Tu peux ensuite suspendre ou supprimer la règle de test.


<a id="etape-2"></a>

## 2. Régler le rythme de vie et les réactions

### Animal

Les barres vont de 0 à 100. Une barre pleine indique que le besoin est satisfait. Sur la carte, Faim correspond donc à un ventre plein quand elle atteint 100.

| Jauge | Bouton | Perte de départ par heure | Gain manuel de départ |
|---|---|---:|---:|
| Faim | Pomme | 4 | 30 |
| Soif | Eau | 5 | 30 |
| Repos | Lune | 4 à l’état éveillé | 40 par sieste complète |
| Propreté | Savon | 2 | 40 |
| Joie | Cœur | 3 | 25 |

Les réglages **Perte / h** et **Gain / soin** concernent le rythme naturel et les boutons. Un gain déjà enregistré dans une réaction se règle dans cette réaction. Une perte de 0 arrête la baisse naturelle de la jauge. La durée initiale de la sieste est de 60 minutes. Un réveil après 30 minutes donne la moitié du gain prévu.

Les soins autonomes remontent une jauge sous 35 à 65. Laisse-les actifs pour un animal qui se débrouille seul. Tu peux masquer les cinq boutons et consulter les niveaux dans le journal. Ce dernier garde les 20 derniers déclenchements. Changer d’animal conserve les niveaux.

### Réactions

![Aperçu de la tasse pendant un test](../../apercus/preview04.png)

1. **Nom** — Donne un nom distinct à chaque règle, par exemple « Café du matin ». Plusieurs règles peuvent utiliser la même animation.
2. **Catégorie** — Faim, Soif, Hygiène, Repos et Joie ciblent leur jauge. Divers permet de choisir une jauge ou de ne changer aucun point.
3. **Sources** — Recherche les entités par nom ou identifiant et sélectionne chaque résultat. La valeur actuelle apparaît dans le formulaire. Le jeu lit l’état principal de l’entité. Si la donnée est dans un attribut, expose-la d’abord dans un capteur dédié.
4. **Condition** — Choisis un état exact, un seuil strictement supérieur ou inférieur, ou un intervalle inclusif. Pour les seuils, saisis uniquement le nombre. Un capteur en kW et un capteur en W demandent des seuils différents.
5. **Message** — Insère `{valeur}` et `{unité}` avec les boutons. La première source du premier groupe valide fournit la valeur.
6. **Gain** — Sélectionne une fois, par minute ou par heure. Par exemple, 2 points par minute pendant 90 secondes donnent 3 points. La baisse naturelle de la jauge concernée est suspendue pendant le gain progressif. Les autres besoins poursuivent leur évolution.
7. **Affichage** — En continu suit la condition. Une fois affiche la réaction pendant la durée choisie au déclenchement. À intervalles réguliers propose une période en minutes et une durée en secondes. La sortie de condition interrompt l’affichage. Les rappels ne redonnent pas le gain instantané. Le mode progressif impose l’affichage continu.
8. **Délai et signalement** — Le délai exige que la règle reste vraie pendant un certain nombre de secondes. Un délai de 30 secondes évite qu’un pic de puissance de deux secondes lance une partie. Le signalement critique est réservé aux informations importantes.
9. **Enregistrer** — Une condition déjà vraie peut déclencher la règle dès sa création. Le bouton Tester reste local et n’accorde aucun point.

### Ordre et conflits

![Liste ordonnée de réactions](../../apercus/order05.png)

Chaque liste est indépendante. La première règle qui doit s’afficher dans Réactions gagne pour l’animation. La première dans Alertes gagne pour l’information. Les flèches enregistrent aussitôt le nouvel ordre. Le niveau de signalement ne modifie pas l’ordre interne de la liste. Une alerte peut se superposer à une animation.

Une règle instantanée masquée par une autre au moment du déclenchement ne rapporte pas de points rétroactifs. Une règle progressive ne gagne des points que lorsqu’elle est prioritaire parmi les réactions. Pour éviter qu’une lumière allumée toute la journée bloque le reste, place cette réaction plus bas ou choisis un affichage court avec un gain instantané.

**Suspendre** garde la configuration. **Dupliquer** crée une copie à renommer et enregistrer. **Supprimer** demande une confirmation. Si deux administrateurs modifient les réglages en même temps, actualise la page en cas de conflit.

Les capteurs indisponibles ne comptent pas comme des conditions vraies. Un événement entièrement survenu pendant un arrêt de Home Assistant ne peut pas être reconstitué.

<a id="etape-3"></a>

## 3. Sept idées à reproduire chez toi

Toutes les sources sont facultatives. Remplace les exemples par tes propres entités. Observe les valeurs dans **Outils de développement → États** avant de choisir un seuil.

### 1. Café avec la machine ou la bouilloire

Ouvre **Réactions → Ajouter une réaction → Soif → Café**. Nomme la règle « Café du matin ». Ajoute les entités l’une après l’autre.

| Lien | Capteur | Réglage |
|---|---|---|
| Début | Puissance de la cafetière en W | Supérieur à 20 |
| ET | Lumière de cuisine | État exact `on` |
| OU | Puissance de la bouilloire en W | Supérieur à 400 |
| ET | Contact du placard à café | État exact `on` si ouvert |

**ET** complète le groupe courant. **OU** en commence un autre. La prise et le placard seuls ne suffisent donc pas. Choisis +15 en une fois. La règle attribue les points une seule fois tant qu’au moins un groupe reste vrai. Si tu veux gagner des points séparément pour chaque appareil, crée deux règles avec Dupliquer. Le seuil 400 W exclut 400 pile. Pour inclure cette valeur, utilise une plage commençant à 400.

### 2. Douche avec plusieurs lumières

**Hygiène → Douche**. Lumière du miroir `on` OU plafonnier `on`. Sélectionne +2 par minute. La douche dure jusqu’à la dernière extinction. Deux lumières ensemble ne doublent pas les points. Pour éviter les passages rapides, ajoute un délai de 30 secondes. Le gain démarre après ce délai.

### 3. Dormir pendant la charge du téléphone

**Repos → Dormir**. Choisis le capteur qui reste actif tant que le câble est branché. Pour un capteur binaire, utilise `on`. Si le capteur passe de `charging` à `full` une fois la batterie pleine, il cessera de valider la condition `charging`. Préfère une entité de branchement si tu veux couvrir toute la nuit.

Choisis +12 par heure. Puiko continue à dormir à 100 % et quitte cette réaction dès la fin de la condition. La sieste manuelle conserve son propre minuteur. Pour éviter la sieste en voiture, ajoute ET avec l’état `home` d’une personne.

### 4. Repas dans la cuisine

**Faim → Repas**. Présence en cuisine `on` ET lumière `on` pendant 60 secondes. Gain unique de 15. Si tu as seulement un capteur de puissance du four, utilise son seuil de cuisson habituel avec un délai adapté. Aucun contact de frigo obligatoire.

### 5. Le PC passe en jeu

**Joie → Jouer**. Pour un PC mesuré à 100 W au repos et 200 W en jeu, essaie un seuil de 180 W maintenu 60 secondes. Essaie +8 par heure. Une autre tâche gourmande peut déclencher la même réaction. Une entité de jeu dédiée sera plus précise si elle existe.

### 6. Musique et aspirateur

**Joie → Musique** avec le lecteur dans l’état `playing`. **Divers → Aspirateur** avec le robot dans l’état `cleaning`. Choisis le mode continu. Vérifie que tes intégrations remontent bien ces états. Place l’aspirateur au-dessus de la musique si tu préfères le voir en priorité.

### 7. Un mot de bienvenue

**Divers → Arrivée** avec une entité `person` et l’état `home`. Personnalise « Bonjour Alex ! ». Puiko attend une première absence avant de saluer le retour. Duplique la règle pour chaque habitant en changeant le prénom et la source.

Pour la température du PC et les messages envoyés depuis Node-RED, voir [Alertes et messages](./messages.md).

<a id="etape-4"></a>

## 4. Alertes et messages

### Choisir la bonne fonction

| Objectif | Menu |
|---|---|
| Faire boire Puiko quand la machine chauffe | Réactions |
| Montrer une température tant qu’elle reste trop élevée | Alertes |
| Afficher « La lessive est terminée » pendant 20 secondes | Action `pikoultimateha.message` |

### Créer une alerte de température

![Choix de l’icône dans une famille](../../apercus/icone3.png)

1. Dans **Puiko · Réglages → Alertes**, clique sur **Ajouter une alerte**. Nomme-la « PC chaud ».
2. Choisis **Informatique** puis l’ordinateur parmi les 128 icônes réparties en huit familles.
3. Recherche le capteur de température et sélectionne-le. Vérifie que la valeur est en degrés Celsius. Une mesure de puissance en watts ne donnera pas la température du processeur.
4. Sélectionne **Supérieur à** et saisis `75` pour cet exemple. Choisis un seuil adapté à ce que tu mesures. Avec une plage 75 à 95, l’alerte disparaîtrait au-dessus de 95.
5. Écris `Température du PC · {valeur} {unité}`. Utilise les boutons Valeur et Unité pour insérer les marqueurs. Pour une mesure de 82 °C, la bulle affiche « Température du PC · 82 °C ».
6. Choisis **En continu** pour garder la valeur visible ou **À intervalles réguliers**, toutes les 10 minutes pendant 15 secondes. Utilise **Tester l’alerte** pour vérifier le rendu, puis enregistre.
7. Si la température repasse sous le seuil ou revient à 75, le rappel s’arrête. Pour vérifier le déclenchement sans faire chauffer l’appareil, baisse provisoirement le seuil sous la valeur actuelle puis rétablis-le.

Les valeurs et messages sont accessibles aux personnes autorisées à voir Puiko. Évite les informations confidentielles. Pour la fumée, les fuites ou d’autres dangers, garde tes dispositifs d’alarme et tes notifications habituelles. Un panneau fermé ne te préviendra pas.

### Tester un message immédiat

![Message du four pendant le repas](../../apercus/message3.png)

Dans **Alertes**, choisis une durée par défaut et clique sur **Enregistrer la durée**. Écris un message dans **Tester sur Puiko** puis clique sur **Envoyer**. Ce test est visible sur les écrans du foyer. Le champ durée vide utilise le réglage enregistré.

### Depuis une automatisation Home Assistant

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

### Depuis Node-RED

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

<a id="etape-5"></a>

## 5. Ajouter Puiko à ton tableau de bord personnel

Si le panneau latéral te convient, tu peux sauter cette étape. Pour ajouter la même partie dans une vue existante, commence par ouvrir **Puiko · Réglages → Ma carte**. Le YAML affiché tient compte de l’identifiant réel de ton capteur.

1. Active le mode avancé dans ton profil si le menu Ressources est absent.
2. Ouvre **Paramètres → Tableaux de bord → ⋮ → Ressources**. Ajoute le module JavaScript ci-dessous une seule fois, ou modifie la ligne existante.

```text
/puiko-ultimat-assets/pikoultimateha.js?v=100
```

3. Recharge la page. Ouvre le tableau de bord où tu veux voir Puiko, puis l’icône du crayon. Dans la section voulue, clique sur **Ajouter une carte → Manuel**.
4. Colle le YAML de **Ma carte**. Voici un exemple si l’entité porte le nom par défaut.

```yaml
type: custom:puiko-ultimat-card
entity: sensor.puiko_ultimat
```

5. Enregistre la carte et termine l’édition. Si tu as renommé le capteur, corrige la ligne entity.

Tu peux retirer cette carte sans supprimer Puiko. Les soins effectués depuis cette carte et ceux du panneau latéral concernent le même animal.

<a id="etape-6"></a>

## 6. Relier la météo au décor

1. Dans **Puiko · Réglages → Animal**, sélectionne une entité météo de ta maison, par exemple `weather.maison`. Une sonde de température seule ne fournit pas de prévisions.
2. Choisis le seuil **Forte chaleur à partir de (°C)**, par exemple 32, puis enregistre.
3. Vérifie le temps actuel en haut de la carte. Regarde ensuite le bandeau du bas quand aucun message ne le masque. Il indique les prévisions du jour. Un ciel nuageux maintenant et de la neige annoncée sont compatibles.

Puiko consulte les prévisions horaires pour le reste de la journée puis essaie les prévisions quotidiennes si nécessaire. Avec une prévision quotidienne, le maximum peut déjà être passé. La neige dépend des données météo, même en décembre.

Si tu vois seulement la température actuelle, vérifie que ton fournisseur propose des prévisions dans Home Assistant. Si tu veux réagir à la température du salon, ajoute une règle **Divers → Chaleur** sur la sonde intérieure. Ce seuil est indépendant de la météo extérieure. Tu peux aussi laisser le champ météo vide.

<a id="etape-7"></a>

## 7. Mettre à jour, dépanner et désinstaller Puiko

### Mise à jour depuis la 0.2.0, 0.3.0, 0.4.0 ou 0.5.0

1. Sauvegarde Home Assistant. Conserve l’entrée d’intégration pour garder la partie et les règles. Télécharge [Puiko-Ultimat-1.0.0.zip](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/main/downloads/Puiko-Ultimat-1.0.0.zip).
2. **Avec un gestionnaire de fichiers**, décompresse le ZIP et remplace uniquement `/config/custom_components/pikoultimateha/` avec son contenu complet. Passe directement à l’étape 4.
3. **Avec Terminal & SSH**, dépose le ZIP entier dans `/config/` et lance la ligne suivante. Elle archive le code actuel, extrait le composant puis vérifie la configuration. La copie du code ne contient pas les sauvegardes de la partie.

```sh
cd /config && test -f custom_components/pikoultimateha/manifest.json && tar -czf "puiko-avant-100-$(date +%Y%m%d-%H%M%S).tar.gz" custom_components/pikoultimateha && unzip -o Puiko-Ultimat-1.0.0.zip 'custom_components/pikoultimateha/*' && ha core check
```

4. Si le contrôle échoue, lis l’erreur et corrige-la avant de redémarrer. Après succès, redémarre Home Assistant, attends la reconnexion, puis recharge avec Ctrl + F5 sur PC. Sur mobile, ferme puis rouvre l’application.
5. Si tu utilises aussi la carte personnelle, édite **la ressource existante** pour obtenir `/puiko-ultimat-assets/pikoultimateha.js?v=100`. Évite de créer une seconde ligne. Le panneau intégré utilise déjà cette version.
6. Vérifie dans **Outils de développement → États** que l’attribut `puiko_version` du capteur indique `1.0.0`. Dans Réactions, ouvre une ancienne règle. Elle conserve son gain instantané. Choisis **Par minute d’activité** pour passer au nouveau fonctionnement et enregistre.

### Cas du prototype 0.1.x

Après sauvegarde, remplace son dossier pikoultimateha et redémarre. Conserve l’intégration. Retire l’ancienne ressource de ce prototype dans www et remplace l’ancienne carte par [la carte actuelle](carte.md). Contrôle les règles après conversion. La migration depuis chaque prototype n’a pas été vérifiée. Si tu utilises seulement PikoLife classique, suis la première installation sans toucher à ses fichiers.

### Dépannage

| Ce que tu vois | Première vérification |
|---|---|
| Commande coupée, caractères parasites ou erreur de syntaxe | Annule la saisie avec Ctrl + C. Colle une seule ligne complète, sans le symbole de l’invite. |
| ZIP introuvable | Vérifie le nom et le dossier avec `ls -l /config/*Ultimat*.zip`. |
| Rien après la commande de première installation | Le dossier existe peut-être déjà. Vérifie `ls /config/custom_components/pikoultimateha/`. |
| Intégration introuvable | Vérifie le chemin de manifest.json, le redémarrage puis les journaux de Home Assistant. |
| Jeu visible mais réglages absents | Vérifie le compte administrateur et les entrées masquées dans la barre latérale. |
| Ancienne interface après mise à jour | Compare puiko_version avec la ressource ?v=100, recharge sans cache, vérifie les doublons. |
| Erreur de carte juste après le redémarrage | Attends le retour complet du serveur puis actualise. Si elle reste, vérifie le module JavaScript et le YAML dans Ma carte. |
| Pas d’animal | Vérifie le contenu du sous-dossier frontend. Essaie le panneau intégré et un autre navigateur. |
| Aucune réaction | Vérifie l’état brut, l’unité, le délai, les groupes ET/OU, la suspension et l’ordre de la liste. |
| Animation présente mais jauge inchangée | Vérifie le plafond de 100, le gain choisi, le mode Test et l’arrondi. Le gain instantané nécessite une nouvelle activation. |
| Aucune prévision | Vérifie le fournisseur météo et ses prévisions du jour. |
| Message Node-RED absent | Essaie l’action dans Home Assistant, puis vérifie le serveur et le format du payload dans le flux. |

### Retirer Puiko

Pour cacher uniquement une tuile, supprime cette carte du tableau personnel. Pour désinstaller, sauvegarde Home Assistant, retire la carte et sa ressource facultative, puis supprime l’entrée Puiko Ultimat depuis Appareils et services. **Cette suppression efface la partie Puiko.** Retire uniquement le dossier `custom_components/pikoultimateha`, puis redémarre. Les fichiers de PikoLife classique restent indépendants.
