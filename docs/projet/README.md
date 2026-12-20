# Vérifier Puiko Ultimat 1.0.0

Le [composant](../../custom_components/pikoultimateha/) regroupe le moteur, le capteur, les panneaux et la scène animée. Les tests utilisent des entités fictives. Les essais de commandes ne pilotent aucun appareil.

Depuis la racine du dépôt, avec Python, PyYAML, Playwright et Chromium installés, lance séparément les vérifications suivantes.

```bash
python -m unittest discover
python check_install.py
python check_panel.py
sha256sum -c SHA256SUMS
```

Les 79 tests Python vérifient notamment les règles, les sauvegardes, la progression, les exemples et les actions. Le test du panneau contrôle 80 dispositions et simule les commandes des volets et de l’aspirateur. Utilise la variable CHROMIUM pour choisir un exécutable local. Le test d’installation simule le téléchargement et la commande ha dans un dossier temporaire. Il couvre la première installation, la mise à jour, une archive corrompue et les échecs de vérification avant et après copie.

Sur une vraie instance, vérifie aussi la version du capteur après redémarrage, la conservation de la partie, l’affichage du panneau et les autorisations du compte. Le comportement physique des appareils dépend de leur intégration et du réseau. Les alertes ludiques ne remplacent pas les dispositifs de sécurité.
