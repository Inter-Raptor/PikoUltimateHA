# Mettre à jour, dépanner et désinstaller Puiko

[Guide 1.0 et commande SSH](../v09/FR.md#installation) · [Boutons et plein écran](../v09/BUTTONS.md) · [YAML](../v08/README.md)

[Accueil](../../README.md) · [Première installation](debuter.md)

## Mise à jour depuis la 0.2.0, 0.3.0, 0.4.0 ou 0.5.0

1. Sauvegarde Home Assistant. Conserve l’entrée d’intégration pour garder la partie et les règles. Télécharge [Puiko-Ultimat-1.0.0.zip](https://raw.githubusercontent.com/Inter-Raptor/PikoUltimateHA/main/downloads/Puiko-Ultimat-1.0.0.zip).
2. **Avec un gestionnaire de fichiers**, décompresse le ZIP et remplace uniquement `/config/custom_components/pikoultimateha/` avec son contenu complet. Passe directement à l’étape 4.
3. **Avec Terminal & SSH**, dépose le ZIP entier dans `/config/` et lance la ligne suivante. Elle archive le code actuel, extrait le composant puis vérifie la configuration. La copie du code ne contient pas les sauvegardes de la partie.

```sh
cd /config && test -f custom_components/pikoultimateha/manifest.json && tar -czf "puiko-avant-100-$(date +%Y%m%d-%H%M%S).tar.gz" custom_components/pikoultimateha && unzip -o Puiko-Ultimat-1.0.0.zip 'custom_components/pikoultimateha/*' && ha core check
```

4. Si le contrôle échoue, lis l’erreur et corrige-la avant de redémarrer. Après succès, redémarre Home Assistant, attends la reconnexion, puis recharge avec Ctrl + F5 sur PC. Sur mobile, ferme puis rouvre l’application.
5. Si tu utilises aussi la carte personnelle, édite **la ressource existante** pour obtenir `/puiko-ultimat-assets/pikoultimateha.js?v=100`. Évite de créer une seconde ligne. Le panneau intégré utilise déjà cette version.
6. Vérifie dans **Outils de développement → États** que l’attribut `puiko_version` du capteur indique `1.0.0`. Dans Réactions, ouvre une ancienne règle. Elle conserve son gain instantané. Choisis **Par minute d’activité** pour passer au nouveau fonctionnement et enregistre.

## Cas du prototype 0.1.x

Après sauvegarde, remplace son dossier pikoultimateha et redémarre. Conserve l’intégration. Retire l’ancienne ressource de ce prototype dans www et remplace l’ancienne carte par [la carte actuelle](carte.md). Contrôle les règles après conversion. La migration depuis chaque prototype n’a pas été vérifiée. Si tu utilises seulement PikoLife classique, suis la première installation sans toucher à ses fichiers.

## Dépannage

| Ce que tu vois | Première vérification |
|---|---|
| Commande coupée, caractères parasites ou erreur de syntaxe | Annule la saisie avec Ctrl + C. Colle une seule ligne complète, sans le symbole de l’invite. |
| ZIP introuvable | Vérifie le nom et le dossier avec `ls -l /config/*Ultimat*.zip`. |
| Rien après la commande de première installation | Le dossier existe peut-être déjà. Vérifie `ls /config/custom_components/pikoultimateha/`. |
| Intégration introuvable | Vérifie le chemin de manifest.json, le redémarrage puis les journaux de Home Assistant. |
| Jeu visible mais réglages absents | Vérifie le compte administrateur et les entrées masquées dans la barre latérale. |
| Ancienne interface après mise à jour | Compare puiko_version avec la ressource ?v=100, recharge sans cache, vérifie les doublons. |
| Erreur de carte juste après le redémarrage | Attends le retour complet du serveur puis actualise. Si elle reste, vérifie le module JavaScript et le YAML dans Ma carte. |
| Pas d’animal | Vérifie le contenu du sous-dossier frontend. Essaie le panneau intégré et un autre navigateur. |
| Aucune réaction | Vérifie l’état brut, l’unité, le délai, les groupes ET/OU, la suspension et l’ordre de la liste. |
| Animation présente mais jauge inchangée | Vérifie le plafond de 100, le gain choisi, le mode Test et l’arrondi. Le gain instantané nécessite une nouvelle activation. |
| Aucune prévision | Vérifie le fournisseur météo et ses prévisions du jour. |
| Message Node-RED absent | Essaie l’action dans Home Assistant, puis vérifie le serveur et le format du payload dans le flux. |

## Retirer Puiko

Pour cacher uniquement une tuile, supprime cette carte du tableau personnel. Pour désinstaller, sauvegarde Home Assistant, retire la carte et sa ressource facultative, puis supprime l’entrée Puiko Ultimat depuis Appareils et services. **Cette suppression efface la partie Puiko.** Retire uniquement le dossier `custom_components/pikoultimateha`, puis redémarre. Les fichiers de PikoLife classique restent indépendants.
