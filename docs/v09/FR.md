# Puiko Ultimat 1.0.1 · Guide français

La version 1.0.1 corrige les boutons tactiles. Après la mise à jour, modifie la ressource existante en `/puiko-ultimat-assets/pikoultimateha.js?v=101` puis recharge le kiosque.

**Une maison avec Puiko** · [26 réactions, 16 alertes, 5 boutons et tableau des entités](../../exemples/maison.md) · [YAML complet anonymisé](../../exemples/maison.yaml)

[Télécharger le ZIP](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/main/downloads/Puiko-Ultimat-1.0.1.zip)

[Installer ou mettre à jour](#installation) · [Boutons et plein écran](BUTTONS.md) · [Réactions avancées](RULES.md) · [Configuration YAML](../v08/README.md)

**Installation locale.** Tu peux commencer sans capteur. Toutes les cartes de la maison partagent le même animal. PikoLife classique conserve sa propre partie.

![Puiko avec sa tenue et son compagnon](outfit.png)

## Réactions et alertes avancées

[Configurer les événements, les messages aléatoires, les gains, le sommeil et les cycles](RULES.md). Le guide contient des exemples YAML à importer dans le formulaire d’une règle.

<img src="shopping.png" width="310" alt="Puiko pousse son chariot">

<a id="installation"></a>
## Installer ou mettre à jour

Fais une sauvegarde complète de Home Assistant et télécharge-la sur ton PC. Si tu as déjà Puiko, exporte aussi ton YAML. Il contient les réglages, tandis que la sauvegarde complète garde aussi ta partie. **Conserve l’entrée d’intégration** pour garder ta progression. Aucune réimportation du YAML n’est nécessaire pour passer de la 0.9.x à la 1.0.1.

### Méthode A · Terminal & SSH sur Home Assistant OS

Dans le terminal de Home Assistant ou dans PuTTY connecté à cette application, colle cette commande sur une seule ligne.

```bash
curl -fsSL https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/main/install-1.0.1.sh -o /tmp/puiko-101.sh && sh /tmp/puiko-101.sh
```

[Lire le script](../../install-1.0.1.sh). Il télécharge le ZIP, contrôle son empreinte SHA-256, sauvegarde le dossier du composant s’il existe et vérifie la configuration. En cas d’échec de la vérification finale, il rétablit les fichiers précédents. Il laisse les autres composants en place. Il ne redémarre rien automatiquement.

Si le terminal confirme la réussite, lance la commande suivante quand une brève interruption des automatisations est acceptable.

```bash
ha core restart
```

### Méthode B · Copie manuelle

Extrais le ZIP. Copie son dossier `custom_components/pikoultimateha` dans le dossier `custom_components` de ta configuration. Remplace les fichiers Puiko existants. Vérifie que le chemin obtenu est `/config/custom_components/pikoultimateha/manifest.json`. Vérifie la configuration, puis redémarre Home Assistant.

### Après le redémarrage

1. **Première installation uniquement** — dans Paramètres → Appareils et services → Ajouter une intégration, cherche **Puiko Ultimat**.
2. Actualise le navigateur avec Ctrl + F5. Ouvre **Puiko Ultimat** dans la barre latérale, puis **Puiko · Réglages** avec un compte administrateur.
3. Dans Outils de développement → États, vérifie que l’attribut `puiko_version` du capteur Puiko affiche `1.0.1`.
4. Si tu as une carte personnelle, remplace l’adresse de sa ressource existante par celle ci-dessous. Le panneau latéral fonctionne sans cette étape.

## Ajouter une carte à ton tableau de bord personnel

Le panneau latéral suffit pour jouer. Pour afficher aussi Puiko sur un autre tableau de bord, active le mode avancé dans ton profil. Dans Paramètres → Tableaux de bord → ⋮ → Ressources, ajoute une ressource de type **Module JavaScript**. Si elle existe déjà, remplace son adresse pour éviter un doublon.

```text
/puiko-ultimat-assets/pikoultimateha.js?v=101
```

Recharge avec Ctrl + F5 ou ferme complètement l’appli mobile. Ouvre le tableau de bord, choisis Modifier → Ajouter une carte → Manuel. Copie le bloc de **Puiko · Réglages → Ma carte**. Avec le nom du capteur par défaut, le bloc est le suivant.

```yaml
type: custom:puiko-ultimat-card
entity: sensor.puiko_ultimat
```

## Météo et boutons

Choisis une entité météo dans Animal. Le haut de la scène indique le temps actuel. Les prévisions peuvent déclencher de la pluie ou de la neige même pendant une éclaircie. Les gouttes et les éclaboussures restent visibles avec un léger voile. Le seuil de chaleur se règle dans le panneau.

Dans **Ma carte**, les cases sont facultatives. [Le guide des boutons](BUTTONS.md) explique les appuis et les commandes des volets. [L’exemple à cinq boutons](buttons.yaml) remplace uniquement les cases si tu le charges dans **YAML de toutes les cases**. Remplace les entités fictives avant de valider. L’exemple public demande confirmation pour les croquettes. Décoche **Demander confirmation** dans la branche **Si vrai** pour supprimer cette question. Le délai de 30 secondes est local au navigateur.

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
| Seule la carte personnelle affiche une erreur | Vérifie le module avec v=101 et le nom du capteur dans Ma carte. Actualise sans cache. |
| Les réglages sont invisibles | Utilise un compte administrateur. |
| Le capteur ne déclenche rien | Vérifie l’état brut, l’unité, le délai et les règles plus haut dans la liste. |
| Tu retrouves un ancien rythme | Une mise à jour conserve le réglage précédent. Sélectionne ×5 et enregistre. |

Pour enlever uniquement la carte, supprime-la de ton tableau de bord. Pour désinstaller complètement, sauvegarde Home Assistant, retire les cartes et la ressource JavaScript, puis supprime l’intégration dans Appareils et services. **Cette suppression efface la progression et l’historique des réglages.** Supprime ensuite uniquement le dossier `/config/custom_components/pikoultimateha` et redémarre. Pour revenir à l’état précédent, restaure la sauvegarde complète.
