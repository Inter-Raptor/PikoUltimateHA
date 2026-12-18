# Air / CO₂

[Galerie](README.md) · [Fiche suivante](sneeze.md)

![Aperçu de la réaction CO₂](../../images/air.png)

Piko baisse la tête et ferme brièvement les yeux.

> CO₂ · 1 330 ppm

## Reproduire cet exemple

1. Dans les options de PikoUltimateHA, choisis **Ajouter une réaction → Air / CO₂**.
2. Sélectionne la source correspondante dans ton installation et règle la condition ci-dessous.
3. Personnalise la bulle puis valide. Dans la démo hors ligne, utilise le bouton **CO₂**.

| Paramètre | Exemple |
|---|---|
| Source | Sonde CO₂ en ppm |
| Condition | Supérieur au seuil choisi |
| Maintien proposé par défaut | Non |
| Priorité initiale | 2 sur 5 |
| Répétition initiale | Une fois par activation |

Utilise le message CO₂ · {valeur} ppm. Vérifie que le capteur mesure bien le CO₂ et non le CO.

Conserve tes alarmes et notifications indépendantes. Cette carte peut être fermée ou indisponible.

[Comprendre les délais, les priorités et les sources multiples](../guides/regles.md)
