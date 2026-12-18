# Les réactions de Puiko

[Accueil](../../README.md) · [Créer une règle](../guides/regles.md) · [Alertes](../guides/messages.md)

Dans **Puiko · Réglages → Réactions**, choisis une catégorie, puis une animation. Utilise **Tester l’animation** pour voir le geste, les accessoires ou le pictogramme avant de sélectionner un capteur. Certains événements utilisent surtout une bulle et une icône. Pour afficher librement une valeur, ouvre **Alertes**.

| Repas | Boisson | Douche | Jeu |
|---|---|---|---|
| ![Repas](../../apercus/phonefood.png) | ![Eau](../../apercus/phonewater.png) | ![Douche](../../apercus/phonewash.png) | ![Jeu](../../apercus/phoneplay.png) |

Les images viennent de tests avec des données simulées. Les exemples ci-dessous sont facultatifs. Vérifie toujours les états que tes appareils transmettent.

| Catégorie | Réaction | Exemple de déclencheur |
|---|---|---|
| Faim | [Repas](food.md) | Présence en cuisine pendant 60 s |
| Soif | [Boire](water.md) | Débit d’eau supérieur au seuil choisi |
| Soif | [Café](coffee.md) | Prise de cafetière en chauffe |
| Repos | [Dormir](sleep.md) | Téléphone branché pendant la nuit |
| Hygiène | [Douche](wash.md) | Une des lumières de salle de bain allumée |
| Joie | [Jouer](play.md) | Consommation du PC en jeu |
| Joie | [Musique](music.md) | Lecteur en état playing |
| Hygiène | [Toilettes](toilet.md) | Lumière des toilettes allumée |
| Divers | [Arrivée](hello.md) | Retour à la maison |
| Divers | [Aspirateur](clean.md) | Robot en état cleaning |
| Divers | [Électricité](power.md) | Puissance du logement supérieure au seuil choisi |
| Divers | [En charge](charge.md) | Téléphone branché |
| Divers | [Réveil](clock.md) | Alarme du matin active |
| Divers | [Courrier](mail.md) | Contact de boîte aux lettres ouvert |
| Divers | [Cycle terminé](done.md) | Lave-linge en état terminé |
| Divers | [Soleil](sun.md) | Météo en état sunny |
| Divers | [Chaleur](heat.md) | Température au-dessus du seuil |
| Divers | [Froid](cold.md) | Température sous le seuil |
| Divers | [Air / CO₂](air.md) | Mesure de CO₂ élevée |
| Divers | [Pollen](sneeze.md) | Indice de pollen élevé, rappel toutes les heures |
| Divers | [Fuite](leak.md) | Détecteur d’eau actif |
| Divers | [Fumée](fire.md) | Détecteur de fumée actif |
| Alertes | [Message personnalisé](info.md) | Message personnalisé |
