# Puiko Ultimat 0.9.9 · Guide d’essai

**0.9.9** · [Cycle des volets et aspirateur](BUTTONS.md). La mise à jour conserve les anciens boutons. Configure le cycle ou importe les nouvelles commandes.

**Correctif 0.9.8** · Si la page du jeu reste blanche alors que les réglages fonctionnent, installe cette version, redémarre Home Assistant et actualise sans cache. Tes cases restent en place.

[Cinq boutons personnalisables, actions, conditions et plein écran](BUTTONS.md)

[Télécharger le ZIP](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.9/downloads/Puiko-Ultimat-0.9.9-test.zip)

**Installation manuelle, version de test.** Tu peux commencer sans capteur. Toutes les cartes de la maison partagent le même animal. PikoLife classique conserve sa propre partie.

![Puiko avec sa tenue et son compagnon](outfit.png)

## Réactions et alertes avancées

[Configurer les événements, les messages aléatoires, les gains, le sommeil et les cycles](RULES.md). Le guide contient des exemples YAML à importer dans le formulaire d’une règle.

<img src="shopping.png" width="310" alt="Puiko pousse son chariot">

## Mise à jour depuis la 0.9.8

Après la sauvegarde, suis la procédure ci-dessous en gardant l’intégration. Pour une carte personnelle, remplace `?v=098` par `?v=099` dans la ressource existante. Après le redémarrage, recharge le navigateur avec Ctrl + F5. Le panneau latéral se met à jour sans ajouter de ressource.

## Déjà en 0.8.0 ?

Tu peux passer directement à la 0.9.9. Garde ton entrée d’intégration. Les règles, les jauges et les cases sont reprises. La collection et l’âge commencent à la mise à jour, en français et au rythme ×5. Si tu as déjà une carte personnelle, remplace `?v=080` par `?v=099` dans sa ressource JavaScript. Le YAML de la carte reste identique.

## Installer ou mettre à jour

1. Fais une sauvegarde complète de Home Assistant et télécharge-la sur ton PC. Si tu as déjà Puiko, exporte aussi les réglages YAML et garde ton ancienne archive. **Ne supprime pas l’intégration pour faire une mise à jour.**
2. Télécharge le ZIP de cette page. Choisis une seule des deux méthodes ci-dessous.
3. Redémarre Home Assistant après la copie. Si tu as exécuté la vérification en terminal, attends son succès avant le redémarrage.
4. **Première installation uniquement** — ouvre Paramètres → Appareils et services → Ajouter une intégration. Cherche **Puiko Ultimat**. Pour une mise à jour, conserve l’entrée existante.
5. Ouvre **Puiko Ultimat** dans la barre latérale. Dans Outils de développement → États, retrouve le capteur Puiko et vérifie que son attribut `puiko_version` indique `0.9.9`.

### Méthode A · Avec un gestionnaire de fichiers

Décompresse le ZIP sur ton PC. Dans le dossier qui contient configuration.yaml, crée custom_components s’il manque. Copie le dossier pikoultimateha de l’archive dans custom_components. Accepte de remplacer les fichiers du composant si tu fais une mise à jour. Le manifeste doit se trouver dans `/config/custom_components/pikoultimateha/manifest.json`, avec un seul dossier custom_components.

### Méthode B · Terminal & SSH sur Home Assistant OS

Dépose le ZIP entier à côté de configuration.yaml. Lance cette commande dans Terminal & SSH. Elle extrait uniquement Puiko et vérifie la configuration.

```sh
cd /config && unzip -o Puiko-Ultimat-0.9.9-test.zip 'custom_components/pikoultimateha/*' && ha core check
```

Si le contrôle échoue, corrige l’erreur ou restaure la sauvegarde avant de redémarrer.

## Ajouter une carte à ton tableau de bord personnel

Le panneau latéral suffit pour jouer. Pour afficher aussi Puiko sur un autre tableau de bord, active le mode avancé dans ton profil. Dans Paramètres → Tableaux de bord → ⋮ → Ressources, ajoute une ressource de type **Module JavaScript**. Si elle existe déjà, remplace son adresse pour éviter un doublon.

```text
/puiko-ultimat-assets/pikoultimateha.js?v=099
```

Recharge avec Ctrl + F5 ou ferme complètement l’appli mobile. Ouvre le tableau de bord, choisis Modifier → Ajouter une carte → Manuel. Copie le bloc de **Puiko · Réglages → Ma carte**. Avec le nom du capteur par défaut, le bloc est le suivant.

```yaml
type: custom:puiko-ultimat-card
entity: sensor.puiko_ultimat
```

## Comprendre les deux écrans

- **Puiko Ultimat** affiche l’animal. Le bouton ☰ sert à choisir son apparence. Le cadeau apparaît lorsqu’un colis attend. Les soins modifient la partie de toute la maison.
- **Puiko · Réglages** est réservé aux administrateurs. Tu y choisis la langue, les besoins, les règles, les alertes et les cases de la carte. Le bouton de test d’une animation simule la réaction pendant neuf secondes sans gain de points. Les boutons de soin de la vue en direct agissent sur la partie.
- **Réactions** anime Puiko. **Alertes** affiche une information en parallèle. Dans chaque liste, la première règle à afficher est prioritaire. Utilise les flèches pour changer l’ordre.

## Essayer un premier capteur

Dans Réactions, clique sur **+ Ajouter une réaction**. Choisis **Soif → Café** puis la prise de la cafetière. Vérifie que le capteur mesure la puissance en watts. Si ta machine consomme moins de 20 W en veille et plus de 20 W en fonctionnement, choisis **Supérieur à** et saisis 20. Essaie l’animation, règle le gain de soif, puis enregistre. Tu peux te contenter d’une lumière avec la condition **État exact** et la valeur `on`.

[Voir les 61 animations](../v08/galerie.md) · [Configurer le frigo, la douche et les alertes](../v08/README.md) · [Exemple complet](../v08/maison.yaml)

## Envoyer un message

Dans Outils de développement → Actions, passe en YAML. Remplace la durée par celle voulue ou retire la ligne duration pour utiliser la valeur configurée dans Alertes.

```yaml
action: pikoultimateha.message
data:
  message: "Le four est prêt !"
  duration: 15
  icon: "🍕"
```

Dans Node-RED, importe [Puiko-Node-RED.json](../../Puiko-Node-RED.json), sélectionne ton serveur Home Assistant dans le nœud Action, puis déploie et essaie les deux boutons d’injection.

## Prénom, langue et retours

Avec un compte administrateur, ouvre **Puiko · Réglages → Vie du jeu**. En haut, saisis un prénom de 1 à 22 caractères, choisis français, anglais, espagnol ou allemand, puis clique sur **Enregistrer**. Les mêmes réglages restent dans **Animal**. Le changement est partagé entre les écrans de la maison.

En bas des réglages, **Proposer une idée** et **Signaler un bug** ouvrent GitHub. Connecte-toi et vérifie ton texte avant de publier. Les échanges sont publics. Masque les informations personnelles sur tes captures.

## Vie du jeu

Ouvre **Puiko · Réglages → Vie du jeu** avec un compte administrateur. Les quatre compteurs montrent l’âge, le stade, le niveau avec les XP et le nombre de colis ouverts. Clique sur **Enregistrer** après tes modifications.

<img src="life.png" width="420" alt="Vie du jeu, compteurs, croissance et options de la boutique">

- **Âge de Puiko** permet de laisser grandir ton animal, de figer son stade ou de choisir un âge de 0 à 3 650 jours. Revenir à la croissance automatique reprend le stade sauvegardé. Les plantes et les cadeaux ont leur propre calendrier.
- **Afficher la boutique** commande le bouton ☰. Les colis peuvent toujours arriver si ce bouton est masqué.
- **Tout débloquer** donne accès aux 314 objets en mode libre. Décoche pour retrouver la tenue et la collection du mode progressif.
- **Activer les cadeaux progressifs** permet aux colis de s’accumuler, même en mode libre. Décoche pour mettre le calendrier en pause et masquer les colis en attente. Ils réapparaissent en mode progressif quand tu réactives les cadeaux. Les objets déjà obtenus restent disponibles.
- **Afficher le journal** est décoché par défaut. Cela masque seulement le bouton. Les alertes continuent de fonctionner.

### Choisir le rythme

Dans **Puiko · Réglages → Vie du jeu → Rythme de progression**, sélectionne un mode puis **Enregistrer**. Sur une installation neuve, le réglage initial est ×5. Une mise à jour conserve le rythme des cadeaux déjà enregistré. Si tu étais en ×1 ou ×10, choisis ×5 pour passer au nouveau rythme normal.

| Mode | Évolution | Dernier cadeau |
|---|---|---|
| ×5 · Normal | Tous les 35 jours | 1 825 jours |
| ×1 · Rapide | Tous les 7 jours | 365 jours |
| ×10 · Long | Tous les 70 jours | 3 650 jours |


Les durées supposent un rythme constant depuis le début. Un cadeau du jour 10 arrive au jour 50 en ×5. Changer de rythme conserve les progrès acquis. L’âge en jours écoulés et le stade de croissance sont distincts. Les 53 stades se terminent sans départ de Puiko. L’âge affiché plafonne à 3650 jours.


## Les 308 cadeaux

Chaque vignette affiche un nom court. Touche-la pour voir le nom complet et essayer l’objet.

<img src="names.png" width="360" alt="Grille des tenues avec leurs noms courts">


Six éléments sont accessibles dès le départ. Les 308 cadeaux arrivent à 284 dates distinctes. En mode normal, les livraisons sont espacées de 5 ou 10 jours. Les nouveaux cadeaux dont la date est passée rejoignent ta file de colis après la mise à jour.

| Collection | Total | Détail |
|---|---:|---|
| Tête | 50 | 10 nouveaux modèles et 20 variantes |
| Yeux, dos et cou | 120 | 20 variantes par catégorie |
| Compagnons | 40 | 20 variantes étoilées |
| Tenues | 20 | 12 nouveaux motifs |
| Lieux | 24 | 12 palettes de paysage |
| Plantes | 20 | Croissance en 30 jours de sélection cumulés |
| Jouets | 40 | 20 symboles animés pendant la réaction Jouer |

Les mini-jeux restent dans PikoLife classique. Deux besoins distincts soignés par jour UTC rapportent chacun 5 XP. Tous les 10 XP, le niveau visible dans les réglages augmente.

## Ouvrir un colis

<img src="try-on.png" width="360" alt="Marinière portée avant de choisir Ranger ou Équiper">

Ouvre le cadeau de bienvenue. Puiko essaie la marinière devant toi. **Équiper** la conserve sur lui. **Ranger** ajoute la tenue à la collection et remet la précédente. La croix laisse le colis en attente. Dans la boutique, touche une vignette pour essayer un objet puis valide ou reviens à la grille avec **Retour**. Les autres colis attendent leur tour. Le menu ☰ donne accès à neuf catégories. La première case enlève ce que porte Puiko dans la catégorie. Les objets futurs restent cachés.

Dans **Puiko · Réglages → Animal**, choisis une langue puis enregistre. Les menus, les réactions, les alertes, les cases et l’éditeur YAML existent en français, anglais, espagnol et allemand. Certaines fonctions avancées et notifications restent en français. Tes textes personnalisés sont conservés.

## YAML

Dans l’export, modifie ces huit clés sous puiko → animal en conservant les autres champs. Cet extrait seul ne remplace pas ta configuration. La sauvegarde Home Assistant conserve aussi les colis, les vêtements portés, l’âge et les XP.

```yaml
puiko:
  animal:
    language: fr   # fr, en, es, de
    show_journal: false
    show_shop: true
    gifts_enabled: true
    unlock_all: false  # true pour le mode Libre
    growth: true
    fixed_age: -1  # -1 ou 0 à 3650 si growth vaut false
    gift_speed: 5  # 1, 5 ou 10
```

[Guide YAML détaillé](../v08/README.md) · [Consignes pour faire modifier ta configuration par une IA](../v08/AI-GUIDE.md)

## Dépannage et désinstallation

| Symptôme | Vérification |
|---|---|
| Aucune entrée dans la barre latérale | Vérifie le chemin du manifeste, le redémarrage et l’ajout de l’intégration. |
| Seule la carte personnelle affiche une erreur | Vérifie le module avec v=099 et le nom du capteur dans Ma carte. Actualise sans cache. |
| Les réglages sont invisibles | Utilise un compte administrateur. |
| Le capteur ne déclenche rien | Vérifie l’état brut, l’unité, le délai et les règles plus haut dans la liste. |
| Tu retrouves un ancien rythme | Une mise à jour conserve le réglage précédent. Sélectionne ×5 et enregistre. |

Pour enlever uniquement la carte, supprime-la de ton tableau de bord. Pour désinstaller complètement, sauvegarde Home Assistant, retire les cartes et la ressource JavaScript, puis supprime l’intégration dans Appareils et services. **Cette suppression efface la progression et l’historique des réglages.** Supprime ensuite uniquement le dossier `/config/custom_components/pikoultimateha` et redémarre. Pour revenir à l’état précédent, restaure la sauvegarde complète.

La version 0.9.9 ajoute les règles avancées et le chariot de courses. Les essais utilisent un navigateur et des données simulées. La validation sur une vraie installation reste à faire.
