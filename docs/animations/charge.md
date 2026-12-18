# Téléphone en charge

[Galerie](README.md) · [Fiche suivante](clock.md)

![Aperçu de la réaction Recharge](../../images/charge.png)

Piko hoche la tête près du symbole de batterie.

> Téléphone en charge

## Reproduire cet exemple

1. Dans les options de PikoUltimateHA, choisis **Ajouter une réaction → Téléphone en charge**.
2. Sélectionne la source correspondante dans ton installation et règle la condition ci-dessous.
3. Personnalise la bulle puis valide. Dans la démo hors ligne, utilise le bouton **Recharge**.

| Paramètre | Exemple |
|---|---|
| Source | Téléphone en charge |
| Condition | Égal à on |
| Maintien proposé par défaut | Non |
| Priorité initiale | 2 sur 5 |
| Répétition initiale | Une fois par activation |

Pour un capteur textuel, remplace on par son état exact. Un capteur de pourcentage seul ne signale pas le branchement.

[Comprendre les délais, les priorités et les sources multiples](../guides/regles.md)
