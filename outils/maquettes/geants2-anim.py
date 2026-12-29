import sys,base64,math
sys.path.insert(0,'/home/claude/capture-donjon/outils')
from PIL import Image,ImageDraw,ImageEnhance
from geants import *
import geants2;from geants2 import vert,flame,bolt
GEANTS.update(geants2.GEANTS2)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800});ev=pg.evaluate
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1200);ev("window.requestAnimationFrame=()=>0;0");pg.add_script_tag(content=open('/home/claude/capture-donjon/outils/maquettes/foret.js').read());pg.wait_for_timeout(300)
    d=ev("()=>{G.msgs=[];G.mode='play';drawMinimap=()=>{};R().enemies=[];R().wild=null;G.txts=[];if(G.texts)G.texts=[];txt=()=>{};G.zoom=null;P.x=CX+10;P.y=CY+190;G.pb=[];G.eb=[];updCam(true);P.y+=84;draw();return [cv.toDataURL(),P.x-CAM.x,P.y-CAM.y]}");open('/tmp/base.png','wb').write(base64.b64decode(d[0].split(',')[1]));b.close()
B=Image.open('/tmp/base.png').convert('RGB');PX,PY=d[1],d[2];X0,Y0=480,265
def orb(D,x,y,r,c,c2='#ffffff'):
    for i,(R,k) in enumerate(((r+3,'#0e0b1c'),(r,c),(r-4,c2))):
        if R>0:
            for yy in range(-R,R+1,3):
                w=int(math.sqrt(max(0,R*R-yy*yy))/3)*3; D.rectangle([int(x-w)//3*3,int(y+yy)//3*3,int(x+w)//3*3+2,int(y+yy)//3*3+2],fill=k)
def boss(im,n,pose,f,x=X0,y=Y0,al=1,sh=True):
    if sh:
        S=Image.new('RGBA',im.size,(0,0,0,0));ImageDraw.Draw(S).ellipse([x-105,y+84,x+105,y+118],fill=(4,6,16,140));im.paste(S,(0,0),S)
    m=GEANTS[n][0](pose,f).img(3)
    if al<1:
        a=m.getchannel('A').point(lambda v:int(v*al));m=Image.blend(m,Image.new('RGBA',m.size,(150,220,255,255)),.28);m.putalpha(a)
    im.paste(m,(x-120,y-108),m)

_b=boss
def boss(im,n,pose,f,x=X0,y=Y0,al=1,sh=True):_b(im,n,pose,f,int(x)//3*3,int(y)//3*3+1,al,sh)
def run(n,seq,fx,out,pos=None,dig=()):
    F=[];T=[]
    for pose,N in seq:
        for i in range(N):
            im=B.copy();x,y=pos(pose,i,i/N) if pos else (X0,Y0);fx(im,pose,i,i/N,'under',x,y);boss(im,n,pose,i%4,x,y,sh=pose not in dig);fx(im,pose,i,i/N,'over',x,y);F.append(im);T.append(130)
    F2=[x.quantize(128,dither=0) for x in F];F2[0].save(out,save_all=True,append_images=F2[1:],duration=T,loop=0,optimize=True);return F
_c={}
def spr(key,fn,k=3):
    if key not in _c:
        s=Big();fn(s);s.outline();_c[key]=s.img(k)
    return _c[key]
def put(im,m,x,y):im.paste(m,(int(x)//3*3-120,int(y)//3*3-108),m)
def dots(D,x,y,r,col,n=90,gap=None,sq=.62,sz=6):
    for k in range(n):
        a=k*2*math.pi/n
        if gap is not None and abs((a-gap+math.pi)%(2*math.pi)-math.pi)<.38:continue
        X,Y=x+math.cos(a)*r,y+math.sin(a)*r*sq
        if Y>88:D.rectangle([X//3*3,Y//3*3,X//3*3+sz-1,Y//3*3+sz-1],fill=col[k%len(col)])
V=lambda i:spr(('v',i%4),lambda s:vert(s,40,36,5,i*1.57,i))
def f_an(im,p,i,t,l,x,y):
    if p=='serre':
        r=190-95*t
        for k in range(18):
            a=k*math.pi/10+t*2.4;Y=PY-6+math.sin(a)*r*.72
            if (l=='under')==(math.sin(a)<0):put(im,V(k),PX+math.cos(a)*r,Y)
    if p=='crache' and l=='over':
        D=ImageDraw.Draw(im)
        for w in(0,.45):
            u=t*1.4-w
            if 0<u<1:
                for k in range(7):a=math.pi*(.2+k*.1);put(im,V(k+i),x+math.cos(a)*(30+u*310),y+20+math.sin(a)*(30+u*310))
W4=[(110,190),(850,190),(110,480),(850,480)]
def f_fo(im,p,i,t,l,x,y):
    if l=='under':
        for k,(a,b) in enumerate(W4):
            if p in('repos','feux') or(p=='souffle' and t*4.4<k+1):put(im,spr(('fl',i%4,k%2),lambda s:flame(s,40,40,7,i%4,k%2)),a,b)
            else:put(im,spr('ash',lambda s:s.ell(40,44,5,2.4,['#2a2a3c','#54586e'])),a,b)
    D=ImageDraw.Draw(im)
    if l=='over' and p=='feux':
        for k in range(4):u=(t*2+k/4)%1;orb(D,PX+math.sin(k)*8,PY-24-(PY-24-90)*u,8,'#8a7a5a','#c8b88a')   # les tirs passent à travers
    if l=='over' and p=='souffle' and i>1:
        a=math.pi*(.72-.44*t)
        for k in range(9):
            r=46+k*34;X,Y=x+math.cos(a)*r,y-25+math.sin(a)*r*1.05;put(im,spr(('fs',(i+k)%4,k//3),lambda s:flame(s,40,38,4+k//3*1.6,(i+k)%4,k)),X,Y)
def p_gi(p,i,t):
    if p=='charge':u=min(1,t*1.15);return X0-250*u,Y0+120*u
    if p=='sonne':return X0-250,Y0+120
    if p=='gratte':return X0+i%2*3,Y0
    return X0,Y0
def ice(s):
    s.poly([(28,50),(31,28),(37,20),(41,30),(46,16),(52,32),(54,50)],geants2.RI);s.seg([(38,24),(36,46)],'#ffffff');s.seg([(47,22),(48,46)],'#3a8cd0')
def f_gi(im,p,i,t,l,x,y):
    if l=='under' and p in('charge','sonne'):
        for k in range(3):
            u=.12+k*.3;q=min(1,t*1.15) if p=='charge' else 1
            if q>u+.2:put(im,spr('ice',ice),X0+30-250*u,Y0+30+120*u-(k==0)*0)
    if l=='over' and p=='charge':
        D=ImageDraw.Draw(im)
        for k in range(8):X,Y=x+90+k*13%50+k*9,y+20-k*13+(i*7+k*11)%40;D.rectangle([X,Y,X+14,Y+2],fill='#c8f2ff')
FILS=[((90,130),(700,560)),((870,130),(250,560)),((60,350),(900,430)),((330,560),(900,250))]
def f_ti(im,p,i,t,l,x,y):
    D=ImageDraw.Draw(im)
    if p in('tisse','coupe') and l=='under':
        for k,(a,b) in enumerate(FILS):
            g=min(1,max(0,t*5-k)) if p=='tisse' else 1
            if g<=0:continue
            cut=max(0,t*5-k)*70 if p=='coupe' else 0;n=70
            for q in range(int(n*g)):
                X,Y=a[0]+(b[0]-a[0])*q/n,a[1]+(b[1]-a[1])*q/n
                if cut and abs(q/n-.5)*600<cut:continue
                if cut>330:continue
                D.rectangle([X//3*3,Y//3*3,X//3*3+5,Y//3*3+2],fill='#ffd9f0' if (q+i)%5 else '#ffffff')
            if not cut:
                for c in (a,b)[:1 if g<1 else 2]:D.rectangle([c[0]-6,c[1]-6,c[0]+5,c[1]+5],fill='#8c8698',outline='#160e20',width=3)
def f_ca(im,p,i,t,l,x,y):
    D=ImageDraw.Draw(im)
    if p=='sonne' and l=='under':
        for w in range(3):
            r=(t*1.7-w*.42)*400
            if 60<r<470:
                for o in(0,7):dots(D,x,y+60,r+o,('#f2c14e','#fff3a0'),110,1.57+(w-1)*.62)
    if p=='vibre' and l=='over':
        for k,X in enumerate((150,300,660,810)):
            if(i+k)%4<2:
                P_=[(X+((q*7+i*5+k*3)%5-2)*9,88+q*48) for q in range(10)];D.line(P_,fill='#d0942a',width=12);D.line(P_,fill='#fff6a8',width=6)
            else:D.ellipse([X-30,508,X+30,532],outline='#f2c14e',width=3)
def root(h):
    def g(s):
        for sd,q in((-1,.7),(0,1),(1,.8)):s.tube([(40+sd*6,56),(40+sd*9,56-h*q*.5),(40+sd*7+2,56-h*q)],3.4,.8,geants2.NR)
        s.ell(40,57,13,3,geants2.NR[:3])
    return g
def f_ra(im,p,i,t,l,x,y):
    if p in('terre','racines') and l=='over':
        D=ImageDraw.Draw(im)
        for k in range(7):
            X,Y=PX-240+k*80,PY+(k%2)*24-14;u=(t if p=='racines' else t-1)*9-k
            if u<0 and k-u<4+9 and p=='terre' and i>3 or(p=='racines' and u<=0):D.ellipse([X-30,Y-9,X+30,Y+9],outline='#d89a56',width=3)
            elif u>0:put(im,spr(('r',min(3,int(u*2))),root(8+min(3,int(u*2))*9)),X,Y-54+0)
def f_sa(im,p,i,t,l,x,y):
    D=ImageDraw.Draw(im)
    if p=='tourbillon' and l=='under':
        for arm in range(5):
            for k in range(46):
                r=40+k*9;a=arm*1.257+k*.075+t*7;X,Y=x+math.cos(a)*r,y+80+math.sin(a)*r*.6
                if 88<Y<560 and (k+i)%4:D.rectangle([X//3*3,Y//3*3,X//3*3+5,Y//3*3+(5 if k%3 else 2)],fill=('#d8ac58','#f0d084','#b8883c')[k%3])
def p_sa(p,i,t):
    if p=='plonge':return X0+math.sin(t*6.28)*270,Y0+(1-math.cos(t*6.28))*45
    return X0,Y0
O='/home/claude/maquettes/geant-';K=[]
for n,seq,fx,o,pos,dig,ks in(
 ('Anneloss',[('repos',8),('serre',18),('crache',14),('brise',12)],f_an,'anneloss',None,(),(18,34)),
 ('Follaigrette',[('repos',8),('feux',12),('souffle',16),('eteint',12)],f_fo,'follaigrette',None,(),(14,30)),
 ('Givrecorne',[('repos',8),('gratte',8),('charge',10),('sonne',14)],f_gi,'givrecorne',p_gi,(),(22,30)),
 ('Tisseruine',[('repos',8),('tisse',14),('coupe',12),('nouee',12)],f_ti,'tisseruine',None,(),(19,27)),
 ('Carillonde',[('repos',8),('sonne',16),('vibre',12),('felee',12)],f_ca,'carillonde',None,(),(19,29)),
 ('Racinoire',[('repos',8),('terre',12),('racines',14),('coeur',12)],f_ra,'racinoire',None,('terre',),(17,30)),
 ('Sablombre',[('repos',8),('tourbillon',16),('plonge',16),('ensable',12)],f_sa,'sablombre',p_sa,('repos','tourbillon','plonge','ensable'),(16,28))):
    F=run(n,seq,fx,O+o+'.gif',pos,dig);K+=[F[j] for j in ks]
o=Image.new('RGB',(1920,640*7))
for i,x in enumerate(K):o.paste(x,(i%2*960,i//2*640))
o.resize((1344,3136)).save('/tmp/k.png')
