# Cycle terminé

[Galerie](README.md) · [Fiche suivante](info.md)

![Aperçu de la réaction Cycle terminé](../../images/done.png)

Piko salue devant une coche verte.

> La lessive est terminée

## Reproduire cet exemple

1. Dans les options de PikoUltimateHA, choisis **Ajouter une réaction → Cycle terminé**.
2. Sélectionne la source correspondante dans ton installation et règle la condition ci-dessous.
3. Personnalise la bulle puis valide. Dans la démo hors ligne, utilise le bouton **Cycle terminé**.

| Paramètre | Exemple |
|---|---|
| Source | Machine à laver |
| Condition | Égal à finished si disponible |
| Maintien proposé par défaut | Non |
| Priorité initiale | 2 sur 5 |
| Répétition initiale | Une fois par activation |

Pour une prise qui mesure seulement la puissance, utilise un assistant HA indiquant la fin d’un cycle réel.

[Comprendre les délais, les priorités et les sources multiples](../guides/regles.md)
