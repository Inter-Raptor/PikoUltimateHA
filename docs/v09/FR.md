# Puiko Ultimat 0.9.1 · Guide d’essai

[Télécharger le ZIP](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.1/downloads/Puiko-Ultimat-0.9.1-test.zip)

## Passer à la nouvelle version

1. Fais une sauvegarde complète de Home Assistant et télécharge-la sur ton PC. Exporte aussi tes réglages YAML. Cette version remplace Puiko Ultimat, indépendamment de PikoLife.
2. Dépose le ZIP à côté de configuration.yaml. Dans Terminal & SSH, exécute la commande suivante.

```sh
cd /config && unzip -o Puiko-Ultimat-0.9.1-test.zip 'custom_components/pikoultimateha/*' && ha core check
```

Tu peux aussi décompresser sur ton PC puis copier le dossier pikoultimateha dans /config/custom_components en remplaçant les anciens fichiers du composant.

3. Si la vérification réussit, redémarre Home Assistant. Garde l’intégration existante. Pour une première installation, ouvre Paramètres → Appareils et services → Ajouter une intégration → Puiko Ultimat.
4. Si tu as ta propre carte, modifie la ressource JavaScript existante dans Paramètres → Tableaux de bord → ⋮ → Ressources en mode avancé. Utilise une seule entrée.

```text
/puiko-ultimat-assets/pikoultimateha.js?v=091
```

5. Actualise avec Ctrl + F5 ou ferme complètement l’appli mobile. Pour ajouter une carte, copie le YAML de **Ma carte** dans une carte manuelle. Vérifie que le menu ☰ apparaît à côté du journal. En cas de problème, restaure la sauvegarde complète.

## Tout débloquer ou découvrir au fil des jours

Dans **Puiko · Réglages → Animal → Collection**, choisis **Tout débloquer**, puis **Enregistrer**. Sur la carte, ouvre ☰. Les 160 éléments sont accessibles sur tous les écrans de la maison. Les flèches permettent de défiler par pages de 16.

En choisissant **Déblocage progressif**, tu retrouves ta tenue précédente et tes cadeaux. Les colis s’accumulent pendant les essais et restent masqués en mode libre. La première fois, la tenue libre reprend tes accessoires actuels. Ensuite chaque mode garde ses choix. Le niveau, la croissance et les plantes restent communs.

Le catalogue regroupe 80 accessoires, 20 compagnons, 8 tenues, 20 plantes, 12 lieux et 20 jouets. La plante sélectionnée pousse pendant 30 jours cumulés. Les lieux modifient les couleurs du paysage. La réaction Jouer anime le symbole du jouet choisi. Les mini-jeux de PikoLife restent dans la version classique.

## Premier essai

Ouvre le cadeau de bienvenue et choisis **Équiper** pour essayer la marinière ou **Ranger** pour la retrouver plus tard. Les autres colis attendent leur tour. Le menu ☰ donne accès à neuf catégories. La première case enlève ce que porte Puiko dans la catégorie. Les objets futurs restent cachés.

Dans **Puiko · Réglages → Animal**, choisis une langue puis enregistre. Les menus, les réactions, les alertes, les cases et l’éditeur YAML existent en français, anglais, espagnol et allemand. Certaines fonctions avancées et notifications restent en français. Tes textes personnalisés sont conservés.

Pour essayer l’apparence finale, décoche **Grandir sur 10 ans**, saisis 3650 et enregistre. Mets 0 pour un bébé ou −1 pour figer l’âge réel. Recoche la croissance pour reprendre à l’âge sauvegardé. Le changement d’apparence ne débloque aucun cadeau.

La croissance démarre au premier lancement de cette version. Les 53 stades se succèdent tous les 70 jours. Le dernier commence au jour 3640. À 3650 jours, l’âge reste fixe et Puiko continue sa vie. Deux besoins distincts soignés par jour UTC rapportent chacun 5 XP. Tous les 10 XP, le niveau visible dans les réglages augmente.

Six objets sont disponibles au départ. Les 154 cadeaux arrivent jusqu’au jour 365 en rythme classique. Sur 10 ans, un cadeau du jour 10 arrive au jour 100 si ce rythme est choisi dès le début. Une modification change uniquement la vitesse à venir. L’âge fixe laisse les cadeaux actifs.

## YAML

Dans l’export, modifie ces cinq clés sous puiko → animal en conservant les autres champs. Cet extrait seul ne remplace pas ta configuration. La sauvegarde Home Assistant conserve aussi les colis, les vêtements portés, l’âge et les XP.

```yaml
puiko:
  animal:
    language: fr   # fr, en, es, de
    unlock_all: true  # false pour les cadeaux progressifs
    growth: true
    fixed_age: -1  # -1 ou 0 à 3650 si growth vaut false
    gift_speed: 1  # 1 ou 10
```

[Réactions, alertes et cases interactives](../v08/README.md) · Utilise ce guide précédent pour les fonctions communes. Pour installer, garde le ZIP et la ressource 091 de cette page.
