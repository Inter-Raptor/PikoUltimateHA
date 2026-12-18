# Fuite d’eau

[Galerie](README.md) · [Fiche suivante](fire.md)

![Aperçu de la réaction Fuite](../../images/leak.png)

Piko tremble et une goutte accompagne le message.

> Fuite sous l’évier !

## Reproduire cet exemple

1. Dans les options de PikoUltimateHA, choisis **Ajouter une réaction → Fuite d’eau**.
2. Sélectionne la source correspondante dans ton installation et règle la condition ci-dessous.
3. Personnalise la bulle puis valide. Dans la démo hors ligne, utilise le bouton **Fuite**.

| Paramètre | Exemple |
|---|---|
| Source | Détecteur de fuite |
| Condition | Égal à on |
| Maintien proposé par défaut | Oui |
| Priorité initiale | 5 sur 5 |
| Répétition initiale | Une fois par activation |

Choisis la priorité 5 et le maintien. Une règle par pièce permet de localiser la fuite.

Conserve tes alarmes et notifications indépendantes. Cette carte peut être fermée ou indisponible.

[Comprendre les délais, les priorités et les sources multiples](../guides/regles.md)
