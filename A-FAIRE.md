# À faire

## Retours de jeu (à modifier plus tard)

Rien pour l'instant. À surveiller en jouant : l'or et les Cupules très réduits (les potions sont-elles encore achetables ?), le starter Feu après sa baisse.

## Puissance : varier les sources (en discussion)

Constat : un tir est proposé à chaque niveau (100 % des offres), chaque boss en offre un d'office, et 20 % des CT en sont ; ils s'empilent sans limite, le jeu devient facile.
- Décidé : **pas de limite du nombre de tirs** (frustrant).
- Décidé : **boss = objet de stats** qui monte une stat et en baisse une autre, à prendre ou à laisser (« j'adore »), à la place du tir offert.
- Accord de principe sur la répartition : niveaux = capacités/passifs du type + **talents**, tir **rare** (pas supprimé) ; CT = capacités/passifs de tout type, tir très rare ; salle au trésor = tir 40 %, breloque 30 %, CT 30 % ; boss = 3 objets de stats au choix (ou aucun) pour toute l'équipe ; arène et fusion inchangées.
- Idée de l'auteur : talents de **capture** et talents qui **boostent les autres** de l'équipe. Proposés, en rangs I à III : Dompteur (+8 % de chances de capture), Sang-froid (+3 s pour capturer), Récupérateur (Cupule ratée rendue 20 %) ; Meneur (les autres : Force +6 %), Entraîneur (les autres : Cadence +5 %), Protecteur (les autres : +1 PV max), Mentor (les autres : XP +15 %) ; Entraînement (2 points dans une stat). **Talents validés** (« ça me plaît beaucoup »).
- Idée de l'auteur : talent **Affinité** : +15 % de dégâts d'un type précis, par rang, pour toute l'équipe (tirs, capacités et tirs modifiés de ce type). Types proposés : ceux présents dans l'équipe.
- Objets de boss dessinés (outils/reliques.py, 12 objets), à valider avant de les mettre dans le jeu.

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
