# Une maison avec Puiko

[Voir le YAML complet](maison.yaml) · [Télécharger le fichier brut](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/main/exemples/maison.yaml) · [Guide de Puiko](../docs/v09/FR.md)

Cet exemple reprend une installation familiale avec des prénoms fictifs et des entités d’exemple. Les **26 réactions**, **16 alertes** et **5 boutons** vivent dans un seul fichier. Le dinosaure grandit automatiquement au rythme ×5. Toutes les règles sont facultatives.

**English** · This example uses fictional names and device IDs. Export your settings first. Replace every occurrence of each example entity, remove unused rules and check the five controls. A full import replaces settings. The food dispenser button sends one portion without confirmation.

## Commencer avec le frigo

Un seul capteur suffit pour essayer deux fonctions. Dans le fichier, cherche `binary_sensor.exemple_frigo` et remplace ses deux occurrences par le contact de porte de ton réfrigérateur.

| Événement | Ce que fait Puiko |
|---|---|
| La porte s’ouvre | La réaction `r26` choisit un sandwich, un jus, du lait, une glace, une pizza ou des pâtes. Le gain de 15 points concerne la faim ou la soif selon le choix. |
| La porte reste ouverte 60 secondes | L’alerte `a04` affiche la durée d’ouverture. |
| La porte se referme | La condition de l’alerte cesse. Le délai de cinq minutes de la réaction évite de relancer un repas à chaque ouverture rapprochée. |

Pour essayer uniquement ces deux règles, colle le premier bloc dans **Réactions → + Par YAML** et le deuxième dans **Alertes → + Par YAML**. Dans chaque bloc, remplace le capteur avant de vérifier et d’enregistrer. Si tu as déjà importé la maison complète, ces règles sont déjà présentes.

### r26 · Ouverture du frigo

```yaml
id: r26
label: Ouverture du frigo
animations:
- sandwich
- juice
- milk
- icecream
- pizza
- pasta
groups:
- - entity: binary_sensor.exemple_frigo
    op: eq
    target: 'on'
message: Un petit creux ?
seconds: 30
mode: once
repeat: 0
delay: 0
amount: 0
advanced:
  mixed: true
  cooldown: 300
  variants:
    sandwich:
      amount: 15
    juice:
      amount: 15
    milk:
      amount: 15
    icecream:
      amount: 15
    pizza:
      amount: 15
    pasta:
      amount: 15
  messages:
  - Voyons ce qu’on a de bon !
  - Tu partages ?
  trigger: enter
  mute_sleep: true
```

### a04 · Frigo ouvert en continu

```yaml
id: a04
label: Frigo ouvert en continu
animations:
- info
groups:
- - entity: binary_sensor.exemple_frigo
    op: eq
    target: 'on'
message: La porte du frigo est ouverte depuis {durée} !
seconds: 20
mode: hold
repeat: 0
delay: 60
amount: 0
advanced:
  trigger: state
  queue: true
  color: '#FFB547'
priority: 4
icon: 🚪
```

## Adapter toute la maison

1. Dans **Puiko · Réglages → YAML → Ouvrir toute la configuration**, clique sur **Exporter**. Garde ce fichier pour revenir à ta configuration.
2. Télécharge [maison.yaml](maison.yaml) et ouvre-le dans un éditeur de texte. Dans Home Assistant, retrouve les identifiants et les états bruts sous **Outils de développement → États**.
3. Recherche `.exemple_`. Remplace chaque identifiant complet partout où il apparaît. Adapte les prénoms dans les messages, les seuils en watts, les délais et les états des téléphones. Vérifie aussi `sun.sun` et `zone.home`.
4. Supprime les règles inutiles, de leur ligne `- id:` jusqu’à la règle suivante exclue. Conserve les titres des sections. Pour garder cinq emplacements avec un bouton vide, remplace le bloc du bouton par `- type: empty` au même niveau.
5. Dans **Ouvrir toute la configuration**, clique sur **Importer**, choisis le fichier adapté puis **Vérifier**. Relis le résumé et les entités absentes. Clique sur **Enregistrer** uniquement si tu souhaites remplacer les réglages actuels. L’import complet ne se colle pas dans le fichier configuration.yaml de Home Assistant.

## Les cinq boutons de droite

| Case | Comportement | À vérifier |
|---|---|---|
| Croquettes | Une portion, uniquement si le distributeur est au repos. | L’exemple ne demande pas de confirmation. Le délai de 30 secondes est local au navigateur. Vérifie que le nombre 1 correspond à une portion. |
| Volets | Ouvrir, arrêter, fermer, arrêter. Un appui long arrête aussi le mouvement. | Remplace les quatre cibles dans les deux gestes. Les volets doivent accepter la commande d’arrêt. |
| Éteindre | Désactive la centralisation existante. | Le booléen doit déjà piloter tes éclairages. Le désactiver seul ne commande pas directement les lampes. |
| Cosy | Inverse le booléen et change de couleur selon son état. | Relie-le à ton ambiance existante. |
| Aspi | Lance le robot ou le rappelle à sa base pendant le nettoyage, la pause ou le retour. | Remplace aussi l’entité dans les conditions et le retour d’état. |

Les commandes de l’aperçu sont bloquées. Dans le jeu, les boutons agissent sur les équipements associés. [Paramétrer les boutons et les confirmations](../docs/v09/BUTTONS.md).

## Index des entités

La colonne de droite renvoie aux identifiants des règles du YAML. Une même donnée peut alimenter une réaction, une alerte et une commande.

| Entité à rechercher | Utilisation |
|---|---|
| `weather.exemple_meteo` | Météo |
| `person.exemple_alex` | r01 · Retour d’Alex / r03 · Départ d’Alex |
| `person.exemple_camille` | r02 · Retour de Camille / r04 · Départ de Camille |
| `binary_sensor.exemple_veilleuse` | r06 · Bonne nuit Lou |
| `sensor.exemple_telephone_a_charge` | r07 · Nuit • deux téléphones branchés / a15 · Téléphone • Alex |
| `sensor.exemple_telephone_b_charge` | r07 · Nuit • deux téléphones branchés / a16 · Téléphone • Camille |
| `sensor.exemple_cafe_w` | r08 · Machine à café |
| `binary_sensor.exemple_distribution` | r09 · Distribution de croquettes / Bouton Croquettes |
| `binary_sensor.exemple_frigo` | r26 · Ouverture du frigo / a04 · Frigo ouvert en continu |
| `light.exemple_lumiere_wc` | r13 · Passage aux toilettes / a14 · WC • lumière oubliée |
| `light.exemple_miroir` | r11 · Miroir • brossage des dents |
| `light.exemple_salle_de_bain` | r12 · Salle de bain • douche |
| `light.exemple_cuisine` | r10 · Lumière de la cuisine |
| `switch.exemple_atelier_1` | r21 · Atelier • première machine / r22 · Atelier • dernière machine |
| `switch.exemple_atelier_2` | r21 · Atelier • première machine / r22 · Atelier • dernière machine |
| `switch.exemple_atelier_3` | r21 · Atelier • première machine / r22 · Atelier • dernière machine |
| `binary_sensor.exemple_presence_ecran` | r05 · Présence devant le tableau de bord |
| `zone.exemple_magasin_1` | r25 · Courses • quatre supermarchés |
| `zone.exemple_magasin_2` | r25 · Courses • quatre supermarchés |
| `zone.exemple_magasin_3` | r25 · Courses • quatre supermarchés |
| `zone.exemple_magasin_4` | r25 · Courses • quatre supermarchés |
| `switch.exemple_chambre_enfant` | r24 · Lou • chambre en journée |
| `sun.sun` | r24 · Lou • chambre en journée |
| `media_player.exemple_enceinte_cuisine` | r15 · Musique cuisine |
| `media_player.exemple_enceinte_salon` | r16 · Musique RDC |
| `media_player.exemple_television` | r17 · Télévision du salon |
| `vacuum.exemple_robot` | r18 · Robot • nettoyage / Bouton Aspi |
| `sensor.exemple_lave_linge_w` | r19 · Lave-linge • démarrage / a07 · Lave-linge • fin |
| `sensor.exemple_seche_linge_w` | r20 · Sèche-linge • démarrage / a08 · Sèche-linge • fin |
| `sensor.exemple_pc_w` | r14 · PC • puissance supérieure à 350 W |
| `zone.home` | r23 · Sieste • maison vide |
| `binary_sensor.exemple_fuite_ballon` | a01 · Fuite au chauffe-eau |
| `binary_sensor.exemple_fuite_evier` | a02 · Fuite sous l’évier |
| `binary_sensor.exemple_fuite_baignoire` | a03 · Fuite sous la baignoire |
| `binary_sensor.exemple_robot_defaut` | a05 · Robot • problème |
| `sensor.exemple_humidite_sdb` | a06 · Salle de bain • humidité persistante |
| `sensor.exemple_telephone_a_batterie` | a15 · Téléphone • Alex |
| `sensor.exemple_telephone_b_batterie` | a16 · Téléphone • Camille |
| `binary_sensor.exemple_robot_entretien` | a09 · Robot • entretien |
| `binary_sensor.exemple_plante_1_seche` | a10 · Arrosage • La langue de belle-mère |
| `binary_sensor.exemple_plante_2_seche` | a11 · Arrosage • Le chlorophytum |
| `binary_sensor.exemple_plante_3_seche` | a12 · Arrosage • Le ficus |
| `binary_sensor.exemple_plante_4_seche` | a13 · Arrosage • Le monstera |
| `number.exemple_portions` | Bouton Croquettes |
| `cover.exemple_volet_1` | Bouton Volets |
| `cover.exemple_volet_2` | Bouton Volets |
| `cover.exemple_volet_3` | Bouton Volets |
| `cover.exemple_volet_4` | Bouton Volets |
| `input_boolean.exemple_eclairage_general` | Bouton Éteindre |
| `input_boolean.exemple_cosy` | Bouton Cosy |
