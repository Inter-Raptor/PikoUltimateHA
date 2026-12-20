# Installer Puiko et réussir sa première réaction

[Guide 1.0 et commande SSH](../v09/FR.md#installation) · [Boutons et plein écran](../v09/BUTTONS.md) · [YAML](../v08/README.md)

[Accueil](../../README.md) · [Déjà installé ? Mise à jour](mise-a-jour.md)

## 1. Choisir le bon fichier

Télécharge **[Puiko-Ultimat-1.0.0.zip](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/main/downloads/Puiko-Ultimat-1.0.0.zip)**. Le bouton vert Code de GitHub télécharge tout le dépôt, avec une arborescence différente.

Prévois un compte administrateur et une sauvegarde récente de Home Assistant. Si tu as seulement PikoLife classique, suis la première installation. Si tu as déjà le dossier `custom_components/pikoultimateha`, lis [la mise à jour](mise-a-jour.md).

## 2. Installer les fichiers par une seule des deux méthodes

### Méthode A · Avec un gestionnaire de fichiers

1. Décompresse le ZIP sur ton ordinateur. Ouvre le dossier `custom_components` de l’archive.
2. Ouvre le dossier de configuration de Home Assistant avec le partage Samba ou un éditeur qui permet de copier des dossiers. C’est le dossier qui contient `configuration.yaml`. Tu n’as rien à modifier dans ce fichier.
3. Dans ce dossier, ouvre `custom_components` ou crée-le s’il manque.
4. Copie uniquement le dossier **pikoultimateha** complet dedans. Conserve les autres dossiers présents.
5. Contrôle le résultat. Tu dois retrouver cette structure, avec un seul niveau `custom_components`.

```text
/config/
├── configuration.yaml
└── custom_components/
    └── pikoultimateha/
        ├── manifest.json
        ├── __init__.py
        ├── config_flow.py
        ├── engine.py
        ├── sensor.py
        ├── services.yaml
        ├── strings.json
        ├── translations/
        └── frontend/
            ├── panel.js
            ├── piko-stage.html
            └── pikoultimateha.js
```

### Méthode B · Avec Terminal & SSH sur Home Assistant OS

1. Dépose le ZIP entier, sans le décompresser, à côté de `configuration.yaml`. Vérifie le nom, notamment l’absence de « (1) ».
2. Ouvre Terminal & SSH. Si tu ne l’as pas, tu peux utiliser la méthode A. Le terminal doit disposer de la commande `unzip`.
3. Copie cette ligne complète puis appuie sur Entrée.

```sh
cd /config && test ! -e custom_components/pikoultimateha && unzip -n Puiko-Ultimat-1.0.0.zip 'custom_components/pikoultimateha/*' && test -f custom_components/pikoultimateha/manifest.json && echo "Puiko copié"
```

Attends **Puiko copié**. Si rien ne s’affiche, le dossier existe peut-être déjà. En cas d’erreur, consulte [le dépannage](mise-a-jour.md) avant de poursuivre.

## 3. Faire apparaître Puiko dans la barre latérale

1. Redémarre Home Assistant depuis les paramètres. Cela interrompt brièvement les automatisations. Attends que l’interface revienne, puis actualise-la.
2. Va dans **Paramètres → Appareils et services → Ajouter une intégration**.
3. Recherche **Puiko Ultimat**, sélectionne-le et valide une seule fois.
4. Recharge la page si nécessaire. Ouvre **Puiko Ultimat** pour voir le jeu. Ouvre **Puiko · Réglages** avec ton compte administrateur pour le configurer.

Tu peux t’arrêter ici si tu veux seulement jouer. Les deux panneaux sont intégrés. La carte Lovelace est facultative.

## 4. Choisir ton animal

![Onglet Animal de Puiko](../../apercus/reglages.png)

Dans **Animal**, saisis un prénom, choisis Dinosaure, Chaton ou Capybara et garde les soins autonomes pour commencer. Laisse la météo vide si tu n’as pas d’entité météo. Descends jusqu’à **Enregistrer**.

Sur le jeu, appuie sur la pomme. L’animal mange et la barre Faim remonte, sauf si elle est déjà pleine. Le bouton Journal permet de lire les niveaux. Un clic sur la lune lance la sieste, un second réveille l’animal.

## 5. Tester une lumière déjà présente chez toi

Choisis une lumière dont tu peux changer l’état facilement. Pour que le test soit clair, commence avec la lumière éteinte.

1. Ouvre **Puiko · Réglages → Réactions → Ajouter une réaction**.
2. Donne-lui le nom **Douche test**. Sélectionne **Hygiène → Douche**.
3. Appuie sur **Tester l’animation**. Pendant 9 secondes, tu vois le rendu sans changer les points. Tu peux arrêter le test.
4. Dans la recherche, tape le nom de ta lumière puis clique sur le résultat. Vérifie que son identifiant apparaît dans la règle.
5. Sélectionne **État exact** et écris `on` en minuscules. Choisis **Par minute d’activité** et **2**. L’affichage continu est automatique.
6. Laisse le délai à zéro et enregistre. Vérifie que **Douche test** apparaît dans ta liste.
7. Allume la lumière. La douche doit démarrer. Éteins-la au bout d’une minute. La douche doit s’arrêter et la propreté doit avoir gagné deux points si elle était au-dessous de 99 %.

![Réglages du gain progressif](../../apercus/gain06.png)

Si le test échoue, vérifie l’état brut de l’entité dans **Outils de développement → États**. `on` et `off` sont les valeurs utilisées par une lumière classique, même si les textes affichés sont traduits. Vérifie aussi qu’aucune réaction plus haute dans la liste n’est active.

Pour essayer sans installer de capteur, crée une entrée de type **Interrupteur** dans **Paramètres → Appareils et services → Entrées**. Utilise son identifiant `input_boolean.…` à la place de la lumière. Tu peux ensuite suspendre ou supprimer la règle de test.

**Suite** · [Comprendre les cinq jauges](regles.md) · [Configurer quatre capteurs pour le café](../../exemples/README.md)

[Lire le manuel complet](manuel.md)
