# Passage vers la route 2 : salle de départ de la couche 1, seulement au début, refermé dès qu'on sort
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1100,'height':760});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    ev=pg.evaluate;w=pg.wait_for_timeout;shot=lambda n:pg.locator('#game').screenshot(path=f'/tmp/pa_{n}.png')
    ev("()=>{window.LG=[];const o=logErr;logErr=(a,e)=>{LG.push(a+' '+(e&&e.message||e));o(a,e)};window.ois=v=>{for(const i of PAS_IDS)if(v)Store.caught[i]=true;else delete Store.caught[i]};window.neuf=()=>{T.newGame(4);G.mode='play';G.intro=null;G.msgs=[]};window.versArche=()=>{P.x=pasX();P.y=IY0+P.r;update(1/60)}}")
    check(ev("PAS_IDS.every(i=>i>0)&&new Set(PAS_IDS).size===3"),'les trois oiseaux sont connus')
    r=ev("()=>{const o=[];for(const T of[false,true]){neuf();G.test=T;ois(0);o.push(pasIci(R()));ois(1);o.push(pasIci(R()));versArche();P.x=pasX();P.y=IY0+P.r;for(let i=0;i<30;i++)update(1/60);o.push(rtOn(),!!R().pasVu,G.msgs.some(m=>JSON.stringify(m).includes('en construction')));ois(0)}return o}");check(r==[False,True,False,True,True]*2,f'en construction : visible avec les trois oiseaux, infranchissable, partie normale et mode test {r}');ev("()=>{neuf();ois(1);P.x=pasX()-90;P.y=IY0+130;G.msgs=[]}");w(400);shot('chantier')
    ev("()=>{ois(0);PAS_OUVERT=true}")  # la suite vérifie le passage tel qu'il sera une fois ouvert
    r=ev("()=>{neuf();G.test=true;const a=pasIci(R());Store.caught[PAS_IDS[0]]=Store.caught[PAS_IDS[1]]=true;const b=pasIci(R());versArche();const c=rtOn();ois(1);return[a,b,c]}");check(r==[False,False,False],f'sans les trois oiseaux (zéro ou deux) : pas de passage, même en mode test {r}')
    r=ev("()=>{neuf();G.test=true;const r=R(),o=[pasIci(r),pasLibre(r)];P.x=pasX()+80;P.y=IY0+110;update(1/60);o.push(!!r.pasVu,rtOn());return o}");check(r==[True,True,True,False],f'mode test : ouvert au départ, il s’annonce {r}');w(500);ev('G.msgs=[]');shot('ouvert')
    # aucune porte ni aucun obstacle devant, sur 60 étages
    r=ev("()=>{let n=0;for(let i=0;i<60;i++){neuf();G.test=true;const r=R();const d=Math.abs(pasX()-CX);if(d<110||r.grid.some((v,k)=>v&&Math.abs(IX0+(k%COLS+.5)*TS-pasX())<40&&(k/COLS|0)<2))n++}return n}");check(r==0,f'toujours dégagé {r}')
    # sortir et revenir
    r=ev("()=>{neuf();G.test=true;const c0=G.cur,r=R(),d=DIRS.find(([a,b])=>nb(r,a,b)),k=(r.gx+d[0])+','+(r.gy+d[1]);enter(k,d);const m=G.msgs.some(m=>JSON.stringify(m).includes('refermé'));R().enemies=[];R().cleared=true;enter(c0,[-d[0],-d[1]]);const l=pasLibre(R());versArche();return[m,l,rtOn()]}");check(r==[True,False,False],f'sortir de la salle : refermé pour de bon {r}');w(500);ev("()=>{P.x=pasX()+80;P.y=IY0+110;G.msgs=[]}");w(200);shot('ferme')
    r=ev("()=>{G.test=true;saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));newGame(null,s);G.intro=null;G.mode='play';const r=G.rooms['0,0'];return pasLibre(r)}");check(r==False,'toujours refermé après une reprise')
    r=ev("()=>{neuf();G.floor=2;genFloor();enter('0,0',null);G.test=true;return pasIci(R())}");check(r==False,'jamais dans les autres couches')
    # entrer
    r=ev("()=>{neuf();G.test=true;const l=act().lvl;versArche();return[rtOn(),G.rt&&G.rt.par,G.floor,G.team.length,act().lvl===l,R().type,coucheNom(G.floor)]}");check(r==[True,'passage',1,1,True,'vague','Forêt de nuit'],f'entrer dans l’arche : la route, seul avec son starter {r}')
    r=ev("()=>{const L=[];G.god=true;for(let w=1;w<=10;w++){G.rt.q=[];R().enemies=[];rtWave();L.push(G.rt.q.length)}return L}");check(r==[6,6,6,8,8,8,10,10,10,10],f'vagues qui grossissent {r}')
    r=ev("()=>{rtRestore();const r=R();return[G.floor,rtOn(),pasIci(r),pasLibre(r)]}");check(r==[1,False,True,True],f'retour : la partie d’avant, passage encore ouvert {r}')
    check(ev('LG')==[] and not errs,'aucune erreur '+str(ev('LG')[:3])+str(errs[:3]));b.close()
print('TOUT EST BON' if ok else 'DES ÉCHECS');sys.exit(0 if ok else 1)
