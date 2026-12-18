# Message libre

[Galerie](README.md) · [Fiche suivante](hello.md)

![Aperçu de la réaction Message libre](../../images/info.png)

Piko fait un geste du bras avec une bulle.

> Le garage est encore ouvert

## Reproduire cet exemple

1. Dans les options de PikoUltimateHA, choisis **Ajouter une réaction → Message libre**.
2. Sélectionne la source correspondante dans ton installation et règle la condition ci-dessous.
3. Personnalise la bulle puis valide. Dans la démo hors ligne, utilise le bouton **Message libre**.

| Paramètre | Exemple |
|---|---|
| Source | Ouverture du garage |
| Condition | Égal à open pendant 600 s |
| Maintien proposé par défaut | Non |
| Priorité initiale | 2 sur 5 |
| Répétition initiale | Une fois par activation |

Adapte le texte à ton installation. Une entité binaire utilise souvent on et off.

[Comprendre les délais, les priorités et les sources multiples](../guides/regles.md)
