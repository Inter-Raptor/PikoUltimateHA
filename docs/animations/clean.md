# Aspirateur

[Galerie](README.md) · [Fiche suivante](leak.md)

![Aperçu de la réaction Aspirateur](../../images/clean.png)

Piko rebondit en rythme, un balai apparaît.

> Le robot nettoie le salon

## Reproduire cet exemple

1. Dans les options de PikoUltimateHA, choisis **Ajouter une réaction → Aspirateur**.
2. Sélectionne la source correspondante dans ton installation et règle la condition ci-dessous.
3. Personnalise la bulle puis valide. Dans la démo hors ligne, utilise le bouton **Aspirateur**.

| Paramètre | Exemple |
|---|---|
| Source | Robot aspirateur |
| Condition | Égal à cleaning |
| Maintien proposé par défaut | Oui |
| Priorité initiale | 2 sur 5 |
| Répétition initiale | Une fois par activation |

Garde la bulle pendant le nettoyage. Un robot en pause ou sur sa base ne remplit plus cette condition.

[Comprendre les délais, les priorités et les sources multiples](../guides/regles.md)
