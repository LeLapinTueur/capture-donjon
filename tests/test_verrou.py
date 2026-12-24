# Légendaires verrouillés jusqu'aux trois victoires, et texte des boss en une touche
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800});ev=pg.evaluate
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    ev("""(()=>{window.LEG_LIBRE=false;window.neuf=(f,w)=>{for(const k in Store.stat)if(k.startsWith('win'))delete Store.stat[k];for(const id of w)Store.stat['win:'+id]=1;T.newGame(7);G.intro=null;G.mode='play';G.floor=f-1;nextFloor()};
     window.casc=()=>Object.values(G.rooms).some(r=>r.casc)||Object.values(G.rooms).some(r=>r.type==='grotte');
     window.boss=(ty)=>{G.leg=null;act().orb=null;legBossWon({grid:null},{ty,i:0,t:performance.now()},CX,CY);return G.leg&&G.leg.k}})();0""")
    check(not ev("(()=>{let n=0;for(let i=0;i<15;i++){neuf(4,[1,4]);if(casc())n++}return n})()"),'deux victoires sur trois : aucune cascade en couche 4')
    check(ev("(()=>{let n=0;for(let i=0;i<15;i++){neuf(4,[1,4,7]);if(casc())n++}return n})()")==15,'trois victoires : la cascade est là')
    check(ev("(()=>{neuf(3,[]);return boss('elec')})()")is None,'sans les victoires : pas d’Orbe d’orage');check(ev("(()=>{neuf(3,[1,4,7]);return boss('elec')})()")=='petaix','avec : l’Orbe d’orage')
    fe="(()=>{neuf(2,%s);G.team=[makeMon(4,8)];G.act=0;G.fireOK=true;return boss('feu')})()"
    check(ev(fe%'[1,7]')is None,'sans les victoires : pas d’Orbe de feu');check(ev(fe%'[1,4,7]')=='oumoark','avec : l’Orbe de feu')
    check(ev("(()=>{neuf(5,[]);G.leg={k:'petaix',st:'orbe'};act().orb='orage';const r=Object.values(G.rooms).find(r=>r.type==='boss');initRoom(r);G.cur=r.gx+','+r.gy;legBossWon(r,null,CX,CY);return G.leg.st})()")=='tornade','une quête déjà commencée continue')
    # partie d'avant le verrou
    r=ev("(()=>{neuf(4,[1,4,7]);const a=casc();const g=Object.values(G.rooms).filter(r=>r.type==='grotte').length;saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));for(const i of[1,4,7])delete Store.stat['win:'+i];T.newGame(s.team[0].id,s);const n=casc();return[a,g,n,Object.keys(G.rooms).length>3]})()");check(r==[True,1,False,True],f'ancienne partie verrouillée : la cascade disparaît {r}')
    # Lupior
    for w,s in(([],False),([1,4,7],True)):
        r=ev("(w)=>{neuf(2,w);G.solo=true;G.startId=act().id;G.floor=9;G.mode='play';const r=R();r.boss={ph:'trainer',final:true,name:'x',bk:'x'};finalBye(r,{x:CX,y:CY,face:1});const l=r.bye;G.lab=null;return[l.solo,l.lock]}",w);check(r==[s,not s],f'victoire en solo, {len(w)} starters : ascenseur {"ouvert" if s else "absent"} {r}')
    check(ev("!/là-dessous|LUI/.test(LAB_LINE.lock)"),'verrouillé : le boss ne fait aucune allusion')
    check(ev("(()=>{neuf(3,[]);G.test=true;const r=legOpen();G.test=false;return r&&!legOpen()})()"),'le mode test ignore le verrou')
    # texte des boss
    talk="(()=>{neuf(1,[]);const r=Object.values(G.rooms).find(r=>r.type==='boss');enter(r.gx+','+r.gy,null);G.mode==='talk'||bossTalk(r,'Une phrase assez longue pour ne pas être finie.',()=>{window.fini=1});window.fini=0;const d=G.talk.done;G.talk.done=()=>{window.fini=1;d&&d()};return G.mode})()"
    check(ev(talk)=='talk','le boss parle');pg.keyboard.press('KeyW');check(ev("G.mode")=='talk','une touche tapée en entrant ne fait pas rater le texte')
    pg.wait_for_timeout(520);pg.keyboard.press('KeyW');check(ev("[G.mode,window.fini]")==['play',1],'ensuite une seule touche suffit, même Z')
    ev(talk);pg.keyboard.down('KeyD');pg.wait_for_timeout(600);ev("window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyD',repeat:true}))");check(ev("G.mode")=='talk','une touche gardée enfoncée ne le passe pas');pg.keyboard.up('KeyD');pg.keyboard.press('Space');check(ev("G.mode")=='play','puis Espace le passe')
    check(not errs,'aucune erreur '+str(errs[:3]));b.close()
print('\nVERROU :','OK' if ok else 'ÉCHEC');sys.exit(0 if ok else 1)
