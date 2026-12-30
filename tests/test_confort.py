# Récompenses qui attendent qu'on s'écarte, confirmation avant de relâcher, inversion des capacités A et E
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1100,'height':760});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(900)
    ev=pg.evaluate;shot=lambda n:(pg.wait_for_timeout(120),pg.locator('#game').screenshot(path=f'/tmp/cf_{n}.png'))
    def click(js):
        q=ev(f"(()=>{{const c={js},k=cv.getBoundingClientRect();return[k.left+(c.x+c.w/2)*k.width/W,k.top+(c.y+c.h/2)*k.height/H]}})()");pg.mouse.click(*q)
    ev("""()=>{window.neuf=()=>{T.newGame(4);G.mode='play';G.intro=null;G.enc=null;const r=R();r.pick=[];r.enemies=[];return r};window.pas=(s)=>{for(let i=0;i<s*60;i++)update(1/60)}}""")
    # 1. objets de boss
    r=ev("""()=>{const r=neuf(),n0=(G.rel||[]).length;P.x=CX;P.y=CY;relDrop(r);const s={x:r.pick[1].x,y:r.pick[1].y};const A=[];for(let i=0;i<240;i++){P.x=s.x;P.y=s.y;P.inv=9;update(1/60)}A.push(r.pick.filter(p=>p.wait).length,(G.rel||[]).length-n0);return A}""")
    check(r==[3,0],f'créature sur un socle : les trois objets attendent, aucun n’est pris {r}')
    shot('attente')
    r=ev("""()=>{const r=R();P.x=CX;P.y=CY+120;pas(.2);const a=r.pick.filter(p=>p.wait).length,q=r.pick.find(p=>p.k==='rel');draw();P.x=q.x;P.y=q.y;pas(.1);return[a,(G.rel||[]).length,r.pick.filter(p=>p.k==='rel').length]}""");check(r==[0,1,0],f'écartée : ils apparaissent, et on en prend un {r}')
    r=ev("""()=>{const r=neuf();P.x=CX;P.y=CY+120;relDrop(r);pas(.5);const a=r.pick.filter(p=>p.wait).length;pas(1);return[a,r.pick.filter(p=>p.wait).length]}""");check(r==[3,0],f'déjà loin : ils apparaissent au bout d’une seconde {r}')
    # arène
    r=ev("""()=>{const r=neuf(),c0=G.charms.length;r.type='arene';r.ar={ph:'fight',w:3,next:0,ids:['aimant','aimant','aimant'].map(()=>Object.keys(BRE)[0]),h0:0};r.cleared=false;P.x=CX;P.y=CY-110;for(let i=0;i<200;i++){P.x=CX;P.y=CY-110;update(1/60)}const a=[r.ar.ph,r.pick.filter(p=>p.wait).length,G.charms.length-c0];P.x=CX;P.y=CY+130;pas(.3);a.push(r.pick.filter(p=>p.grp==='arena'&&!p.wait).length);return a}""");check(r==['done',3,0,3],f'arène : même règle {r}')
    # 2. relâcher
    ev("""()=>{neuf();for(const id of[25,1,7])G.team.push(makeMon(id,5));G.pending=makeMon(16,6);G.pending.shiny=true;G.pending.chroma='dmg';G.mode='release'}""")
    pg.keyboard.press('Digit2');check(ev("!!G.relC&&G.relC.i===1&&G.team.length===4&&G.mode==='release'"),'touche 2 : une confirmation, rien n’est relâché');shot('relache')
    pg.keyboard.press('Enter');check(ev("!G.relC&&G.mode==='release'&&G.team[1].id===25"),'Entrée seule : revient au choix (réponse prudente)')
    pg.keyboard.press('Digit2');pg.keyboard.press('Escape');check(ev("!G.relC&&G.mode==='release'"),'Échap : revient au choix')
    click('RC(4)');check(ev("G.relC&&G.relC.i===4"),'clic : confirmation');ev('G.relC.t0=performance.now()+200');click('RLB[0]');check(ev("!!G.relC"),'double clic trop rapide : ignoré');shot('relache_brillant');pg.wait_for_timeout(600);click('RLB[1]');check(ev("!G.relC&&G.mode==='release'"),'Non : revient au choix')
    click('RC(1)');pg.wait_for_timeout(350);click('RLB[0]');check(ev("G.mode==='play'&&G.team.length===4&&!G.pending&&G.team.some(m=>m.id===16)&&!G.team.some(m=>m.id===25)"),'Oui : la nouvelle prend la place')
    ev("()=>{G.diff='hard';act().st0=true;G.pending=makeMon(16,6);G.mode='release'}");pg.keyboard.press('Digit1');pg.keyboard.press('KeyO');check(ev("G.mode==='play'&&!G.pending"),'créature de départ en Aguerrie : une seule confirmation suffit')
    # 3. inverser
    ev("()=>{neuf();const m=act();m.ab=abList(sp(4)).slice(0,2);m.cds=[3,0];m.rcd=[0,2];window.A0=[...m.ab]}")
    pg.keyboard.press('KeyV');check(ev("act().ab[0]===A0[1]&&act().ab[1]===A0[0]&&act().cds[1]>2&&act().cds[0]===0&&act().rcd[0]===2"),'V en jeu : capacités et recharges inversées');check(ev("Store.runs[Store.slot].team[0].ab[0]===A0[1]"),'inversion sauvegardée');shot('inverse_jeu')
    pg.keyboard.press('KeyF');ev("G.menuTab='stats'");shot('inverse_fiche');click('abSwapRect()');check(ev("act().ab[0]===A0[0]"),'bouton de la fiche');ev("G.menuTab='pouv'");shot('inverse_pouv');click('abSwapRect()');check(ev("act().ab[0]===A0[1]"),'bouton de l’onglet Pouvoirs');pg.keyboard.press('KeyV');check(ev("act().ab[0]===A0[0]"),'V dans la fiche')
    r=ev("()=>{closeMenu();act().ab=[A0[0]];const s=swapAb(act());return[s,act().ab.length,act().ab[0]===A0[0]]}");check(r==[False,1,True],'une seule capacité : rien ne bouge')
    check(not errs,'aucune erreur '+str(errs[:2]));b.close()
print('TOUT EST BON' if ok else 'DES ÉCHECS');sys.exit(0 if ok else 1)
