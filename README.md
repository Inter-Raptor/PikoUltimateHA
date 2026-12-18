# PikoUltimateHA

Un dinosaure, un chaton ou un capybara pour lire les nouvelles de la maison en un coup d’œil. Piko salue un habitant à son retour, réagit à l’aspirateur et fait tomber des flocons si la météo annonce de la neige aujourd’hui. Il vit sa vie sans réclamer de soins.

**0.1.0 alpha · Home Assistant · Français**  
[Essayer la démo autonome](demo/README.md) · [Voir les 20 réactions](docs/animations/README.md) · [Installer](docs/guides/installation.md)

| Neige annoncée | Forte chaleur | Retour à la maison |
|:---:|:---:|:---:|
| [![Neige](images/snow.png)](docs/guides/meteo.md) | [![Chaleur](images/hot.png)](docs/guides/meteo.md) | [![Bonjour](images/hello.png)](docs/animations/hello.md) |

*Captures de la démo avec données simulées. Les animaux sont interchangeables.*

## Par où commencer ?

| Tu veux… | Ouvre… |
|---|---|
| Voir Piko bouger sans rien installer | [Démo HTML · 24 scènes](demo/README.md) |
| Ajouter la carte, la mettre à jour ou la retirer | [Installation et dépannage](docs/guides/installation.md) |
| Choisir les capteurs, conditions et priorités | [Guide des règles](docs/guides/regles.md) |
| Comprendre la neige, la pluie et les seuils de chaleur | [Météo du jour](docs/guides/meteo.md) |
| Voir chaque animation et son déclencheur | [Galerie illustrée](docs/animations/README.md) |
| Reproduire un cas précis chez toi | [Cinq exemples](exemples/README.md) |
| Connaître les limites et la suite | [Fonctions et développement](docs/projet/README.md) · [Idées de scènes](docs/projet/idees.md) |

## Comment ça marche ?

L’intégration surveille uniquement les sources choisies, même lorsque le tableau de bord est fermé. La carte affiche le message prioritaire. Le journal conserve les 20 derniers déclenchements en mémoire. Chaque association est facultative. Une même réaction peut répondre à plusieurs entités.

Les 20 modèles associent des gestes 3D partagés à des messages et pictogrammes. Le moteur Python et la démo ont été testés séparément. La validation sur une vraie installation Home Assistant reste à faire. Garde des alarmes et notifications de sécurité indépendantes.

Projet autonome d’[Inter-Raptor](https://github.com/Inter-Raptor). Pour le jeu classique, voir [PikoLife](https://github.com/Inter-Raptor/PikoLife) et [PikoLife-Card](https://github.com/Inter-Raptor/PikoLife-Card). Rendu avec [Three.js](THREE-LICENSE.txt).
