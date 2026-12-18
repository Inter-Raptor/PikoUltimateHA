# Créer une réaction

Commence par une interaction sans risque. Crée une **entrée booléenne** dans les assistants Home Assistant et nomme-la « Test Piko ». Dans **Paramètres → Appareils et services → PikoUltimateHA → Configurer**, sélectionne **Ajouter une réaction → Message libre**. Choisis cette entrée, l’état exact `on` et le message « Bienvenue ! ». Valide et active l’entrée. Éteins-la puis rallume-la pour refaire le test.

## Que faut-il associer ?

Choisis l’action qui doit apparaître, puis un ou plusieurs capteurs que tu possèdes. L’absence de cafetière ou de sonde de température ne bloque aucune autre règle. Piko n’envoie aucune commande aux équipements.

| Réglage | Fonction |
|---|---|
| Sources | Une entité suffit par défaut. Coche « Exiger toutes les entités » pour un ET. |
| État exact | Utilise la valeur brute dans les outils de développement, par exemple `home`, `on`, `playing` ou `cleaning`. |
| Seuil | Supérieur et inférieur sont stricts. L’intervalle inclut les deux bornes. Utilise un point décimal et l’unité du capteur. |
| Borne haute | Utilisée seulement pour un intervalle. Conserve 0 dans les autres cas. |
| Message | De 1 à 120 caractères. Le marqueur `{valeur}` affiche l’état de la première source qui correspond. Ajoute l’unité toi-même. |
| Délai | De 0 à 86 400 secondes de condition continue avant apparition. |
| Affichage | De 1 à 3 600 secondes au maximum par passage, tant que la condition reste vraie. |
| Maintien | Laisse la bulle visible pendant l’activité. Le geste est bref. |
| Répétition | De 1 à 1 440 minutes. Zéro donne une seule réaction par activation. |
| Priorité | De 1 à 5. À égalité, la réaction déclenchée le plus récemment passe devant. Le niveau 5 s’affiche en rouge. |

Les contrôles ont lieu aux changements d’état et toutes les cinq secondes. Les durées sont donc approximatives. Le maintien concerne la bulle, pas une boucle permanente du geste.

## Plusieurs sources et interruptions

Deux détecteurs de fuite de la même pièce peuvent partager une règle sur `on`. Pour identifier chaque pièce, crée deux règles avec des textes distincts. La même comparaison s’applique à toutes les sources d’une règle. Pour combiner une présence et une puissance avec des conditions différentes, prépare dans HA un capteur binaire qui exprime déjà cette combinaison.

Si le PC fonctionne (priorité 1, maintien) et que la cafetière démarre (priorité 3), le café passe devant. Le PC redevient visible si sa condition reste vraie. Les réactions expirées ne sont pas rejouées en série.

## Journal et confidentialité

Le journal présente les activités en cours, les sources indisponibles et les 20 derniers déclenchements. Une source inconnue ne vaut pas zéro. Une alerte peut disparaître si son capteur devient indisponible. Garde des alertes indépendantes pour la sécurité.

Les réglages sont communs aux cartes reliées au capteur. Les textes et les états utilisés dans les bulles sont consultables via le capteur et peuvent être enregistrés dans l’historique HA. Un redémarrage ou un changement d’options vide le journal interne. Une condition déjà vraie peut alors se déclencher, sauf le retour à la maison qui attend une absence connue.

[Galerie](../animations/README.md) · [Exemples complets](../../exemples/README.md)
