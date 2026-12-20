# Sept idées à reproduire chez toi

**Une maison avec Puiko** · [26 réactions, 16 alertes, 5 boutons et tableau des entités](maison.md) · [YAML complet anonymisé](maison.yaml)

[Accueil](../README.md) · [Créer une règle](../docs/guides/regles.md)

Toutes les sources sont facultatives. Remplace les exemples par tes propres entités. Observe les valeurs dans **Outils de développement → États** avant de choisir un seuil.

## 1. Café avec la machine ou la bouilloire

Ouvre **Réactions → Ajouter une réaction → Soif → Café**. Nomme la règle « Café du matin ». Ajoute les entités l’une après l’autre.

| Lien | Capteur | Réglage |
|---|---|---|
| Début | Puissance de la cafetière en W | Supérieur à 20 |
| ET | Lumière de cuisine | État exact `on` |
| OU | Puissance de la bouilloire en W | Supérieur à 400 |
| ET | Contact du placard à café | État exact `on` si ouvert |

**ET** complète le groupe courant. **OU** en commence un autre. La prise et le placard seuls ne suffisent donc pas. Choisis +15 en une fois. La règle attribue les points une seule fois tant qu’au moins un groupe reste vrai. Si tu veux gagner des points séparément pour chaque appareil, crée deux règles avec Dupliquer. Le seuil 400 W exclut 400 pile. Pour inclure cette valeur, utilise une plage commençant à 400.

## 2. Douche avec plusieurs lumières

**Hygiène → Douche**. Lumière du miroir `on` OU plafonnier `on`. Sélectionne +2 par minute. La douche dure jusqu’à la dernière extinction. Deux lumières ensemble ne doublent pas les points. Pour éviter les passages rapides, ajoute un délai de 30 secondes. Le gain démarre après ce délai.

## 3. Dormir pendant la charge du téléphone

**Repos → Dormir**. Choisis le capteur qui reste actif tant que le câble est branché. Pour un capteur binaire, utilise `on`. Si le capteur passe de `charging` à `full` une fois la batterie pleine, il cessera de valider la condition `charging`. Préfère une entité de branchement si tu veux couvrir toute la nuit.

Choisis +12 par heure. Puiko continue à dormir à 100 % et quitte cette réaction dès la fin de la condition. La sieste manuelle conserve son propre minuteur. Pour éviter la sieste en voiture, ajoute ET avec l’état `home` d’une personne.

## 4. Repas dans la cuisine

**Faim → Repas**. Présence en cuisine `on` ET lumière `on` pendant 60 secondes. Gain unique de 15. Si tu as seulement un capteur de puissance du four, utilise son seuil de cuisson habituel avec un délai adapté. Aucun contact de frigo obligatoire.

## 5. Le PC passe en jeu

**Joie → Jouer**. Pour un PC mesuré à 100 W au repos et 200 W en jeu, essaie un seuil de 180 W maintenu 60 secondes. Essaie +8 par heure. Une autre tâche gourmande peut déclencher la même réaction. Une entité de jeu dédiée sera plus précise si elle existe.

## 6. Musique et aspirateur

**Joie → Musique** avec le lecteur dans l’état `playing`. **Divers → Aspirateur** avec le robot dans l’état `cleaning`. Choisis le mode continu. Vérifie que tes intégrations remontent bien ces états. Place l’aspirateur au-dessus de la musique si tu préfères le voir en priorité.

## 7. Un mot de bienvenue

**Divers → Arrivée** avec une entité `person` et l’état `home`. Personnalise « Bonjour Alex ! ». Puiko attend une première absence avant de saluer le retour. Duplique la règle pour chaque habitant en changeant le prénom et la source.

Pour la température du PC et les messages envoyés depuis Node-RED, voir [Alertes et messages](../docs/guides/messages.md).
