# Générer du YAML pour Puiko Ultimat 1.0.1

**Une maison avec Puiko** · [26 réactions, 16 alertes, 5 boutons et tableau des entités](../../exemples/maison.md) · [YAML complet anonymisé](../../exemples/maison.yaml)

[Cinq boutons personnalisables, actions, conditions et plein écran](../v09/BUTTONS.md)

[Référence de la section advanced, événements, plages horaires et exemples de cycles](../v09/RULES.md)

Donne à l’assistant le [guide](README.md), le [catalogue](animations.json), ton export ou [l’exemple complet](maison.yaml), les identifiants utiles et la modification souhaitée. Supprime les noms privés, les messages sensibles et les identifiants inutiles avant partage.

## Texte à copier

> Modifie mon export Puiko Ultimat version YAML 1. Renvoie uniquement le YAML complet au même niveau que mon export. Préserve les identifiants, les réglages, les messages et l’ordre des éléments non concernés. Utilise uniquement les entités fournies et les identifiants du catalogue. Pour une nouvelle règle, omets id. En cas de doute sur une entité ou une commande, pose une question avant de produire le YAML. N’ajoute aucune action de commande sans demande explicite.

## Contrat d’import

- Le document complet possède une seule clé puiko contenant version (entier 1), animal, reactions, alerts et dashboard. Les quatre sections sont obligatoires en import complet. Un import de section attend sa valeur seule. Une liste vide s’écrit `[]`. Le format ne permet pas les ancres, les alias, les balises, les inclusions ou les clés en double. Utiliser true et false pour les booléens. Mettre les états, notamment "on", "off" et les nombres d’identifiants, entre guillemets.
- Sous **animal**, `show_shop` (true) et `show_journal` (false) contrôlent les boutons. `gifts_enabled` (true) active le calendrier des colis indépendamment de la croissance. false suspend le calendrier et conserve les colis.
- **animal** contient language (fr, en, es, de), gift_speed (1, 5 ou 10), unlock_all (booléen), growth (booléen), fixed_age (−1 pour figer le stade actuel ou 0 à 3650 jours quand growth est false), name (1 à 22 caractères), animal (dino, chat, capybara), weather (chaîne vide ou entité weather), heat (15 à 55 °C), auto et show (booléens), nap (1 à 720 minutes), message_seconds (1 à 3600 secondes), rates (pertes horaires de 0 à 100), gains (soins de 1 à 100). Les clés de rates et gains sont food, water, rest, wash et play. Conserver tous les champs, les absents reprennent leurs valeurs initiales.
- Au maximum 100 règles au total. Chaque règle accepte id (chaîne unique de 64 caractères max), label (60), enabled (booléen), animations (liste non vide), message (0 à 120 caractères pour une réaction), icon (16 caractères max), need, amount, gain_mode, mode, seconds, repeat, delay, priority et groups. Les substitutions incluent {valeur}, {unité}, {nom}, {animal}, {durée}, {heure}, {ancienne_valeur}, {personne} et {zone}. Ne pas traduire les noms de champs.
- **animations** peut mélanger les besoins avec `advanced.mixed: true`. Sinon, reste dans la même catégorie. Consulter les identifiants de [animations.json](animations.json) avec le même need. Laisser hello, fire et leak seuls. Réserver info aux alertes. Tirage aléatoire automatique si plusieurs identifiants. Le sommeil en réaction utilise sleep. Ne pas utiliser rest comme animation.
- **need** désigne food, water, wash, rest ou play. Pour Divers, choisir éventuellement une jauge ou une chaîne vide. Pour une alerte, conserver need vide et amount à 0. **amount** est un entier de −100 à 100. **gain_mode** accepte instant, minute et hour. Un gain progressif entraîne mode hold.
- **mode** accepte once, hold ou repeat. **seconds** de 1 à 3600, **repeat** en minutes de 1 à 1440 pour repeat, sinon 0. La durée ne dépasse pas la période. **delay** de 0 à 86400 secondes. **priority** de 1 à 5 indique le niveau de signalement. L’ordre dans chaque liste décide de la priorité entre les règles de cette liste.
- **groups** est une liste OU de listes ET. Chaque condition contient entity, op (eq, ne, gt, ge, lt, le, range, outside, in, contains, available, unavailable), target et éventuellement upper (borne haute incluse pour range). Maximum 30 identifiants distincts par règle. Une condition lit l’état principal. Pas de modèle Jinja.
- **dashboard** et les actions sont décrits au chapitre 7 du guide. Les positions correspondent à l’ordre des éléments. Les actions de commande utilisent les droits de la personne qui clique. Aucun jeton ni secret dans le fichier.

## Vérification

Relis le résumé de l’éditeur avant confirmation. Pour un essai local du moteur après installation de PyYAML, lance `python test_engine.py` puis `python test_yaml.py` depuis la racine du dépôt. Les tests ne commandent aucun appareil.
