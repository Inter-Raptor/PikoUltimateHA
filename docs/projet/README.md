# Ce que fait PikoUltimateHA et ce qui reste à construire

Piko doit rester utile sur une tablette murale même quand personne ne joue. Il accompagne l’habitant. Aucun soin, réveil ou passage aux toilettes n’est demandé au joueur.

## Dans la version de test 0.1.0

- L’intégration Python suit les entités sélectionnées et produit un capteur commun aux cartes. Les règles fonctionnent côté serveur. Les animations sont jouées lorsque la carte est visible.
- L’interface de configuration utilise les formulaires d’intégration de HA. Une seule configuration par installation.
- La carte carrée présente un dinosaure, un chaton ou un capybara. Elle combine gestes, pictogrammes, messages, météo et journal.
- La [démo](../../demo/README.md) simule 24 scènes sans accès aux capteurs. Elle ne modifie rien dans Home Assistant.

## Pistes de développement, sans date de livraison

| Domaine | Comportement souhaité |
|---|---|
| Réglages | Panneau dédié dans la barre latérale, recherche par besoin et par animation, filtres, prévisualisation, test et sauvegarde des règles |
| Déclencheurs | Conditions différentes par source, groupes ET/OU, seuils de sortie distincts, plages horaires, variation aléatoire, répétitions séparées des effets |
| Personnalisation | Prénoms dynamiques, noms de pièce, unités, heure et durée dans les messages, plusieurs personnages indépendants |
| Maison | Bulletin du matin, rappels de collecte et de rendez-vous, historique persistant et expiration des informations anciennes |
| Apparence | Accessoires 3D manipulés, animations dédiées par espèce, formats portrait et paysage, quatre langues |
| Jeu facultatif | Modes assistant, hybride et classique. Soins autonomes, évolution annuelle, colis, compagnons et plante |
| Besoins | Capacités et pertes horaires réglables pour faim, soif, énergie, propreté et joie. Gains et pertes par réaction, avec plafond de jauge et fréquence propre |
| Commandes | Boutons physiques, ESP32 et automatisations Node-RED pour les interactions du jeu |
| Distribution | Validation sur une installation réelle, installation simplifiée puis étude de la distribution HACS |

Les deux dépôts PikoLife conservent leur propre cycle de mise à jour. PikoUltimateHA n’importe pas leurs sauvegardes.

## Comment contribuer

Pour proposer une réaction, précise le geste, le type d’entité, son état brut, la durée et le comportement de fin. Fournis des valeurs fictives et retire les noms, lieux et identifiants privés. Pour reproduire les tests du moteur, exécute `python test_engine.py` à la racine.

[Catalogue des idées](idees.md) · [Retour au projet](../../README.md)
