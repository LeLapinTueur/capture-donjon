# Objets de boss (16 x 16 pixels) : dessins et planche de présentation.  python3 outils/reliques.py planche.png
import sys,math
from PIL import Image,ImageDraw,ImageFont
O='#10121e'
class S:
    def __init__(s): s.g={}
    def p(s,x,y,c):
        if 0<=x<16 and 0<=y<16: s.g[(x,y)]=c
    def r(s,x,y,w,h,c):
        for j in range(h):
            for i in range(w): s.p(x+i,y+j,c)
    def rows(s,x,y,rows,pal):
        for j,l in enumerate(rows):
            for i,k in enumerate(l):
                if k!='.': s.p(x+i,y+j,pal[k])
    def out(s,c=O):
        for (x,y) in list(s.g):
            for a,b in((1,0),(-1,0),(0,1),(0,-1)):
                if (x+a,y+b) not in s.g: s.p(x+a,y+b,c)
        return s
def griffe():
    s=S();s.rows(2,1,['........LM','......LMM.','.....LMMD.','....LMMD..','L..LMMMD..','LM.LMMD..L','.MLMMMD.LM','.LMMMDDLMD','.LMMMDLMMD','.BBBBBBBD.','.bBBBBBbb.','..CbbbbC..'],{'L':'#d8b8ff','M':'#7a5ab0','D':'#3a2a5a','B':'#c98a2b','b':'#7a5020','C':'#f2c14e'});return s.out()
def plume():
    s=S();s.rows(2,1,['.........WL','.......WWLL','.....WWWLLB','....WWLLLBB','...WWLqLBB.','..WWLqLBBD.','..WLqLBB...','.WLqLBBD...','.WqLBBD....','.qLBB......','q.DD.......','q..........'],{'W':'#ffffff','L':'#a8dcff','B':'#4f94d8','D':'#2a5a98','q':'#f2e2b0'});return s.out()
def longuevue():
    s=S();s.rows(1,2,['.........AAA.','........AcCCA','......BBAcCCA','.....BYBbAACA','...BBYBb..AA.','..AYYBb......','.AyYBb.......','ABYBb........','ABBb.........','.AA..........'],{'A':'#c9a060','B':'#a87a34','b':'#6a4a1c','Y':'#f2d07a','y':'#fff0b0','c':'#ffffff','C':'#7ad3ff'});s.p(12,4,'#2a5a80');s.p(11,5,'#2a5a80');return s.out()
def coeur():
    s=S();s.rows(2,3,['.LLL..LLL.','LWLMMLMMMD','LLMMMMMMDD','LMMkMMMMDD','LMMMkkMMDD','.MMMMkMDD.','..MMMkDD..','...MMDD...','....DD....'],{'L':'#c8c2b4','W':'#f4f0e4','M':'#948c80','D':'#5e574f','k':'#ff5a4a'});return s.out()
def sablier():
    s=S();s.rows(3,1,['BBBBBBBBB','bbbbbbbbb','.GSSSSSG.','.GsSSSSG.','..GSSSG..','...GSG...','...GsG...','..G.s.G..','.G..s..G.','.G.sSs.G.','bbbbbbbbb','BBBBBBBBB'],{'B':'#e8b85a','b':'#8a5a20','G':'#bfe6f0','S':'#ff9f43','s':'#ffd98a'})
    for x,y in((5,8),(6,8),(8,8),(5,9),(6,9),(8,9),(9,9),(5,10),(9,10)):
        if (x,y) not in s.g:s.p(x,y,'#2a3a48')
    return s.out()
def ressort():
    s=S();s.rows(3,1,['.LLLLLLLL','LMMMMMMMD','.....DD..','..LLLL...','LMMM.....','DD.DD....','...LLLLL.','.LMMMMD..','LMD......','.DDDD....','..LLLLLL.','LMMMMMMMD'],{'L':'#ffc08a','M':'#d0703a','D':'#7a3a20'});return s.out()
def masque():
    s=S();s.rows(2,2,['..PPPPPPP..','.PLLLLPPPp.','PLLLLPPPPPp','PLKKLPPKKPp','PLKYLPPYKPp','PLLLPPPPPPp','PPPPNNPPPPp','.PPKKKKKPp.','.PPWKWKWPp.','..PPPPPPp..','....ppp....'],{'P':'#9a5ac0','L':'#c890e8','p':'#5a2a7a','K':'#1a1024','Y':'#ffe066','N':'#5a2a7a','W':'#ffffff'});return s.out()
def enclume():
    s=S();s.rows(1,4,['LLLLLLLLLLLL..','MMMMMMMMMMMMMM','.DMMMMMMMMDD..','...DMMMMD.....','....MMMD......','....MMMD......','..LLLLLLLL....','.MMMMMMMMMD...'],{'L':'#d8e2ee','M':'#8090a8','D':'#48546a'});return s.out()
def bougie():
    s=S();s.rows(4,0,['...Y....','..YWY...','..YWO...','...O....','...k....','.LMMMD..','.LMMMDD.','.MMMMD..','.LMMMD..','.LMMMD..','BBBBBBB.','.bbbbbBb'],{'Y':'#c49bff','W':'#ffffff','O':'#8a5ae0','k':'#f2e2b0','L':'#5a5070','M':'#383048','D':'#201a2c','B':'#e8b85a','b':'#8a5a20'});return s.out()
def trefle():
    s=S();s.rows(2,1,['..LG...LG..','.LGGg.LGGg.','.GGGGgGGGg.','..GGgsgGg..','.LGgssgGg..','LGGGgsLGGg.','GGGg.s.GGGg','.gg..s..gg.','.....s.....','....ss..Y..','....s..YYy.'],{'L':'#c8e07a','G':'#8aa83a','g':'#5a6e24','s':'#6a5a2a','Y':'#d8a040','y':'#8a5a20'});return s.out()
def aimant():
    s=S();s.rows(2,1,['...RRRRRR..','..RrRRRRRD.','.RrRR.DRRRD','.RRR....RRD','.RRD....RRD','.RRD....RRD','.RRD...RRD.','.WWS...WWS.','.WWS...WWS.'],{'R':'#e8424a','r':'#ff9a90','D':'#8a1a2a','W':'#f4f6fa','S':'#a0a8b8'})
    for x,y in((4,12),(6,13),(9,13),(11,12)):s.p(x,y,'#ffe066')
    return s.out()
def montre():
    s=S();s.rows(2,0,['....YYY....','....Y.Y....','....BBB....','..BBBBBBB..','.BWWWkWWWB.','BWWWWWWWWWb','BWWWWrWWWWb','BkWWWrrrWkb','BWWWWWWWWWb','BWWWWWWWWWb','.BWWWkWWWb.','..bbbbbbb..'],{'Y':'#f2c14e','B':'#e8b85a','b':'#8a5a20','W':'#fbf4e0','k':'#5a4a3a','r':'#e8424a'});return s.out()
def gourde():
    s=S();s.rows(3,1,['...ccc...','...kkk...','..rBBBr..','.rLBBBBr.','.LBBBBBD.','LBBBBBBBD','LBBBkBBBD','LBBkkkBBD','LBBBkBBBD','.LBBBBBD.','..DDDDD..'],{'c':'#c98a2b','k':'#2a1a10','r':'#e8c890','L':'#d89a5a','B':'#a8683a','D':'#6a3a20'})
    for x,y in((13,9),(14,11),(13,13)):s.p(x,y,'#7ad3ff')
    return s.out()
def metronome():
    s=S();s.rows(2,1,['........RR.','.....w.RR..','....www....','....wRw....','...wRwww...','...RBBBw...','..RBBBBBb..','..BBWWWBb..','.BBBWkWBBb.','.BBBBBBBBb.','YYYYYYYYYYY','.k.......k.'],{'R':'#ff5040','w':'#e8b85a','B':'#a8602a','b':'#6a3818','W':'#fff4d6','k':'#2a1a10','Y':'#c98a2b'});return s.out()
def lentille():
    s=S();s.rows(2,1,['...YYYYY...','..YKKKKKY..','.YKpKKKKKY.','YKppKKKKKKy','YKpKKwKKKKy','YKKKwwwKKKy','YKKKKwKKKKy','YKKKKKKKKKy','.YKKKKKKKy.','..YKKKKKy..','...yyyyy...','.....y.....'],{'Y':'#e8b85a','y':'#8a5a20','K':'#1c1030','p':'#7a4ac0','w':'#c8a0ff'});return s.out()
def de():
    s=S();s.rows(2,2,['....WWWW...','..WWrWWrWW.','WWWWWWWWWWg','WWWrWWrWWgg','LLLWWWWggGG','LkLLLWgGGkG','LLLkLLGGGGG','LLLLLLGkGGG','LkLLkLGGGGk','.LLLLLGGkG.','...LLLGG...'],{'W':'#ffffff','r':'#e8424a','g':'#c8ccd8','L':'#e4e6ee','G':'#9aa0b4','k':'#e8424a'});return s.out()
def ailes():
    s=S();s.rows(1,2,['WW.........WW','WLWW.....WWLW','WLLWWW.WWWLLW','.WLLLW.WLLLW.','.WWLbW.WbLWW.','..WLLWkWLLW..','..WWLWkWLWW..','...WWWkWWW...','....WWkWW....','.....W.W.....'],{'W':'#ffffff','L':'#d8e8f8','b':'#ff9ea8','k':'#a88a5a'});return s.out()
def couronne():
    s=S();s.rows(2,3,['Y....Y....Y','Yy..YYy..Yy','YYy.YYk.YYy','YYYyYkyYYYy','YWYYYYkYYYy','YWYYYkYYYYy','YRYYBkYYRYy','YYYYYYkYYYy','ooooooooooo','.ooooooooo.'],{'Y':'#f2c14e','y':'#c98a2b','W':'#fff4c8','k':'#1a0f08','R':'#ff5040','B':'#7af0ff','o':'#a87a34'});return s.out()
L=[(griffe,"Griffe d'obsidienne",'Force +20 %','Vitesse −12 %'),(sablier,'Sablier renversé','Cadence +20 %','Force −12 %'),(plume,'Plume de martinet','Vitesse +15 %','PV max −2'),(coeur,'Cœur de pierre','PV max +4','Vitesse −10 %'),
(longuevue,'Longue-vue fêlée','Portée +30 %','Cadence −12 %'),(ressort,'Ressort rouillé','Vitesse des tirs +35 %','Portée −10 %'),(enclume,'Enclume de poche','Force +15 %','Vitesse des tirs −20 %'),(masque,'Masque de Croquette','Coups critiques +12 %','PV max −3'),
(bougie,'Bougie noire','Dégâts des capacités +30 %','Cadence −12 %'),(montre,'Montre trop pressée','Capacités : recharge +25 %','PV max −3'),(trefle,'Trèfle fané','Esquive +12 %','Force −12 %'),(aimant,'Aimant tordu','Chances de capture +20 %','Vitesse −10 %')]
def totem():
    s=S();s.rows(4,1,['.RRRRRR.','RrrrrrrR','RwkrrwkR','RrrYYrrR','.RRRRRR.','.GGGGGG.','GggggggG','GwkggwkG','GgyyyygG','.GGGGGG.','.BBBBBB.','BbwkwkbB','BbbbbbbB','.BBBBBB.'],{'R':'#b8433a','r':'#ff7a5a','G':'#2f8a44','g':'#7ad15a','B':'#2a5aa8','b':'#5aa9ff','w':'#ffffff','k':'#1a0f08','Y':'#f2c14e','y':'#ffe9a0'})
    s.p(8,5,'#1a0f08');return s.out()
def gant():
    s=S();s.rows(3,1,['..SS.SS...','.SsSsSsSS.','.SsSsSsSsS','.SsSsSsSsS','SSsssssssS','SssssssssS','SsLLssssDS','SsLssssDDS','.SsssssDS.','..SssssS..','.YYYYYYYY.','.YyYYYYyY.','..CCCCCC..','.CCCCCCCC.'],{'S':'#5a6478','s':'#aab4c8','L':'#eef4ff','D':'#7a8498','Y':'#f2c14e','y':'#8a5a1a','C':'#7a2f2a'});return s.out()
X=[(totem,'Totem','Force +25 % avec un type commun','Force −15 % sinon'),(gant,'Gant de fer','Force +35 %','Plus aucun nouveau tir modifié'),(gourde,'Gourde percée','PV max +8','Force −25 %'),(metronome,'Métronome fou','Cadence +35 %','Portée −30 %'),(lentille,'Lentille noire','Portée +50 %','Vitesse −20 %'),(de,'Dé pipé','Coups critiques +25 %','Force −20 %'),(ailes,'Ailes de papier','Vitesse +30 %','PV max −4'),(couronne,'Couronne fêlée','Force +45 %','PV max divisés par 2')]
def planche(out,L=None):
    L=L or globals()['L']
    import glob
    def f(z,b=False):
        for n in(['DejaVuSans-Bold.ttf'] if b else ['DejaVuSans.ttf']):
            try:return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/'+n,z)
            except OSError:pass
        return ImageFont.load_default()
    cw,ch=330,150;W=cw*3+48;H=ch*((len(L)+2)//3)+100;im=Image.new('RGB',(W,H),'#0f0b16');d=ImageDraw.Draw(im)
    d.text((W/2,34),'Objets de boss',font=f(28,1),fill='#f2c14e',anchor='mm');d.text((W/2,64),"Trois au choix après chaque boss, un seul à prendre (ou aucun). Pour toute l'équipe.",font=f(14),fill='#b3a6c6',anchor='mm')
    for i,(fn,n,up,dn) in enumerate(L):
        x=18+(i%3)*(cw+6);y=88+(i//3)*(ch+1);d.rectangle([x,y,x+cw-6,y+ch-8],fill='#1d1628',outline='#a87a34',width=3)
        d.rectangle([x+12,y+20,x+114,y+122],fill='#120d1a');s=fn()
        for(a,b),c in s.g.items():d.rectangle([x+15+a*6,y+23+b*6,x+20+a*6,y+28+b*6],fill=c)
        z=16
        while d.textlength(n,font=f(z,1))>cw-140:z-=1
        d.text((x+126,y+34),n,font=f(z,1),fill='#fff4d6',anchor='lm')
        for t,c,yy in((up,'#7ad15a',66),(dn,'#ff7a6a',94)):
            z=14
            while d.textlength(t,font=f(z))>cw-142:z-=.5
            d.text((x+126,y+yy),t,font=f(z),fill=c,anchor='lm')
    im.save(out)
KEYS=['griffe','sablierR','plume','coeurP','longue','ressort','enclume','masque','bougie','montre','trefle','aimantR','totem','gant','gourde','metronome','lentille','de','ailes','couronne']
def export(path):
    out=[]
    for k,(fn,*_) in zip(KEYS,L+X):
        g=fn().g;pal=sorted(set(g.values()));d=''.join('.' if (x,y) not in g else 'abcdefghijklmnop'[pal.index(g[(x,y)])] for y in range(16) for x in range(16));out.append(f" {k}:{{p:{pal!r},d:'{d}'}}")
    open(path,'w').write("/* Capture Donjon — data/reliques.js : objets de boss, 16 x 16 pixels (généré par outils/reliques.py export) */\nconst RELPX={\n"+',\n'.join(out)+'};\n')
if __name__=='__main__' and len(sys.argv)>1 and sys.argv[1]=='export':export('data/reliques.js')
elif __name__=='__main__' and len(sys.argv)>2:planche(sys.argv[2],X)
elif __name__=='__main__':planche(sys.argv[1] if len(sys.argv)>1 else 'planche.png')
