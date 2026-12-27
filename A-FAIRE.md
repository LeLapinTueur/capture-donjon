# À faire

## Retours de jeu (à modifier plus tard)

- **Dame Brume** : ✅ elle vient à chaque partie. Reste proposé : montrer dans l'onglet « Indices » les victoires des trois starters (✔ ou ✘).
- **Points de stats des créatures capturées : répartis au hasard** (décidé). Les points liés à leur niveau (niveau − 1, plus les points bonus) sont distribués au hasard dès l'entrée dans l'équipe ; on ne les choisit plus. Aujourd'hui : `makeMon` (`jeu/etat.js`) les laisse à placer (`pts`).
  - Compris ainsi, à confirmer : les points gagnés **ensuite**, en montant de niveau dans l'équipe, restent au choix. Vaut aussi pour les arrivées autres que la capture : échange, œuf, prisonnier (proposé). Pas la créature de départ, ni les créatures de fusion (proposé).
  - À prévoir : répartition entre Vitesse, Force, Cadence et Portée (pas la vitesse des tirs, réservée aux pilules ; pas de Portée au-delà du maximum utile) ; tirage fait une seule fois et sauvegardé ; répartition affichée à l'arrivée et sur l'écran de choix quand l'équipe est pleine.
- **Rochers ordinaires : plus rien dedans** (décidé), ni pièces ni autre objet. Seuls les rochers spéciaux (cadeaux) en donnent.
- **Grand festin : un seul achat par partie** (décidé), au lieu d'un par couche. À garder dans la sauvegarde ; une fois acheté, il ne revient plus à l'étal.
- **Délai pour capturer une créature étourdie : on le retire** (décidé par l'auteur ; 5 s aujourd'hui). On garde les 3 essais, comme pour les légendaires. Code : `DAZE_T`, `wildDazeUpd`, `jeu/capture2.js`.
  - Pour ne pas rester bloqué : plus aucune Cupule en poche → la créature repart (règle déjà faite pour les légendaires, `jeu/croo-monde.js`) ; on peut aussi renoncer en quittant la salle (à vérifier : les portes). Bandeau « ∞ ».
  - Le compte à rebours du combat (40 / 30 / 25 s selon la difficulté, plus le talent Sang-froid) ne change pas.
- **Musiques d'ambiance : boucles plus longues.** L'auteur pense à environ 15 s (à voir). Durées mesurées : boutique 8 s, arène 11 s, combat 12 s, boss 12 s, volcan 13 s, dernier boss 13 s, menu 14 s, base 15 s, cristal 17 s, mousse 18 s, fusion 18 s, secret 25 s, porte 29 s, labo 41 s, caverne 46 s. **Décidé : 30 à 45 s** pour les couches, la boutique, le combat et les boss, avec une deuxième partie différente (nouvelle mélodie, passage calme) et l'ordre des parties qui change (`sec`, déjà fait pour `cave`). Code : `TRK`, `jeu/audio.js`.
- **Succès visibles depuis le menu pause** : bouton « Succès » dans la pause, même écran à onglets qu'à l'accueil ; Retour ramène à la pause, la partie ne bouge pas. Rien de plus (décidé) : exactement le même écran que celui du menu principal, sans état « encore possible / raté ». Code : `MENUS.pause` dans `jeu/menus.js`, `jeu/succes-ecran.js`.

À surveiller en jouant : la durée de « Contre-la-montre » (45 min, à régler sur une vraie partie gagnée), la force des nouveaux pouvoirs, le prix du Nectar (18), la puissance avec les talents et les objets de boss (tirs devenus rares), l'or et les Cupules très réduits (les potions sont-elles encore achetables ?), le starter Feu après sa baisse.

## Futures créatures (vision de l'auteur)

- But à long terme : autant de créatures que de Pokémon, donc d'autres légendaires, toujours en designs originaux.
- Proposé : vagues de 30 à 50, chacune avec un nouveau décor, un ou deux légendaires (quête, combat, deux pouvoirs) et quelques tirs ou talents.
- **Des générations** (idée de l'auteur, en discussion) : ajouter du monde par générations, en s'inspirant de l'organisation d'un grand bestiaire, avec des créatures originales. Souci relevé : pas assez de Ténèbres, Acier, Dragon, etc.
  - Compté sur les 151 (type 1 + type 2) : Ténèbres 0, Acier 2, Spectre 3, Dragon 3, Fée 5, Glace 5, Combat 8, Électrik 9, Roche 11, Feu 12, Insecte 12, Plante 14, Sol 14, Psy 14, Vol 19, Normal 22, Eau 32, Poison 33.
  - Proposé (rien de décidé) : reprendre le principe des générations, pas la liste espèce par espèce ; fixer nos propres quotas. Génération 2 = 60 créatures en deux vagues de 30, surtout à deux types : Ténèbres 14, Acier 12, Dragon 10, Spectre 10, Fée 10, Glace 8, Combat 7, Électrik 5, le reste ailleurs ; presque pas d'Eau, de Poison ni de Normal. Trois starters, un ou deux légendaires, nouveaux décors (nuit, forge, nid de dragons). Débloquée par une victoire. Ténèbres devient la 18e case du Carnet des types.

## Idées pas encore commencées

- **Point bonus tous les 3 niveaux** : en exclure les légendaires et le fabuleux (proposé).
- **Équilibrage** : robot sur une partie entière, couches 1 à 9 (proposé).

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
