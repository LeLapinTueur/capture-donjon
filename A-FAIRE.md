# À faire

## Retours de jeu (à modifier plus tard)

- **Parler aux marchands** : la fenêtre s'ouvre de trop loin. **Décidé par l'auteur : plus proche**, sans touche. Réduire la zone `inTalk` (`jeu/marchands.js`, aujourd'hui 64 px de chaque côté et 56 px devant l'étal) : il faut venir au comptoir, en face du marchand ; longer l'étal ne doit plus rien ouvrir.
- **Super Cupule (chapeau d'argent) trop efficace** : aujourd'hui ×2 (`BALLS.super.m`, `jeu/etat.js`). La baisser ; valeur à valider avec l'auteur (proposé : ×1,5). Mettre à jour l'encyclopédie et REGLES.md.
- **Clé de boss : la faire apparaître plus loin de l'escalier** (`bossEnd`, `jeu/boss.js`).
- **Objets de boss (3 socles) : pareil, plus loin de l'escalier** (`relDrop`, `jeu/talents.js`). Vérifier qu'ils ne se gênent pas avec la clé, le butin, les portes et Dame Brume.
- **Boutique, Rappel au choix** : choisir quelle créature K.O. ranimer (aujourd'hui la première de l'équipe, `jeu/couches.js` et `jeu/marchands.js`). Fenêtre de choix de l'équipe, Échap annule sans payer.
- **Boutique, deux nouveaux objets chez Mélisse** :
  - soin complet d'**une** créature au choix, plus cher que la Potion (proposé : « Nectar », 18 pièces ; créature debout seulement) ;
  - **50 pièces** : toute l'équipe debout et tous les PV rendus (nom proposé : « Grand festin »).
  - À prévoir : un seul de chaque par couche (proposé) ; étal de Mélisse à 6 lignes, donc à resserrer ; dessins, encyclopédie, REGLES.md. La Carte de membre (−20 %) s'applique. Un K.O. ranimé compte toujours comme un K.O. pour « Roc inébranlable ».
- **BUG, créature capturée perdue quand l'œuf éclot juste après** (équipe de 4). Cause trouvée : la capture met la créature dans `G.pending` et ouvre le choix, puis `joinTeam` (éclosion, 1,4 s plus tard, `jeu/salles-speciales.js`) écrase `G.pending` : la première disparaît sans choix. Attendu : choisir pour l'une, **puis** pour l'autre.
  - Correction : file d'attente des arrivées ; l'éclosion attend la fin du choix (et de tout autre écran ouvert : évolution, talent, menu). Passer aussi la prison par cette file.
  - À vérifier : rechargement pendant l'éclosion ou pendant un choix (ne rien perdre), départ de couche. Écrire un test capture + éclosion avec équipe pleine.
- **Tirs modifiés dans le sac** : un tir ramassé (salle au trésor…) ou acheté va dans le sac, comme une CT, au lieu d'être donné tout de suite à la créature active. On choisit ensuite à qui le donner, et quand. Garder dans la sauvegarde de la partie ; icône et texte dans le sac ; mettre à jour REGLES.md et les tests de la salle au trésor.
- **Sac, liste des breloques à revoir** (`jeu/sac.js`) : illisible quand on en a beaucoup. Constaté : **seules les 14 premières s'affichent, les suivantes sont invisibles et inutilisables** (vérifié avec 27) ; que des petites icônes sans nom ; les doublons prennent chacun une case. Vérifier la même limite pour les CT.
  - Proposé : le Sac en rubriques (Breloques, CT et tirs, Vitamines et bonbons), chaque breloque en ligne avec icône, **nom et effet**, doublons regroupés (×2), défilement ou pages, tri par effet (Force, Vitesse, Survie, Capacités, Capture et butin). Prévoir la place des tirs ramassés, qui iront aussi dans le sac.
  - Au passage : noms des créatures coupés en haut du Sac (« Br… »).
- **Dame Brume** : ✅ elle vient à chaque partie. Reste proposé : montrer dans l'onglet « Indices » les victoires des trois starters (✔ ou ✘).
- **RISQUE DE PERTE DE PROGRESSION, sauvegarde** (`initStore`, `jeu/bestiaire.js`) : au chargement, la sauvegarde du compte remplace toujours celle du navigateur, même si elle est plus ancienne. Si le compte est injoignable pendant une session (plus de 10 s, ou écriture ratée sans message), tout ce qui y a été gagné, victoires comprises, est effacé au chargement suivant. Même risque avec deux onglets ou deux appareils ouverts.
  - Correction : dater chaque sauvegarde, garder la plus récente, et fusionner ce qui ne se perd jamais (bestiaire, succès, compteurs de victoires au maximum) ; réessayer une écriture ratée et prévenir. Attention à « Effacer un emplacement », qui ne doit pas être annulé par la fusion. Test à écrire.
- **Vitesse des tirs : la retirer des améliorations** (décidé) : plus de point à y mettre en montée de niveau (`UPK`, `jeu/etat.js` ; onglet Progression, touches 1 à 5). La stat reste et ne monte plus que par les **pilules** (vitamines).
  - Points déjà dépensés dans une partie en cours : les rendre pour les remettre ailleurs (proposé). `UPK` sert aussi à la Fiche, aux Statistiques et à l'apprentissage auto : la garder visible, mais non améliorable.
  - À confirmer : objets qui la modifient en plus d'autre chose (Lunette, Couronne étoilée, bonus chromatique) et objets de boss Ressort rouillé et Enclume de poche. Proposé : les laisser.

À surveiller en jouant : la puissance avec les talents et les objets de boss (tirs devenus rares), l'or et les Cupules très réduits (les potions sont-elles encore achetables ?), le starter Feu après sa baisse.

## Dix nouveaux succès (idées validées par l'auteur, à construire quand il dit « go »)

Tous demandent de vaincre le boss final. Les conditions sont validées ; les récompenses sont des propositions.

**Carnet des types** : une page de 14 cases, une par type, gardée d'une partie à l'autre. Gagner avec quatre créatures d'un même type allume sa case ; un double type compte pour ses deux types. Exclus faute d'espèces : Spectre (3), Dragon (3), Acier (2), Ténèbres (0). Espèces différentes ou doublons : à confirmer (proposé : différentes).

| Succès | Condition | Récompense proposée |
|---|---|---|
| Esprit de clan | 1 case du carnet | Breloque Foulard de clan : Force +10 % si toute l'équipe partage un type |
| Maître des clans | 5 cases | Objet de boss Totem : Force +25 % si toute l'équipe partage un type, sinon Force −15 % |
| Carnet complet | les 14 cases | Nouveau personnage jouable : un caméléon original qui change de type à chaque couche (à dessiner) |
| Toutes les couleurs | équipe réunissant 8 types différents | Breloque Ruban multicolore : Force +3 % par type différent dans l'équipe |
| Petits mais costauds | aucune évolution pendant la partie | Breloque Caillou têtu : Force et PV en plus pour une créature qui peut encore évoluer |
| Les trois amis | familles de Feuillon, Braisou et Goutto dans l'équipe | CT Triade : Plante, Feu et Eau à la fois |
| Main de fer | aucun tir modifié | Objet de boss Gant de fer : Force +35 %, mais plus aucun nouveau tir modifié |
| Poches vides | aucun achat | Breloque Bon d'achat : premier article de chaque couche à moitié prix |
| Contre-la-montre | moins de 45 minutes de jeu (durée à régler, `G.time`) | Breloque Sandales du vent : Vitesse +15 % |
| Tous champions | une victoire avec chacun des dix personnages | Partie de légende : commencer avec un légendaire capturé |

- L'équipe est vérifiée à l'entrée de la grande porte **et** à la victoire.
- Suivi par partie dans `G.defi` ; une partie commencée avant la mise à jour ne valide pas les défis « sans ».
- Progression affichée comme pour les autres succès (ex. « Types : 3 / 14 »).
- « Petits mais costauds » : l'évolution s'arrête déjà avec Échap pendant l'animation.
- Montrer le dessin du caméléon à l'auteur avant de l'intégrer.
- Durée de « Contre-la-montre » : à régler sur le temps d'une vraie partie gagnée (affiché à l'écran de fin).
- Total visé : 53 succès, 11 personnages jouables.

## Succès du bestiaire complet (décidé par l'auteur)

- Capturer les **151 premières créatures** (n° 1 à 151, légendaires et Croo compris, fusions non comptées) → **plus de chances de croiser des chromatiques**, pour toujours, sur cette sauvegarde.
- Proposé : chances doublées, 1/64 → 1/32 (1/16 avec le Prisme), légendaires chromatiques compris. Nom proposé : « Maître du bestiaire ». Les chromatiques des starters restent bloqués.
- Progression affichée (ex. « Espèces : 87 / 151 »). Nouveau type de récompense : un bonus permanent, à montrer dans l'écran des succès. À donner tout de suite si le bestiaire est déjà complet.
- À compter dans le total des succès.

## Deux succès par starter (règles décidées par l'auteur, à construire quand il dit « go »)

**1. Victoire en Aguerrie avec lui** (un succès par starter)
- Décidé : gagner en difficulté maximale en ayant **gardé le starter dans l'équipe** jusqu'à la victoire. Récompense : un pouvoir, **tir modifié ou CT, jamais une breloque**.
- Détails proposés : évolué ou K.O. accepté ; c'est l'original qui compte ; prévenir avant de le relâcher, l'échanger, le sacrifier ou le fusionner.
- Pouvoirs validés (5 CT, 5 tirs) :

| Starter | Récompense | Effet |
|---|---|---|
| Feuillon | CT Ronces | un cercle de ronces bloque les ennemis autour de soi |
| Braisou | CT Mur de feu | une ligne de flammes brûle ceux qui la traversent |
| Goutto | Tir bulle | un tir sur 6 enferme l'ennemi dans une bulle |
| Moa | Tir changeant | chaque tir a un type différent |
| Briloi | CT Carapace de roc | encaisse 2 coups puis explose en éclats |
| Spectrel | CT Possession | un ennemi (pas un boss) se bat pour toi quelques secondes |
| Zapik | Tir relais | les tirs laissent des balises reliées par un arc électrique |
| Tépius | CT Contre parfait | encaissé au bon moment, le coup est renvoyé ×3 |
| Kabayne | Tir verglas | les tirs laissent une traînée de glace qui ralentit |
| Fua | Tir du dragon | tous les 10 tirs, un dragon traverse la salle |

**2. Victoire en solo avec lui, en Aguerrie** (un succès par starter)
- Décidé : finir la partie **en Aguerrie** avec le starter **seul, sans aucune capture**. Récompense : commencer avec sa version **chromatique**.
- Même règle que « Seuls contre tous » (`G.solo`, `soloHolds()`, jeu/lupior.js) : ni capture, ni échange, ni œuf, ni prisonnier. Ce succès reste et donne toujours le Lien d'âme à la première fois.
- **Décidé : on choisit à chaque partie** entre la version normale et la chromatique, sur l'écran de choix (bouton ✦ sur la carte du starter, dernier choix gardé en mémoire : proposé).
- **Décidé : en difficulté Aguerrie uniquement.** Vrai chromatique avec son bonus (validé).
- Gagner en solo en Aguerrie valide donc aussi le premier succès du même starter (il est resté dans l'équipe) : les deux récompenses d'un coup.
- **Décidé : les chromatiques des starters sont bloqués pendant les parties.** Impossible d'en croiser un ; le solo est le seul moyen. S'applique partout où un chromatique peut sortir : rencontres, prison, œuf, échange de Barnabé, etc., et à toute la famille (évolutions comprises, validé). Le tirage chromatique est simplement ignoré : la créature apparaît en couleurs normales.
- Du coup, le ✦ du bestiaire se gagne pour eux par ce succès (validé) ; toujours pas « Éclat rare ». Un chromatique de starter déjà capturé avant la mise à jour garde son ✦, mais ne débloque pas la version au départ (validé).

- Les victoires passées ne disent ni la difficulté ni le solo par starter : elles ne peuvent pas compter. Prévoir `winh:<id>` et `wins:<id>`.
- « Légende du donjon » (Fua) et « Tous champions » restent.
- Écran : un onglet « Starters », une carte par personnage avec ses deux succès, plutôt que 20 cases séparées (proposé). Total visé : 73 succès (75 avec le caméléon).

## Pouvoirs irisés des légendaires chromatiques (validés par l'auteur, à construire quand il dit « go »)

Capturer un légendaire chromatique débloque son **second pouvoir spécial** : même thème, rôle différent. Deux pouvoirs par légendaire, pas plus (règle pour les futurs légendaires aussi).

| Légendaire | Pouvoir normal | Pouvoir irisé (validé) |
|---|---|---|
| Pétaix | Cerf-volant d'orage (attaque) | **Œil du cyclone** : cercle de vent qui repousse les ennemis et dévie les tirs |
| Oumoark | Renaissance (survie) | **Pluie de braises** : des flammes tombent sur toute la salle (à distinguer de la CT Pluie de météores, qui existe déjà : par exemple des braises qui restent au sol) |
| Quazuix | Miroir de givre (défense) | **Grand gel** : fige tous les ennemis quelques secondes |
| Lupior | Double psychique (attaque) | **Permutation** : échange sa place avec un ennemi et l'étourdit |
| Croo | Caprice (hasard) | **Farce** : change les tirs ennemis en étoiles inoffensives |

- **Décidé** : l'irisé est un pouvoir différent, qui s'ajoute au normal. Une créature peut trouver et porter les deux (touches A et E).
- Le succès du chromatique débloque la CT irisée, à trouver comme les autres CT (offres de niveau, boutiques). Le chromatique capturé connaît les deux (proposé).
- Recharge propre à chaque pouvoir, plus longue pour l'irisé, environ 18 s (proposé). Prévoir l'effet sur les boss : Grand gel, Permutation et le recul de l'Œil du cyclone réduits ou sans effet sur eux.
- Nom, icône et couleurs irisées distincts.
- Breloques actuelles (Plume irisée, Plume solaire, Plume boréale, Troisième œil, Couronne étoilée) gardées en plus (proposé). Un succès déjà obtenu donne le pouvoir irisé tout de suite.
- Les pouvoirs irisés de Croo restent secrets (« ??? ») tant qu'on ne les a pas, comme ses succès.

## Futures créatures (vision de l'auteur)

- But à long terme : autant de créatures que de Pokémon, donc d'autres légendaires, toujours en designs originaux.
- Proposé : vagues de 30 à 50, chacune avec un nouveau décor, un ou deux légendaires (quête, combat, deux pouvoirs) et quelques tirs ou talents.

## Idées pas encore commencées

- **Point bonus tous les 3 niveaux** : en exclure les légendaires et le fabuleux (proposé).
- **Équilibrage** : robot sur une partie entière, couches 1 à 9 (proposé).
- **Partie de légende** : commencer avec un légendaire capturé (proposé, maintenant récompense de « Tous champions »).

## Tirs et fusions (✅ fait : tout est dans REGLES.md, « Machine de fusion »)

Décidé par l'auteur :
- Pas de tir offert après les boss : la CT suffit.
- ✅ Étape 1, six nouveaux tirs : chargé, satellite, suspendu, rayon, semeur, croix.
- ✅ Étape 2 : salle de fusion (à la place de la pension) et tirs de fusion. ✅ Étape 3 : créatures de fusion.
- **Les tirs modifiés et les fusions sont deux choses différentes.** Deux tirs modifiés sur une même créature s'additionnent seulement ; ils ne créent jamais un nouveau tir.
- Un **tir de fusion** (exemple : Feu + Électrik = lance-roquettes) ne s'obtient QUE par la fusion de deux créatures.
- La **fusion remplace la pension** : choisir deux créatures de l'équipe. Résultat possible : une nouvelle créature, une modification de tir, ou un échec.
- Plus tard, certaines créatures ne s'obtiendront que par fusion.

- **Fusion réussie** : les deux créatures disparaissent et laissent une nouvelle créature, d'un niveau compris entre les deux.
- **Échec** : on perd l'une ou l'autre des deux créatures.
- **Ce qui sort de la machine** : une créature exclusive à la fusion, ou l'un des deux parents. Jamais une autre créature du bestiaire.
- **Chances, en deux temps** (deux tirages séparés, montrés l'un après l'autre) : 1) 30 % de réussir la fusion (50 % avec la breloque spéciale) → l'exclusive sort, les deux parents disparaissent. 2) Si ça rate, second tirage : 40 % → le parent qui ressort gagne le tir. Sinon il ressort tel quel. Après un échec du premier tirage, l'autre parent est perdu dans tous les cas.
- **Tir gagné par le parent** : le tir de fusion si la paire a une recette, sinon un tir modifié du type du parent perdu (validé).
- **Paire sans recette** : possible, mais seulement pour le tir (40 %) ; pas d'exclusive.
- **Légendaires et Croo** : interdits dans la machine.
- **Parents acceptés pour une exclusive** : dernière évolution ou espèce sans évolution seulement.
- Les chances sont affichées, jamais le résultat ; l'encyclopédie garde les recettes découvertes.
- Résultat tiré d'avance (recharger ne change rien).

Exclusives dessinées (outils/lot15.py), dans le jeu : 152 Mastobus Feu/Électrik (lance-roquettes, validé) · 153 Givraise Glace/Feu (choc thermique) · 154 Voltocampe Eau/Électrik (court-circuit) · 155 Faucisaille Vol/Acier (scie volante) · 156 Marionombre Spectre/Psy (main fantôme) · 157 Véneflore Plante/Poison (spores).
Parents possibles en dernière évolution, hors légendaires : Feu 6, Électrik 5, Glace 4, Eau 16, Vol 11, Acier 1, Spectre 1, Psy 7, Plante 6, Poison 13.
