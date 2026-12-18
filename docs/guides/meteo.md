# Lire la météo à l’écran

| Maintenant nuageux, neige annoncée | 28 °C maintenant, 37 °C prévus |
|---|---|
| ![Flocons](../../images/snow.png) | ![Chaleur](../../images/hot.png) |
| ![Pluie](../../images/rain.png) | ![Soleil](../../images/sun.png) |

Les images utilisent des valeurs simulées. Les quatre boutons météo de la démo permettent de reproduire ces scènes.

**En haut**, la condition actuelle et la température proviennent de l’entité météo. **En bas**, la carte indique la tendance et la température maximale des créneaux retenus. Les effets peuvent commencer avant les précipitations. Pour savoir s’il neige déjà, regarde le bandeau du haut.

## Réglage

Dans les options de l’intégration, ouvre **Météo**, sélectionne une entité de type weather et règle le seuil de chaleur entre 15 et 55 °C. La valeur initiale est de 32 °C. Ce seuil personnel ne détermine pas une vigilance officielle.

Les flocons apparaissent en cas de neige ou de pluie mêlée de neige actuellement ou dans les prévisions retenues. Viennent ensuite le filtre chaud puis la pluie. La date seule ne déclenche jamais les flocons. Les orages peuvent être signalés en texte. Il n’y a pas encore d’éclairs animés.

## Origine des données

Le composant appelle [weather.get_forecasts](https://www.home-assistant.io/integrations/weather/) au démarrage puis toutes les 15 minutes. Il retient les heures restantes aujourd’hui dans le fuseau horaire de HA, avec repli sur la journée entière si seules les prévisions quotidiennes sont exploitables. Les valeurs en Fahrenheit sont converties en Celsius.

Sans données du jour, le moteur réessaie après deux minutes. Le temps actuel peut encore déclencher les effets. Sans entité configurée, le décor reste neutre. Un fournisseur quotidien peut encore indiquer de la neige tombée plus tôt dans la journée.

[Configurer une réaction de chaleur intérieure](../animations/heat.md) · [Accueil](../../README.md)
