# Installer, mettre à jour et retirer PikoUltimateHA

Piko raconte ce qui se passe à la maison. Il salue les habitants, indique les appareils en marche et montre le temps prévu aujourd’hui. Tu peux laisser le tableau de bord fermé, les règles tournent dans Home Assistant.

**Version de test en français.** Carte testée dans Chromium avec des données simulées, moteur testé séparément en Python. L’installation sur Home Assistant reste à valider. Projet indépendant de PikoLife et PikoLife-Card. Aucun soin obligatoire, aucune commande envoyée aux appareils.

## Installation manuelle

1. Télécharge [l’archive du projet](https://github.com/Inter-Raptor/PikoUltimateHA/archive/refs/heads/main.zip) et décompresse-la. Sauvegarde ta configuration HA.
2. Copie le dossier `custom_components/pikoultimateha` dans `/config/custom_components/`. Le fichier manifest.json doit se trouver dans `/config/custom_components/pikoultimateha/`.
3. Crée `/config/www/pikoultimateha/` et copie dedans les **deux fichiers** du dossier www. Aucun fichier personnel dans ce dossier public.
4. Redémarre Home Assistant. Ouvre **Paramètres → Appareils et services → Ajouter une intégration → PikoUltimateHA**. Choisis éventuellement ton entité météo et le seuil de forte chaleur.
5. Dans **Paramètres → Tableaux de bord → ⋮ → Ressources**, ajoute `/local/pikoultimateha/pikoultimateha.js?v=01` comme module JavaScript. Active le mode avancé dans ton profil si nécessaire.
6. Recharge la page et ajoute une carte manuelle sur ton tableau de bord.

```yaml
type: custom:piko-ultimate-ha
entity: sensor.pikoultimateha
animal: dino
```

Choix possibles pour animal · `dino`, `chat`, `capybara`. Vérifie l’identifiant du capteur créé si tu as renommé une entité. Si la scène est vide, vérifie que piko-stage.html est à côté du module. En cas de cache, essaie Ctrl + F5.

## Ta première interaction

Ouvre **Appareils et services → PikoUltimateHA → Configurer → Ajouter une réaction**. Choisis un modèle, les entités, leur état ou leur seuil et le message. Pour essayer sans déclencher un vrai détecteur, utilise une entrée booléenne de test et l’état `on`.

| Modèle | Source à choisir | Condition | Réglage conseillé |
|---|---|---|---|
| Retour à la maison | Personne ou téléphone | home | Une règle par personne, message « Bonjour Alex ! ». Il faut d’abord avoir vu la personne absente. |
| Aspirateur | Robot | cleaning | Maintenir pendant le nettoyage |
| Fuite | Un ou plusieurs détecteurs | on | Une seule source suffit, priorité 5, maintien |
| Consommation | Puissance en W | > 4000 | Délai de 30 s, message « Maison · {valeur} W » |
| Pollen | Indice local | > 3 selon ton échelle | Répéter toutes les 10 minutes |
| Jeu vidéo | Prise du PC en W | 180 à 350 | Vérifier les watts réels sur son PC |

La condition est commune à toutes les entités de la règle. Tu peux exiger toutes les sources ou une seule. Pour utiliser des seuils différents, ajoute plusieurs règles avec le même modèle. Les états bruts figurent dans les outils de développement. La durée et la répétition sont vérifiées toutes les 5 secondes et aux changements d’état. Un délai de répétition nul donne une seule réaction par activation. Le maintien conserve la bulle. La priorité la plus élevée passe devant, puis la plus récente.

Le journal affiche les 20 derniers déclenchements en mémoire. Un redémarrage ou une modification des options le vide et réévalue les règles. Les messages, valeurs et entités indisponibles figurent dans les attributs du capteur, que Home Assistant peut enregistrer. N’y mets aucune information confidentielle. Ces indications visuelles ne remplacent jamais les alarmes ni les notifications de sécurité.

## Météo

Le bandeau du haut affiche le temps actuel. Le décor anticipe la neige, la pluie ou une forte chaleur annoncée aujourd’hui. Aucun flocon lié au mois de décembre. Le seuil de 32 °C est personnalisable et ne constitue pas une alerte canicule officielle.

Le moteur demande les [prévisions Home Assistant](https://www.home-assistant.io/integrations/weather/) toutes les 15 minutes. Il retient les heures restantes du jour dans le fuseau de HA ou, à défaut, la prévision quotidienne. Sans prévision, seul le temps actuel est utilisé. Sans entité météo, le décor reste neutre.

## Périmètre et retrait

20 modèles de réaction combinent messages, pictogrammes et gestes 3D partagés. Pas encore de mini-jeu, de panneau latéral dédié ni d’accessoires 3D propres à chaque appareil. Le rendu reprend les animaux de PikoLife avec Three.js (voir THREE-LICENSE.txt). Test local du moteur avec `python test_engine.py` depuis la racine.

Pour retirer cette version, supprime sa carte, sa ressource et son intégration, puis uniquement ses dossiers pikoultimateha dans www et custom_components. Redémarre Home Assistant. Conserve les dossiers de PikoLife classique.

## Mise à jour manuelle

Sauvegarde Home Assistant. Conserve la même entrée d’intégration. Remplace les fichiers du composant et les deux fichiers web par ceux de la même version. Redémarre HA, modifie le suffixe de la ressource existante (par exemple `?v=02`) puis recharge le navigateur sans cache. Ne crée pas une deuxième ressource.

## Diagnostic

| Symptôme | Vérification |
|---|---|
| Intégration introuvable | Vérifie le chemin du fichier manifest.json, le redémarrage et les journaux HA. |
| Carte inconnue | Vérifie le chemin du module dans Ressources et recharge le tableau de bord. |
| Flocons sans personnage | Vérifie la présence de piko-stage.html, puis ouvre directement son chemin sous /local/pikoultimateha/ sur ton serveur. La démo autonome utilise un rendu intégré différent. |
| Aucun événement | Compare l’état brut de l’entité à la condition et vérifie la durée minimale. |
| Décor sans prévisions | Vérifie les prévisions disponibles pour le jour actuel dans ton fournisseur météo. |

[Accueil](../../README.md)
