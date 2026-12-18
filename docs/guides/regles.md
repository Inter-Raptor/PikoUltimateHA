# Régler le rythme de vie et les réactions

[Accueil](../../README.md) · [Premiers pas](debuter.md) · [Exemples](../../exemples/README.md)

## Animal

Les barres vont de 0 à 100. Une barre pleine indique que le besoin est satisfait. Sur la carte, Faim correspond donc à un ventre plein quand elle atteint 100.

| Jauge | Bouton | Perte de départ par heure | Gain manuel de départ |
|---|---|---:|---:|
| Faim | Pomme | 4 | 30 |
| Soif | Eau | 5 | 30 |
| Repos | Lune | 4 à l’état éveillé | 40 par sieste complète |
| Propreté | Savon | 2 | 40 |
| Joie | Cœur | 3 | 25 |

Les réglages **Perte / h** et **Gain / soin** concernent le rythme naturel et les boutons. Un gain déjà enregistré dans une réaction se règle dans cette réaction. Une perte de 0 arrête la baisse naturelle de la jauge. La durée initiale de la sieste est de 60 minutes. Un réveil après 30 minutes donne la moitié du gain prévu.

Les soins autonomes remontent une jauge sous 35 à 65. Laisse-les actifs pour un animal qui se débrouille seul. Tu peux masquer les cinq boutons et consulter les niveaux dans le journal. Ce dernier garde les 20 derniers déclenchements. Changer d’animal conserve les niveaux.

## Réactions

![Aperçu de la tasse pendant un test](../../apercus/preview04.png)

1. **Nom** — Donne un nom distinct à chaque règle, par exemple « Café du matin ». Plusieurs règles peuvent utiliser la même animation.
2. **Catégorie** — Faim, Soif, Hygiène, Repos et Joie ciblent leur jauge. Divers permet de choisir une jauge ou de ne changer aucun point.
3. **Sources** — Recherche les entités par nom ou identifiant et sélectionne chaque résultat. La valeur actuelle apparaît dans le formulaire. Le jeu lit l’état principal de l’entité. Si la donnée est dans un attribut, expose-la d’abord dans un capteur dédié.
4. **Condition** — Choisis un état exact, un seuil strictement supérieur ou inférieur, ou un intervalle inclusif. Pour les seuils, saisis uniquement le nombre. Un capteur en kW et un capteur en W demandent des seuils différents.
5. **Message** — Insère `{valeur}` et `{unité}` avec les boutons. La première source du premier groupe valide fournit la valeur.
6. **Gain** — Sélectionne une fois, par minute ou par heure. Par exemple, 2 points par minute pendant 90 secondes donnent 3 points. La baisse naturelle de la jauge concernée est suspendue pendant le gain progressif. Les autres besoins poursuivent leur évolution.
7. **Affichage** — En continu suit la condition. Une fois affiche la réaction pendant la durée choisie au déclenchement. À intervalles réguliers propose une période en minutes et une durée en secondes. La sortie de condition interrompt l’affichage. Les rappels ne redonnent pas le gain instantané. Le mode progressif impose l’affichage continu.
8. **Délai et signalement** — Le délai exige que la règle reste vraie pendant un certain nombre de secondes. Un délai de 30 secondes évite qu’un pic de puissance de deux secondes lance une partie. Le signalement critique est réservé aux informations importantes.
9. **Enregistrer** — Une condition déjà vraie peut déclencher la règle dès sa création. Le bouton Tester reste local et n’accorde aucun point.

## Ordre et conflits

![Liste ordonnée de réactions](../../apercus/order05.png)

Chaque liste est indépendante. La première règle qui doit s’afficher dans Réactions gagne pour l’animation. La première dans Alertes gagne pour l’information. Les flèches enregistrent aussitôt le nouvel ordre. Le niveau de signalement ne modifie pas l’ordre interne de la liste. Une alerte peut se superposer à une animation.

Une règle instantanée masquée par une autre au moment du déclenchement ne rapporte pas de points rétroactifs. Une règle progressive ne gagne des points que lorsqu’elle est prioritaire parmi les réactions. Pour éviter qu’une lumière allumée toute la journée bloque le reste, place cette réaction plus bas ou choisis un affichage court avec un gain instantané.

**Suspendre** garde la configuration. **Dupliquer** crée une copie à renommer et enregistrer. **Supprimer** demande une confirmation. Si deux administrateurs modifient les réglages en même temps, actualise la page en cas de conflit.

Les capteurs indisponibles ne comptent pas comme des conditions vraies. Un événement entièrement survenu pendant un arrêt de Home Assistant ne peut pas être reconstitué.
