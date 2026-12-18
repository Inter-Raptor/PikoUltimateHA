# Douche

[Galerie](README.md) · [Fiche suivante](toilet.md)

![Aperçu de la réaction Douche](../../images/wash.png)

Piko bouge le bras et du savon apparaît.

> Sous la douche

## Reproduire cet exemple

1. Dans les options de PikoUltimateHA, choisis **Ajouter une réaction → Douche**.
2. Sélectionne la source correspondante dans ton installation et règle la condition ci-dessous.
3. Personnalise la bulle puis valide. Dans la démo hors ligne, utilise le bouton **Douche**.

| Paramètre | Exemple |
|---|---|
| Source | Humidité de salle de bain |
| Condition | Supérieure à 75 % |
| Maintien proposé par défaut | Non |
| Priorité initiale | 2 sur 5 |
| Répétition initiale | Une fois par activation |

Vérifie le niveau habituel avant de fixer un seuil. Cette règle mesure une valeur absolue.

[Comprendre les délais, les priorités et les sources multiples](../guides/regles.md)
