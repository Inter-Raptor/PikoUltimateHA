# Puiko Ultimat 0.9.2 · Guide d’essai

[Télécharger le ZIP](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/test-0.9.2/downloads/Puiko-Ultimat-0.9.2-test.zip)

## Passer à la nouvelle version

1. Fais une sauvegarde complète de Home Assistant et télécharge-la sur ton PC. Exporte aussi tes réglages YAML. Cette version remplace Puiko Ultimat, indépendamment de PikoLife.
2. Dépose le ZIP à côté de configuration.yaml. Dans Terminal & SSH, exécute la commande suivante.

```sh
cd /config && unzip -o Puiko-Ultimat-0.9.2-test.zip 'custom_components/pikoultimateha/*' && ha core check
```

Tu peux aussi décompresser sur ton PC puis copier le dossier pikoultimateha dans /config/custom_components en remplaçant les anciens fichiers du composant.

3. Si la vérification réussit, redémarre Home Assistant. Garde l’intégration existante. Pour une première installation, ouvre Paramètres → Appareils et services → Ajouter une intégration → Puiko Ultimat.
4. Si tu as ta propre carte, modifie la ressource JavaScript existante dans Paramètres → Tableaux de bord → ⋮ → Ressources en mode avancé. Utilise une seule entrée.

```text
/puiko-ultimat-assets/pikoultimateha.js?v=092
```

5. Actualise avec Ctrl + F5 ou ferme complètement l’appli mobile. Pour ajouter une carte, copie le YAML de **Ma carte** dans une carte manuelle. Vérifie que le menu ☰ apparaît à côté du journal. En cas de problème, restaure la sauvegarde complète.

## Choisir le rythme

Dans **Puiko · Réglages → Animal → Rythme de progression**, sélectionne un mode puis **Enregistrer**. Sur une installation neuve, le réglage initial est ×5. Une mise à jour conserve le rythme des cadeaux déjà enregistré. Si tu étais en ×1 ou ×10, choisis ×5 pour passer au nouveau rythme normal.

| Mode | Évolution | Dernier cadeau |
|---|---|---|
| ×5 · Normal | Tous les 35 jours | 1 825 jours |
| ×1 · Rapide | Tous les 7 jours | 365 jours |
| ×10 · Long | Tous les 70 jours | 3 650 jours |
| Libre | Rythme précédent | Tout disponible immédiatement |

Les durées supposent un rythme constant depuis le début. Un cadeau du jour 10 arrive au jour 50 en ×5. Changer de rythme conserve les progrès acquis. L’âge en jours écoulés et le stade de croissance sont distincts. Les 53 stades se terminent sans départ de Puiko. L’âge affiché plafonne à 3650 jours.

En mode Libre, le temps continue et les cadeaux attendent ton retour au mode progressif. Les deux modes gardent chacun leur tenue. Pour figer le stade actuel, décoche **Activer la croissance**, saisis −1 et enregistre. Tu peux aussi essayer un âge précis, par exemple 0 pour un bébé ou 3650 pour le dernier stade. Recoche la croissance pour reprendre le stade sauvegardé.

## Les 308 cadeaux

Six éléments sont accessibles dès le départ. Les 308 cadeaux arrivent à 284 dates distinctes. En mode normal, les livraisons sont espacées de 5 ou 10 jours. Les nouveaux cadeaux dont la date est passée rejoignent ta file de colis après la mise à jour.

| Collection | Total | Ajouts de cette version |
|---|---:|---|
| Tête | 50 | 10 nouveaux modèles et 20 variantes |
| Yeux, dos et cou | 120 | 20 variantes par catégorie |
| Compagnons | 40 | 20 variantes étoilées |
| Tenues | 20 | 12 nouveaux motifs |
| Lieux | 24 | 12 palettes de paysage |
| Plantes | 20 | Croissance en 30 jours de sélection cumulés |
| Jouets | 40 | 20 symboles animés pendant la réaction Jouer |

Les mini-jeux restent dans PikoLife classique. Deux besoins distincts soignés par jour UTC rapportent chacun 5 XP. Tous les 10 XP, le niveau visible dans les réglages augmente.

## Premier essai

Ouvre le cadeau de bienvenue et choisis **Équiper** pour essayer la marinière ou **Ranger** pour la retrouver plus tard. Les autres colis attendent leur tour. Le menu ☰ donne accès à neuf catégories. La première case enlève ce que porte Puiko dans la catégorie. Les objets futurs restent cachés.

Dans **Puiko · Réglages → Animal**, choisis une langue puis enregistre. Les menus, les réactions, les alertes, les cases et l’éditeur YAML existent en français, anglais, espagnol et allemand. Certaines fonctions avancées et notifications restent en français. Tes textes personnalisés sont conservés.

## YAML

Dans l’export, modifie ces cinq clés sous puiko → animal en conservant les autres champs. Cet extrait seul ne remplace pas ta configuration. La sauvegarde Home Assistant conserve aussi les colis, les vêtements portés, l’âge et les XP.

```yaml
puiko:
  animal:
    language: fr   # fr, en, es, de
    unlock_all: false  # true pour le mode Libre
    growth: true
    fixed_age: -1  # -1 ou 0 à 3650 si growth vaut false
    gift_speed: 5  # 1, 5 ou 10
```

[Réactions, alertes et cases interactives](../v08/README.md) · Utilise ce guide précédent pour les fonctions communes. Pour installer, garde le ZIP et la ressource 092 de cette page.
