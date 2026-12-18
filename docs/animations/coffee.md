# Café

[Galerie](README.md) · [Fiche suivante](power.md)

![Aperçu de la réaction Café](../../images/coffee.png)

Piko lève le bras en direction de la tasse.

> Pause café

## Reproduire cet exemple

1. Dans les options de PikoUltimateHA, choisis **Ajouter une réaction → Café**.
2. Sélectionne la source correspondante dans ton installation et règle la condition ci-dessous.
3. Personnalise la bulle puis valide. Dans la démo hors ligne, utilise le bouton **Café**.

| Paramètre | Exemple |
|---|---|
| Source | Prise mesurant la puissance en W |
| Condition | Supérieur à 800 pendant 5 s |
| Maintien proposé par défaut | Non |
| Priorité initiale | 2 sur 5 |
| Répétition initiale | Une fois par activation |

Observe un cycle de chauffe. Des passages successifs sous le seuil peuvent déclencher plusieurs cafés.

[Comprendre les délais, les priorités et les sources multiples](../guides/regles.md)
