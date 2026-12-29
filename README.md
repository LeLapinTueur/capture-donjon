# Capture Donjon

Roguelike façon *Binding of Isaac* avec des créatures originales à capturer, faire évoluer et équiper.
La Team Croquette a corrompu la grotte : 8 couches, 8 lieutenants, 8 clés, et la grande porte du Grand Croquetteur.

## Organisation des fichiers

| Fichier | Contenu |
|---|---|
| `index.html` | la page, le style, le bestiaire HTML, l'ordre de chargement des scripts |
| `data/sprites.js` | pixel art et animations des 151 créatures et des 6 exclusives de fusion (≈ 1 Mo, ne bouge presque jamais) |
| `jeu/regles.js` | constantes, types, créatures, statistiques, tables de base |
| `jeu/rendu-creatures.js` | dessin d'une créature (pixel art, animation, images importées) |
| `jeu/etat.js` | état global de la partie (`G`, `P`, messages, helpers) |
| `jeu/intro.js` | cinématique de nouvelle partie, cartes « Reprise » et « Nouvelle tentative » |
| `jeu/objets.js` | Baie Boum, passe-partout, coffres, hautes herbes, feux de camp |
| `jeu/salles-speciales.js` | salle cachée, rochers cadeaux, prison, autel + œuf, arène |
| `jeu/couches.js` | génération des couches, salles, déplacements, mise à jour du jeu, sauvegarde |
| `jeu/boss.js` | les 8 lieutenants, le Grand Croquetteur, clés, porte finale, écran de fin |
| `jeu/dessin.js` | dessin des salles, portes, tirs, HUD, carte, menus de jeu |
| `jeu/pouvoirs.js` | capacités actives, passifs, tirs modifiés, breloques, CT |
| `jeu/audio.js` | musique 8 bits, jingles, cris des créatures |
| `jeu/tactile.js` | téléphone, tablette, plein écran : manches, boutons, mise en page, textes |
| `jeu/musiques.js` | deuxième partie et passage calme de chaque musique |
| `jeu/menus.js` | menu d'accueil, emplacements, options |
| `jeu/fiche-pouvoirs.js` | onglet Pouvoirs de la fiche |
| `jeu/talents.js` | talents, objets de boss, salle au trésor, rareté des tirs |
| `jeu/pouvoirs-starters.js` | pouvoirs gagnés avec les starters, pouvoirs irisés des légendaires |
| `jeu/bigarou.js` | le caméléon jouable, qui change de type à chaque couche |
| `jeu/victoires.js` | succès de victoire, Carnet des types, starters chromatiques, partie de légende |
| `jeu/arrivees.js` | file d'attente des arrivées dans l'équipe (œuf, capture, prison) |
| `jeu/sauvegarde.js` | sauvegardes réunies (page, navigateur, compte Claude) |
| `jeu/defis.js` | défis des succès, progression, onglets, anciens déblocages |
| `data/reliques.js` | dessins des objets de boss |
| `jeu/fusion-tirs.js` | les six tirs de fusion |
| `jeu/fusion.js` | machine de fusion : règles, salle, fenêtre, recettes |
| `jeu/tirs-neufs.js` | six tirs : chargé, satellite, suspendu, rayon, semeur, en croix |
| `jeu/statistiques.js` | compteurs par sauvegarde, écrans Statistiques et Sauvegardes |
| `jeu/bestiaire.js` | bestiaire et éditeur de pixel art |
| `jeu/boucle.js` | boucle principale, clavier, souris, démarrage |

Les scripts sont chargés **dans cet ordre** (voir `index.html`) et partagent la même portée globale :
une fonction définie dans un fichier peut être appelée depuis un autre.
Seul le code exécuté *au chargement* doit se trouver après ce dont il a besoin (le démarrage est dans `boucle.js`, en dernier).

## Tester

```
python3 tests/run.py
```

Les tests ouvrent le jeu dans Chromium (Playwright), jouent des scénarios (combats de boss, couche finale,
salles spéciales, objets, menus, intro, sauvegarde et rechargement) et signalent toute erreur JavaScript.

## Publier

La page est publiée comme artefact Claude avec tous ces fichiers (`index.html`, `data/`, `jeu/`).
Les sauvegardes des joueurs (compte Claude + navigateur) ne dépendent pas du découpage.
