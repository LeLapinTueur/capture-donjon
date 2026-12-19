# Légendaires et fabuleux — carnet de conception

Ce carnet garde nos décisions sur les légendaires et le fabuleux. Rien n'est encore codé.
Légende : ✅ décidé · 💡 proposition à discuter · ❓ question ouverte.

---

## 1. Principes généraux

| | Règle | État |
|---|---|---|
| Rareté | Deux raretés à part : **Légendaire** (or ancien) et **Fabuleux** (rose nacré). | ✅ codé |
| Rencontres | Jamais dans les rencontres classiques : salle de capture, prison, apparition surprise, œufs, ennemis, gardes, champions. | ✅ codé |
| Esprit | Comme dans Isaac : une partie normale, sans menu ni choix imposé. Celui qui connaît les conditions et joue bien voit un légendaire apparaître. | ✅ |
| Un par partie | Un seul légendaire peut être croisé par partie. La **première épreuve réussie** fixe le légendaire et ferme les autres chemins. | ✅ |
| Pas de passage obligé | Il n'est pas nécessaire de parler au marchand d'indices : c'est la condition remplie qui décide. | ✅ |
| Le chemin | Quand l'épreuve est réussie, un **deuxième escalier** apparaît plus tard. La **couche légendaire remplace la couche suivante** (la partie garde la même longueur). | ✅ |
| Pas trop tôt | Pas de chemin légendaire avant la fin de la couche 4 (couche légendaire en 5 au plus tôt). | ✅ |
| Conditions fixes | Les conditions sont **toujours les mêmes** d'une partie à l'autre (comme dans Isaac) : une fois connues, on sait quoi faire. | ✅ |
| Coups de pouce | Prévoir de quoi éviter les impasses dues au hasard (créature du bon type garantie, objet d'aide…). | ✅ principe · ❓ détails |

## 2. Le marchand d'indices

| | Règle | État |
|---|---|---|
| Déblocage | Après avoir gagné une fois avec chacune des trois créatures de départ : Plante (Feuillon), Feu (Braisou), Eau (Goutto). | ✅ |
| Apparition | Il apparaît **après le combat contre le premier boss** (couche 1), **si l'on n'a pas été touché par le dresseur lui-même** (les coups de ses créatures ne comptent pas). | ✅ |
| Signal | Un message « Votre valeur a été prouvée » et une **petite musique courte**. | ✅ |
| Où | ✅ Dans la salle du boss, **à côté de l'escalier**. Il sort de l'ombre après le message et repart quand on descend. Lui parler est facultatif. | ✅ |
| Anti-relance | ✅ Le marchand **ne peut pas réapparaître** tant qu'on n'a pas **gagné une nouvelle partie** depuis sa dernière visite (une défaite ne compte pas). ✅ Une visite où l'on n'a rien reçu (mort avant de lui parler, pas parlé) n'est pas consommée. 💡 Sans argent pour l'aide : visite non consommée, il peut revenir si l'on remplit de nouveau la condition, mais il ne fait que répéter l'indice déjà donné. ❓ à confirmer | ✅ |
| Indices | ✅ On lui parle avec la touche d'action : un **panneau en bois** montre les légendaires (ceux jamais vus en silhouette). On en choisit un et il donne le prochain indice. 💡 Environ 3 indices par légendaire : vague → précis → condition complète. | ✅ |
| Paiement | ✅ **L'indice est gratuit** (le prix, c'est la valeur prouvée). ✅ **L'aide se paie en pièces**. ❓ Prix (💡 10 à 15 pièces). | ✅ |
| Nom, apparence | ❓ | ❓ |

## 3. Créature garantie

❓ Comment éviter qu'une épreuve soit impossible faute du bon type ?
- 💡 **C (conseillée)** : une créature Électrik toujours garantie avant la couche 3 (première épreuve), rien d'imposé ensuite.
- A : stèle facultative dans la salle de départ pour choisir le type garanti.
- B : rotation automatique entre les légendaires dont on connaît la condition.
- 💡 En plus : un objet d'aide vendu par le marchand d'indices (ex. « Plume d'orage » : la créature qui la tient tire des tirs Électrik).

---

## 4. Les légendaires, un par un

### Pétaix — Électrik / Vol (n° 145)
- Épreuve, étape 1 : ✅ en **couche 3**, le **dernier coup** porté au boss doit être une **attaque Électrik**. Peu importe la source : une créature Électrik, ou n'importe quelle attaque Électrik (tir, compétence, objet…).
- Récompense : ✅ le joueur obtient un **orbe électrique**, fixé sur la créature qui a porté le coup final.
- Pose de l'orbe : ✅ l'orbe se fixe sur la créature qui a tué le boss, **avec une animation**. Il **ne peut pas être retiré**.
- Défaut de l'orbe : ✅ **aucun bonus**. La créature qui le porte devient **plus faible face aux attaques Sol**. Dégâts Sol reçus **×1,5**, en plus de sa faiblesse normale.
- Épreuve, étape 2 : ✅ en **couche 5**, on tue le boss (peu importe comment). Si l'orbe est **intact**, une **petite animation rapide fait apparaître une porte cachée** dans la salle du boss. Elle mène à la couche légendaire.
- Chemin : ✅ la couche légendaire vient après la couche 5 et **remplace la couche 6**.
- Perte de l'orbe : ✅ si la créature qui le porte (celle qui a vaincu le boss) **meurt**, l'orbe **se brise** : impossible d'avoir Pétaix dans cette partie. Pour l'instant, rien d'autre ne se passe. 💡 Plus tard, « avoir brisé un orbe » pourrait devenir une condition d'un autre secret.
- Pension : ✅ aucune influence sur l'orbe (la pension va changer).
- Nom de l'orbe : 💡 « Orbe d'orage ».
- Aide achetée au marchand : ✅ en couche 3, une **créature Électrik apparaît automatiquement** à capturer, et la **boutique propose une attaque Électrik**.
- Verrouillage : 💡 obtenir l'orbe fixe Pétaix comme légendaire de la partie.
- Signal : 💡 coup de tonnerre, éclair à l'écran, message « Un orage gronde au loin… ».
- Couche légendaire : ❓
- Combat et capture : ❓
- Indices du marchand (vague → précis → complet) : ❓
- Notes :

### Lupior — Psy (n° 150)
- Épreuve : 💡 couche 4, vaincre le boss sans être touché avec une créature Psy dans l'équipe.
- Chemin : 💡 fin de la couche 5 → remplace la couche 6.
- Couche légendaire : ❓
- Combat et capture : ❓
- Indices : ❓
- Notes : 💡 histoire possible : créé ou corrompu par la Team Croquette.

### Quazuix — Glace / Vol (n° 144)
- Épreuve : 💡 couche 5, vaincre le boss avec une créature Glace.
- Chemin : 💡 fin de la couche 6 → remplace la couche 7.
- Couche légendaire : ❓
- Combat et capture : ❓
- Indices : ❓
- Notes :

### Oumoark — Feu / Vol (n° 146)
- Épreuve : 💡 couche 6, vider toutes les salles avec une créature Feu dans l'équipe.
- Chemin : 💡 fin de la couche 7 → remplace la couche 8.
- Couche légendaire : ❓
- Combat et capture : ❓
- Indices : ❓
- Notes :

## 5. Le fabuleux

### Croo — Psy (n° 151)
- Principe : 💡 condition **fixe et secrète, sans indice vendu** : la rumeur qu'on se raconte entre joueurs.
- Condition : ❓
- Rencontre : ❓
- Notes :

---

## 6. Questions encore ouvertes
- ❓ Que se passe-t-il si l'on perd sur la couche légendaire : fin de partie normale, ou retour sur le chemin normal ?
- ❓ Capture du légendaire : une fois vaincu, étourdi avec la mécanique actuelle (3 essais) ?
- ❓ Une fois un légendaire capturé dans la sauvegarde, son chemin propose-t-il autre chose (trésor, version chromatique très rare) ?
