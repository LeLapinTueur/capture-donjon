"""Rendu 3D -> pixel art : Feuillon modélisé en champs de distance (SDF), rendu en ombrage « toon »,
quantifié sur sa palette, contour sombre ; produit les images du jeu (face / profil / dos × attente, marche,
blessé, attaque) et un tour complet pour l'aperçu.  python3 rendu3d.py"""
import numpy as np, json, base64, io, math
from PIL import Image

PAL={'out':'#1a1220','b0':'#fffaf0','b1':'#f2e4c4','b2':'#d8c09a','b3':'#a8865a',
 'l0':'#c4f29a','l1':'#7ad46a','l2':'#3fa04e','l3':'#22663a','f0':'#e6c4ff','f1':'#b072e6','f2':'#7a3ab0','f3':'#4a1e72',
 'k0':'#c9965e','k1':'#8a5c34','k2':'#5e3a1e','eye':'#1a1220','hi':'#ffffff','ck':'#ff9ab0','ck2':'#e07890','sp':'#c9a578'}
RGB={k:tuple(int(v[i:i+2],16) for i in (1,3,5)) for k,v in PAL.items()}

def ell(p,c,r):
    q=(p-c)/r;k0=np.linalg.norm(q,axis=-1);k1=np.linalg.norm(q/r,axis=-1)+1e-9;return k0*(k0-1)/k1
def sph(p,c,r):return np.linalg.norm(p-c,axis=-1)-r
def rotz(p,a):c,s=math.cos(a),math.sin(a);x,y,z=p[...,0],p[...,1],p[...,2];return np.stack([c*x-s*y,s*x+c*y,z],-1)
def roty(p,a):c,s=math.cos(a),math.sin(a);x,y,z=p[...,0],p[...,1],p[...,2];return np.stack([c*x+s*z,y,-s*x+c*z],-1)
def rotx(p,a):c,s=math.cos(a),math.sin(a);x,y,z=p[...,0],p[...,1],p[...,2];return np.stack([x,c*y-s*z,s*y+c*z],-1)
def smin(a,b,k):h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)

def scene(p,P):
    """renvoie (distance, matière). P : paramètres de pose"""
    sy,sx,by=P['sy'],P['sx'],P['bob']
    q=p-np.array([0,by,0])
    # corps : navet légèrement en poire, pointe de racine dessous
    qb=q/np.array([sx,sy,sx])
    body=ell(qb,np.array([0,0,0]),np.array([1.0,.92,.95]))*min(sx,sy)
    root=ell(qb,np.array([0,-.78,-.05]),np.array([.32,.3,.32]))*min(sx,sy)
    body=smin(body,root,.18)
    stem=ell(q,np.array([0,.92*sy,0]),np.array([.14,.22,.14]))
    body=smin(body,stem,.12)
    D=[body];M=['body']
    # feuilles
    for s in(-1,1):
        a=P['leaf']*s
        c=np.array([s*.46,1.32*sy,0.04])
        ql=q-c;ql=rotz(ql,s*(.82+P['spread'])+a);ql=rotx(ql,.35);ql=roty(ql,-s*.5)
        D.append(ell(ql,np.array([0,.0,0]),np.array([.32,.74,.08])));M.append('leaf')
    # fleur : grappe de petites boules
    for (fx,fy,fz,fr) in[(0,1.42,.14,.15),(-.14,1.33,.16,.12),(.14,1.34,.15,.12),(0,1.3,0,.12),(.02,1.56,.08,.1)]:
        D.append(sph(q,np.array([fx,fy*sy+(sy-1)*0,fz]),fr));M.append('flower')
    # pieds
    for s,ph in((-1,P['footL']),(1,P['footR'])):
        D.append(ell(p,np.array([s*.44,-1.0+ph[1],.22+ph[0]]),np.array([.26,.16,.3])));M.append('foot')
    # yeux et reflets
    for s in(-1,1):
        D.append(ell(q,np.array([s*.34,.04*sy,.83*sx]),np.array([.15,.24,.1])));M.append('eye')
        D.append(sph(q,np.array([s*.34-.05,.13*sy,.92*sx]),.065));M.append('hi')
    D=np.stack(D,-1);i=np.argmin(D,-1);d=np.take_along_axis(D,i[...,None],-1)[...,0]
    return d,np.array(M)[i]

def surf_col(p,m,n,P,L):
    q=p-np.array([0,P['bob'],0]);nl=np.clip((n*L).sum(-1),0,1);inten=.32+.68*nl
    # léger rebond de lumière par le bas
    inten=inten+.08*np.clip(-n[...,1],0,1)
    lv=np.where(inten>.86,0,np.where(inten>.6,1,np.where(inten>.38,2,3)))
    out=np.empty(p.shape[:-1],dtype=object)
    for idx in np.ndindex(out.shape):
        mm=m[idx];l=lv[idx];x,y,z=q[idx]
        if mm=='body':
            k='b%d'%l
            fr=(math.sin(x*23.1+y*7.3)*math.sin(y*19.7-z*11.1)*math.sin(z*17.3+x*5.1))>.82 and l<3 and y<.5
            if fr:k='sp' if l<2 else 'b3'
            ex=abs(abs(x)-.56);
            if z>.55 and ex<.13 and abs(y+.14*P['sy'])<.08:k='ck' if l<2 else 'ck2'
            if z>.75 and abs(x)<.09 and abs(y+.22*P['sy'])<.05:k='eye'
        elif mm=='leaf':
            k='l%d'%l
        elif mm=='flower':k='f%d'%l
        elif mm=='foot':k='k%d'%min(2,l)
        elif mm=='eye':k='eye'
        else:k='hi'
        out[idx]=k
    return out

def render(P,yaw,N=40,ppu=7.9,pitch=.4,cy=None,tint=None):
    cy=cy if cy is not None else N*.6
    j,i=np.mgrid[0:N,0:N]
    u=(i+.5-N/2)/ppu;v=(cy-(j+.5))/ppu
    o=np.stack([u,v,np.full_like(u,6.0)],-1);dvec=np.array([0,0,-1.0])
    inv=lambda a:roty(rotx(a,-pitch),-yaw)
    O=inv(o);Dd=inv(np.broadcast_to(dvec,o.shape).copy())
    t=np.zeros(u.shape);hit=np.zeros(u.shape,bool)
    for _ in range(90):
        p=O+Dd*t[...,None];d,_m=scene(p,P);hit|=d<.002;t=np.where(hit,t,t+np.maximum(d*.9,.003))
    p=O+Dd*t[...,None];d,m=scene(p,P);hit=d<.01
    e=1e-3;nx=scene(p+[e,0,0],P)[0]-scene(p-[e,0,0],P)[0];ny=scene(p+[0,e,0],P)[0]-scene(p-[0,e,0],P)[0];nz=scene(p+[0,0,e],P)[0]-scene(p-[0,0,e],P)[0]
    n=np.stack([nx,ny,nz],-1);n/=np.linalg.norm(n,axis=-1,keepdims=True)+1e-9
    Lw=inv(np.array([[-.55,.7,.55]]))[0];Lw/=np.linalg.norm(Lw)
    cols=surf_col(p,m,n,P,Lw)
    img=np.zeros((N,N,4),np.uint8);dep=np.where(hit,t,1e9);mat=np.where(hit,m,'')
    for idx in np.ndindex(u.shape):
        if hit[idx]:img[idx]=RGB[cols[idx]]+(255,)
    # contour : extérieur + ruptures de profondeur entre matières
    A=hit.copy();out=np.zeros_like(A)
    for dj,di in((1,0),(-1,0),(0,1),(0,-1)):
        sh=np.roll(np.roll(A,dj,0),di,1);out|=(~A)&sh
    inner=np.zeros_like(A)
    for dj,di in((1,0),(0,1),(-1,0),(0,-1)):
        dd=np.roll(np.roll(dep,dj,0),di,1);mm=np.roll(np.roll(mat,dj,0),di,1)
        inner|=A&(dd<dep-.25)&(mm!=mat)&(mat!='eye')&(mat!='hi')
    img[out]=RGB['out']+(255,);img[inner]=RGB['out']+(255,)
    if tint:
        a=img[...,3]>0;img[a,:3]=(img[a,:3]*.55+np.array(tint)*.45).astype(np.uint8)
    return Image.fromarray(img,'RGBA')

def pose(**k):
    P=dict(sy=1,sx=1,bob=0,leaf=0,spread=0,footL=(0,0),footR=(0,0));P.update(k);return P
POSES={'idle':[pose(),pose(sy=.95,sx=1.03,bob=-.03,leaf=.08)],
 'walk':[pose(bob=.02,footL=(.22,.06),footR=(-.18,0),leaf=.1),pose(bob=.09,leaf=-.05),pose(bob=.02,footL=(-.18,0),footR=(.22,.06),leaf=-.1),pose(bob=.09,leaf=.05)],
 'hurt':[pose(sy=.86,sx=1.1,bob=-.08,leaf=.25),pose(sy=1.05,sx=.96,leaf=-.15)],
 'atk':[pose(sy=.9,sx=1.06,bob=-.05,spread=-.25),pose(sy=1.08,sx=.95,bob=.06,spread=.35),pose(bob=.02,spread=.15)]}
DIRS={'front':0.0,'side':1.12,'back':math.pi}

if __name__=='__main__':
    import sys
    N=int(sys.argv[1]) if len(sys.argv)>1 else 40
    ppu=7.9*N/40
    frames={};sheet=[]
    for dn,yaw in DIRS.items():
        for kind,ps in POSES.items():
            for k,P in enumerate(ps):
                im=render(P,yaw,N,ppu,tint=(255,70,70) if kind=='hurt' and k==0 else None);frames[f'{dn}|{kind}|{k}']=len(sheet);sheet.append(im)
    cols=8;rows=math.ceil(len(sheet)/cols);S=Image.new('RGBA',(cols*N,rows*N))
    for i,im in enumerate(sheet):S.paste(im,((i%cols)*N,(i//cols)*N))
    S.save(f'/tmp/f3d_sheet_{N}.png')
    buf=io.BytesIO();S.save(buf,'PNG')
    if N==40:
        open('../data/creature3d.js','w').write('/* généré par outils/rendu3d.py : Feuillon pré-rendu en 3D */\nconst C3D={1:{n:%d,cols:%d,f:%s,src:"data:image/png;base64,%s"}};\n'%(N,cols,json.dumps(frames),base64.b64encode(buf.getvalue()).decode()))
    # tour complet pour l'aperçu
    turn=[render(POSES['idle'][0],a*math.pi/8,N,ppu) for a in range(16)]
    T=Image.new('RGBA',(16*N,N))
    for i,im in enumerate(turn):T.paste(im,(i*N,0))
    T.save(f'/tmp/f3d_turn_{N}.png')
    bg=(40,30,50,255);gif=[Image.alpha_composite(Image.new('RGBA',(N,N),bg),im).resize((N*6,N*6),Image.NEAREST).convert('P') for im in turn]
    gif[0].save(f'/tmp/f3d_turn_{N}.gif',save_all=True,append_images=gif[1:],duration=110,loop=0)
    print('ok',len(sheet))
