# Chaleur

[Galerie](README.md) · [Fiche suivante](cold.md)

![Aperçu de la réaction Trop chaud](../../images/heat.png)

Piko hoche la tête et remue le bras devant un thermomètre.

> Il fait chaud au salon

## Reproduire cet exemple

1. Dans les options de PikoUltimateHA, choisis **Ajouter une réaction → Chaleur**.
2. Sélectionne la source correspondante dans ton installation et règle la condition ci-dessous.
3. Personnalise la bulle puis valide. Dans la démo hors ligne, utilise le bouton **Trop chaud**.

| Paramètre | Exemple |
|---|---|
| Source | Thermomètre du séjour |
| Condition | Supérieur à 26 °C |
| Maintien proposé par défaut | Non |
| Priorité initiale | 2 sur 5 |
| Répétition initiale | Une fois par activation |

Utilise une sonde intérieure pour distinguer cette réaction de la chaleur annoncée dehors.

[Comprendre les délais, les priorités et les sources multiples](../guides/regles.md)
