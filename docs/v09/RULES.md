# Puiko 0.9.8 · Réactions et alertes

[Installation et mise à jour](FR.md) · [Liste des animations](../v08/galerie.md) · [Guide YAML](../v08/README.md)

**Pour commencer**, ouvre Puiko · Réglages avec un compte administrateur. Dans **Réactions**, choisis une animation. Dans **Alertes**, choisis une icône et un message. Les deux listes sont indépendantes. Une alerte peut rester visible pendant une animation. Aucun capteur n’est obligatoire pour jouer.

1. Clique sur **Ajouter**, donne un nom à ta règle, puis cherche ton appareil par son nom. Choisis l’entité qui indique son état ou sa puissance.
2. Lis la valeur brute affichée sous chaque capteur. Utilise par exemple `on` pour une lumière allumée. Pour un seuil, vérifie l’unité. Puiko ne convertit pas les kW en W.
3. Choisis l’affichage et ouvre **Options avancées** si nécessaire. Pour un événement ponctuel, règle la durée dans **Pendant (s)**. En mode continu la fermeture met fin à l’affichage.
4. **Tester** joue l’animation localement pendant neuf secondes, sans attribuer de points. Cela ne simule pas le passage du capteur par le seuil.
5. Enregistre. La première règle active de chaque liste est prioritaire. Les flèches changent l’ordre. Utilise **Dupliquer** pour réutiliser les réglages.

## Le frigo

Crée deux règles sur le même contact.

- **Réaction** → Faim → Sandwich. Dans **Options avancées**, choisis **Devient** avec la cible `on`. Mets le délai initial à zéro et le délai avant réactivation à 5 min. Coche **Mélanger les catégories** puis ajoute Lait, Jus et Glace. Déplie chaque animation pour régler ses points et ses phrases. Vide le message commun pour jouer en silence. Avec des messages spécifiques, la liste de l’animation remplace la liste commune.
- **Alerte** → contact égal à `on` → **En continu** → délai initial **1 min**. Écris « Frigo ouvert depuis {durée} ». Si tu fermes après 30 s, le compteur est annulé. Si tu rouvres, il repart de zéro.

Le délai initial d’une condition exige une continuité. Celui d’un événement ponctuel diffère simplement sa diffusion. Le délai avant réactivation ignore les nouvelles activations trop proches. Il ne programme pas de rattrapage. Un rappel conserve le tirage initial et ne redonne pas de points.

## Lave-linge, sèche-linge ou imprimante 3D

Choisis **Divers → Cycle terminé**, puis une seule entité de puissance. Dans Options avancées sélectionne **Cycle · fin**. Commence par 20 W ou plus pendant 120 s et 5 W ou moins pendant 300 s. Adapte les seuils à tes mesures de veille et de fonctionnement. Les seuils de cycle remplacent la condition ordinaire.

<img src="cycle.png" width="370" alt="Choisir le début et la fin du cycle en watts et en secondes">

Une pause de deux minutes ne suffit pas pour conclure. Le cycle confirmé est mémorisé. Une coupure du capteur ou un redémarrage annule le décompte en cours et oblige à reconfirmer la puissance. Aucune fin ne peut être annoncée sans début confirmé. Pour signaler aussi le démarrage ou montrer une animation pendant le cycle, duplique la règle et choisis **Cycle · début** ou **Cycle · en cours** avec affichage continu. Chaque règle observe son propre cycle.

## Deux téléphones en charge

**Repos → Dormir**. Ajoute les deux téléphones en ET, par exemple chacun avec **Parmi (a,b,c)** et `ac,usb,wireless` si ce sont leurs états réels. Utilise **En continu**, un délai de 2 min et un gain de 12 points par heure. Coche **Animer le réveil**. Sur les réactions qui ne doivent pas apparaître la nuit, coche **Bloquer pendant le sommeil**. Laisse les alertes actives. Si le repos doit toujours gagner, place-le en premier. Les gains progressifs suivent la réaction affichée pendant que Home Assistant fonctionne.

## Autres exemples

| Projet | Choix |
|---|---|
| Toilettes allumées depuis cinq minutes | Alerte continue, état on, délai initial 5 min |
| Batterie sous 10 % | Opérateur inférieur à 10, rappel toutes les 30 min |
| Atelier | Première activation pour démarrer, dernière extinction pour fêter la fin. Les appareils inconnus ne comptent pas comme éteints |
| Déjeuner | Calendrier de 11 h 30 à 14 h, lundi à vendredi |
| Nuit | 22 h à 6 h. Après minuit, le jour retenu est celui du début de la plage |
| Jour ou nuit solaire | Calendrier → Soleil, avec l’entité sun.sun de Home Assistant |
| Anniversaire | Date annuelle au format MM-JJ, par exemple 05-24 |
| Fuite | Alerte de priorité critique en tête, couleur au choix. Garde tes dispositifs et notifications de sécurité indépendants |

### Courses

<img src="shopping.png" width="330" alt="Puiko pousse un chariot avec des fruits, du pain et du lait">

Choisis **Divers → Faire les courses**, l’entité de la personne, **Devient** et le nom exact de la zone tel qu’il apparaît dans son état. Le premier relevé établit une référence. Ouvrir la page ou recharger l’intégration ne simule pas l’entrée dans le magasin.

## Messages, alertes et historique

**Ajouter un message** crée une alternative. Supprime une alternative avec × et efface le champ principal s’il ne doit pas servir. Les tirages évitent la répétition immédiate lorsqu’il existe une autre possibilité. Le modèle reste fixe, les variables suivent les mesures en mode continu.

| Variable | Contenu |
|---|---|
| `{valeur}`, `{unité}`, `{nom}` | État, unité et nom de la source |
| `{animal}`, `{heure}`, `{durée}` | Prénom, heure locale de HA et temps écoulé depuis le début de la condition |
| `{ancienne_valeur}` | Dernier état observé avant le déclenchement, vide si inconnu |
| `{personne}`, `{zone}` | Prénom renseigné dans la règle ou nom de la source, et zone ou état de la source |

**Acquitter** masque cette occurrence sur les écrans de la maison. **Suspendre** la masque pendant le nombre de secondes choisi. Une résolution réarme l’alerte. Un capteur de présence peut rappeler une alerte non acquittée sur le passage de off à on. Les commandes concernent les alertes de Puiko, jamais l’appareil.

Dans **Priorité et diagnostic**, Interrompre autorise une règle à prendre la place d’une règle moins prioritaire. Reprendre autorise le retour d’une règle continue. Attendre son tour conserve une activation en attente, une par règle. Une condition disparue est abandonnée. Pour une transition, un nouvel événement de la même règle remplace le précédent. Les reprises ne recréditent pas le gain instantané.

Les listes montrent le dernier déclenchement et le décompte avant activation. Active **Historique technique** sur les règles à examiner. Déplie l’historique sous la liste pour voir les dernières décisions, les sources et les gains. Le relevé est limité à 60 entrées partagées, réservé aux administrateurs et distinct du journal de la carte. Il contient des valeurs domestiques. Désactiver le dernier historique efface ce relevé.

## YAML avancé

Chaque bloc ci-dessous est **une règle**, à coller dans le YAML individuel de la bonne liste. Remplace les identifiants. Pour plusieurs règles, utilise une liste YAML dans **YAML de la liste**. Choisis Ajouter une copie pour conserver les règles existantes ou Fusionner par identifiant pour les mettre à jour. Vérifie les doublons, les entités absentes et les suppressions annoncées avant de confirmer. Les dix dernières configurations modifiées sont accessibles dans YAML → Historique. L’import ne remplace pas la sauvegarde de l’animal. Garde aussi une sauvegarde complète de Home Assistant.

### Réaction du frigo

```yaml
label: Frigo
animations: [sandwich, milk, juice, icecream]
message: "Une petite pause ?"
seconds: 8
groups:
  - - {entity: binary_sensor.frigo, target: "on"}
advanced:
  trigger: enter
  cooldown: 300
  mixed: true
  messages: ["Bon appétit !", "Ça creuse !"]
  variants:
    milk: {amount: 6, messages: ["Un verre de lait ?", "Bien frais !"]}
    sandwich: {amount: 12}
```

### Alerte de fin de cycle

```yaml
label: Linge
animations: [info]
message: "Le linge est prêt !"
seconds: 30
groups:
  - - {entity: sensor.lave_linge_power}
advanced:
  trigger: cycle_end
  start_w: 20
  start_s: 120
  stop_w: 5
  stop_s: 300
  color: "#59C8F6"
```

### Référence

- Dans chaque condition, `op` accepte eq, ne, gt, ge, lt, le, range, outside, in, contains, available et unavailable. Les bornes de range sont incluses. outside est strictement hors des bornes. Pour in, utilise une chaîne séparée par des virgules. Les états unknown et unavailable sont ignorés hors des tests de disponibilité.
- À la racine, `delay` et `seconds` sont en secondes et `repeat` en minutes. Conserve les champs décrits dans le [guide YAML](../v08/AI-GUIDE.md). Les champs suivants vont sous `advanced`.
- `trigger` accepte state, enter, leave, from_to, changed, rising, falling, first, last, cycle_start, cycle_active ou cycle_end. La première source porte la transition, les suivantes sont des conditions ET. Pour from_to, renseigne `before` et la cible `target`. Pour rising et falling le seuil est inclus à l’arrivée. first et last évaluent l’ensemble des sources. Les événements utilisent once et instant.
- `group` accepte groups (OU de groupes ET), any, all, none ou count avec `count` entier de 1 à 30. `cooldown` vaut 0 à 604800 secondes.
- `messages` accepte jusqu’à 25 phrases de 120 caractères. `mixed: true` sélectionne la jauge de chaque animation. `variants` associe un identifiant à `amount` et/ou `messages`. Pour une réaction silencieuse utilise `message: ""`.
- `start` et `end` sont des chaînes HH:MM, `days` une liste de 0 (lundi) à 6, `date` une chaîne MM-JJ, `sun` vaut day ou night. Laisser vide pour ne pas filtrer. `person` est un prénom facultatif.
- `wake`, `mute_sleep`, `duration`, `interrupt`, `resume`, `queue` et `debug` sont des booléens. `presence` est une entité, `snooze` une suspension en secondes et `color` une couleur hexadécimale entre guillemets.
