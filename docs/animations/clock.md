# Réveil

[Galerie](README.md) · [Fiche suivante](music.md)

![Aperçu de la réaction Réveil](../../images/clock.png)

Piko sursaute en voyant le réveil.

> Debout, il est 7 h !

## Reproduire cet exemple

1. Dans les options de PikoUltimateHA, choisis **Ajouter une réaction → Réveil**.
2. Sélectionne la source correspondante dans ton installation et règle la condition ci-dessous.
3. Personnalise la bulle puis valide. Dans la démo hors ligne, utilise le bouton **Réveil**.

| Paramètre | Exemple |
|---|---|
| Source | Entrée booléenne pilotée par une automatisation |
| Condition | Égal à on |
| Maintien proposé par défaut | Non |
| Priorité initiale | 2 sur 5 |
| Répétition initiale | Une fois par activation |

Une date de prochaine alarme ne déclenche pas directement la réaction. Fais basculer une entrée à l’heure prévue.

[Comprendre les délais, les priorités et les sources multiples](../guides/regles.md)
