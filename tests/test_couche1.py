# Couche 1 adoucie : 3 ennemis au plus (petite salle), 5 (grande), peu de trous et d'eau ; les autres couches ne changent pas
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(900)
    r=pg.evaluate("""()=>{const o={};for(const fl of[1,2]){const S={mx:0,mxb:0,mn:99,liq:[],n:0,e:0};for(let i=0;i<150;i++){T.newGame(4);G.mode='play';G.intro=null;G.floor=fl;genFloor();for(const k in G.rooms){const r=G.rooms[k];if(!['combat','prison'].includes(r.type))continue;G.cur=k;setGeo(r);P.x=CX;P.y=CY;initRoom(r);const c=r.enemies.length;S.mn=Math.min(S.mn,c);if(r.sz)S.mxb=Math.max(S.mxb,c);else{S.mx=Math.max(S.mx,c);if(r.type==='combat'){S.n++;S.e+=c}}if(r.type==='combat')S.liq.push(r.grid.filter(v=>v===2||v===3).length)}}o[fl]={mx:S.mx,mxb:S.mxb,mn:S.mn,moy:S.e/S.n,liq:S.liq.reduce((a,b)=>a+b,0)/S.liq.length,lmax:Math.max(...S.liq),dry:S.liq.filter(v=>!v).length/S.liq.length}}return o}""")
    a,c=r['1'],r['2'];print(r)
    check(a['mx']<=3,'petites salles : 3 au plus');check(a['mxb']<=5,'grandes salles : 5 au plus');check(a['mn']>=2,'jamais de salle vide')
    check(a['dry']>.6 and a['lmax']<=8,'peu de trous et d’eau');check(c['mx']>=7 and c['liq']>8,'couche 2 inchangée')
    r=pg.evaluate("""()=>{T.newGame(4);G.mode='play';G.intro=null;const r=R();r.type='capture';r.cleared=false;r.enemies=[];spawnWild(r);const w=r.wild;w.pers='gregaire';w.allyN=0;w.hp=w.max;wildPersonality(r,w,.016,1);const a=r.enemies.length;w.hp=w.max*.4;wildPersonality(r,w,.016,1);return[a,r.enemies.length]}""");check(r==[2,2],f'créature grégaire : jamais plus de 2 alliés {r}')
    check(not errs,'aucune erreur '+str(errs[:2]));b.close()
print('TOUT EST BON' if ok else 'DES ÉCHECS');sys.exit(0 if ok else 1)
