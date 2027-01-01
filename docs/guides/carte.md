# Ajouter Puiko à ton tableau de bord personnel

[Guide 1.0 et commande SSH](../v09/FR.md#installation) · [Boutons et plein écran](../v09/BUTTONS.md) · [YAML](../v08/README.md)

[Accueil](../../README.md) · [Dépannage](mise-a-jour.md)

Si le panneau latéral te convient, tu peux sauter cette étape. Pour ajouter la même partie dans une vue existante, commence par ouvrir **Puiko · Réglages → Ma carte**. Le YAML affiché tient compte de l’identifiant réel de ton capteur.

1. Active le mode avancé dans ton profil si le menu Ressources est absent.
2. Ouvre **Paramètres → Tableaux de bord → ⋮ → Ressources**. Ajoute le module JavaScript ci-dessous une seule fois, ou modifie la ligne existante.

```text
/puiko-ultimat-assets/pikoultimateha.js?v=102
```

3. Recharge la page. Ouvre le tableau de bord où tu veux voir Puiko, puis l’icône du crayon. Dans la section voulue, clique sur **Ajouter une carte → Manuel**.
4. Colle le YAML de **Ma carte**. Voici un exemple si l’entité porte le nom par défaut.

```yaml
type: custom:puiko-ultimat-card
entity: sensor.puiko_ultimat
```

5. Enregistre la carte et termine l’édition. Si tu as renommé le capteur, corrige la ligne entity.

Tu peux retirer cette carte sans supprimer Puiko. Les soins effectués depuis cette carte et ceux du panneau latéral concernent le même animal.

## Carte panoramique

Ajoute `layout: landscape` et, si souhaité, `height: 360px`. Le dinosaure reste à gauche, avec les jauges, la garde-robe ou les cadeaux à droite. Retour manuel avec « Retour », ou automatique après 2 minutes d’inactivité. La taille de la carte reste identique.
