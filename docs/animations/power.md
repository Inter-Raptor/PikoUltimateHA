# Consommation

[Galerie](README.md) · [Fiche suivante](charge.md)

![Aperçu de la réaction Énergie](../../images/power.png)

Piko attire le regard avec le bras et un éclair.

> Maison · 5 420 W

## Reproduire cet exemple

1. Dans les options de PikoUltimateHA, choisis **Ajouter une réaction → Consommation**.
2. Sélectionne la source correspondante dans ton installation et règle la condition ci-dessous.
3. Personnalise la bulle puis valide. Dans la démo hors ligne, utilise le bouton **Énergie**.

| Paramètre | Exemple |
|---|---|
| Source | Puissance totale en W |
| Condition | Supérieur à 4 000 pendant 30 s |
| Maintien proposé par défaut | Non |
| Priorité initiale | 2 sur 5 |
| Répétition initiale | Une fois par activation |

Saisis Maison · {valeur} W. Si ton compteur fournit des kW, utilise 4 et remplace aussi l’unité du message.

[Comprendre les délais, les priorités et les sources multiples](../guides/regles.md)
