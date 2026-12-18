# Contenu et vérification de la bêta 0.6.0

Le dossier [custom_components/pikoultimateha](../../custom_components/pikoultimateha/) contient l’intégration. Le moteur de règles est dans engine.py. Le capteur et la persistance sont dans sensor.py. Le dossier frontend contient les panneaux, la carte et la scène animée. Les anciens fichiers du dossier www sont conservés pour référence au prototype. Utilise les fichiers frontend livrés avec cette version.

Sur une copie du dépôt, lance `python test_engine.py` depuis la racine. Les 24 tests vérifient notamment les conditions, le sommeil, les gains progressifs, les priorités, la file de messages et les prévisions. Le moteur peut être testé sans installer Home Assistant.

Des essais ont été effectués sur une instance isolée de Home Assistant Core 2025.1.4 avec des entités simulées. La douche a été vérifiée avec deux lumières et rechargement de la configuration. Le matériel réel, les autres versions de Home Assistant et le flux Node-RED de chaque utilisateur restent à vérifier.

Puiko est une interface ludique. Les alertes ne remplacent aucun système de sécurité. Cette bêta n’intègre pas de mises à jour automatiques, de catalogue HACS ni les collections annuelles de PikoLife.
