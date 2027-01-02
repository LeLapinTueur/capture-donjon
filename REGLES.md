# Règles de design décidées

Le carnet des décisions prises en cours de route, pour ne pas les perdre.

## Créatures
- Toutes les créatures sont **originales** (inspirées du genre, jamais copiées).
- Évolution à un niveau fixé, déclenchée **à la fin d'une salle**, annulable avec Échap (reproposée au niveau suivant).
- **Chaque évolution se sent** : par rapport au stade d'avant, au moins **+20 % de Force** (et de dégâts par seconde si la cadence change avec le type) et **+2 PV de base** (+3 PV réels, l'évolution donnant déjà 1 PV en plus). Une espèce qui gagne déjà davantage garde ses stats. Les points déjà dépensés sont conservés. L'écran d'évolution affiche les gains.
- **Sans évolution** (légendaires et fabuleux compris) : 1 point de stats **en plus** tous les 3 niveaux (niveaux 3, 6, 9…), déjà compté pour une créature capturée à un niveau plus haut.
- **Une créature qui rejoint l'équipe** (capture, prison, œuf, échange) arrive avec tous ses points **déjà répartis au hasard** entre Vitesse, Force, Cadence et Portée (tirés une fois, gardés dans la sauvegarde, affichés à l'arrivée et sur l'écran « qui relâcher »). Les points gagnés ensuite se placent à la main. Le starter et les créatures de fusion placent tous leurs points.
- Sprites ×1,5 en combat. Zone de touche du joueur **fixe (16 px)** quel que soit le stade, montrée en combat.
- Vol : survole eau, trous et rochers. Les doubles types cumulent les avantages des deux types.

## Combat et pouvoirs
- Les tirs modifiés sont communs à tous les types et cumulables ; les effets à l'impact ne touchent **qu'un projectile par salve**.
- Les tirs **ajoutés** par une amélioration prennent le **type de l'amélioration**.
- N'importe quelle créature peut apprendre n'importe quelle CT, mais hors type : −25 % de puissance, +40 % de recharge (la breloque Joker annule ce malus).
- **Aucun soin qui remonte avec le temps** : il faut se battre pour se soigner (Bouclier féerique, Baie de secours, petits cœurs du familier Plante).
- Les capacités de soin (Synthèse, Vœu) se rechargent **en nettoyant des salles**, jamais avec le temps : 3 salles pour une créature de leur type, 5 sinon.
- Points de stats : **Force, Cadence et Portée +15 %** par point (la **Vitesse des tirs** ne s'achète plus : seules les vitamines la changent ; les points déjà mis dedans sont rendus) ; **Vitesse** (déplacement) **+10 %**. La Portée s'arrête à 760 px (la largeur d'une salle) : au-delà, la carte affiche « Au maximum » et ne prend plus de point.
- Pour compenser, les PV des ennemis, boss et créatures sauvages montent un peu plus avec leur niveau (+17 % au niveau 11, +27 % au niveau 24) : environ la moitié de la puissance gagnée reste au joueur.
- Type Électrik : cadence de base ramenée dans la moyenne des autres types.

## Couches et salles
- Couche 1 : une salle de capture garantie avec une créature **commune non évoluée**.
- **Couche 1 adoucie** (`F1`, jeu/couches.js ; tests/test_couche1.py) : 2 ou 3 ennemis par petite salle (3 au plus), 4 ou 5 dans une grande (5 au plus), essaims compris ; pas de champion diviseur ; une créature sauvage grégaire appelle 2 alliés au plus. Trous et eau : au plus une petite mare ou un petit trou répété en symétrie, dans environ 2 salles sur 10. Comme il y a presque deux fois moins d'ennemis, chacun donne ×1,9 d'expérience et plus de butin : on arrive en couche 2 au même niveau qu'avant. Les autres couches ne changent pas.
- Une **prison** remplace la salle de capture (jamais les deux sur la même couche).
- Après un boss : 1 chance sur 4 de capturer un garde libéré (1 sur 2 avec l'Encens d'appel).
- Une salle cachée par couche ; les murs fissurés ne cèdent qu'à une **Baie Boum** ou à **5 tirs avec le Tir éboulis** (amélioration Roche) ; rochers cadeaux **extrêmement rares**. Les rochers ordinaires ne contiennent rien.
- Les salles spéciales sont **toujours en impasse** : le chemin vers le boss et toutes les salles de combat ne passe que par des salles normales.
- La salle du boss n'est collée **qu'à des salles normales**. Aucune salle spéciale n'est collée au boss **ni à une autre salle spéciale**.
- Verrouillés au passe-partout : trésor (dès la couche 2), machine de fusion, autel. **Pas** la prison, la capture, la boutique, l'arène ni la salle cachée. Un passe-partout garanti par couche.
- Arène façon Isaac : entrée seulement à PV pleins, 3 vagues, une breloque au choix parmi 3.
- Autel : un œuf est enfermé derrière une grille, au bord du vide. Chaque offrande de 1 PV tente d'ouvrir la grille (10 %, 15 %, 20 %, 25 %, 30 %). Au 5ᵉ échec, l'œuf tombe dans le vide. Si on porte déjà un œuf, la niche est vide. Les offrandes ratées donnent des récompenses modestes. L'autel n'a jamais de porte au-dessus de lui.
- Hautes herbes : bonus **uniquement** pour le type Plante. Feux de camp : un type Feu y regagne 1 PV mais le feu s'éteint.

## Vitamines
- 13 vitamines (6 bonnes, 6 mauvaises, 1 mystère à effet aléatoire), effet de **±1 sur une seule stat** (Force, Cadence, Vitesse, Vitesse des tirs, Portée ou PV max).
- Leur **apparence est mélangée à chaque partie** : on découvre l'effet en l'avalant, puis elle est identifiée pour le reste de la partie.
- Dans l'encyclopédie, elles sont dessinées en gélule neutre (blanche et grise) avec une flèche verte (bonus), violette (malus) ou un « ? » (mystère), et la mention « Couleur différente à chaque partie » : l'encyclopédie ne montre jamais leur vraie couleur, pour ne rien dévoiler de la partie en cours.
- On les **stocke dans le sac** ; dans F → Sac, on en choisit une puis la créature qui l'avale, sans savoir ce qu'elle fera.
- Sources : butin rare, coffres, fin de salle, boutique (6 pièces, une fois sur deux).

## Boss et fin
- 8 lieutenants **tous différents**, un par couche (1 à 8), dans un **ordre aléatoire** à chaque partie.
- Chaque boss lâche sa clé, **vaincu ou en fuite**, avec une animation de récupération.
- Couche 9 : la grande porte s'ouvre avec les 8 clés, puis **6 champions un par un**, puis le Grand Croquetteur (3 phases, sans fuite).

## Sauvegarde et anti-triche
- Reprise à la **dernière salle nettoyée**, devant une porte, jamais coincé.
- Les créatures capturables sont **fixées à la création de la couche**.
- Quitter pendant une capture = la créature s'enfuit.

## Menu F
- **Statistiques** : pour chaque stat (PV, Force, Cadence, Vitesse, Vitesse des tirs, Portée), la base de l'espèce, les gains détaillés (niveau, points, vitamines, passifs, breloque, chromatique) et la valeur actuelle ; à droite, les moyens de renforcer la créature (points, niveaux, évolution et ses nouvelles stats, vitamines, bonbons, breloques, CT, hautes herbes).
- **Fiche** : résumé en lecture seule (évolution, pouvoirs, stats, breloque) avec des rappels vers les autres onglets.
- **Progression** : points de stats à répartir, pouvoirs à choisir et pouvoirs à venir.
- **Sac** : inventaire commun à toute l'équipe. Breloque : glisser sur une créature. CT et vitamine : sélectionner puis choisir la créature.

## Super Bonbon
- Très rare : butin d'ennemi (~0,6 %), fin de salle, coffre en fer, boutique (1 fois sur 5, emplacement des raretés).
- Rangé dans le Sac ; donné à la créature choisie : **+1 niveau**. Une créature K.O. gagne le niveau mais **ne se relève pas**.

## Créatures Acier
- Leur bouclier ne protège que **leur face** (environ ±50°) et **pivote lentement** (1,1 rad/s contre 2 pour les autres) : on peut les contourner. Le Tir perforant passe à travers.

## Arène
- Le défi se lance en frappant le **gong** au centre (au contact ou d'un tir) : il résonne, l'onde part, les portes se ferment, 3 vagues.

## Encyclopédie
- Sous le bestiaire : objets, breloques, capacités, passifs et tirs, vitamines, avec leur description.
- Une entrée reste « ? » tant qu'elle n'a pas été obtenue au moins une fois dans cet emplacement de sauvegarde ; les parties en mode test ne révèlent rien.

## Starters
- Goutto (Eau) démarre avec **Bulles d'O** sur A (6 bulles en éventail qui ralentissent, recharge 5 s).
- Feuillon (Plante) démarre avec **Synthèse** sur A (rend 2 PV, se recharge en nettoyant 3 salles).
- Braisou (Feu) démarre sans compétence.

## Couche finale
- Salle de départ avec une **dernière boutique** à droite, puis la Grande Porte au nord.
- Une fois ouverte avec les 8 clés, la porte **s'effondre et disparaît** : le combat contre le Grand Croquetteur se fait dans toute la salle.

## Options
- Accueil → Options, ou Pause → Options en pleine partie : volume général, musique, effets sonores, sons d'interface (← → par pas de 10 %), tremblements d'écran on/off. Gardées sur l'appareil. La touche M coupe ou remet la musique seule.
- **Musiques longues** (jeu/musiques.js) : boucles de 30 à 45 s en trois parties (thème, deuxième mélodie, passage calme) dont l'ordre change à chaque tour, pour les couches, la boutique, les combats, les boss, les légendaires et Croo. Les ambiances reprennent où elles en étaient après un combat ou une boutique.

## Sauvegardes (jeu/sauvegarde.js)
- Trois copies : la page, le navigateur, le compte Claude. Elles sont **réunies**, jamais remplacées : tout ce qui est gagné quelque part est gardé (bestiaire, succès, encyclopédie), les compteurs prennent le plus grand, la partie en cours est la plus récente.
- Compte injoignable : on joue sur le navigateur, nouvel essai automatique, tout est réuni ensuite. Deux onglets ou deux appareils ne s'écrasent plus. Un emplacement effacé le reste. Jamais de mélange entre deux comptes (`uid`).

## Arrivées dans l'équipe (jeu/arrivees.js)
- Équipe pleine : un choix à la fois. L'œuf attend la fin du choix (et des autres écrans) avant d'éclore. La file est gardée dans la sauvegarde.

## Sac (jeu/sac.js)
- Trois rubriques : Breloques, CT et tirs, Vitamines et bonbons (touches 1, 2, 3). Une ligne par objet, avec nom et effet ; breloques rangées par effet ; doublons regroupés ; défilement (molette, ↑ ↓).
- Un **tir modifié ramassé** va dans le sac comme une CT : on choisit qui l'apprend, et quand.

## Soins en boutique (Mélisse)
- Potion 8 (4 PV à toute l'équipe), Rappel 10 (créature K.O. **au choix**, moitié des PV), **Nectar** 18 (créature debout au choix, tous ses PV), **Grand festin** 50 (toute l'équipe debout, tous les PV). Un de chaque par couche, sauf le Grand festin : **un seul achat par partie**. Échap pendant le choix annule sans payer.
- La fenêtre d'un marchand s'ouvre au comptoir, bien en face ; longer l'étal n'ouvre rien.

## Résistances
- Un coup d'un type auquel la créature résiste enlève toujours des PV, mais **la moitié** (0,5 / 1 / 1,5 selon la couche en difficulté normale). Une double résistance donne aussi la moitié ; une immunité, zéro.
- Dans l'autre sens, **nos attaques ne sont jamais nulles** : contre un ennemi ou une créature sauvage insensible, elles passent à **×0,25** (INSENS, jeu/couches.js), pour ne jamais rester bloqué avec une seule créature.
- **Ordre de l'équipe** (jeu/equipe-ordre.js) : dans la fiche, glisser la carte d'une créature sur la place voulue, ou Maj + ← / →. La créature en jeu ne change pas.
- **Intro** : aucune scène n'avance seule. Une touche affiche tout le texte, la suivante passe à la scène d'après, Échap passe tout.
- **Bestiaire** : une créature chromatique qui évolue inscrit aussi son évolution en chromatique (shinyLog, jeu/regles.js), sauf en mode test.
- **Créature étourdie** : un message rappelle que les portes sont ouvertes et qu'on peut partir sans lancer de Cupule.
- Les PV peuvent donc finir en « ,5 ». Un coup résisté compte comme un coup reçu (Intouchable, Zapik, Tépius…).

## Difficulté
- Choisie sur l'écran du starter (← → ou clic), gardée pour la partie (rappel dans la pause).
- **Exploratrice** : dégâts reçus ×0,6, PV ennemis ×0,8, 40 s pour capturer, chances ×1,15, 15 pièces et 5 cupules au départ.
- **Normale** : réglage de référence (30 s, 5 pièces, 3 cupules).
- **Aguerrie** : dégâts reçus ×1,35, PV ennemis ×1,25, 25 s pour capturer, chances ×0,9, 2 cupules au départ.

## Champions
- Dans les salles de combat, un monstre corrompu peut être un champion (environ 4 % par monstre en couche 1, 9 % ensuite, au plus un par salle) : aura colorée, couronne, +30 % de PV.
- **Rapide** (jaune) ×1,6 de vitesse · **Colosse** (rouge) encore plus de PV et plus gros · **Diviseur** (vert) se scinde en deux en mourant · **Explosif** (orange) projette 10 tirs de feu en mourant · **Régénérant** (rose) se soigne s'il n'est pas touché pendant 1,5 s.
- Récompense : grosse pièce, souvent une cupule ou un cœur, et de l'XP en plus.

## Rencontres
- En entrant dans une salle de capture ou une prison, et quand une créature sauvage surgit en combat, une fenêtre la présente (types, rareté, niveau) et indique si elle est déjà capturée, déjà croisée ou jamais vue. Le jeu est en pause : le combat commence en fermant la fenêtre.
- Avant cette fenêtre (jeu/rencontre-fx.js) : écran **ALERTE** (bandes à chevrons, losange « ! », alarme) pour une créature rare, légendaire ou chromatique ; sinon un bandeau **CAPTURE** (ou **PRISON**) traverse l'écran avec un médaillon de Cupule et la silhouette de la créature. Espace / Entrée / clic passent l'intro. La fenêtre, en pierre du donjon, montre d'abord la silhouette sur un socle puis la révèle (éclair, cri). En fermant, le voile se lève, un anneau s'ouvre sous la créature, qui attend environ 1,3 s avant sa première attaque.
- La barre de la créature sauvage (vie, zone de capture, chance de la cupule, chrono) est dans le mur du bas, hors de la zone de jeu ; les breloques du sac et les clés y sont masquées pendant le combat.

## Créatures chromatiques ✦
- 1 chance sur 64 pour chaque créature sauvage ou prisonnière (1 sur 32 si une créature tient le **Prisme**). Pour les salles de capture et les prisons, c'est fixé à la création de la couche (anti-rechargement).
- Palette propre à chaque espèce, étincelles, son et fenêtre de rencontre dorée. **Pas de temps en moins** pour la capturer.
- Capturée, elle reçoit un **bonus chromatique au hasard** : +1 projectile, +25 % de dégâts, +25 % de vitesse ou +25 % de vitesse des tirs.
- Le bestiaire retient les espèces capturées en chromatique (✦).
- Réservé aux créatures capturables : les monstres à tuer n'en ont pas.

## Mode test
- Touche **²** (ou **F9**) en jeu : panneau pour monter de niveau, donner objets, CT, breloques, vitamines, clés, rendre chromatique, être invincible, vaincre la salle, faire apparaître une créature (chromatique ou non) et aller directement à n'importe quelle couche.
- Une partie où il a servi est marquée « MODE TEST » et ses captures ne s'inscrivent pas au bestiaire.

## Transitions
- Après le boss, un escalier s'ouvre au centre de la salle (jamais sous la mini-carte) ; si la créature est dessus à l'ouverture, il faut d'abord en sortir pour l'emprunter. En y entrant, la créature descend les marches, fondu au noir, puis écran de la couche de destination (décor, jauge de profondeur ; Espace pour passer) et fondu vers la nouvelle salle.
- La mini-carte affiche la couche et son décor.
- Loupe de spéléo : les murs secrets montrent une vraie lézarde qui s'effrite, pas de marqueur voyant.

## Présentation
- Cinématique **uniquement** pour « Nouvelle partie » du menu principal.
- « Recommencer » ou après une défaite : carte rapide « Nouvelle tentative ». « Continuer » : carte « Reprise ».
- Police lisible (Rubik) ; Pixelify Sans seulement pour les titres de 24 px et plus.

## Succès et déblocages
- **Écran « Succès débloqué »** (jeu/succes-ecran.js) : en jeu, chaque succès obtenu met le jeu en pause sur un écran à cadre doré : médaille qui apparaît avec des rayons qui tournent et des confettis, **illustration en pixel art propre au succès** (escalier et numéro de couche, couronne, livre, bouclier, épées croisées, cage, mur fissuré, œuf, étoile, orbe, Pétaix…), nom, condition, puis la récompense débloquée avec son icône. Entrée, Espace, Échap ou clic : succès suivant (s'il y en a plusieurs) ou retour au jeu. Hors partie, l'ancien bandeau reste.
- **Carnet** (bestiaire et encyclopédie) : refait à la charte du jeu (bois, pierre, bronze, doré, police pixel) ; liseré de rareté sur les cartes capturées, bordure arc-en-ciel pour les chromatiques ; jauges de progression sous les titres. Correctif : les icônes de cœur de l'encyclopédie s'affichent en taille normale.
- **Écran des succès** (menu d'accueil) : 4 colonnes de cartes de pierre ; chaque carte a sa médaille illustrée (en silhouette grise avec un cadenas tant que le succès n'est pas obtenu), le nom, la condition et la récompense ; jauge de progression en bronze ; panneau de détail en bas pour le succès survolé ou choisi aux flèches (récompense avec son icône).
  - **Clic sur un succès (ou Entrée)** : la carte s'agrandit : grande médaille (rayons si obtenu), étiquette OBTENU / À DÉBLOQUER, le défi, **comment l'obtenir** (un conseil par succès, sans dévoiler les secrets des légendaires) et **ce qu'il débloque** avec la description complète de la récompense. ← → : succès voisin ; Échap, Entrée ou clic à côté : fermer.
- 43 succès par sauvegarde, en trois rubriques (onglets ou touche Tab) : Personnages (7), Donjon (16), Légendaires (20, Croo compris). Rien ne compte en mode test.
- Chaque succès débloque un ajout pour les parties suivantes : personnage jouable, CT, breloque, tir ou objet de boss. Détail : « Personnages jouables et succès ».
- Rien de ce qui existait avant n'est verrouillé. Un ajout verrouillé n'apparaît ni en boutique, ni en récompense ; l'encyclopédie indique le succès qui le débloque.
- Écran de choix du starter : une créature à la fois (← → ou flèches à l'écran), avec style de jeu, stats de base, capacités à apprendre et évolutions. ↑ ↓ changent la difficulté, Entrée lance la partie, 1 à 9 lancent directement. Les starters verrouillés montrent une silhouette et le succès qui les débloque.
- Bestiaire, Encyclopédie et Succès appartiennent à une sauvegarde : on les ouvre depuis le menu de la sauvegarde (Jouer → Sauvegarde N), plus depuis l'accueil ni sous le jeu.
- Animations des sprites pixel (style Donjon Mystère, générées au pixel près depuis les images de marche) : respiration au repos, élan à chaque tir, recul et rougeur quand la créature est touchée. Valable pour les 151 créatures.
- Design des créatures : chaque famille a une silhouette, un trait signature et une palette courte (voir outils/lot1.py à lot13.py, les 151 créatures). Les sprites sont générés par `python3 outils/gen.py lot1,...,lot13` puis `node outils/integrer.js`.
- Attaques et K.O. par famille (les 151 créatures, table FSTY dans jeu/anim-px.js) : chaque famille a son effet d'attaque (spores, piquants embrasés, gerbe d'eau, flash de lanterne, coup de faux, bourrasque, boule qui roule, gland lancé, langue, arcs électriques) et sa façon de tomber K.O. (se fane, s'éteint en fumant, flaque, lanterne qui s'éteint, plumes, roule au loin, sur le dos…). Les autres créatures tombent sur le côté.
- Légendaires (144, 145, 146, 150, 151) : silhouette qui remplit le cadre, ornements dorés et gemme (outils/lot14.py), plus une aura dans le jeu (anneau de runes dorées qui tourne, halo, étincelles). Violette si la créature est corrompue.
- Chromatiques : toutes les 2,4 s environ, une petite étoile scintille sur la créature (effet visuel seulement).
- Ambiance de descente (jeu/ambiance.js) : sol en dallage de roche pixel art propre à chaque salle et biome ; aire de jeu toujours bien éclairée ; ce sont les murs et le pourtour qui s'assombrissent avec la profondeur, et les couleurs deviennent plus ternes et froides (brume au sol) ; couche 1 : lumière du jour et poussière dorée ; torches de moins en moins nombreuses (une qui grésille en couche 8) ; particules par biome (poussière, spores, éclats de cristal, braises, cendres) ; yeux rouges qui s'allument dans les murs des couches profondes. La boutique reste claire.
- Grandes salles à la Isaac : de temps en temps (24 % par salle de combat éligible, au plus 2 par couche, jamais à côté du départ ni en couche finale) une salle de combat est plus large (25×9), plus haute (15×15) ou les deux (25×15). La caméra suit la créature, les portes restent au milieu de chaque côté, et il y a environ 75 % d'ennemis en plus (25×9 ou 15×15, max 14) et 150 % en plus en 25×15 (max 19). Les salles spéciales gardent leur taille.
- HUD (jeu/hud.js) : barre de pierre bordée d'or ; alvéoles d'équipe en plaques (PV en barre cerclée de bronze, XP) ; au centre les capacités A et E en médaillons ronds avec une icône peinte par capacité (jeu/icones-capacites.js : forme selon le genre — ruée, rayon, onde, souffle, projectiles, orbite, frappe ou météore, impact, zone, téléportation, soin, bouclier, force, cadence, vitesse — dans la matière du type, avec l'emblème de l'élément ; dessins propres pour Vague, Fouet liane, Lame de roc, Cri, Morsure, Poing ruée, Feinte, Disparition, Blizzard, Tonnerre), grisée pendant la recharge ; pendant la recharge le médaillon se remplit de la couleur du type et affiche les secondes ou les salles restantes ; à droite seulement le nom de la couche.
- Fiche (menu F, jeu/fiche-style.js) : fond de mur de pierre à la torche, onglets en plaques avec icône et pastille dorée, cartes d'équipe en plaques (portrait, médaillon de niveau, PV cerclés de bronze), panneaux de pierre usée aux ferrures de bronze avec plaque de titre en bronze gravé, portrait sur un socle de pierre, capacités en médaillons avec leur icône peinte (Fiche, Progression, Sac), choix de pouvoirs en cartes avec médaillon (symbole du type pour les passifs, anneau orange pour les tirs), alvéoles du sac creusées dans la pierre. Icônes de statistiques peintes (jeu/icones-stats.js) : cœur pour les PV, poing sur éclat pour la Force, sablier de bronze pour la Cadence, botte ailée pour la Vitesse, comète pour la Vitesse des tirs, cible fléchée pour la Portée. Police « grimoire » Almendra (repli Cardo/Georgia) pour les titres de panneaux, noms, chiffres et étiquettes de la fiche ; barres ornées de fleurons en bronze ; niveau dans un médaillon de bronze. Onglet Statistiques : lignes en plaques de pierre irrégulières et décalées, médaillon d'icône, barre ornée (base pâle + gain), sources en cartouches.
- Ressources (pièces, cupules, Baies Boum, clés, vitamines) en ligne en haut à gauche de la salle, semi-transparentes, effacées quand la créature passe dessous ; la cupule choisie est cerclée d'or. Le badge du mode test est en bas à gauche.
- Noms des couches : 1 La Gueule de la Grotte, 2 Les Galeries Suintantes, 3 Le Bois Englouti, 4 Les Racines Mortes, 5 L'Avant-poste Croquette, 6 La Veine de Cristal, 7 Les Échos Gelés, 8 La Forge Noire, 9 La Grande Porte. Ils servent dans le HUD, le message d'arrivée et l'écran de descente.
- Mini-carte : en haut à droite de la salle, semi-transparente, s'efface quand la créature passe dessous. Salles colorées par type avec icône, grandes salles dessinées plus grandes (bord lilas), petites icônes des objets oubliés dans chaque salle visitée et résumé (icône × nombre) sous la carte. Tab : grande carte avec légende.

- Tirs (jeu/combat-fx.js) : chaque type a son projectile (flammèche à braises, goutte, feuille qui tournoie, étincelle en zigzag, éclat de glace, onde de poing, goutte toxique, caillou, lame de vent, orbe psy cerclé, dard ailé, feu follet, flamme draconique, orbe d'ombre fumant, disque d'acier, étoile de fée) avec une traînée de particules. Les tirs ennemis simples reprennent le dessin du type, cerclés d'un liseré sombre et d'un halo rouge pour rester lisibles. Chaque tir qui touche laisse un impact propre au type (braises, éclaboussures, feuilles, éclairs, éclats, cailloux, volutes, étoiles…).
- Bandeaux d'ennemi en bas de l'écran (pierre et bronze) : créature à capturer (portrait en médaillon, nom en police grimoire, niveau, rareté, types, chance de capture, barre ornée avec la zone de capture à 25 %, sablier du temps restant) et boss (portrait du membre de la Team Croquette, nom, niveau, état « protégé » avec barre hachurée, minuteur). Les clés et breloques du bas sont masquées pendant ces combats.
- Passage entre salles : glissement de caméra (≈ 0,36 s, le jeu est figé pendant ce temps), l'ancienne salle part et la nouvelle arrive, avec une couture sombre. Les portes vers une grande salle ont une arche aux runes lilas et une icône de flèches vers l'extérieur ; les autres portes spéciales gardent leur style (boutique, trésor, boss, capture, prison, autel, pension, arène, secret).
- Encadrements de porte en pixel art (jeu/habillage.js, doorPix) : peints pixel par pixel (1 pixel = 2 px) et mis en cache ; pierres taillées aux joints ondulés, reflet en haut à gauche, ombre en bas à droite, contour sombre, grain, fissures, coins ébréchés ; clé de voûte saillante avec une rune gravée qui luit (calque lumineux qui pulse) ; piédroits en blocs inégaux ; éboulis. Habillage du décor : racines (grotte), mousse et lianes (grotte moussue), cristaux (caverne de cristal), veines de lave dans les joints (volcan), ferrures rivetées (base).
- Portes spéciales en pixel art (jeu/portes-px.js) : boutique = cadre de bois arrondi en planches cintrées sur deux épaisseurs, abîmé (planche cassée, échardes, fissures), clous, enseigne à pièce suspendue, lanterne ; arène = arche de donjon, épées croisées en clé de voûte, bannières rouges, herse en fer baissée quand on ne peut pas entrer (créature active pas à PV pleins) et qui remonte quand on peut (ou quand le défi est fini ; dans l'arène, baissée pendant le défi) ; capture = sanctuaire de pierre turquoise aux runes cyan lumineuses, grande Ball du jeu en clé de voûte (sphère rouge, anneau blanc vertical, gemme cyan ; jamais la cupule bicolore classique), lierre, lueur et poussière cyan (aucun jaune, pour ne pas confondre avec le trésor). Sur la mini-carte, la cupule de la salle de capture est cerclée de cyan.
- Cupules (les « balls » du jeu, design original, jamais la ball bicolore classique) : coque colorée en forme de gland, chapeau de métal quadrillé qui bascule sur une charnière arrière pour s'ouvrir, petite queue, fermoir en gemme cyan. Cupule (coque rouge, chapeau de bronze, chances ×1), Super Cupule (bleue, argent, ×1,5), Hyper Cupule (violette, or, ×3,2). L'Hyper Cupule remplace l'ancienne Rapide Ball (les sauvegardes sont converties) : en boutique, le 4e emplacement du rayon n'est une Hyper Cupule (30 pièces) qu'une fois sur quatre, sinon une Super Cupule. À la capture, la Cupule s'ouvre, la créature est aspirée dans un rai de lumière, puis elle se referme.
- Boutique à marchands (jeu/marchands.js) : trois personnages originaux tiennent chacun un étal (auvent rayé, comptoir de bois, drapé, enseigne) le long du mur opposé à l'entrée : Gaspard le Cupulier (bleu, chapeau-cupule, marteau) vend les cupules ; Mélisse l'Herboriste (verte, capuche de feuilles, tresse) vend potions, rappels, Baies Boum et passe-partout ; Orsin le Colporteur (violet, capuche, yeux qui luisent, lanterne, gros sac) vend les raretés (breloques, CT, vitamines, Super Bonbons). On ne traverse pas les comptoirs. S'approcher du comptoir ouvre une fenêtre (portrait, réplique écrite au fil de l'eau sur parchemin, bourse, liste d'articles avec icône, description et prix) ; ↑↓ ou survol pour choisir, Entrée / Espace / clic / 1-4 pour acheter, Échap pour partir. Chaque article ne s'achète qu'une fois par couche et reste affiché « Vendu ». Répliques selon la situation : accueil, achat, pièces manquantes (« il te manque N pièces »), potion ou rappel inutiles, étal vide. Pour rouvrir la fenêtre, il faut s'éloigner puis revenir. La mini-carte s'efface dans la boutique pour ne pas cacher l'étal de droite.
- Personnages en pixel art (outils/humains.py → data/humains.js, rendu jeu/humains-rendu.js) : sprites 64×64 aux proportions réalistes (tête ≈ 1/5 de la hauteur, cou, épaules, bras à coude, jambes longues, bottes), visages détaillés (yeux à iris, sourcils, nez, bouche), vêtements détaillés (galons, ceintures, bretelles, sacoches), ombrage en volume, jusqu'à 32 couleurs, données compressées (RLE), même moteur que les créatures. Marchands : animation d'attente (Gaspard tapote son marteau, Mélisse balance sa fiole, Orsin balance sa lanterne, clignements). Dresseurs (Brutus, Pyra, Toxine, Volt, Givra, Spectra, Bombix, Croc, le Grand Croquetteur, et les sbires) : attente, marche (selon le déplacement), coup reçu (recul, yeux en croix, éclair blanc), attaque propre (Brutus : élan, poing, choc au sol ; Pyra : boule de feu entre les mains ; Toxine : lance une fiole ; Volt : tige levée, étincelles, éclair ; Givra : bras écartés, éclats de glace ; Spectra : se dissout puis réapparaît ; Bombix : allume et lance une bombe ; Croc : siffle puis pointe ; le Croquetteur : lève son sceptre, cape gonflée). Préparation pendant l'élan, coup au tir ; Brutus garde la pose pendant sa charge. Les admins portent une cape rouge (sprite séparé, derrière). Pour modifier un personnage : éditer outils/humains.py puis relancer `python3 humains.py` depuis outils/.
- Portes du trésor et de l'autel en pixel art (jeu/portes-px.js) : trésor = chambre forte en pierre sombre cerclée d'un liseré d'or, clous d'or, gemme taillée qui scintille en clé de voûte, tas de pièces au pied ; autel (œuf mystère) = pierre d'ivoire aux runes pourpres qui luisent, drapé pourpre à festons sous l'arche, œuf moucheté en clé de voûte, deux bougies aux flammes vacillantes. Sur la mini-carte, l'autel est un œuf moucheté.
- Écran d'accueil vivant (jeu/accueil.js) : décor en vrai pixel art (image 320×214 agrandie ×3) en plans qui glissent avec la souris : ciel tramé, aurore, lune, étoiles qui scintillent et étoiles filantes, montagnes enneigées, collines, forêt de sapins, brume, falaise en gueule de roche (crocs de pierre, arc de voussoirs, 11 runes violettes parcourues par une vague de lumière, yeux qui clignent dans le noir), torches, sol, chemin, champignons lumineux, lucioles. Les créatures capturées dans la sauvegarde (jusqu'à 5, complétées par les starters) se promènent, sautent, dorment (« z ») et réagissent au survol de la souris ; un spectre corrompu rôde au bord de la gueule. Toutes les 14 à 22 s, une petite scène : ronde d'un sbire de la Team Croquette (les créatures s'écartent), capture à la Cupule d'une créature sortie de la grotte, ou chromatique en coup de vent. Logo « CAPTURE DONJON » en blocs de pierre taillés (mousse, arêtes éclairées), une Cupule à la place du premier O, reflet doré toutes les 5 s et braises.
- Menus d'accueil et de sauvegarde (jeu/accueil-menus.js) : chaque choix est un panneau de bois (deux planches, veinage, nœuds, ferrures, clous) suspendu par deux chaînes à une tringle de fer ; les panneaux descendent à l'ouverture et celui qu'on choisit se balance. Une Cupule roule jusqu'au choix et une torche s'allume à sa droite (les autres sont éteintes et fument). Pause et options en jeu gardent leurs plaques de pierre.
- Choix de la sauvegarde : carte en pierre avec plaque « Sauvegarde N » ; partie en cours = créature de tête sur son socle et le reste de l'équipe en petit, nom et niveau, couche et son nom, temps de jeu, chromatiques trouvés et captures ; sinon un œuf scellé (bande et sceau de cire) qui remue.
- « Continuer » et « Nouvelle partie » : la caméra plonge en 1,15 s dans la gueule de la grotte (traits de vitesse, noir), puis l'écran suivant apparaît en fondu.
- Boutons en bois partout (woodBtn, même signature que drawPlate) : menus pause et options (panneaux suspendus, réglages de volume en barre ornée), flèches, « Commencer » et difficulté du choix de départ, onglets de la fiche, « Passer » des pouvoirs, confirmation d'abandon, « Combattre ! » de la fenêtre de rencontre. Les cartes de contenu (objets du sac et des marchands, pouvoirs, équipe) restent en pierre.

- Essai 3D (Feuillon pré-rendu) abandonné : on garde les sprites dessinés en pixel art. L'outil reste dans outils/rendu3d.py.
- Charte graphique : voir CHARTE.md (pixel, police unique Pixelify Sans, couleurs à sens, matières, effets, messages).
- HUD au pixel (jeu/px-ui.js + jeu/hud-px.js) : plaques à coins coupés, médaillons A/E en anneaux de bronze et remplissage par paliers de 3 px, jauges en paliers, touches en pixels, mini-carte et grande carte avec des icônes de salles et d'objets dessinées pixel par pixel (5×5). pxIcon transforme un dessin vectoriel en icône pixel (cache).
- Objets en pixel art (jeu/objets-px.js) : Cupules en 3 tailles (7, 11, 15 pixels de dessin, selon le rayon demandé) × 3 sortes, avec ouverture du chapeau sur sa charnière et faisceau de lumière ; pièces qui tournent sur elles-mêmes (4 images) ; Baie Boum (mèche qui scintille, flash avant l'explosion) ; passe-partout ; vitamines (couleurs de la vitamine) ; cœurs et petits cœurs ; coffres bois et fer (fermé / ouvert). Breloques, CT, Super Bonbon, clés de boss et objets de boutique sont réduits au pixel par pxIcon (fabriqués au début de l'image suivante).
- Décor des salles en pixel art (jeu/decor-px.js) : torches orientées selon leur mur (droites en haut et en bas, penchées vers la salle sur les murs de côté), flamme en 4 images ; eau en bassin aux coins arrondis, berge tramée, écume, vaguelettes et éclats ; herbe en tapis tramé et brins de 1 pixel qui ondulent et s'écartent ; rochers générés pixel par pixel (lumière, contour, fissure, cailloux, ombre), avec mousse ou cristal selon le biome.
- Prisons (jeu/prison.js) : porte en arche de fer rivetée, herse relevée (dents visibles en haut) et lueur froide, pour qu'on voie qu'on peut entrer ; cadenas ouvert et chaînes brisées. Gardes de la Team Croquette (pas des boss : petite barre de vie, pas de barre de boss, ne fuient pas) : 1 garde jusqu'à la couche 3, 2 jusqu'à la 6, 3 ensuite ; chacun a 1 ou 2 créatures corrompues reliées par une chaîne violette. Tant qu'une de ses créatures est debout, le garde est protégé (bulle, « Protégé »), reste en retrait et tire une croquette ; ensuite « Sans défense ! », il s'approche et tire 3 croquettes en éventail. Garde vaincu : 5 pièces. La cage s'ouvre quand tout est vaincu.
- Portes (normales et spéciales) sur la grille de 3 px ; herse redessinée en pixels de 3 px ; Cupule de la porte de capture = petit sprite pixel.
- Cadres au pixel (jeu/ui-px.js) : mPanel, menuPanel, frame, ficheTag, mBar, ornBar, foePlate et drawPlate deviennent des cadres à anneau de bronze et coins rivetés sur la grille de 3 px ; confirmation, relâche et machine de fusion ont un cadre.
- Moments forts (jeu/moments.js) : escalier pixel qui se creuse avec une flèche dorée ; descente : puits de briques qui défilent, créature qui tombe, nom de couche doré, jauge en gemmes ; écran de fin animé (titre, panneau, équipe sur socles une à une, cendres ou confettis).
- Particules par couche (jeu/ambiance-px.js) : poussière et chauve-souris (1), gouttes qui éclaboussent (2), spores et lucioles (3), feuilles mortes (4), fumée et étincelles (5), éclats de cristal (6), neige et brume (7), braises et cendres (8), cendres et lueurs violettes (9).
- Détails (jeu/details-px.js) : compteur de clés sur une plaque de fer rivetée ; caisses, tonneaux et bannières de la Team Croquette dans les couches 5 et 9.
- En tirant, la créature reste tournée vers son tir pendant 0,26 s après le dernier tir ; si elle se déplace dans le sens opposé, l'animation de marche est jouée à l'envers (marche à reculons).
- Essai : sol en pixels de 3 px sur la première couche uniquement (2 px ailleurs) ; mêmes tailles de dalles.
- Gouffres en pixel art (decor-px.js) : coins arrondis, lèvre de pierre de 2 pixels (claire en haut, sombre en bas), paroi visible sur le bord haut en bandes, fond noir tramé, cailloux ; dans la Forge Noire, lueurs de lave qui palpitent au fond.

## Capture : épuisement, étourdissement, caractères (jeu/capture2.js)
- **Épuisée** : sous 25 % de PV, la créature halète (gouttes de sueur), va 25 % moins vite, attaque 30 % moins souvent ; chance de capture ×1,2.
- **Étourdie** : le coup qui devrait la mettre K.O. la laisse à **1 PV, étourdie, sans limite de temps** (étoiles, elle ne bouge plus, les tirs ne lui font plus rien, le chrono de fuite s'arrête). **3 essais** de Cupule au plus, chance ×1,5. Si elle se libère, elle reste étourdie (pas d'enragement). Après 3 essais ratés, ou s'il ne reste plus aucune Cupule : elle s'évanouit, capture ratée. Dès qu'il n'y a plus d'ennemi, les portes s'ouvrent : quitter la salle, c'est renoncer. Une seule fois par créature.
- **Caractères** (fixés à la création de la couche pour la salle de capture, tirés à l'apparition sinon ; légendaires : Calme ou Agressive) :
  - Calme : comportement de base.
  - Fuyarde : va vers le point le plus loin de toi, file (petit bond) quand tu approches à moins de 120 px, attaque 35 % moins.
  - Agressive : te suit, charge toutes les 4 s puis reste essoufflée 1,2 s ; attaque 30 % plus.
  - Timide : toutes les 4 à 6 s, se cache 2,5 s (presque invisible) et change de place ; un tir la débusque.
  - Grégaire : appelle 2 alliés au début du combat et 2 autres à mi-vie (2 en tout à la fois au plus, à la couche 1).
- **Accompagnant vaincu pendant une capture : +15 s au chrono** (`CAP_BONUS`, demandé par l'auteur) : « +15 s » au-dessus de lui et du sablier. Sans effet sur une créature étourdie ou légendaire, dont le temps n'est pas compté.
- Le caractère est affiché dans la fenêtre de rencontre et sur le bandeau de la créature.

## Légendaires et fabuleux
- Deux raretés à part : **Légendaire** (n° 144, 145, 146, 150 ; or ancien) et **Fabuleux** (n° 151 Croo ; rose nacré `#ff7ad8`, aura rose, alerte rose « Créature fabuleuse »).
- **Jamais dans les rencontres classiques** : ni en salle de capture, ni en prison, ni en apparition surprise en combat, ni dans les œufs de l'autel, ni comme ennemis, gardes ou champions. Leur façon de les obtenir sera définie à part.
- Chance de base : légendaire ×0,08, fabuleux ×0,06 ; niveau +4 à +6 (légendaire) et +5 à +7 (fabuleux) au-dessus de la référence.

## Quête de Pétaix (jeu/legendaires.js, carnet complet : LEGENDAIRES.md)
- **Couche 3** : si le **dernier coup** porté au dresseur-boss est une **attaque Électrik** (tir ou capacité, peu importe la créature), un **Orbe d'orage** vole jusqu'à la créature qui a porté le coup et s'y fixe. Message « Un orage gronde au loin… ». Une seule quête par partie.
- L'orbe tourne autour de sa créature et s'affiche sur sa carte d'équipe. Il **ne peut pas être retiré**. Cette créature subit les attaques **Sol ×1,5** (« Orbe : faiblesse Sol »).
- Si elle **meurt** (ou quitte l'équipe), l'orbe **se brise** : Pétaix est perdu pour la partie, rien d'autre ne se passe.
- **Couche 5** : boss vaincu (peu importe comment) avec l'orbe intact → l'orbe monte frapper le plafond (éclair, flash), le plafond se fend (rond de lumière, pluie, cailloux) et une **tornade** se forme à gauche de l'escalier. Y entrer emporte la créature dans les airs (écran de nuages « Les Hauteurs de l'Orage », couche 6). Prendre l'escalier normal laisse passer l'orage et l'orbe disparaît.
- La quête (état, porteur, tornade) est gardée dans la sauvegarde de la partie.
- **Couche de l'orage** (jeu/ciel.js, remplace la couche 6) : plan court en chaîne (départ, 4-5 combats, salle de soin, salle de Pétaix). Plateformes de pierre au-dessus des nuages, ponts de pierre vers les salles voisines (barrière électrique tant que la salle n'est pas vidée), paratonnerres à la place des rochers.
  - **Vide** : infranchissable comme les trous (seul un type Vol le survole) ; on n'y tombe pas.
  - **Nuages au sol** : ralentissent (×0,55).
  - **Vent** : rafales de 3 s au plus, annoncées 1 s avant par des traits blancs, puis 3 à 4,5 s de calme ; elles poussent la créature et tous les tirs (salles de départ et de combat).
  - **Éclairs** : dans les salles de combat, une case signalée (souvent près de toi) est frappée 0,55 s plus tard ; ils blessent aussi les ennemis.
  - **Ennemis** : créatures Électrik ou Vol uniquement (jamais Sol), 2 ou 3 par salle, 2 niveaux de plus, élites plus fréquents.
  - **Salle de soin** : soigne toute l'équipe et offre une Super Cupule.
  - En sortant, on plonge à travers un trou dans les nuages jusqu'à la couche 7 (« Retour dans les profondeurs de la grotte »).
- **Combat contre Pétaix** (jeu/legende.js, salle de Pétaix) :
  - **Prélude** (3,6 s) : en entrant, la musique se fige et le ciel s'assombrit ; un éclair (bruitage), puis un second plus fort ; la **musique électro sombre de Pétaix** démarre (morceau propre, 128 bpm, batterie électro) ; une série d'éclairs tombe dans la salle. Elle continue pendant tout le combat.
  - Apparition (4,4 s) : le ciel s'assombrit, il descend en tournoyant, lance 3 éclairs qui plantent 3 piquets de cuivre, les fils se tendent un par un, une bulle cyan l'entoure, message « Pétaix · Légendaire », puis l'écran ALERTE. Bruitages : vent et souffle à la descente, choc et cri à l'arrivée, éclair et tonnerre pour chaque piquet, tintement pour chaque fil, bourdonnement du bouclier, second cri juste avant l'alerte.
  - Tant qu'un fil tient, il est **protégé**. Les piquets se cassent avec les tirs (jauge de 4 pastilles sous chacun).
  - 3 fils : il plane, lance des arcs électriques en éventail et fait des **piqués** annoncés par une ombre cerclée de rouge · 2 fils : plus rapide, le **vent** entre dans la salle · 1 fil : il appelle des **éclairs** autour de toi · 0 fil : libre et vulnérable.
  - **Capture** : pas de Cupule tant qu'il n'est pas assommé (« il faut d'abord l'assommer ! »). Assommé : **3 essais, sans limite de temps** (∞ dans le bandeau). Chaque essai : éclair sur la Cupule, tonnerre et flash à chaque secousse ; raté : étincelles, cri, rafale. Réussi : l'orage se calme, la pluie s'arrête, un rayon de soleil tombe.
  - **3 essais ratés** : il s'échappe dans les nuages.
  - **Fin** : une **plume d'orage** descend en tournoyant et devient la **Clé d'orage** (la clé du boss de la couche 6 qu'on n'a pas croisé). S'il s'est échappé, elle laisse aussi **3 Super Bonbons**. Puis le trou dans les nuages s'ouvre.
  - **Chromatique** : jamais à la première rencontre. Une fois Pétaix capturé dans la sauvegarde : 1/16, jusqu'à 1/4 si toutes les salles de combat de la couche ont été vidées sans être touché ; Prisme ×2. Tirage secret fait à la création de la couche (gardé dans la sauvegarde).
  - **Quitter et revenir** : pendant le prélude, l'apparition ou le combat, tout reprend comme avant le combat, dans la salle de soin (le combat recommence en entrant). Pendant la capture (Pétaix assommé), la capture compte comme ratée : il s'est échappé (Clé d'orage + 3 Super Bonbons). Après le combat, la récompense est donnée si elle ne l'était pas encore, et le trou dans les nuages est toujours là.
- **Attaque signature** : Pétaix capturé connaît **Cerf-volant d'orage** (touche A) : un cerf-volant d'orage le suit 5 s et foudroie l'ennemi le plus proche toutes les 0,55 s (peut paralyser), recharge 14 s. Personne d'autre ne peut l'apprendre tant que le succès « Maître de l'orage » n'est pas obtenu ; ensuite elle devient une CT (offres de niveau et boutiques pour les types Électrik).
- **Succès de Pétaix** : Porteur d'orage (obtenir l'Orbe d'orage) → breloque **Paratonnerre** (+10 % de cadence, 8 % de critiques) · Maître de l'orage (capturer Pétaix) → CT **Cerf-volant d'orage** · Calme dans la tempête (vaincre Pétaix sans être touché pendant le combat) → **Tir tempête** (tirs dédoublés + arc électrique) · Foudre irisée (capturer Pétaix chromatique) → breloque **Plume irisée** (+10 % de dégâts et de vitesse). Rien ne compte en mode test.
- **Verrou des légendaires** (`legOpen`, jeu/brume.js) : aucune quête n'existe tant qu'on n'a pas gagné avec chacun des trois starters, la même condition que Dame Brume. Avant, **rien ne se voit** : ni cascade ni grotte (couche 4), ni Orbe de feu (couche 2), ni Orbe d'orage (couche 3), ni ascenseur vers Lupior, et le boss final n'y fait pas allusion. La victoire qui complète le trio ouvre les quêtes pour la partie suivante. Une quête commencée se termine, un légendaire capturé reste acquis, le succès « Seuls contre tous » reste possible. Le mode test ignore le verrou.
- **Dame Brume, la diseuse de comptines** (jeu/brume.js) :
  - Débloquée après une victoire avec chacun des trois starters : Feuillon, Braisou, Goutto (victoires comptées par emplacement de sauvegarde, jamais en mode test).
  - Elle apparaît après le boss de la **couche 1** si l'on n'a **pas été touché par le dresseur lui-même** (les coups de ses créatures ne comptent pas) : message « Votre valeur a été prouvée » et carillon, puis elle apparaît comme par magie à droite de l'escalier (scintillement, contour lumineux, puis elle se remplit de bas en haut).
  - S'approcher ouvre sa fenêtre (portrait, parchemin, panneaux de bois) : les 4 légendaires (en silhouette tant qu'on ne les a pas vus). « Écouter » donne la comptine suivante, **gratuite**, une seule par victoire ; sinon elle dit qu'il faut **finir le jeu une nouvelle fois** (en insistant, elle répète la dernière comptine) et le bouton affiche « Après une victoire ». Pour l'instant seul Pétaix a ses comptines (3, plus une 4ᵉ sur le chromatique une fois capturé) ; les autres « gardent encore leurs secrets ».
  - **Bénédiction de l'orage** (dès qu'on connaît une comptine de Pétaix) : 10 pièces + 2 par comptine connue. En couche 3, la première salle de combat vidée fait surgir une créature Électrik à capturer, et la boutique vend une attaque Électrik (CT).
  - Elle vient **à chaque partie** (si l'on bat le boss de la couche 1 sans être touché par le dresseur). Aide achetée et aucune victoire depuis : elle vient quand même, dit de gagner une partie, et ne donne ni ne vend rien (« Après une victoire »).
  - Si le dresseur a touché la créature ou s'est enfui, un message dit pourquoi elle ne vient pas. L'escalier attend qu'elle soit là (4,7 s) ; sortir par une porte ne l'empêche plus de venir.
  - **Onglet « Indices »** dans la fiche (F), dès qu'elle est débloquée : une ligne par légendaire, avec les comptines récoltées.
- Les onglets de la fiche se resserrent quand il y en a 5.
- **Mode test** : l'onglet « Légendaires » a une colonne « Pétaix et Brume » : Orbe d'orage (sur la créature active), Tornade (salle du boss de la couche 5, séquence complète), Couche de l'orage, Combat contre Pétaix, Dame Brume ici, Brume débloquée (oui/non, seulement pour la partie de test) et Simuler une victoire (pour avoir une nouvelle comptine et pouvoir racheter l'aide). Les effets se lancent en fermant le panneau.

## Tout dans le jeu (jeu/guide.js)
- La page ne montre plus que le jeu : le titre, les boutons « Nouvelle partie » et « Sauvegardes », la liste des touches, les encadrés de règles et les deux tableaux (créatures corrompues, types) ne sont plus affichés autour du canevas.
- **Guide** (menu de départ et pause, ouvert sur les commandes) : 4 onglets en planches de bois. **Commandes** (chaque touche dessinée comme une touche de clavier) · **Le jeu** (histoire et règles, à jour avec la capture actuelle) · **Types** (table des 18 types ; la ligne et la colonne survolées s'éclairent et le résultat s'écrit dessous) · **Corrompus** (déplacement, annonce et attaque de chaque type). ← → ou clic : onglet · ↑ ↓ ou molette : défiler · Échap : retour.
- **Effacer la sauvegarde** : nouvelle entrée du menu d'une sauvegarde, avec un écran de confirmation dans le jeu (cadre rouge, « Annuler » choisi par défaut). Seul cet emplacement est effacé.

## Statistiques et sauvegardes (jeu/statistiques.js)
- **Statistiques** : entrée du menu d'une sauvegarde. Créature fétiche (temps joué ; une créature et ses évolutions comptent ensemble, sous leur forme la plus jouée) et les trois suivantes ; parties, victoires, défaites, temps de jeu ; couche la plus profonde, victoire la plus rapide, boss, champions, corrompus, captures, espèces, chromatiques, salles secrètes, succès ; légendaires capturés ; victoires par créature de départ.
- Croo n'apparaît dans les légendaires qu'une fois capturé.
- Les compteurs avancent quand la partie s'enregistre : quitter en pleine salle ne compte rien en double. Rien ne compte en mode test. Tomber après la victoire (Projet L, chez Croo) n'est pas une défaite. Une partie abandonnée compte dans les parties, pas dans les défaites.
- Parties d'avant les compteurs : chaque victoire déjà comptée vaut une partie, et la partie en cours est reprise en entier. Les autres anciennes parties ne peuvent pas être retrouvées.
- **Sauvegardes** (Options) : écran dans le jeu, à la place de l'ancienne fenêtre. Ouvrir ou effacer chaque emplacement, remettre les apparences d'origine ; toute suppression passe par l'écran de confirmation rouge, « Annuler » choisi par défaut.

## Barnabé, le Soigneur (jeu/barnabe.js) : échange et relâche
- **Son stand** : en bas de chaque boutique, face aux marchands (en bas à gauche si une porte est en bas). Un comptoir de bois au tissu rayé vert et crème, une plaque « ÉCHANGES », trois paniers, et Barnabé à côté avec son grand sac. Le comptoir bloque le passage ; s'en approcher par le haut, ou approcher Barnabé, ouvre sa fenêtre.
- **Les trois paniers** : un Commun, un Peu commun, un Rare, tirés à la création de la couche (gardés dans la sauvegarde : pas de nouveau tirage en rechargeant). Toujours des espèces déjà capturées, jamais légendaires ni fabuleuses ; chromatique seulement si l'espèce a déjà été capturée en chromatique. Panier vide (paille) si aucune espèce de cette rareté n'a été capturée. Les créatures se voient de loin ; en approchant, leur nom et leur type s'affichent au-dessus des paniers, avec une pierre de la couleur de la rareté.
- **Échanger** : 3 fois au plus par partie, une fois par boutique. **S'approcher d'un panier** (devant le comptoir) propose tout de suite l'échange de cette créature : on choisit une créature de l'équipe **de la même rareté** ; si c'est impossible (déjà échangé ici, plus d'échange, panier vide, aucune créature de cette rareté), Barnabé le dit dans une bulle, sans ouvrir de fenêtre. S'approcher de **Barnabé lui-même** (à côté du stand) ouvre sa fenêtre complète : échanger (choix du panier) ou relâcher. Après l'échange, la créature du panier arrive au niveau de celle qu'on donne, qui prend sa place dans le panier (coussin bleu, « Confiée ici »). Jamais de légendaire ni de fabuleux donné.
- **Relâcher** : n'importe quelle créature, starter compris, sauf la dernière de l'équipe et les légendaires/fabuleux. Récompense : rareté (Commun 3, Peu commun 5, Rare 8) + 1 pièce tous les 3 niveaux + 3 par stade d'évolution ; doublée pour une chromatique (avec une seconde confirmation) ; un Super Bonbon en plus à partir de 15 pièces.
- La breloque tenue revient dans le sac. Les échanges faits et la boutique déjà utilisée sont gardés dans la sauvegarde.

## Oumoark, étape 2 (jeu/oumoark.js) : l'orbe de feu et la porte de lave
- **Épreuve** : arriver devant le boss de la couche 2 avec une équipe composée uniquement de créatures de type Feu (G.fireOK, suivi dans la salle du boss), puis le vaincre. Peu importe l'équipe pendant le reste de la couche. Le dernier coup peut être de n'importe quel type : l'**Orbe de feu** se fixe sur la créature qui l'a porté.
- **Perte** : l'orbe s'éteint si sa créature est K.O., ou dès qu'une créature non Feu est dans l'équipe, par n'importe quel moyen (capture, œuf ou échange chez Barnabé).
- **Effet** : tant que l'orbe brille, une rencontre sur deux est Feu (salles de capture, prisons, créatures surprises ; même rareté), sans inconvénient.
- **Couche 4** : boss vaincu avec l'orbe intact → l'orbe vole jusqu'au mur opposé à l'entrée (ou un autre mur libre, jamais celui de l'entrée), s'incruste dans la roche à la clé de voûte ; la roche rougit et fond à partir de lui en une arche de lave (montants et cintre sur le mur), qui s'ouvre en passage. L'escalier normal reste au centre : le prendre referme le passage.
- Réussir cette épreuve fixe le légendaire de la partie : celle de Pétaix est fermée.
- Le passage mène à la couche du volcan (étape 3) ; en attendant, il descend vers la couche 5 normale.

## Oumoark, étape 3 (jeu/volcan.js) : le chemin de cendre et « Le Cœur du Volcan »
- **Chemin de cendre** : entrer dans le passage de lave lance une animation non jouable (la créature entre dans le mur, puis marche sur un chemin de cendre au-dessus d'une rivière de lave, cendres et braises). Espace la passe.
- **La couche 5 est remplacée** (son boss aussi) : départ, 2 ou 3 salles de combat, salle de soin, salle d'Oumoark (5 à 6 salles en chaîne). Musique du volcan.
- **Décor** : chemins de basalte noir aux bords rougeoyants, lave tout autour (infranchissable sauf pour un type Vol ; les créatures Feu n'y marchent pas), rochers d'obsidienne. Pas d'eau.
- **Geysers** (2 ou 3 par salle de combat, sur la lave au bord des chemins) : bouillonnement 1 s, puis colonne de feu 0,9 s qui blesse à côté.
- **Souffle du volcan** : toutes les 8 à 10 s, annoncé 1 s avant (grondement, lueur rouge), la lave déborde 3 s sur les cases de chemin qui la touchent. Geysers et débordement sont actifs tant que la salle n'est pas nettoyée ; leurs dégâts sont neutres (une créature Feu n'y résiste pas).
- **Ennemis** : Feu, Roche ou Sol, jamais Eau ; 2 ou 3 par salle, 2 niveaux de plus.
- **Salle de soin** : une source chaude soigne l'équipe et offre une Super Cupule.
- **Salle d'Oumoark** : un lac de lave entouré d'un anneau de basalte, où se déroule le combat (étape 4).
- **Mode test**, colonne « Oumoark » : orbe de feu, porte de lave, chemin de cendre, couche du volcan, équipe tout Feu.

## Oumoark, étape 4 (jeu/oumoark-combat.js) : le combat
- **Prélude (3,2 s)** : la musique se fige, deux grandes éruptions sortent du lac, puis sa musique rock (TRK.oumoark, 152 bpm, mi mineur) démarre sous une série d'éruptions.
- **Apparition (3,8 s)** : un remous dans le lac, il en sort, déploie ses ailes de feu (éclair de lumière), crie, puis l'écran ALERTE.
- **Vie 1** (PV ×1,5), il plane au-dessus du lac : rayons de soleil en spirale · charge annoncée par une ligne rouge pointillée, qui laisse une traînée de feu 2,6 s · cône de flammes annoncé par un secteur rouge (2 salves).
- **Renaissance** : à 0 PV, il retombe en cendres ; 3 braises filent vers 3 des 4 coins puis reviennent lentement. Un tir les éteint (elles ont des PV). Chaque braise revenue lui rend 1/3 de ses PV (au moins 10 % si aucune ne revient). Pas de Cupule pendant les cendres.
- **Vie 2** : plus rapide ; + rayon solaire tournant (ligne rouge 1 s, puis balayage de 2,2 s) ; + pluie de braises annoncée au sol.
- **Assommé** : règles communes (3 essais, sans limite de temps). Une éruption sur la Cupule au lancer, un geyser à chaque secousse, trois s'il se libère. 3 essais ratés : il s'envole par la cheminée. Capturé ou enfui, la lave du lac refroidit en 3 s : toute la salle devient praticable (même après une reprise).
- **Fin** : une plume de feu devient la Clé de braise (clé du boss de la couche 5) ; + 3 Super Bonbons s'il s'est échappé ; puis l'escalier s'ouvre au milieu de la salle.
- **Chromatique** : comme Pétaix (jamais à la première rencontre ; 1/16 à 1/4 ; Prisme ×2 ; tirage à la création de la couche).
- **Reprise** : combat quitté → il recommence depuis la salle de soin ; capture quittée → ratée (fuite).
- Dégâts : spirale, cône et charge sont de type Feu ; traînée, rayon et pluie sont neutres.
- Mode test : « Combat contre Oumoark ».

## Oumoark, étape 5 (jeu/oumoark-fin.js) : comptines, aide, Renaissance, succès
- **Dame Brume** : 4 comptines d'Oumoark (la 4e, sur le chromatique, seulement une fois Oumoark capturé). Son aide, la **Bénédiction des braises** (10 pièces + 2 par comptine connue) : en couche 2, une créature Feu à capturer surgit dans la première salle de combat nettoyée. Sa fenêtre peut afficher les deux aides (lignes resserrées).
- **Renaissance** (attaque unique d'Oumoark, passive) : une fois par couche, la créature qui la porte et tombe K.O. revient avec 1/3 de ses PV. Sa touche ne fait que rappeler l'effet. Verrouillée pour les autres créatures jusqu'au succès « Maître du soleil » (CT pour les types Feu).
- **Succès** (rien ne compte en mode test) :
  - Porteur de braise — obtenir l'Orbe de feu → breloque **Cœur de braise** (+30 % de dégâts à la moitié des PV ou moins, +8 % de cadence).
  - Maître du soleil — capturer Oumoark → CT **Renaissance**.
  - Cendres froides — éteindre les 3 braises de sa renaissance → **Tir des cendres** (type Sol : les tirs ondulent et explosent à l'impact).
  - Soleil irisé — capturer Oumoark chromatique → breloque **Plume solaire** (survit une fois par couche à un coup fatal avec 1 PV, +10 % de dégâts).
- Les déclencheurs de Pétaix ne réagissent plus à Oumoark (orbe, capture, chromatique, sans coup).
- Menu des succès : au-delà de 20 succès, les cartes se resserrent (une ligne de description) pour tout garder à l'écran.

## Quazuix, étape 1 (jeu/quazuix.js) : la cascade, la grotte et l'orbe de glace
- **Couche 4** : à la création de la couche, une salle de combat reçoit une **grotte cachée** derrière un de ses murs sans porte (la grotte ne touche que cette salle ; si aucun mur ne convient, le plan de la couche est refait). Sur ce mur coule une **cascade** animée (filets d'eau, écume, petit bassin ; un éclat de givre y scintille parfois).
- **Ouvrir** : **hors combat seulement** (salle nettoyée ; sinon « Le froid se perd dans le tumulte du combat… »), une **attaque Glace** la fige en arche de glace et ouvre le passage : un tir de type Glace qui la touche, ou une capacité Glace lancée à moins de 240 px, quel que soit le type de la créature. Les bombes et les autres tirs ne font rien. Si une autre quête légendaire est en cours : « L'eau reste sourde à ton appel… ».
- **La grotte** : un bassin d'eau glaciale que **personne ne franchit**, même un type Eau ou Vol. Chaque tir Glace **gèle la case d'eau** qu'il touche (le tir s'arrête) ; une capacité Glace gèle l'eau à moins de 130 px. La glace **tient pour toujours** (gardée dans la sauvegarde). Au fond, sur un îlot de glace : l'**Orbe de glace incomplète** (demi-sphère fêlée), ramassée en marchant dessus par la créature active.
- **L'orbe** : le porteur subit le **Feu ×1,5** et inflige la **Glace ×1,3**. **Fiche, touche O** : la confier à la créature sélectionnée (pas à une créature K.O.). Elle **se brise si son porteur est K.O.**
- La suite (gardien Salzuor en couche 7) arrive à l'étape 2.

## Quazuix, étape 2 (jeu/quazuix-gardien.js) : le gardien Salzuor et le mur de glace
- **Couche 7** : entrer dans la salle du boss avec l'Orbe de glace incomplète (porteur en vie) remplace le boss par le **gardien Salzuor** (Eau / Glace), géant et corrompu, l'éclat bleu de l'orbe au front. Pas de capture. Sans orbe (ou orbe brisée), le boss habituel.
- **Apparition (3 s)** : l'orbe vibre, la musique se fige, le givre gagne le sol, Salzuor surgit de la glace ; puis la musique de boss. Bandeau du gardien (barre de vie glacée).
- **Attaques** : **vague** qui traverse la salle (annoncée 0,9 s en rouge, la brèche marquée en vert) · **pics de glace** en 2 ou 3 lignes vers toi, annoncés · **bulles gelantes** qui laissent des **flaques glissantes** (9 s ; on y garde son élan). Contact : dégâts Eau.
- **Sous 50 %** : rugissement ; il **plonge sous la glace** (intouchable), une ombre te suit 1,7 s, puis il ressurgit (dégâts au centre, anneau de pics).
- **Défaite** : la corruption s'échappe en fumée, il redevient normal, l'**éclat** file vers le porteur et **complète l'orbe**, il s'incline et s'en va ; il laisse la **clé de la couche 7**. Puis **les murs gèlent** et le pan de mur **opposé à l'entrée** (ou un autre mur libre) **s'ouvre** ; l'escalier normal apparaît au centre (le prendre laisse passer le chemin).
- **Glisser** (G.sv) : sur une surface glacée, le déplacement voulu ne compte qu'à 14 % et l'élan de l'image précédente à 86 % (accélération lente, glissade). Les types Vol ne glissent pas. Servira au sol de glace de la couche de Quazuix.
- **Reprise** : combat quitté → on reprend dans la salle d'avant, le gardien attend.
- Le passage mène à la couche de glace (étape 3) ; en attendant, il descend vers la couche 8 normale.

## Quazuix, étape 3 (jeu/glacier.js) : la glissade et « Le Cœur du Glacier »
- **Glissade** (non jouable) : entrer dans le passage gelé ; la créature entre dans le mur, l'écran blanchit, puis elle glisse au fond d'un tunnel de glace (anneaux qui défilent, stalactites, éclats de givre), titre « COUCHE 8 · Le Cœur du Glacier ». Espace la passe.
- **La couche 8 est remplacée** (son boss aussi) : départ, 2 ou 3 salles de combat, salle de soin, salle de Quazuix (5 à 6 salles en chaîne). Musique de la caverne de cristal.
- **Décor** : caverne de glace (sol gris-bleu enneigé), **zones de glace luisante qui glissent** (on y garde son élan ; les types Vol ne glissent pas), **rochers de glace**, cristaux qui luisent dans les murs, reflets d'aurore, neige. **Ni trous ni eau.**
- **Stalactites** : une ombre grossit 1 s (cercle rouge), puis la stalactite tombe et blesse à côté (dégâts neutres).
- **Blizzard** : toutes les 9 à 12 s, annoncé 1 s avant (vent), la vue se réduit à un cercle autour de toi pendant 4 s.
- Stalactites et blizzard sont actifs tant que la salle de combat n'est pas nettoyée.
- **Ennemis** : Glace, Eau ou Vol, jamais Feu ; 2 ou 3 par salle, 2 niveaux de plus.
- **Salle de soin** : une source tiède soigne l'équipe et offre une Super Cupule.
- **Salle de Quazuix** : un grand lac gelé au centre, quatre rochers aux coins. En attendant le combat (étape 4), elle donne la clé de la couche 8 et ouvre l'escalier au centre.

## Quazuix, étape 4 (jeu/quazuix-combat.js) : le combat
- **Prélude (3,2 s)** : la musique se fige, le givre envahit les bords de l'écran en aiguilles, craquements ; puis sa **valse glacée** (TRK.quazuix : 3/4, la mineur, 150 bpm). Le moteur de musique accepte désormais un nombre de pas par mesure (`steps`) et un style `valse` (basse sur le 1er temps, accords sur les 2e et 3e).
- **Apparition (3,8 s)** : la neige s'épaissit, une **aurore boréale** se déploie au plafond, il descend à travers en déployant ses ailes de glace ; les **4 piliers de glace** jaillissent aux coins ; écran ALERTE.
- **Phase 1** (100–60 %), il plane au-dessus du lac gelé : éclats de glace en éventail · **souffle glacé** annoncé par une ligne rouge, qui laisse une **traînée de glace** glissante.
- **Phase 2** (60–30 %) : **les miroirs**. 3 faux reflets devant les piliers ; seul le vrai prend des dégâts. Indice : lui seul a une ombre, une aura et une buée de souffle (les reflets miroitent). Toucher un faux reflet le **brise** en 3 éclats renvoyés vers toi. Chaque image tire un éclat toutes les 1,6 s. Les reflets se redistribuent toutes les 6 s (éclair blanc).
- **Phase 3** (< 30 %) : **blizzard** (vue réduite), **pluie de stalactites**, **piqués** annoncés par une ombre.
- **Assommé** : règles communes ; une gerbe de givre à chaque secousse ; raté : il crie et lance 8 éclats. **Capturé** : l'aurore illumine la salle. **3 essais ratés** : il s'envole dans l'aurore.
- **Fin** (capturé ou enfui) : la glace fond en 3 s, la salle devient praticable (ni glace ni piliers) ; une **plume de givre** devient la **Clé de givre** (couche 8) ; + 3 Super Bonbons s'il s'est échappé ; l'escalier s'ouvre au milieu.
- **Chromatique, reprise** : comme Pétaix et Oumoark (reprise dans la salle de soin ; capture quittée = ratée).

## Quazuix, étape 5 (jeu/quazuix-fin.js) : comptines, aide, Miroir de givre, succès, mode test
- **Dame Brume** : 4 comptines (la 4e, sur le chromatique, seulement une fois Quazuix capturé). Son aide, la **Bénédiction du givre** (10 pièces + 2 par comptine connue) : la boutique de la couche 4 vend à coup sûr une **CT Glace** (une capacité, utilisable par n'importe quelle créature pour figer la cascade) à **8 pièces**. Sa fenêtre resserre ses lignes quand les trois aides sont affichées.
- **Miroir de givre** (attaque unique de Quazuix, recharge 13 s) : un reflet apparaît devant la créature pendant 4 s ; il attire les tirs ennemis à moins de 280 px et renvoie ceux qui le touchent vers l'ennemi le plus proche (dégâts Glace ×1,2, ralentit). Il n'attire ni les ondes, ni les frappes au sol. CT verrouillée jusqu'à « Maître du givre ».
- **Succès** (rien ne compte en mode test) :
  - Porteur de givre — obtenir l'orbe incomplète → breloque **Cœur de givre** (capacités rechargées 15 % plus vite, +8 % de dégâts).
  - Maître du givre — capturer Quazuix → CT **Miroir de givre**.
  - Reflet fidèle — traverser la phase des miroirs sans toucher un faux reflet (il faut y être resté au moins 1 s) → **Tir miroir** (type Glace : rebondit 2 fois et se brise en 2 éclats).
  - Givre irisé — capturer Quazuix chromatique → breloque **Plume boréale** (premier coup de chaque salle annulé, +8 % de vitesse).
- **Mode test**, colonne « Quazuix » : aller à la cascade (avec une capacité Glace), orbe de glace, gardien Salzuor, mur de glace, glissade, couche du glacier, combat.
- Les attaques uniques des trois légendaires ont leur propre icône.

## Lupior, étape 1 (jeu/lupior.js) : l'épreuve, les derniers mots, l'ascenseur
- **Épreuve** : finir la partie avec sa seule créature de départ. Dès qu'une autre créature rejoint l'équipe (capture, œuf, prisonnier, échange), c'est rompu pour de bon, **sans message ni symbole**. Évolution, CT, vitamines, breloques et Super Bonbons sont permis.
- **Grand Croquetteur vaincu** : il dit ses derniers mots (deux textes, en équipe ou en solo), puis s'effondre. La victoire et ses succès sont acquis dès qu'il tombe.
- **En équipe** : écran de victoire.
- **En solo** : les torches s'éteignent une à une, l'alarme sonne, puis deux sorties : à gauche l'air libre (fin de la partie), à droite l'ascenseur (descente non jouable, Espace pour passer).
- Quitter à ce moment-là : on reprend devant les deux sorties, la victoire n'est pas recomptée.
- Les six champions du boss final sont des créatures ordinaires à leur dernière évolution, de six types différents : jamais de légendaire, de fabuleux ni de fusion (`finalPool`, jeu/boss.js).

## Lupior, étape 2 (jeu/labo.js) : l'étage « Projet L »
- **8 salles** : hall de l'ascenseur, 4 combats (dont 2 grandes salles), salle des cuves (en impasse), salle de soin, salle de Lupior. L'ascenseur se verrouille : on ne remonte pas.
- **Lasers** (salles de combat, tant qu'il reste des ennemis) : ils balaient la salle ; éteints 1,5 s (pointillés pendant les 0,7 s d'annonce), allumés 2,3 s. Deux lasers croisés dans la plus grande salle.
- **Téléporteurs** : dalles par paires de couleur (bleu, orange) ; il faut descendre de la dalle pour repartir.
- **Ennemis** : 2 ou 3 créatures (80 % Psy, Spectre ou Ténèbres, jamais au premier stade) et 1 ou 2 **drones** qui suivent du regard, visent 0,75 s puis tirent deux balles droites.
- **Cuve vivante** : 6 tirs brisent le verre. Tirée à la création de l'étage : 1/3 une rare ; sinon une créature au hasard avec 1/16 de chance d'être chromatique (1/8 avec le Prisme). Une seule capture, qui va **droit au bestiaire**. Aucune autre créature sauvage n'apparaît ici, et l'œuf n'y éclot pas.
- **Écrans muraux** : 7 pages du carnet du laboratoire, à lire en s'approchant.
- **Salle de soin** : soigne et offre une Super Cupule.
- **K.O.** : pas une défaite, une lueur violette ramène à la surface puis écran de victoire.

## Lupior, étape 3 (jeu/lupior-combat.js) : le combat
- **Réveil (9 s)** : yeux ouverts, néons qui éclatent un par un, verre fissuré puis explosé, silence, ALERTE.
- **PV** : ils suivent la force de ta créature (puissance .75, donc une créature forte reste avantagée). Réglés pour 2 à 3 minutes.
- **Phase 1 (100–60 %)** : sphères en orbite lancées une à une · téléportation annoncée puis cercle de tirs.
- **Phase 2 (60–25 %)** : forme violette de ta créature, tes tirs avec leurs améliorations, tes deux capacités (annoncées ; sans capacité : projectiles et onde). Il se place en miroir de toi.
- **Phase 3 (< 25 %)** : spirales, failles dans le sol, téléportations en chaîne, sphères plus rapides, deux lasers croisés.
- Aucune phase ne peut être sautée. Il est protégé pendant ses transformations.
- **Capture** : la corruption s'échappe, 3 essais sans limite de temps, il ne se débat pas. Capturé, raté ou K.O. : toujours l'écran de victoire.
- **Chromatique** : une fois Lupior déjà capturé, 1/16 à 1/4 selon les salles du labo nettoyées sans une plaie (×2 avec le Prisme).
- **Quitter** : pendant le combat, on reprend depuis la salle de soin ; pendant la capture, il s'est rendormi.

## Lupior, étape 4 (jeu/lupior-fin.js) : comptines, Double psychique, succès
- **Dame Brume** : 4 comptines (la 4e, sur le chromatique, une fois Lupior capturé). Elle ne vend aucune aide pour lui : quand on connaît toutes les comptines, elle le dit.
- **Double psychique** (attaque unique, type Psy, recharge 14 s) : pendant 6 s, un double violet se place de l'autre côté de l'ennemi le plus proche et répète tous les tirs, à 70 % des dégâts.
- **Succès et récompenses** :
  - Seuls contre tous (vaincre le boss final avec sa seule créature de départ) → breloque **Lien d'âme** : tenue, +20 % de dégâts si la créature est seule dans l'équipe.
  - Maître de l'esprit (capturer Lupior) → CT **Double psychique**.
  - Plus fort que soi (vaincre la copie sans être touché) → **Tir hanté** : les tirs traversent et repartent vers l'ennemi suivant, jusqu'à 3 fois (−20 % de dégâts à chaque fois).
  - Esprit irisé (Lupior chromatique) → breloque **Troisième œil** : 15 % d'esquive, capacités 10 % plus rapides.
- **Mode test** : deux onglets, « Général » et « Légendaires » (une colonne par légendaire). La colonne Lupior va de la fin en solo à la phase corrompue.

## Croo, étape 1 (jeu/croo.js) : le cache-cache
- **Condition** : les quatre légendaires capturés dans la sauvegarde au **début** de la partie. Rien ne l'annonce.
- **Tirage** : quatre cachettes, une par paire de couches (1-2, 3-4, 5-6, 7-8), toujours dans une salle de combat atteignable. Ordre, couche et salle au hasard, tirés d'avance et sauvegardés.
- **Indices** : un petit rire en entrant dans la bonne salle (et un discret « hi hi hi… » pour qui joue sans le son), puis un détail rose : une torche dont la flamme est rose (même taille et même lueur que les autres), un feu de camp aux flammes roses, un rond rose dans une flaque, ou une deuxième ombre à peine rosée qui suit la créature et ouvre les yeux un instant toutes les 4,5 s. Ces détails restent discrets : ni halo ajouté, ni étincelles.
- **Le débusquer** : faire exploser une **Baie Boum** à moins de 78 px du détail rose, **salle vidée**. Marcher dessus ne fait rien. Aucun indice de plus et aucune bombe garantie (choix assumé, comme dans Isaac) : à chacun d'en trouver ou d'en acheter. Une bombe mal placée est perdue, mais pas la quête. Pas de bombe pendant un défi.
- **Défis** (ni tirs ni capacités, salle fermée, obstacles retirés le temps du jeu, aucun PV en jeu) :
  - Orage : éviter les éclairs pendant 18 s.
  - Feu : allumer tous les braseros avant que la flamme s'éteigne ; chaque brasero la ranime, les souffles de Croo l'affaiblissent. Le temps dépend de la vitesse de la créature.
  - Glace : l'attraper 4 fois en 22 s sur un sol gelé. Il bondit quand on approche et s'étourdit par moments.
  - Esprit : suivre le vrai parmi 5 copies, puis 6 ; 8 s pour le toucher.
- **Réussi** : une étoile s'allume sur sa couronne. **Une seule erreur**, un défi quitté en route ou une couche quittée sans l'avoir trouvé : il disparaît pour la partie.

## Croo, étape 2 (jeu/croo-ciel.js) : le ciel s'ouvre
- **Quatre étoiles et boss final vaincu** : la voûte s'ouvre sur un ciel rose, Croo passe la tête, une colonne d'étoiles tombe au centre de la salle.
- **En équipe** : air libre (fin de la partie) ou étoiles. **En solo** : air libre, ascenseur de Lupior ou étoiles. Une seule sortie, au choix. Il faut entrer exprès dans la colonne (être déjà au centre ne suffit pas).
- **La montée** (non jouable, Espace pour passer) : la roche, la surface à l'aube, les nuages, la nuit, les quatre légendaires en constellations, puis la planète de Croo.
- **Quitter** : on reprend devant les sorties, la victoire n'est pas recomptée.
- **Mode test** : trois onglets, « Général », « Légendaires » et « Croo » (cachettes, défis, la suite).

## Croo, étape 3 (jeu/croo-monde.js) : son monde
- **Pas un combat** : ni tirs ni capacités. Une erreur coûte des PV comme un coup normal.
- **1 · Chat perché** : 14 petites planètes ; marcher vers le bord fait sauter vers la suivante (jamais de chute, intouchable en l'air). Attraper Croo 3 fois. Il sème des étoiles, en lance, et s'étourdit après 5 sauts.
- **2 · La ronde** : 13 anneaux d'étoiles partent du centre, se placer dans l'ouverture. L'écart entre deux ouvertures dépend de la vitesse de la créature.
- **3 · À toi de te cacher** (21 s) : un rayon tourne et change de sens ; rester dans l'ombre des lunes, qui tournent et s'éteignent. Deux rayons à la fin.
- **Capture** : il pose sa couronne, ALERTE, 3 essais sans limite de temps. Il offre une Hyper Cupule ; chaque manche réussie sans être touché augmente la chance de 35 % (Hyper Cupule : 28 % de base, environ 58 % avec trois manches parfaites).
- **Capturé, raté ou équipe K.O.** : retour en bas en douceur et écran de victoire, jamais une défaite.
- **Quitter** : pendant le jeu, on recommence chez lui ; pendant la capture, il est reparti.
- **Chromatique** : jamais la première fois, puis 1/16 à 1/4 selon les manches parfaites (×2 avec le Prisme).
- **Tous les légendaires** : si on n'a plus aucune Cupule face à une créature assommée sans limite de temps, elle repart (avant, on restait bloqué).
- **Mode test**, onglet « Croo », colonne « La suite » : son monde, chaque manche, la capture.

## Croo, étape 4 (jeu/croo-fin.js) : Caprice, succès secrets, Dame Brume
- **Caprice** (attaque unique, type Psy, recharge 13 s) : lance au hasard Cerf-volant d'orage, Miroir de givre, Double psychique ou une gerbe de feu ; 1 fois sur 10, les quatre ensemble.
- **Succès secrets** : nom, défi, conseil et récompense restent « ??? » tant qu'on ne les a pas obtenus (aussi dans l'encyclopédie).
  - Trouvé ! (une cachette réussie) → breloque **Grelot de Croo** : +10 % de vitesse, tinte dans les salles voisines d'une salle secrète.
  - Quatre étoiles (les quatre cachettes dans une partie) → **Tir stellaire** : les tirs éclatent en 2 petites étoiles chercheuses (30 % des dégâts chacune).
  - Le grand jeu (capturer Croo) → CT **Caprice**.
  - Rose irisé (Croo chromatique) → breloque **Couronne étoilée** : +8 % de dégâts, cadence, vitesse et vitesse des tirs.
- **Dame Brume** : Croo n'est pas dans sa liste. Une fois les quatre légendaires capturés, elle dit seulement « Tiens… tu n'as pas entendu rire, toi ? », jusqu'à ce qu'on l'ait capturé.
- **Écran des succès** : quand il y en a beaucoup, une seule ligne sous le titre ; la récompense est dans le panneau du bas.
- **Mode test**, onglet « Croo », colonne « Récompenses ».

## Lisibilité des défis de Croo
- Pendant un défi : pas de mini-carte ni de messages par-dessus la salle (les messages attendent la fin). Croo annonce la règle en une phrase, affichée environ 2,5 s.
- **Feu** : socles bordés de rose ; le prochain est doré, avec un halo, des cercles et une flèche au-dessus, plus une flèche autour de la créature. La flamme ne baisse qu'à partir du premier pas. Quand le premier socle s'éteint, Croo le dit. Une jauge sous la créature montre ce qu'il reste de flamme.
- **Feu, équité** : la flamme dure 2,4 fois le temps du trajet en ligne droite, plus 1,7 s. marcher simplement d'un socle à l'autre doit toujours suffire (vérifié par un robot sur un tiers des espèces). Croo annonce chaque souffle par des pointillés (0,55 s), ne souffle jamais à moins de 170 px, un souffle enlève 20 % de la flamme (au lieu de 30 %), et un second ne peut pas toucher dans la seconde et demie qui suit.
- En cas d'échec, Croo dit pourquoi on a perdu (flamme éteinte, éclair, temps écoulé, mauvaise copie).
- **Orage** : le temps restant est affiché.
- **Esprit** : une copie déjà sous la créature à la fin du mélange ne compte pas comme un choix ; il faut s'en écarter puis y revenir.

## Six tirs qui changent la façon de jouer (jeu/tirs-neufs.js)
Ils s'obtiennent comme les autres tirs modifiés (choix de pouvoir et CT) et se cumulent avec tous les tirs, dans les deux sens.
- **Tir chargé** (Dragon) : maintenir charge (5 tirs, entre 0,7 et 2 s), lâcher envoie un énorme tir ; à pleine charge il traverse tout. Un appui bref donne un tir normal. Ouvrir un menu ou viser avec une Cupule annule la charge.
- **Tir satellite** (Acier) : les tirs tournent 1 s autour de la créature en blessant ce qu'ils touchent, puis partent vers la visée (ou l'ennemi le plus proche).
- **Tir suspendu** (Psy) : les tirs attendent en l'air tant qu'on tire (12 au plus) ; relâcher les lance sur l'ennemi, +20 % de dégâts.
- **Tir rayon** (Électrik) : vrais tirs très rapides, dessinés comme un trait ; ils rebondissent, percent et explosent comme les autres.
- **Tir semeur** (Roche) : portée réduite de 45 % ; un tir qui n'a rien touché devient une mine (7 s, 14 au plus, dégâts ×1,3 autour).
- **Tir en croix** (Normal) : quatre directions ; 95 % des dégâts devant, 50 % sur les côtés et derrière.
- Mesuré sur une cible immobile : entre 0,95 et 1,2 fois les dégâts du tir normal ; le gain vient surtout de la façon de jouer.
- **Mode test** : 4e onglet « Tirs » (chaque tir, et des mélanges).

## Machine de fusion (jeu/fusion.js, jeu/fusion-tirs.js) : remplace la pension
Une salle sur les couches où la pension apparaissait (35 %), verrouillée au passe-partout, **une seule fusion par machine**.
- Deux créatures de l'équipe entrent, une seule ressort : une **exclusive**, ou l'un des deux parents. Jamais autre chose.
- **Refusées** : légendaires, Croo, créatures déjà issues d'une fusion, K.O., porteuses d'un orbe, et celles qui peuvent encore évoluer.
- **Deux tirages, montrés l'un après l'autre** : 1) 30 % (50 % si l'une tient le **Noyau de fusion**, breloque qui se brise) → l'exclusive, au niveau moyen des deux, avec leur première capacité, leurs passifs et leurs tirs ; les parents disparaissent. 2) Sinon un parent est perdu (une chance sur deux chacun) et l'autre ressort ; 40 % → il gagne un tir.
- Tir gagné : le **tir de fusion** si la paire a une recette, sinon un tir modifié d'un type du parent perdu. Sans recette, pas de premier tirage (et le Noyau n'est pas consommé).
- Les breloques des créatures perdues reviennent dans le sac. Un parent chromatique donne 50 % de chances que l'exclusive le soit aussi (100 % avec deux) ; sinon la chance normale.
- Chances affichées, jamais le résultat. Nombres tirés à la création de la salle (`r.fus`), résultat enregistré **avant** l'animation.
- Exclusives (outils/lot15.py), n° 152 à 157 : jamais en rencontre, œuf, échange ni combat ; comptées à part des 151. Recettes gardées dans l'encyclopédie (onglet Fusions).

| Recette | Créature | Tir de fusion |
|---|---|---|
| Feu + Électrik | 152 Mastobus | **Lance-roquettes** : la salve devient une roquette qui accélère, explose (86 px) et brise les rochers |
| Glace + Feu | 153 Givraise | **Choc thermique** : un tir de givre, un de braise ; la braise fait éclater une cible givrée |
| Eau + Électrik | 154 Voltocampe | **Court-circuit** : l'arc saute jusqu'à 7 ennemis |
| Vol + Acier | 155 Faucisaille | **Scie volante** : part, tourne 0,9 s au bout, revient |
| Spectre + Psy | 156 Marionombre | **Main fantôme** : perçante, dirigée en vol avec la visée |
| Plante + Poison | 157 Véneflore | **Spores** : dégâts dans la durée, gagnent les voisins |

- Un tir de fusion ne s'obtient **que** dans la machine (ni CT, ni niveau) et se cumule avec les tirs modifiés.
- Mesuré : environ 1,1 à 1,6 fois le tir normal sur une cible seule, 1,5 à 3 fois sur un groupe.
- La machine est entièrement solide (on en fait le tour, un passage reste libre derrière) ; elle arrête les tirs, sauf ceux qui traversent les murs.
- Anciennes parties : une salle de pension devient une machine ; une créature restée en pension revient à l'escalier dès qu'il y a une place.
- **Mode test** : 5e onglet « Fusion » (exclusives, résultats au choix, et « Aller dans une salle de fusion »).

## Texte des boss
Une seule touche (n'importe laquelle, ZQSD compris) ou un clic passe le texte, même s'il n'est pas fini d'écrire. La première demi-seconde et les touches gardées enfoncées sont ignorées, pour ne pas le rater en entrant dans la salle.

## Génération 2 (jeu/gen2.js, data/gen2.js, tests/test_gen2.py) : mode test seulement
- 105 créatures, n° 159 à 263, dans une table à part (`G2`) : aucun tirage au sort, compteur ou page du bestiaire ne les voit. En partie normale, elles n'existent pas.
- Mode test (² ou F9), onglet « Gén. 2 » : choisir une créature, puis « Rejoint l'équipe », « Remplace la jouée », « Sauvage ici » ou « Ennemi ici ».
- Mêmes règles que les autres : statistiques selon le type et la rareté, capacités, passifs et tirs de leurs types, évolutions (Nv 7 et 16 pour trois formes, Nv 9 à 11 pour deux), chromatiques. Une attaque et un K.O. animés par famille (`G2STY`).
- Les 12 nouvelles évolutions de la génération 1 (`G2EV`) n'ont lieu qu'en mode test : Nv 20 après une deuxième forme, Nv 16 sinon.
- Dessins dans `outils/lot17.py` à `lot27.py` ; `outils/gen2_vers_jeu.py` refait data/gen2.js. Changer l'ordre des familles change les numéros : à ne plus faire une fois la route ouverte.
- Une évolution en mode test ne s'inscrit plus au bestiaire (corrigé en même temps).

### Créature commune de la première couche (tests/test_route2_commun.py)
- Demandé par l'auteur : à la couche 1, après la vague 3, une créature commune de la génération 2 (types de la forêt) apparaît seule dans la salle, avec un cœur au sol. On la capture comme les autres ; capturée, partie ou K.O., la pause vient ensuite. Tirée à l'arrivée dans la couche et enregistrée ; une seule fois.
- Fermer le jeu pendant la capture ramène au dernier moment calme, comme en plein combat.

### Créatures rares et machine de fusion sur la route 2 (tests/test_route2_rares.py)
- **Créatures rares** : les 12 sans évolution et les 12 nouvelles évolutions de la génération 1. Une vague bonus sur 4 en propose une (nom doré « créature rare »), selon les types de la couche, d'abord celles qui manquent au bestiaire ; les évolutions seulement dès la 2e couche. Elle vient seule, à la fin : les ennemis de la vague sont ordinaires. Tirée à l'arrivée dans la couche.
- **Bisonceau et Basaltaure** rejoignent les vagues et le bonus de la Forge abandonnée (`plus` dans RTL).
- **Machine de fusion** à la 5e couche (Cimetière des dragons), sous la salle de la breloque : toujours là, ouverte, une seule fusion, mêmes règles que sur la route 1. Tirage fait à l'arrivée dans la couche et enregistré (`F.fus`).

### Succès de la route 2 (jeu/succes-route.js, tests/test_succes_route.py)
| Succès | Condition | Récompense |
|---|---|---|
| Nouvelle route | entrer par le passage | Lanterne sourde : +15 % sur les ennemis à plus de la moitié de leurs PV |
| Sous-bois / Dernière braise / Repos des dragons | géant des couches 2 / 4 / 6 | CT Nuée d'ombres (6 corbeaux) / CT Tourelle (8 s) / Tir d'os (reviennent quand on arrête de tirer, 45 %) |
| Au bout de la route | libérer le dresseur | Cupule du dresseur : une Super Cupule par couche |
| Tueur de géants / Les dix géants | 5 / 10 différents, cumulés | Dent de géant : boss +40 %, autres −10 % / Cœur de géant : tirs ×2, Force +30 %, plus gros, vitesse −10 % |
| Sans une égratignure | un géant sans être touché | Verre intact : +30 % tant que pas touché dans la salle |
| Gourmand | 5 vagues bonus sur une route | Éclat noir : +3 % par ennemi vaincu dans la salle, max +30 % |
| Il se souvient | le dresseur seul, toujours dans la couleur | CT Souvenir : dernière capacité d'une autre créature de l'équipe |
| Carnet entamé / bien rempli / Maître de la nuit | 35 / 70 / 105 | Carnet de route (+25 % XP, +10 % capture) / Tir des deux lunes (30 %) / Pacte de la nuit (une vague bonus sur deux est rare) |

- Sur la route, Verre intact et Éclat noir repartent de zéro à chaque pause (la grande salle ne se quitte pas).
- **Par le passage, la route est une vraie partie** : captures, temps, ennemis, succès comptent. Lancée depuis le mode test : rien. Les couches de la route ne valident pas Mi-chemin, Grandes profondeurs ni Roc inébranlable, et ne changent pas « Couche la plus profonde ».
- Statistiques : deuxième page « Route 2 » (jeu/stats-route.js) ; compteurs r2run, r2win, r2lose, r2deep, r2wave, r2bon, r2best, gt:<géant>.
- Mode test, onglet « Route 2 » : chaque récompense à essayer.

### Bestiaire de la génération 2 (jeu/bestiaire2.js, tests/test_bestiaire2.py)
- Deux onglets dans le bestiaire : « Génération 1 » (les 151, fusions, Bigarou) et « Génération 2 » (105, compteur à part). Les succès et la jauge des 151 ne changent pas.
- L'onglet se montre une fois les trois oiseaux capturés, dès qu'une créature de la génération 2 est connue, ou à la personne qui a créé le jeu. En pause sur la route 2, il s'ouvre directement.
- Croisée : ennemi, sauvage, évolution, géant, créatures du dresseur perdu. Capturée : capture ou évolution. **Rien n'est noté en mode test** (ni rencontre ni capture, les deux générations).
- Leur apparence ne se modifie pas. Les 12 nouvelles évolutions de la génération 1 se font sur la route 2 (et en mode test) ; la fiche de l'ancienne forme ne les montre qu'une fois rencontrées.

## Route 2, première couche : la Forêt de nuit (jeu/route2.js, tests/test_route2.py) : mode test seulement
- Mode test, onglet « Boss », « ▶ Route 2 · 1 : Forêt de nuit » (avec ou sans deux renforts de la génération 2, au niveau choisi). Remplace la couche 2 : même difficulté, mêmes prix. La partie est enregistrée aux moments calmes (voir « Sauvegarde pendant la route 2 »).
- **Salles** : grande salle centrale avec un cristal noir ; boutique à gauche, breloque à droite, CT en bas derrière une grille (un Passe-partout), porte de sortie en haut.
- **Carte** : toutes les salles sont visibles dès l'arrivée sur la mini-carte et sur Tab, même pendant les vagues et le boss (demandé par l'auteur, vaut pour toutes les couches de la route). Un dessin par salle : cristal (crâne pendant le boss), pièce, breloque, disque de CT avec son cadenas ; une flèche en haut quand la sortie est ouverte.
- **Vagues** : on frappe le cristal. 10 vagues : 6 ennemis (vagues 1 à 3), 8 (4 à 6), 10 ensuite, soit 82 en tout ; doublé après l'essai de l'auteur (« bien trop peu ») (deux espèces, types Ténèbres, Insecte ou Plante ; formes évoluées dès la vague 5 ; un champion à la vague 10), en groupes de 3 ou 4 toutes les 3,5 s, chacun d'un autre côté, annoncés au sol 1,1 s avant. Vague vidée : la suivante part. Pas finie en 15 s : la suivante arrive quand même, sans dépasser 20 ennemis.
- **Pauses** après les vagues 3, 6, 9 et 10, salle vide : portes ouvertes, 3 pièces et un cœur ; elles comptent comme une salle nettoyée (évolutions, recharges en salles).
- **Boss géant** au hasard : le cristal se brise. Dégâts de la couche, vraie défaite. Vaincu : grosse pièce, Super Cupule, 2 cœurs, porte ouverte.
- **Vague bonus** facultative : silhouette et types visibles ; toucher l'éclat deux fois. 12 ennemis, puis la créature sauvage à capturer (règles habituelles).
- Chaque ennemi de vague donne ×0,37 d'expérience et 29 % du butin habituel : ils sont nombreux, le total reste celui d'avant. Mesuré par un robot (équipe de 3 au Nv 5, 7 minutes au plus) : aucune défaite sur 12, 5 à 27 coups reçus, créature jouée au Nv 7 environ.
- **Géants** : l'ordre est tiré au départ de la route, jamais deux fois le même.
- **Génération 2 d'abord, génération 1 plus rarement** (décidé par l'auteur, « pour combler et varier ») : une vague sur deux accueille une espèce de la génération 1, une créature par groupe, soit environ un ennemi sur sept. Jamais d'Acier, de légendaire ni de forme finale. Types : Forêt de nuit Insecte, Plante, Poison ; Cœur de la forêt Spectre, Psy, Fée ; Forge Électrik, Combat, Feu ; Fonderie Feu, Combat, Spectre ; Cimetière Glace, Dragon, Fée ; Ossuaire Dragon, Spectre, Glace ; Seuil Spectre, Fée, Psy (`inv` et `rtInv`). La créature à capturer de la vague bonus et les géants restent de la génération 2.
- **Ennemis cerclés de clair** sur toute la route, pour se détacher du sol sombre.

## Route 2, deuxième couche : le Cœur de la forêt (fiche `RTL[1]` de jeu/route2.js, décor `route2:` de jeu/foret.js) : mode test seulement
- On y arrive par la porte du haut de la Forêt de nuit (`rtNext`) ; on en sort par un gouffre, vers la Forge, même sans faire la vague bonus. L'équipe, ses blessures et le sac suivent ; mêmes effets qu'un changement de couche ordinaire. Le chemin se referme derrière. On peut aussi y aller directement : mode test, onglet « Boss », « ▶ Route 2 · 2 ».
- **Décor** : la même forêt, plus corrompue. Terre violette, champignons mauves géants, cristaux noirs qui percent le sol, cercle de dalles autour du cristal, toiles, camp déchiré. Lucioles bleu-vert, pour ne pas les confondre avec des tirs.
- **Salles** : boutique à droite, breloque à gauche, CT derrière la breloque (grille, un Passe-partout).
- **Vagues** : 7 ennemis (1 à 3), 9 (4 à 6), 10 ensuite, soit 88 ; types Ténèbres, Spectre ou Psy ; formes évoluées dès la vague 4. ×0,35 d'expérience, 29 % du butin.
- Mesuré par un robot qui n'achète rien et ne capture rien, équipe de 3 arrivée au Nv 7 ou 8 : 5 défaites sur 12 avant la fin des vagues (0 à la première couche). Starter seul : il ne tient pas. À juger par l'auteur.
- Ajouter une couche : une fiche dans `RTL` (nom, décor, types, ennemis, plan des salles) et son décor dans foret.js.

## Route 2, troisième couche : la Forge abandonnée (fiche `RTL[2]` de jeu/route2.js, décor jeu/forge.js) : mode test seulement
- **On y descend** : à la fin du Cœur de la forêt, il n'y a pas de porte en haut. Le géant vaincu, le sol s'effondre et un gouffre s'ouvre (`out:'trou'`) ; on marche dedans et on glisse (écran de descente du jeu ordinaire). Pendant la vague bonus, des ronces le ferment.
- **Décor** : dalles et plaques de fer, fours presque éteints, rigoles de métal vers la fosse de coulée où est planté le cristal, enclumes, charbon, wagonnet de Cupules noircies, chaînes, étincelles. Portes de fer rivetées, fermées par un rideau d'acier.
- **Salles** : boutique en bas, breloque à droite, CT à gauche (grille, un Passe-partout), sortie en haut.
- **Vagues** : 6 ennemis (1 à 3), 8 (4 à 6), 10 ensuite, soit 82, plus solides que dans la forêt ; types Acier, Électrik ou Combat ; formes évoluées dès la vague 4. ×0,4 d'expérience, 34 % du butin.
- **Boucliers d'Acier** (toute la route) : une seule espèce à bouclier par vague, une créature par groupe au plus. Sans cette règle, dix boucliers avançant ensemble faisaient un mur imperçable (vu au robot).
- Mesuré par un robot, équipe de 3 en forme au Nv 10, sans boutique, 7 minutes au plus : 8 défaites sur 36 (couche 1 au Nv 5 : 0 ; couche 2 au Nv 8 : 6 à 12 selon la série). À juger par l'auteur.

## Route 2, quatrième couche : la Fonderie noire (fiche `RTL[3]` de jeu/route2.js, décor `forge2:` de jeu/forge.js) : mode test seulement
- On y arrive par la porte du haut de la Forge abandonnée ; on en sort par un gouffre, vers le Cimetière des dragons.
- **Décor** : la même forge, rongée par les cristaux. Métal violet sous des grilles (sans danger, on marche dessus), fours violets, murs éventrés, creuset renversé, engrenage tombé, tas de Cupules noircies, cendres.
- **Salles** : boutique à gauche, breloque à droite, CT derrière la breloque (grille, un Passe-partout).
- **Vagues** : 8 ennemis (1 à 3), 10 ensuite, soit 94 ; types Acier, Ténèbres ou Combat ; formes évoluées dès la vague 3. ×0,35 d'expérience, 30 % du butin.
- **À savoir** : le type Feu a été essayé puis retiré. Ses deux seules petites espèces de la génération 2 sont Bisonceau (Roche) et Échassin (Spectre) ; en nombre, leurs rochers et leurs fantômes battaient le robot 33 fois sur 36. À garder en tête pour le Cimetière des dragons (type Sol, espèces Roche).
- Mesuré par un robot, équipe de 3 en forme au Nv 12, sans boutique, 7 minutes au plus : 2 défaites sur 36, mais 23 essais pas finis à temps ; il ne sait pas contourner les boucliers d'Acier et tire de face. Avec les invités de la génération 1, même mesure sur les quatre couches : 0, 8, 6 et 8 défaites sur 24. Durée réelle à juger par l'auteur.

## Route 2, cinquième couche : le Cimetière des dragons (fiche `RTL[4]` de jeu/route2.js, décor jeu/cimetiere.js) : mode test seulement
- On y tombe par le gouffre de la Fonderie noire ; on en sort par la porte du haut, vers le Grand Ossuaire.
- **Décor** : sable ridé par le vent, falaises rouges où dort un squelette géant, crâne de dragon, cage thoracique, nid d'œufs brisés, trois petites tombes avec les Cupules des créatures que le dresseur a abandonnées. Le cristal a poussé dans un grand nid d'os. Portes en défenses, fermées par des côtes et des ronces. Du sable vole.
- **Salles** : boutique à gauche, breloque en bas, CT à droite (grille, un Passe-partout).
- **Vagues** : 6 ennemis (1 à 3), 8 (4 à 6), 10 ensuite, soit 82 ; types Dragon, Glace ou Sol ; invités de la génération 1 Glace, Dragon ou Fée ; formes évoluées dès la vague 4. ×0,4 d'expérience, 36 % du butin.
- **Les coups font plus mal** à partir d'ici (3 au lieu de 2), comme dans le jeu de base à la couche 6.
- **Roche comptée comme l'Acier** (toute la route) : une seule espèce « lourde » par vague, une par groupe au plus, pour éviter les pluies de rochers.
- Mesuré par un robot, équipe de 3 en forme au Nv 14, sans boutique, 7 minutes au plus : 9 défaites sur 36.

## Route 2, sixième couche : le Grand Ossuaire (fiche `RTL[5]` de jeu/route2.js, décor `cim2:` de jeu/cimetiere.js) : mode test seulement
- On y arrive par la porte du haut du Cimetière des dragons ; on en sort par un gouffre, vers le Seuil de la source.
- **Décor** : le même cimetière, gagné par la corruption. Le squelette entier d'un dragon est couché en travers de la salle ; le cristal noir a poussé à la place de son cœur. Sable violet, cristaux sur les os, œufs éclatés par les cristaux, longue rangée de tombes.
- **Salles** : breloque à droite, boutique derrière elle, CT à gauche (grille, un Passe-partout).
- **Vagues** : 8 ennemis (1 à 3), 10 ensuite, soit 94 ; types Dragon, Ténèbres ou Glace ; invités de la génération 1 Dragon, Spectre ou Glace ; formes évoluées dès la vague 3. ×0,35 d'expérience, 32 % du butin.
- **À savoir** : Spectre a été essayé comme type principal puis retiré (23 défaites sur 36 au robot, presque toutes dues aux fantômes) ; il ne vient plus qu'en invité.
- Mesuré par un robot, équipe de 3 en forme au Nv 16, sans boutique, 7 minutes au plus : 11 défaites sur 36.

## Route 2, septième couche : le Seuil de la source (fiche `RTL[6]` de jeu/route2.js, décor jeu/seuil.js) : mode test seulement
- On y tombe par le gouffre du Grand Ossuaire ; on en sort par la porte du haut (vers la Source).
- **Décor** : une île de dalles grises qui flotte dans le vide ; la source aspire les couleurs. Des restes des couches traversées se dissolvent (champignon, enclume, os et œuf, tente du dresseur, son carnet aux pages envolées), avec un peu de leur couleur autour. Dalle gravée au centre, cristaux noirs partout. Dans le vide, des îlots montent et descendent (`anim`).
- **Salles** : boutique à droite, breloque en bas, CT à gauche (grille, un Passe-partout).
- **Vagues** : 8 ennemis (1 à 3), 10 ensuite, soit 94 ; types Fée, Ténèbres ou Psy ; invités de la génération 1 Spectre, Fée ou Psy ; formes évoluées dès la vague 3. ×0,35 d'expérience, 32 % du butin.
- Mesuré par un robot, équipe de 3 en forme au Nv 18, sans boutique, 7 minutes au plus : 12 défaites sur 36.

## Route 2, huitième et dernière couche : la Source, le dresseur perdu (jeu/perdu.js, images jeu/perdu-dessin.js, décor `source:` et `sourcelib:` de jeu/seuil.js, tests/test_perdu.py) : mode test seulement
- Équipe et déroulé validés par l'auteur. Pas de vagues : une grande salle presque vide, un puits dont on ne voit jamais le fond, une boutique à gauche. Le dresseur tourne le dos ; rien ne commence tant qu'on ne va pas lui parler.
- **Ses quatre créatures**, une par une, toujours les mêmes : Grimoth, Molosiècle, Dracolys, Huissombre. PV à la mesure de l'équipe du joueur. Pendant ce temps, il lance des Cupules noires (cercle au sol, puis étoile de tirs).
- **Répit** : portes ouvertes, trois cœurs, boutique. On revient lui parler quand on est prêt.
- **Lui, seul** (moteur des géants, Ténèbres / Psy) : Cupules, lignes de cristaux qui percent le sol, et l'Oubli : tout devient gris sauf deux ou trois cercles de couleur, il faut être dedans. Après l'Oubli il tombe à genoux : dégâts doublés. En colère sous la moitié des PV : les souvenirs de ses créatures traversent la salle.
- **On ne l'achève pas** : à zéro PV il est à genoux, on le touche, les cristaux tombent, les couleurs reviennent, ses créatures le rejoignent. Il ne dit qu'une phrase sur la source : elle ne prend rien de force, elle attend qu'on oublie.
- **Dernière image** : le puits, une ombre qui glisse, « Tout en bas, quelque chose a bougé. » La source n'est jamais montrée.
- La couche garde les règles de la couche 8 (la couche 9 du jeu ordinaire a les siennes). `GTD.perdu` est non énumérable : jamais tiré parmi les géants, absent du menu.
- Mesuré par un robot, équipe de 3 en forme au Nv 16 ou 20, sans boutique : 18 victoires sur 24, en 3 à 5 minutes.

## Sauvegarde pendant la route 2 (jeu/route2-sauvegarde.js, tests/test_route2_sauvegarde.py)
- Demandé et validé par l'auteur. Enregistrée dans les moments calmes : arrivée dans une couche, pauses (vagues 3, 6, 9, 10), après le géant, après la vague bonus, et chez le dresseur perdu avant la première parole et pendant le répit. Jamais en plein combat : on reprend au dernier moment calme.
- **Anti-rechargement** : géants, créature bonus (et chromatique ou non), breloque, CT, étals et paniers sont déjà tirés et gardés.
- La partie normale est gardée à côté (`rtb`). Elle reprend sa place à la fin, à la défaite (tout de suite, même si on ferme sur l'écran de défaite) ou avec **« Quitter la route 2 »** (menu Pause, à la place de Succès, deux validations).
- Sauvegarde de route illisible : la partie normale est rendue.
- **Corrigé pour tout le jeu** : reprendre une partie après avoir visité une grande salle retirait toute la couche au sort (tests/test_reprise_grande_salle.py).

## Passage vers la route 2 (jeu/passage.js, tests/test_passage.py)
- **Décidé par l'auteur** : dans la salle de départ de la couche 1, une fois les trois oiseaux légendaires capturés (cumulés sur la sauvegarde). On ne peut le prendre qu'au tout début : quitter la salle le referme (ronces) pour toute la partie.
- Une arche de racines dans le mur du haut ; on y entre en marchant. Un message prévient en s'approchant.
- **« En construction » tant que la route n'est pas finie** (demandé par l'auteur ; `PAS_OUVERT`) : avec les trois oiseaux, l'arche se voit mais elle est barrée par des planches et un panneau, dans les parties normales comme en mode test. Sans les trois oiseaux, rien ne se voit. La route s'essaie par le mode test, onglet « Boss » ; sans renforts et au Nv 1, c'est la même arrivée que par le passage. Mettre `PAS_OUVERT` à true pour l'ouvrir.
- Arrivée par le passage : difficulté de la couche 1, équipe telle quelle (souvent un starter seul au Nv 1), mêmes vagues. Mesuré par un robot, starter seul : 8 défaites sur 12 avant la fin des vagues. À juger par l'auteur.

## Confort (jeu/confort.js, tests/test_confort.py)
- **Récompenses au choix** (objets de boss, breloques de l'arène) : des socles vides dans un cercle de lumière. Les objets n'apparaissent qu'au bout de 1,2 s, et seulement quand la créature est loin de tous les socles (96 px) ; trop près, le cercle est rouge et dit « Écarte-toi ».
- **Équipe pleine** : choisir une créature à relâcher ouvre une confirmation (qui part, qui prend sa place, breloque rendue au sac, avertissement si elle est chromatique). « Non » est choisi d'avance ; Échap ou un clic à côté : revenir.
- **Inverser A et E** : touche V en jeu ou dans la fiche, ou bouton « A ⇄ E » (onglets Fiche et Pouvoirs). Chaque capacité garde sa recharge. Il en faut deux.

## Économie : or et Cupules
Règle : de quoi s'offrir **à peine une breloque par couche** (18 + 2 × couche pièces), et 2 ou 3 Cupules. Les prix de la boutique n'ont pas bougé.
- Ennemi (`lootP`, jeu/couches.js) : une pièce 80 % du temps et une Cupule 13 % en couche 1 (peu d'ennemis) ; ensuite 40 % et 4 % en couche 2, jusqu'à 20 % et 1 % en couche 8. Les chances baissent car il y a de plus en plus d'ennemis. Élite ou champion : 2 pièces, Cupule 14 % ou 12 %. Garde de prison ou créature sauvage vaincue : 1.
- Boss vaincu : 1 grosse pièce (5) et 1 Super Cupule ; boss en fuite : 2 pièces. Rocher cadeau : 5. Salle secrète : 10. Breloque en double : 5.
- Mesuré (salles de combat + boss, hors coffres et salles spéciales) : environ 14 pièces en couche 1, 27 en couche 5, 25 en couche 8 (avant : 35, 121, 140) ; 2 à 3,5 Cupules (avant : 4 à 19).
- tests/test_equilibre.py surveille ces chiffres.

## Type Feu
Deux flammes par tir : la force de chaque flamme est de 0,88 (avant 1,3). Le starter Feu et ses évolutions font environ 1,4 fois les dégâts des deux autres (avant : 2 fois), avec une portée courte. S'applique à toutes les créatures de type Feu.

## Fiche : onglet Pouvoirs (jeu/fiche-pouvoirs.js)
Capacités, tirs (ceux de fusion d'abord, en turquoise), passifs, breloque et bonus chromatique, avec l'effet écrit en entier ; ↑ ↓ ou molette pour défiler. Dans Fiche, un bouton « 5 tirs · 6 passifs » y mène.

## Pause
Succès : le même écran que dans le menu de sauvegarde ; Échap ou un clic ramène à la pause, la partie ne bouge pas. Bestiaire et Encyclopédie s'ouvrent depuis la pause, en consultation seulement (pas de modification du dessin, pas d'import ni d'export) ; Échap revient à la pause.

## D'où vient la puissance : chaque source a son rôle
Un tir était proposé à chaque niveau, offert par chaque boss et présent dans une CT sur cinq : ils s'empilaient et le jeu devenait facile. **Pas de limite du nombre de tirs** (décision de l'auteur) : ils sont devenus rares.

| Source | Donne |
|---|---|
| Niveaux | une capacité ou un passif de son type, un **talent**, puis l'un ou l'autre ; un tir à la place une fois sur 8 (`NIV_TIR`) |
| CT | capacité ou passif de tout type ; un tir environ 9 % du temps (`CT_TIR`) |
| Salle au trésor | un tir annoncé (40 %, à la créature qui le ramasse), une breloque (30 %) ou une CT (30 %) |
| Boss vaincu | trois **objets de boss**, un seul à prendre ou aucun ; plus de tir offert |
| Arène, fusion | inchangées |

## Talents (jeu/talents.js)
Choisis en montant de niveau, trois rangs (I à III), gardés dans `m.tal`. La carte dit toujours **Individuel** (doré) ou **Équipe** (turquoise).
- **Individuels**, par rang : Affinité (un type précis : +15 % de dégâts), Entraînement (2 points d'un coup dans une stat, sans rang), Peau épaisse (+2 PV max), Œil vif (+5 % de critiques), Second souffle (capacités 8 % plus rapides).
- **Équipe**, par rang : Dompteur (+8 % de capture), Sang-froid (+3 s pour capturer), Récupérateur (20 % de chances de récupérer une Cupule ratée), Bannière (toute l'équipe, un type précis : +8 % de dégâts) ; et pour **les autres seulement** : Meneur (Force +6 %), Entraîneur (Cadence +5 %), Protecteur (+1 PV max définitif), Mentor (XP +15 %).
- Un talent d'équipe s'arrête quand la créature est K.O. (sauf les PV de Protecteur). Seule dans l'équipe, une créature ne se voit pas proposer les talents « pour les autres ».
- Affinité propose les types de la créature et de ses tirs ; Bannière, les types présents dans l'équipe.
- Une fusion garde le meilleur rang de chaque talent des deux parents.

## Objets de boss (jeu/talents.js, dessins outils/reliques.py → data/reliques.js)
Dix-huit objets (douze dès le départ, six à débloquer) : une stat monte, une autre baisse. **Entre eux, ils s'additionnent** (+20 % et +15 % = +35 %) et une stat ne descend jamais sous 40 % à cause d'eux. Les PV max ne passent jamais sous 3. Permanents, pour **toute l'équipe** (`G.rel`), nouveaux venus compris. Un objet pris ne revient pas dans la partie. Tirés à la création de la couche (`r.rel3`). On ne peut le prendre qu'après s'en être écarté, pour ne pas choisir par accident à la fin du combat.

| Objet | Bonus | Malus |
|---|---|---|
| Griffe d'obsidienne | Force +20 % | Vitesse −12 % |
| Sablier renversé | Cadence +20 % | Force −12 % |
| Plume de martinet | Vitesse +15 % | PV max −2 |
| Cœur de pierre | PV max +4 | Vitesse −10 % |
| Longue-vue fêlée | Portée +30 % | Cadence −12 % |
| Ressort rouillé | Vitesse des tirs +35 % | Portée −10 % |
| Enclume de poche | Force +15 % | Vitesse des tirs −20 % |
| Masque de Croquette | Coups critiques +12 % | PV max −3 |
| Bougie noire | Capacités : dégâts +30 % | Cadence −12 % |
| Montre trop pressée | Capacités : recharge +25 % | PV max −3 |
| Trèfle fané | Esquive +12 % | Force −12 % |
| Aimant tordu | Chances de capture +20 % | Vitesse −10 % |
| Gourde percée | PV max +8 | Force −25 % |
| Métronome fou | Cadence +35 % | Portée −30 % |
| Lentille noire | Portée +50 % | Vitesse −20 % |
| Dé pipé | Coups critiques +25 % | Force −20 % |
| Ailes de papier | Vitesse +30 % | PV max −4 |
| Couronne fêlée | Force +45 % | PV max divisés par 2 |

## Personnages jouables et succès (jeu/defis.js, liste dans jeu/succes.js)
Dix personnages : Feuillon, Braisou et Goutto dès le départ, puis sept à gagner. L'écran de choix montre la condition et la progression.

| Personnage | Succès | Condition |
|---|---|---|
| Moa | Libératrice | première victoire contre le boss final |
| Briloi | Roc inébranlable | finir la couche 6 sans aucun K.O. dans l'équipe |
| Spectrel | Passe-muraille | salle secrète de 6 couches dans la même partie |
| Zapik | Éclair insaisissable | 3 boss sans prendre un coup dans la même partie |
| Tépius | Gladiateur parfait | arène sans être touché, couche 5 ou plus |
| Kabayne | Collectionneuse | 100 espèces au bestiaire (fusions non comptées) |
| Fua | Légende du donjon | boss final en Aguerrie |

- **Donjon, récompenses changées** : Mi-chemin → Gourde percée ; Chasseuse de champions → Métronome fou ; Spéléologue → Lentille noire ; Mythe vivant demande les quatre légendaires. « Premiers pas » est retiré.
- **Donjon, nouveaux** : Alchimiste (première fusion) → Dé pipé ; Grand œuvre (6 créatures de fusion) → Fiole dorée ; Au sommet de son art (talent au rang III) → Ailes de papier ; Esprit d'équipe (5 talents d'équipe différents en même temps) → Tir arc-en-ciel ; Les mains vides (boss final sans aucun objet de boss) → Couronne fêlée.
- **Objets de boss extrêmes**, tirés seulement une fois débloqués : Gourde percée, Métronome fou, Lentille noire, Dé pipé, Ailes de papier, Couronne fêlée (valeurs dans « Objets de boss »).
- **Fiole dorée** : tenue par l'une des deux créatures à fusionner, second tirage à 60 % au lieu de 40 %. Elle ne se brise pas.
- **Tirs gagnés en succès** : ils sortent aussi en salle au trésor.
- **Déjà acquis** : personnages et récompenses obtenus avec les anciennes conditions restent débloqués (`x:…` dans la sauvegarde, repère `v2`). Une partie commencée avant la mise à jour ne valide ni « sans K.O. » ni « sans objet ».
- Suivi d'une partie : `G.defi` (salles secrètes, boss sans coup, K.O.), gardé au rechargement. Test : tests/test_defis.py.

## Succès de victoire (jeu/victoires.js)
95 succès en six rubriques : Personnages (8), Donjon (16), Victoires (10), Starters (28), Légendaires (20), Route 2 (13).

- **Carnet des types** : 17 cases (tous les types sauf Ténèbres, qui n'a aucune créature). Gagner avec quatre créatures d'un même type allume la case, **même plusieurs fois la même espèce** ; un double type compte pour ses deux types. 1 case → Foulard de clan ; 5 → Totem ; 17 → **Bigarou**, le caméléon jouable.
- Toutes les couleurs (8 types dans l'équipe) → Ruban multicolore ; Petits mais costauds (aucune évolution) → Caillou têtu ; Les trois amis (familles des 3 starters) → CT Triade ; Main de fer (aucun tir modifié) → Gant de fer ; Poches vides (aucun achat, bénédiction comprise) → Bon d'achat ; Contre-la-montre (moins de 45 min de jeu) → Sandales du vent ; Tous champions (une victoire avec chacun des 10 premiers personnages) → **Partie de légende** (les légendaires capturés rejoignent l'écran de choix). Une partie commencée avec un légendaire est **pour le plaisir** : aucun succès, aucun compteur de succès, aucune victoire comptée (Dame Brume comprise) ; les captures vont au bestiaire.
- L'équipe est vérifiée devant la grande porte **et** à la victoire.
- **Maître du bestiaire** (151 créatures, fusions non comptées) → chromatiques deux fois plus fréquents, pour toujours, légendaires compris.
- **Deux succès par starter, en Aguerrie** : le garder dans l'équipe jusqu'au bout → un pouvoir ; gagner avec lui seul (règle de « Seuls contre tous ») → sa version **chromatique**, au choix à chaque partie (bouton ✦ ou touche C). Seul le starter d'origine compte ; le jeu prévient avant de le relâcher, l'échanger ou le fusionner.
- **Les chromatiques des starters (et de leurs évolutions) sont introuvables en jeu** : rencontres, prisons, échanges, cuves.

| Starter | Pouvoir gagné en Aguerrie |
|---|---|
| Feuillon | CT Ronces : cercle qui repousse et pique, 5 s |
| Braisou | CT Mur de feu : ligne de flammes, 5 s |
| Goutto | Tir bulle : un tir sur 6 enferme l'ennemi |
| Moa | Tir changeant : un type au hasard à chaque tir |
| Briloi | CT Carapace de roc : annule 2 coups, puis explose |
| Spectrel | CT Possession : une créature ennemie se bat pour soi, 7 s |
| Zapik | Tir relais : balises reliées par la foudre |
| Tépius | CT Contre parfait : annule et renvoie le coup, fenêtre de 0,6 s |
| Kabayne | Tir verglas : traînée de glace qui ralentit |
| Fua | Tir du dragon : tous les 10 tirs, un dragon traverse la salle |
| Bigarou | Tir caméléon : prend le meilleur type contre la cible, −25 % de dégâts |
| Clapet | Tir clou : chaque tir plante un clou ; au 5e, la foudre tombe (2 fois le tir, paralyse sauf les boss) |
| Fossette | CT Double d'ombre : 8 s, prend l'ennemi à revers, tire et avale les tirs qui la touchent |
| Pandouce | CT Moulinet : 3 s, frappe de près et renvoie les tirs ennemis |

### Starters de la génération 2 (jeu/starters2.js, tests/test_starters2.py)
- Un par oiseau capturé : Pétaix → Clapet, Oumoark → Fossette, Quazuix → Pandouce (seconde récompense du succès de capture ; acquis tout de suite si l'oiseau est déjà capturé). Jouables sur les deux routes.
- Mêmes règles que les autres : deux succès en Aguerrie, chromatique introuvable ailleurs. « Tous champions » reste sur les 10 premiers personnages ; Ténèbres n'est pas dans le Carnet des types.

## Pouvoirs irisés (jeu/pouvoirs-starters.js)
Capturer un légendaire chromatique débloque son second pouvoir en CT, en plus de la breloque ; le chromatique capturé connaît les deux. Une créature peut porter les deux.
- Pétaix : Œil du cyclone · Oumoark : Pluie de braises · Quazuix : Grand gel · Lupior : Permutation · Croo : Farce (secret).
- Les boss et leurs dresseurs ne sont ni figés, ni échangés, ni repoussés, ni possédés : dégâts ou ralentissement seulement.

## Bigarou (jeu/bigarou.js, dessin outils/lot16.py)
- Espèce n° 158, unique : jamais rencontrée, hors des 151 et des fusions. À chaque couche, il change de type : couleurs, façon de tirer, faiblesses et pouvoirs proposés. L'ordre est tiré au début de la partie et sauvegardé.
- **Mode test**, onglet « Nouveaux » : chaque pouvoir et tir des starters, les pouvoirs irisés, et « Jouer Bigarou ».

## Téléphone et tablette (jeu/tactile.js)

- Même jeu, même lien, même sauvegarde. Les commandes tactiles sont là dès le chargement sur un écran tactile, ou au premier toucher ; une vraie souris ou un vrai clavier les retire.
- **Paysage** : image au centre, commandes dans les marges (transparentes par-dessus l'image sur tablette). **Portrait** : image en haut, commandes dessous. Si l'écran du téléphone ne tourne pas, le bouton ↻ des menus fait pivoter l'image.
- **Pouce gauche** : bouger. **Pouce droit** : viser et tirer. Les manches se placent sous le pouce et le suivent.
- **Cupule** : le bouton la prend en main, le pouce droit vise (pointillés), relâcher la lance. Bouton « Sorte » s'il y a plusieurs sortes.
- Boutons : capacités A et E (avec leur recharge), Baie Boum, Équipe (fiche), Carte, Changer, Pause. Toucher un portrait change de créature. Menus : flèche de retour en haut à gauche.
- **Sac** : glisser défile, toucher choisit, appui long porte l'objet sur une créature. Guide et pouvoirs : glisser défile.
- Rien ne se valide pendant 0,35 s après un changement d'écran. Quitter la page met la partie en pause.
- **Plein écran** : Options, et bouton en haut à droite des menus (aussi sur ordinateur). Sur Android, l'écran passe en paysage. L'iPhone ne le permet pas aux sites : une aide explique l'icône sur l'écran d'accueil.
- Les textes qui citent des touches sont remplacés à l'affichage (`TCT`) ; la page « Commandes » du Guide a sa version tactile (`GTOUCH`).
- **Textes** : sur téléphone (image de moins de 800 px de large), les textes de moins de 20 px grossissent (`TZK`, `TZ` dans jeu/regles.js). Ceux qui déborderaient de leur cadre sont réduits juste ce qu'il faut (`tcFit`, `TCW`, `TCR`). Tablette et ordinateur : tailles d'origine.
- **Deux touchers** pour acheter chez un marchand : le premier choisit, le second confirme. Relâcher une créature ouvre une confirmation.
- Toucher une breloque en bas de l'écran pendant le jeu affiche son effet 4 s.
