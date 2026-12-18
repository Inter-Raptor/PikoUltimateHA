# Relier la météo au décor

[Accueil](../../README.md) · [Réglages](regles.md)

1. Dans **Puiko · Réglages → Animal**, sélectionne une entité météo de ta maison, par exemple `weather.maison`. Une sonde de température seule ne fournit pas de prévisions.
2. Choisis le seuil **Forte chaleur à partir de (°C)**, par exemple 32, puis enregistre.
3. Vérifie le temps actuel en haut de la carte. Regarde ensuite le bandeau du bas quand aucun message ne le masque. Il indique les prévisions du jour. Un ciel nuageux maintenant et de la neige annoncée sont compatibles.

Puiko consulte les prévisions horaires pour le reste de la journée puis essaie les prévisions quotidiennes si nécessaire. Avec une prévision quotidienne, le maximum peut déjà être passé. La neige dépend des données météo, même en décembre.

Si tu vois seulement la température actuelle, vérifie que ton fournisseur propose des prévisions dans Home Assistant. Si tu veux réagir à la température du salon, ajoute une règle **Divers → Chaleur** sur la sonde intérieure. Ce seuil est indépendant de la météo extérieure. Tu peux aussi laisser le champ météo vide.
