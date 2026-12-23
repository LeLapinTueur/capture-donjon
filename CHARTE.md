# Charte graphique — Capture Donjon

Ce carnet fixe les règles visuelles du jeu. Il sert à une chose : que chaque nouvel écran ait l'air de faire partie du même jeu. Avant de dessiner ou de modifier un écran, on vérifie qu'il respecte ces règles (voir la liste de contrôle à la fin).

**L'esprit du jeu en une phrase :** un donjon de nuit dessiné à la main en pixel art, chaleureux, festif et vivant, où la pierre, le bois et le bronze racontent un monde de fantasy.

---

## 1. Le pixel

| Élément | Règle |
|---|---|
| **Créatures** | On garde les sprites actuels tels quels (32×32 pixels de dessin + marge). Leur style ne change pas. |
| **Tout le reste** (décor, salles, portes, interface, personnages) | Grille de **3 px** : 1 pixel de dessin = un carré de 3×3 pixels d'écran. Une case de salle (48 px) fait donc 16 pixels de dessin. |

- Pas de formes lisses dans le décor et l'interface : pas de cercles parfaits, pas de dégradés continus, pas de coins arrondis vectoriels. Les dégradés se font **en paliers** (3 ou 4 tons) ou **en trame** (motif en damier, comme le ciel de l'accueil).
- Tolérés en lisse : les **lumières douces** (halo d'une torche, lueur d'une rune) et le **texte**.
- Contour des objets dessinés : 1 pixel de dessin sombre (`#1a1220`), comme les créatures.
- **Exception pour la lisibilité** : les petits éléments d'information du HUD restent en **dessin fin** : cartes d'équipe en haut à gauche, mini-carte et grande carte (Tab). Les icônes de la barre de ressources sont en pixel art, avec des Cupules en pixels de 2 px pour rester lisibles à petite taille. La lisibilité passe avant la règle du pixel.

**À harmoniser** : médaillons A et E du HUD (cercles lisses), pastilles des touches, barres de vie, bandeaux de titre arrondis, portes (dessinées sur une grille de 2 px), cadres des fiches.

## 2. Les polices

**Une seule police : Pixelify Sans**, partout (titres, boutons, textes, chiffres). Rubik ne sert que de secours si la police ne se charge pas.

| Usage | Taille | Graisse |
|---|---|---|
| Grand titre (écran) | 36 à 48 | 700 |
| Titre de panneau, nom de créature | 22 à 30 | 700 |
| Bouton | 18 à 23 | 600 |
| Texte courant | 14 à 16 | 400 |
| Petit texte, aide, légende | 11 à 13 | 400 |
| Chiffres (PV, dégâts, prix) | selon la place | 600 |

- Sur un fond chargé (décor, bois, pierre), le texte a toujours un **contour sombre** de 2 à 3 px.
- Les titres importants sont **dorés en dégradé** (fonction `goldTxt`).
- Jamais plus de deux tailles différentes dans un même bouton.

## 3. Les couleurs et leur sens

### Couleurs de fond (les matières)
| Rôle | Couleurs |
|---|---|
| Nuit, fonds d'écran | `#0a0617` → `#251340` |
| Pierre | `#2a2034`, `#3e3352`, arêtes `#5a4c70` |
| Bois | `#6e4a2a` → `#3e2814`, actif `#9a6a3c` |
| Bronze | `#ffe2a0` → `#c98a2b` → `#4a3414` |
| Fer | `#14121a`, `#5a5464`, reflet `#8a8494` |
| Texte clair / secondaire / sur bois | `#efe9f7` / `#b3a6c6` / `#ecd9b8` |

### Couleurs qui ont un sens (à ne jamais utiliser comme simple décoration)
| Couleur | Sens |
|---|---|
| Doré clair `#f2c14e` | **Ce que tu sélectionnes**, boutons actifs, pièces |
| Or ancien `#e08a2e` | **Légendaires** uniquement |
| Rose nacré `#ff7ad8` | **Fabuleux** uniquement |
| Arc-en-ciel | **Chromatiques** uniquement |
| Turquoise `#4fd8d0` | **Capture** (salle de capture, sanctuaire, Cupule) |
| Violet `#a050e0` | **Corruption**, Team Croquette, runes du donjon |
| Rouge `#ff5040` | **Danger** : dégâts, ennemi enragé, alerte |
| Vert `#7ad15a` | **Soin**, réussite |
| Couleurs des types | Réservées aux **types** (badges, tirs, halos de créature) |

## 4. Les matières : qui sert à quoi

| Matière | Usage | Exemples |
|---|---|---|
| **Bois** | Tout ce qui **se clique** | Boutons, panneaux suspendus, étals des marchands |
| **Pierre** | Tout ce qui **présente une information** | Fiches, cartes de sauvegarde, panneaux de pause, cartes d'objets |
| **Bronze** | Ce qui **titre ou mesure** | Plaques de titre, médaillons, cadres des barres, niveaux |
| **Fer** | Ce qui **tient ou ferme** | Chaînes, tringles, herse de l'arène, ferrures |

Règle simple : si le joueur peut appuyer dessus, c'est du bois.

## 5. Les effets

Le jeu est **festif partout** : étincelles, braises, torches, halos et petites animations sont les bienvenus, en menu comme en combat. Trois règles pour que la fête reste lisible :

1. **En combat, les tirs ennemis restent ce qu'il y a de plus visible.** Aucun effet décoratif ne passe devant eux ni ne leur ressemble (même taille, même couleur).
2. **Chaque effet a une raison** : montrer la vie (torches, lucioles), récompenser (capture, niveau, objet), prévenir (danger, alerte). Pas d'effet « pour remplir ».
3. **Les rythmes** :
   - apparition d'un panneau : 0,25 à 0,4 s ;
   - transition entre écrans : 1,2 s au plus ;
   - ce qui pulse le fait lentement (une pulsation par seconde ou moins) ;
   - un effet de récompense dure moins de 2 s.

## 6. Les textes à l'écran

- **En jeu, une seule ligne de message à la fois**, dans une bande en pierre en bas de la salle, qui s'efface après 2,5 s. Les messages suivants attendent leur tour. Les messages importants (boss, capture, créature rare) ont leur propre bandeau ou alerte.
- Les nombres de dégâts et les « ♪ » des cris flottent au-dessus des créatures et disparaissent en moins d'une seconde.
- Les aides de touches (« Entrée : valider ») sont toujours en bas de l'écran, au même endroit.

Fait (jeu/messages.js) : file d’attente, pastille « +N » pour les messages en attente, gemme colorée selon le sens du message.

## 7. Liste de contrôle pour un nouvel écran

- [ ] Les pixels du décor et de l'interface suivent la grille de 3 px ?
- [ ] Pas de cercle parfait, de dégradé lisse ou de coin arrondi vectoriel (hors lumières et texte) ?
- [ ] Une seule police, Pixelify Sans, avec contour sur fond chargé ?
- [ ] Ce qui se clique est en bois, ce qui informe en pierre, ce qui titre en bronze ?
- [ ] Chaque couleur « à sens » est utilisée pour son sens, et seulement pour lui ?
- [ ] Chaque effet a une raison, et rien ne gêne la lecture des tirs ennemis ?
- [ ] Les durées d'apparition et de transition respectent les rythmes ?

## 8. Plan d'harmonisation

| Étape | Contenu | État |
|---|---|---|
| 1 | Une seule police (Pixelify Sans) | ✅ fait |
| 2 | Or ancien pour les légendaires | ✅ fait |
| 3 | Messages : une ligne à la fois, en bas de la salle | ✅ fait |
| 4 | HUD en jeu sur la grille de 3 px (barre du haut, médaillons A/E, nom de couche, ressources) ; cartes d'équipe et cartes en dessin fin | ✅ fait |
| 4 bis | Objets en pixel art : cupules, pièces, Baie Boum, passe-partout, vitamines, cœurs, coffres (dessinés pixel par pixel) ; breloques, CT, bonbon, clés (réduits au pixel) | ✅ fait |
| 4 ter | Décor des salles : torches, eau, herbe, rochers | ✅ fait |
| 5 | Portes : de la grille de 2 px à la grille de 3 px | ✅ fait |
| 6 | Fiches, sac, marchands : cadres et barres au pixel | ✅ fait |
| 7 | Fenêtres de dialogue (confirmation, fin de partie, machine de fusion) | ✅ fait |
| 8 | Moments forts (escalier, descente, fin), particules par couche, compteur de clés, décor Team Croquette | ✅ fait |

- Écran de succès : cadre doré pixel, étiquette de titre en bronze, médaille or (anneau pixel 4 px) avec rayons et confettis festifs ; illustrations en pixel art (cartes de pixels, palette or/bronze/pierre) ; récompense dans un médaillon cerclé de doré.

- Carnet (bestiaire, encyclopédie, fiche d'une créature, panneaux HTML) : même charte que le jeu. Cadre pixel doré sur fond de pierre, police pixel, titres sur plaque de bronze avec jauge de progression, onglets et boutons en planches de bois (doré = sélection), champs en pierre creusée, cartes de pierre carrées dont le liseré prend la couleur de rareté (or ancien légendaire, rose nacré fabuleux), bordure arc-en-ciel avec halo changeant pour les chromatiques, médaillons dorés pour les icônes de l'encyclopédie.
