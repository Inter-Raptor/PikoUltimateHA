# Puiko Ultimat pour Home Assistant

**Version 0.6.0 bêta · Interface en français · Installation manuelle**

Quand la cafetière chauffe, ton dinosaure boit un café. Quand tu allumes la salle de bain, ton chaton passe sous la douche. Tu choisis les appareils que Puiko observe et ce que chaque événement lui apporte. Sans capteur, ton animal vit déjà tout seul.

**[Télécharger le ZIP 0.6.0](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/main/downloads/Puiko-Ultimat-0.6.0.zip)** · **[Première installation](docs/guides/debuter.md)** · **[Mettre à jour](docs/guides/mise-a-jour.md)** · [Essayer la démo](demo/README.md)

![Une douche déclenchée par les lumières dans Home Assistant](apercus/shower06.png)

## Par où commencer ?

| Tu veux… | Guide |
|---|---|
| Installer Puiko, choisir ton animal et tester une lumière | [Premiers pas illustrés](docs/guides/debuter.md) |
| Comprendre les jauges, les points et les priorités | [Réglages et règles](docs/guides/regles.md) |
| Reproduire un café, la douche, le sommeil ou une partie sur PC | [Exemples pour la maison](exemples/README.md) |
| Faire apparaître un message avec une température | [Alertes, automatisations et Node-RED](docs/guides/messages.md) |
| Prévoir la neige ou la chaleur | [Météo](docs/guides/meteo.md) |
| Découvrir les animations et leurs déclencheurs | [Galerie](docs/animations/README.md) |
| Mettre le jeu dans un tableau de bord personnel | [Carte facultative](docs/guides/carte.md) |
| Résoudre un problème, mettre à jour ou retirer Puiko | [Maintenance](docs/guides/mise-a-jour.md) |
| Consulter toutes les instructions sur une seule page | [Manuel complet](docs/guides/manuel.md) |

## Une partie pour la maison

| Manger | Boire | Se laver | Jouer |
|:---:|:---:|:---:|:---:|
| ![Repas](apercus/phonefood.png) | ![Eau](apercus/phonewater.png) | ![Douche](apercus/phonewash.png) | ![Jeu](apercus/phoneplay.png) |

Les captures viennent d’une instance de test et montrent plusieurs étapes du développement. Les données sont simulées.

- **Puiko Ultimat** affiche l’animal et les cinq soins. **Puiko · Réglages** permet aux administrateurs de configurer les réactions sans écrire de YAML.
- Le serveur Home Assistant conserve les jauges et suit les événements, même quand les écrans sont fermés. Une partie est partagée entre les utilisateurs autorisés.
- Les réactions utilisent les états des appareils. Le jeu ne commande pas les équipements.
- [PikoLife classique](https://github.com/Inter-Raptor/PikoLife) reste indépendant, avec ses propres sauvegardes et sa progression annuelle.

Le dépôt conserve son nom historique **PikoUltimateHA**. Dans Home Assistant, cherche **Puiko Ultimat**. La version 0.6.0 est distribuée ici en ZIP. [Somme SHA-256](SHA256SUMS) · [Code de l’intégration](custom_components/pikoultimateha/) · [Tests et limites](docs/projet/README.md) · [Licence Three.js](THREE-LICENSE.txt).
