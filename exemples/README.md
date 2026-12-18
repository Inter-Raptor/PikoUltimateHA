# Cinq essais chez soi

Ces valeurs sont des exemples à saisir dans les options de l’intégration. Vérifie les états réels de tes équipements avant de choisir les seuils.

## 1. Dire bonjour à chaque habitant

Choisis **Retour à la maison**, une seule entité personne, l’état exact `home` et « Bonjour Alex ! ». Répète pour chaque prénom. À la première ouverture, Piko attend de constater une absence avant de saluer. Un délai de 30 secondes évite une partie des bascules rapides.

## 2. Interrompre le PC pour un café

| Réaction | Source | Condition | Délai | Priorité | Maintien |
|---|---|---|---|---|---|
| Message libre « Au bureau » | Puissance PC | 80 à 159 W | 30 s | 1 | Oui |
| Jeu vidéo | Même capteur | 160 à 350 W | 30 s | 2 | Oui |
| Café | Prise cafetière | > 800 W | 5 s | 3 | Non |

Une puissance de 100 W affiche le bureau. À 200 W, la manette apparaît. La tasse passe devant pendant le café. Si la consommation du PC se maintient, la manette revient ensuite. L’activité électrique seule ne prouve pas une présence devant l’écran.

## 3. Pollen sans avalanche de rappels

Choisis **Pollen**, le capteur d’indice, un seuil adapté à son échelle et 10 minutes de répétition. Laisse le maintien désactivé. La bulle revient toutes les dix minutes tant que la valeur dépasse le seuil. Mets 2 pour deux minutes ou 60 pour une heure.

## 4. Surveiller plusieurs pièces

Pour un seul message « Fenêtre ouverte », choisis les contacts des fenêtres, l’état `on` et un délai de 600 secondes. Laisse « Exiger toutes les entités » décoché. Le délai mesure le groupe, même si les fenêtres se relaient. Crée une règle par fenêtre pour des délais indépendants.

## 5. Aspirateur et alerte simultanée

Active le modèle **Aspirateur** sur `cleaning`, avec maintien. Simule ensuite **Fuite** sur une entrée booléenne de test avec priorité 5. Le message rouge apparaît devant celui du robot. Désactive l’entrée pour revoir le robot s’il nettoie toujours. Utilise le journal pour vérifier les deux événements.

[Guide des règles](../docs/guides/regles.md) · [Accueil](../README.md)
