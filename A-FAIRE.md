# À faire

## Retours de jeu (à modifier plus tard)

- [ ] **Type des créatures au remplacement** : sur l'écran « Équipe pleine : qui relâcher ? » (`drawRelease`, jeu/dessin.js), afficher le ou les types de chaque créature, la nouvelle comprise. Aujourd'hui : nom, niveau et PV seulement. Reprendre les étiquettes colorées de la machine de fusion.
- [ ] **Moins d'or** : mesurer d'abord ce qu'on gagne par couche, puis baisser. Plus grosses sources repérées : boss (3 grosses pièces = 15), élites, champions et gardes de prison (5 chacun), créature sauvage vaincue (3), coffres, rochers cadeaux (10). Prix moyen d'un article : 10 à 13 pièces. Quantité à décider avec l'auteur.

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
