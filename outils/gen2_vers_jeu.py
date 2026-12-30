"""Capture Donjon — outils/gen2_vers_jeu.py : met les 105 dessins de la génération 2 dans data/gen2.js.
Ordre = numéros du jeu (159 et suivants). Une ligne par famille : types | noms ; ">" = évolution d'une créature de la génération 1."""
import importlib, json, os
G2 = '''tenebres|Fossette,Fossombre,Nocturossa
acier/elec|Clapet,Ornifer,Platinorynque
fee/combat|Pandouce,Pandélice,Pandaurore
tenebres|Têtombre,Gobombre,Gloutombre
acier|Boulonou,Enclumor
dragon/roche|Vertébrin,Ossillon,Anneloss
spectre/feu|Échassin,Follaigrette
fee/psy|Éclatine,Miroitelle
glace/combat|Laineret,Rhinogel,Givrecorne
insecte/tenebres|Filandine,Tisseruine
elec/acier|Grelotin,Carillonde
plante/spectre|Radicelle,Blairacine,Racinoire
sol/dragon|Scinquet,Dunaris,Sablombre
acier|Cliquetin,Verrouard
spectre/fee|Brumelin,Brumouton,Nébélier
spectre/insecte|Paginou,Grimoth
tenebres/fee|Pébruine,Ombrelune
acier/vol|Girouin,Cocardinal
dragon/fee|Axopin,Axolys,Dracolys
spectre|Opossin,Oposthume
elec/tenebres|Voltepin,Porcarc,Paratonnoir
tenebres/psy|Toquin,Tocnoir,Huissombre
dragon/elec|Iguarc,Iguavolt,Plasmaguan
glace/fee|Hermignon,Hermigel,Reinhermine
glace/tenebres|Gloutin,Frimajou,Carcanuit
insecte/acier|Lucanin,Lucétau
tenebres/combat|Tasmignon,Tasmauvais
combat/vol|Casquin,Casogriffe
roche/feu|Bisonceau,Basaltaure
spectre/psy|Tapioupi,Tapirêve
plante/psy|Koadodo,Somnalyptus
glace/combat|Manchoc,Manchampion
sol/acier|Scorpiron,Dardaimant
plante/tenebres|Pailletrouille
roche/tenebres|Gargouillis
spectre/glace|Loubrouillard
acier/fee|Croquenoix
dragon/psy|Origadrac
dragon/feu|Collerflamme
glace/fee|Cygivre
acier/combat|Homarmure
elec/sol|Autrufoudre
tenebres/feu|Chalumière
insecte/elec|Scolorail
spectre/combat|Mascarage
normal/acier|20>Droiblinde
normal/tenebres|53>Kagombre
tenebres/vol|83>Lutombre
psy/acier|97>Molosiècle
combat/fee|106>Luniora
combat/glace|107>Salriglace
insecte/dragon|123>Quaradrac
glace/spectre|124>Kabayrion
elec/fee|125>Zetaor
feu/spectre|126>Tiraspectre
acier/elec|137>Bripior
roche/dragon|142>Grigodrac'''
N = {}
for i in range(17, 28):
    N.update({('Pandélice' if n == 'pandelice' else n[0].upper() + n[1:]): v for n, v in importlib.import_module(f'lot{i}').NOMS.items()})
B36 = '0123456789abcdefghijklmnopqrstuvwxyz'


def rle(s):
    out = []; i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i] and j - i < 1295:
            j += 1
        n = j - i; out.append(s[i] * n if n < 5 else s[i] + '~' + B36[n // 36] + B36[n % 36]); i = j
    return ''.join(out)


art, anim, fam, k, seen = {}, {}, [], 159, set()
for line in G2.split('\n'):
    ty, names = line.split('|'); src = 0
    if '>' in names:
        src, names = names.split('>')
    names = names.split(','); fam.append([k, ty, names, int(src)])
    for n in names:
        fn, P = N[n]; seen.add(n); pal = list(P.values()); pal += ['#000000'] * (16 - len(pal))
        A = {v: [fn(v, f).data() for f in range(4)] for v in ('front', 'side', 'back')}
        art[k] = {'pal': pal, 'd': rle(A['front'][0])}; anim[k] = {v: [rle(x) for x in A[v]] for v in A}; k += 1
assert seen == set(N) and k == 159 + 105, (k, set(N) - seen)
o = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
with open(os.path.join(os.path.dirname(__file__), '..', 'data', 'gen2.js'), 'w') as h:
    h.write('/* Capture Donjon — data/gen2.js : génération 2, fabriqué par outils/gen2_vers_jeu.py (ne pas modifier à la main) */\n')
    h.write('/* familles : [premier numéro, types, noms, créature d\'origine (0 si aucune)] */\nconst G2FAM=' + o(fam) + ';\nconst G2ART=' + o(art) + ';\nconst G2ANIM=' + o(anim) + ';\n')
print(k - 159, 'créatures')
