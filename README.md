# Sillage

Application web installable (PWA) de bien-être, utilisable sur téléphone et ordinateur, y compris hors connexion.

- **Petit point** : l’intensité de ses émotions sur une jauge colorée de 1 (calme, vert) à 10 (le plus fort, rouge), en quelques secondes, avec si on veut une émotion et la situation, puis la possibilité d’aller plus loin. Rappels aux heures et jours choisis (notification quand l’appli est ouverte, ou rappels ajoutés à l’agenda du téléphone par un fichier .ics), courbe d’intensité.
- **Mes émotions** : un module pour apprendre à sentir, nommer, accepter et exprimer ses émotions, « Faire le point » en 5 petites étapes, et un **lexique des émotions** (8 familles, plus de 100 mots classés du plus léger au plus fort, chacun avec sa définition ; à quoi sert chaque émotion, ce qu’elle fait dans le corps, ce qui peut aider ; recherche sans accents).
- **Démêler une pensée** : une grille de restructuration cognitive en 7 colonnes, avec un mode guidé et un mode direct.
- **Se détendre** : cohérence cardiaque (5 ou 10 minutes, son généré dans le navigateur, photos de nature en fond), relaxation guidée par une vraie voix (vidéos choisies par l’utilisateur, ouvertes dans YouTube), idées d’activités apaisantes.
- **Journal** et **suivi quotidien** de l’intensité des situations difficiles, avec courbes d’évolution.
- **Guide** : à quoi sert chaque module, en deux phrases (aussi derrière le bouton « ? » de chaque écran). **Dictée vocale** dans les zones de texte (reconnaissance vocale du navigateur).

Toutes les données restent sur l’appareil (stockage local du navigateur) : rien n’est envoyé, sauf la voix pendant une dictée, transcrite par le service de reconnaissance vocale du navigateur (Google dans Chrome). Sauvegarde et transfert par export/import d’un fichier.

**Limites** : ce n’est ni un diagnostic ni une thérapie, et l’appli n’est pas faite pour l’urgence. En France : 3114 (prévention du suicide), 15, 112.

## Installer sur Android

Ouvrir l’adresse de l’appli dans Chrome, puis menu ⋮ → « Installer l’application ».

## Publier une nouvelle version

Changer `VERSION` dans `sw.js` et `APP_VERSION` dans `index.html` (même valeur, par exemple `2026-12-06a`), puis pousser sur `main`. Le bouton Réglages → « Rechercher une mise à jour » compare ces deux valeurs.

## Crédits

Les exercices s’inspirent des thérapies cognitives et comportementales. Les textes et le lexique des émotions sont écrits pour l’appli.

Photos (dossier `images/`), issues de Wikimedia Commons, redimensionnées et compressées :

1. [Lac Kinney et mont Whitehorn](https://commons.wikimedia.org/wiki/File:Lake_Kinney_mit_Mount_Whitehorn.jpg) : Florian Fuchs, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
2. [Soleil dans la brume, Bryant Range](https://commons.wikimedia.org/wiki/File:Sun_getting_through_fog_in_the_New_Zealand_bush,_Bryant_Range.jpg) : Michal Klajban, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
3. [Prairie des Smoky Mountains](https://commons.wikimedia.org/wiki/File:Meadow_in_the_Smoky_Mountains_(41923p).jpg) : Rhododendrites, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
4. [Ruisseau dans la brume, Vang Vieng](https://commons.wikimedia.org/wiki/File:Front_view_of_a_stream_with_a_tree_as_vanishing_point,_mountains_and_mist_in_the_countryside_of_Vang_Vieng.jpg) : Basile Morin, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
5. [Matin à Guaratiba](https://commons.wikimedia.org/wiki/File:Guaratiba_morning.jpg) : Jonathan Wilkins, retouche Poco a poco, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)

Les versions redimensionnées de ces photos restent sous leurs licences respectives.
