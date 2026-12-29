import sys,base64,math
sys.path.insert(0,'/home/claude/capture-donjon/outils')
from PIL import Image,ImageDraw,ImageEnhance
from geants import *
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
def run(n,seq,fx,out):
    F=[];T=[]
    for pose,N in seq:
        for i in range(N):
            im=B.copy();fx(im,pose,i,i/N,'under');boss(im,n,pose,i%4);fx(im,pose,i,i/N,'over');F.append(im);T.append(130)
    F2=[x.quantize(128,dither=0) for x in F];F2[0].save(out,save_all=True,append_images=F2[1:],duration=T,loop=0,optimize=True);return F
def fg(im,pose,i,t,l):
    D=ImageDraw.Draw(im)
    if l=='under':return
    if pose=='avale':
        for k in range(6):
            u=((t*2+k/6)%1);x=PX+(X0-PX)*u+math.sin(k*2+u*6)*46*(1-u);y=PY-24+(Y0+14-PY+24)*u;orb(D,x,y,int(10-5*u),'#f0b84a')
    if pose=='crache':
        for w in (0,.5):
            u=t*1.5-w
            if 0<u<1.1:
                for k in range(9):
                    a=math.pi*(.08+k*.105);r=30+u*330;orb(D,X0+math.cos(a)*r,Y0+20+math.sin(a)*r*.95,11,'#8a5ae0','#1a0f30')
def fe(im,pose,i,t,l):
    D=ImageDraw.Draw(im)
    if l=='under' and pose=='repousse':
        for w in (0,.35,.7):
            r=(t*1.6-w)*420
            if 40<r<430:
                for k in range(90):
                    a=k*math.pi/45;x,y=X0+math.cos(a)*r,Y0+60+math.sin(a)*r*.62
                    if y>85:D.rectangle([x//3*3,y//3*3,x//3*3+5,y//3*3+5],fill='#ff7a5a' if k%2 else '#ffd0c0')
    if l=='over' and pose=='attire':
        for k in range(6):
            u=((t*2+k/6)%1);sd=-1 if k%2 else 1;x=PX+(X0+sd*96-PX)*u+sd*90*math.sin(u*math.pi);y=PY-24+(Y0-6-PY+24)*u;orb(D,x,y,8,'#f0b84a')
        for k in range(14):
            a=k*.45;u=(k*.29-t*2)%1;r=80+u*300;x,y=X0+math.cos(a)*r,Y0+60+math.sin(a)*r*.62;L=9
            if y>90:D.line([x,y,x+math.cos(a)*L*2,y+math.sin(a)*L],fill='#6ac8ff',width=3)
def fm(im,pose,i,t,l):
    al={'reflets':min(1,t*1.6)*.72,'eclat':.72}.get(pose,.72*max(0,1-t*4) if pose=='fele' else 0)
    if l=='under' and al>0:
        for sd in (-1,1):boss(im,'Miroitelle',pose,(i+1)%4,X0+sd*265,Y0+36,al,False)
    if l=='over' and pose=='eclat' and i>1:
        D=ImageDraw.Draw(im)
        for sx in (-265,0,265):
            x0,y0=X0+sx,Y0+36*(sx!=0)+42;x1=x0+(PX-x0)*1.25*(1 if sx else 0)+(0 if sx else math.sin(t*5)*120);w=6 if i%2 else 9
            D.line([x0,y0,x1,PY+24],fill='#a8ecff',width=w+6);D.line([x0,y0,x1,PY+24],fill='#ffffff',width=w-3)
O='/home/claude/maquettes/geant-'
a=run('Gloutombre',[('repos',8),('avale',16),('crache',14),('gave',12)],fg,O+'gloutombre.gif')
b_=run('Enclumor',[('repos',8),('attire',14),('repousse',14),('sonne',12)],fe,O+'enclumor.gif')
c=run('Miroitelle',[('repos',8),('reflets',12),('eclat',14),('fele',12)],fm,O+'miroitelle.gif')
K=[a[16],a[31],b_[14],b_[29],c[18],c[27]];o=Image.new('RGB',(1920,1920))
for i,x in enumerate(K):o.paste(x,(i%2*960,i//2*640))
o.save('/tmp/k.png')
