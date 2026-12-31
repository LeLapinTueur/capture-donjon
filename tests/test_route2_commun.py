# Route 2, couche 1 : une créature commune apparaît seule après la vague 3
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1100,'height':760});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000);ev=pg.evaluate
    shot=lambda n:len(sys.argv)>1 and (pg.wait_for_timeout(200),pg.locator('#game').screenshot(path=f'/tmp/co_{n}.png'))
    ev("()=>{window.go=()=>{T.newGame(4);G.mode='play';G.intro=null;saveRun();PAS_OUVERT=true;rtStart(false,1,'passage');G.mode='play'};window.vague=n=>{const F=G.rt;F.w=n;F.ph='vague';F.q=[];R().enemies=[];R().cleared=false;P.x=CX;P.y=CY+140;G.mode='play';for(let i=0;i<3;i++)update(1/60)};go()}");pg.wait_for_timeout(700)
    r=ev("()=>{const s=new Set(),t=new Set();for(let i=0;i<300;i++){rtLayer(0);const d=sp(G.rt.com);s.add(d.name);t.add(d.tier+d.stage)}const a=[...s];rtLayer(1);const z=G.rt.com;rtLayer(0);return[a,[...t],z]}");check(len(r[0])>=4 and r[1]==['commun1'] and r[2]==0,f'communes des types de la forêt, première couche seulement {r}')
    r=ev("()=>{const s=JSON.parse(JSON.stringify(Store.runs[Store.slot]));saveRun();const x=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));return[x.rt.com===G.rt.com,x.rt.comSh===G.rt.comSh]}");check(r==[True,True],'tirée à l’arrivée et enregistrée')
    r=ev("()=>{vague(3);const w=R().wild;return[G.rt.ph,w&&w.id===G.rt.com,G.mode,R().pick.some(p=>p.k==='heart'),R().cleared,rtCalme()]}");check(r==['commun',True,'encounter',True,False,False],f'après la vague 3 : elle est là, un cœur au sol, portes fermées {r}');shot('alerte')
    ev("G.enc=null;G.mode='play'");shot('salle')
    r=ev("()=>{const n=G.team.length;finishCap(R());G.mode='play';for(let i=0;i<4;i++)update(1/60);return[G.team.length-n,G.rt.ph,R().cleared,G.rt.com,Store.runs[Store.slot].rt.com,Store.runs[Store.slot].rt.ph]}");check(r==[1,'pause',True,0,0,'pause'],f'capturée : elle rejoint l’équipe, puis la pause {r}');shot('pause')
    r=ev("()=>{const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));T.newGame(null,s);G.mode='play';G.intro=null;return[G.rt.com,G.team.length]}");check(r==[0,2],f'recharger ne la fait pas revenir {r}')
    r=ev("()=>{vague(6);return[G.rt.ph,!!R().wild]}");check(r==['pause',False],f'seulement après la vague 3 {r}')
    ev("rtRestore();go()");pg.wait_for_timeout(700)
    r=ev("()=>{vague(3);G.enc=null;G.mode='play';R().wild=null;for(let i=0;i<4;i++)update(1/60);return[G.rt.ph,G.team.length,G.rt.com]}");check(r==['pause',1,0],f'ratée ou partie : la pause vient quand même {r}')
    r=ev("()=>{const x=JSON.parse(JSON.stringify(Store.runs[Store.slot]));delete x.rt.com;delete x.rt.comSh;const s=sanitizeRun(x);return!!s.rt&&!('com' in s.rt)}");check(r,'sauvegarde d’avant : elle se lit')
    check(errs==[],f'aucune erreur {errs[:3]}');b.close()
sys.exit(0 if ok else 1)
