# À faire

## Retours de jeu (à modifier plus tard)

- [ ] **Type des créatures au remplacement** : sur l'écran « Équipe pleine : qui relâcher ? » (`drawRelease`, jeu/dessin.js), afficher le ou les types de chaque créature, la nouvelle comprise. Aujourd'hui : nom, niveau et PV seulement. Reprendre les étiquettes colorées de la machine de fusion.
- [ ] **Beaucoup moins d'or** (décidé) : de quoi acheter **à peine un article cher par couche**. Article cher = breloque : 18 + 2 × couche (20 en couche 1, 34 en couche 8).
  - Mesuré (créature Nv 1, 40 couches de chaque, salles de combat + boss, sans coffres ni salles spéciales) : couche 1 : 35 pièces · 2 : 53 · 3 : 73 · 4 : 98 · 5 : 121 · 6 : 132 · 7 : 142 · 8 : 140.
  - Cible validée par l'auteur (à essayer), tout compris : environ 18 en couche 1, 25 en couche 5, 30 en couche 8. Donc à peu près ÷2 au début, ÷4 à 5 à la fin.
  - Pistes (`killEnemy`, jeu/couches.js) : 54 % des ennemis lâchent une pièce, et chaque élite en donne 5 ; le nombre d'ennemis et d'élites monte avec les couches. Boss : 15 à 25.
- [ ] **Beaucoup moins de Cupules** (décidé, même logique) : mesuré 4 en couche 1, 8 en couche 3, 15 en couche 5, 19 en couche 8 (dont un tiers de Super). Chaque élite en donne une, chaque boss 2 ou plus. Cible validée (à essayer) : 2 ou 3 par couche.
- Prix de la boutique inchangés pour l'essai ; revoir celui des potions seulement si c'est trop dur.
- [ ] **Onglet « Pouvoirs » dans la fiche (F)** : avec beaucoup de pouvoirs, les tirs n'apparaissent plus. Vérifié avec 6 passifs + 5 tirs : dans « Pouvoirs en cours », une seule ligne de pastilles, la breloque et les passifs la remplissent et **aucun tir n'est affiché** ; dans Progression, les noms tiennent sur une ligne qui rétrécit, sans explication.
  - Proposé : un onglet « Pouvoirs » entre Fiche et Statistiques. Les 2 capacités (A, E) en haut, puis **Tirs** (tirs de fusion en premier, bien visibles), **Passifs**, **Breloque**. Chaque ligne : icône, nom, type, effet écrit en entier, sans avoir à survoler. Défilement si besoin.
  - Dans Fiche, ne garder que les 2 capacités et un résumé cliquable (« 5 tirs · 6 passifs ») ; retirer la liste de noms de Progression.
  - Attention à la largeur des onglets : 6 avec « Indices ».
- [ ] **Boss final sans légendaire** (décidé) : aujourd'hui son 6e et dernier champion (« Mon ultime champion ! ») est **toujours** Quazuix, Pétaix ou Oumoark (`finalPool`, jeu/boss.js). Le remplacer par une créature ordinaire à sa dernière évolution, d'un type pas encore utilisé par les 5 autres. Il garde ses PV et son niveau de dernier champion. Remplacer aussi le légendaire déjà tiré (`f.ids`) dans les parties commencées. Vérifier que les 5 autres sont bien, eux aussi, à leur dernière évolution (aujourd'hui : stade 2 ou plus).
- [ ] **Bestiaire et Encyclopédie dans le menu pause** (en cours de partie) : deux entrées entre Reprendre et Options. Le panneau existe déjà (`savePanel`, jeu/bestiaire.js), mais ne s'ouvre que depuis le menu de la sauvegarde. Fermer (Échap) ramène à la pause, la partie reste figée derrière. En cours de partie, consultation seulement : pas de modification du dessin des créatures. Vérifier que le menu pause tient avec 6 lignes.
- [ ] **Puissance du starter Feu** (Braisou, Braisard, Pyrodrake) : trop forte d'après les mesures ; sens à confirmer par l'auteur.
  - Dégâts par seconde, cible immobile à portée, sans pouvoir ni point. Nv 1 : Braisou 6,4 · Feuillon 3,2 · Goutto 2,8. Nv 10 : 8,5 · 4,6 · 4,0. Nv 20 : 11,6 · 6,2 · 5,5. Soit environ **2 fois** les deux autres.
  - Cause probable : le tir double (`duo`) envoie deux projectiles, avec la meilleure cadence des trois (2,26/s).
  - Ses contreparties : portée courte (176, contre 304 et 506), pas de capacité au départ, 7 PV.
  - Proposé : viser environ 1,3 fois les autres (chaque projectile à 60-65 % des dégâts). Garder portée et cadence, qui font son style. Regarder les autres espèces à tir double avant de toucher au tir lui-même.

Faits : texte des boss en une touche, machine de fusion solide, légendaires verrouillés jusqu'aux trois victoires (Lupior compris).

## Idées pas encore commencées

- **Point bonus tous les 3 niveaux** : en exclure les légendaires et le fabuleux (proposé).
- **Équilibrage** : robot sur une partie entière, couches 1 à 9 (proposé).
- **Partie de légende** : commencer avec un légendaire capturé (proposé).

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
