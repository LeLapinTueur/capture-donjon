# Statistiques par sauvegarde et écran « Sauvegardes » dans le jeu
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800});ev=pg.evaluate
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    ev("window.ACHV_OFF=true;window.go=(id,s)=>{T.newGame(id,s);G.intro=null;G.mode='play';G.god=true;R().enemies=[]};window.S=()=>Store.stat;window.clr=()=>{Store.statSlots[1]={};Store.stat=Store.statSlots[1]};G={mode:'home',msel:0};switchSlot(1);clr()")
    # compteurs
    ev("go(4)");check(ev("S().runs===1&&!S().kill&&S().fmax===1"),'nouvelle partie : 1 partie')
    r=ev("(()=>{const t0=G.time;for(let i=0;i<600;i++){G.mode='play';update(1/60)}G.kills+=7;G.captures+=2;G.floor=3;saveRun();const a={...S()};saveRun();saveRun();return[a,JSON.stringify(a)===JSON.stringify(S()),G.time-t0]})()")
    a=r[0];check(a['kill']==7 and a['cap']==2 and a['fmax']==3 and 9<=a['time']<=11 and 9<=a['pt:4']<=11,f'combats, captures, couche, temps {a}')
    check(r[1],'enregistrer trois fois ne compte pas trois fois')
    ev("G.kills+=5;const q=JSON.parse(JSON.stringify(Store.runs[1]));G={mode:'home',msel:0};go(null,sanitizeRun(q));saveRun()")
    check(ev("S().runs===1&&S().kill===7&&S().cap===2"),'reprendre la partie : ni partie ni combats en double, le non enregistré est perdu')
    ev("G.stB=null;G.stB=stBase();G.mode='over';clearRun()");check(ev("S().lose")==1,'défaite comptée')
    ev("go(4);G.won=true;G.mode='over';clearRun()");check(ev("S().lose===1&&S().runs===2"),'tomber après la victoire (sous-sol, monde de Croo) n’est pas une défaite')
    ev("go(4);G.time=1800;G.stB=stBase();finalWin({enemies:[],x:0},{x:CX,y:CY})");check(ev("S().win===1&&S().best===1800&&S().boss===1"),'victoire, record de temps et boss')
    ev("go(4);G.time=2500;G.stB=stBase();finalWin({enemies:[]},{x:CX,y:CY})");check(ev("S().best")==1800,'une victoire plus lente ne remplace pas le record')
    # parties d'avant
    ev("clr();S().win=3;go(4);clearRun()");check(ev("S().runs")==4,'3 victoires d’avant les compteurs : elles comptent comme des parties')
    ev("clr();go(4);G.kills=40;G.captures=6;G.time=3000;saveRun();window.q2=JSON.parse(JSON.stringify(Store.runs[1]));clr();S().win=1;go(null,sanitizeRun(q2));saveRun()")
    check(ev("S().runs===2&&S().kill===40&&S().cap===6&&S().time===3000"),'partie en cours d’avant : reprise en entier')
    # mode test
    ev("clr();go(4);G.test=true;const z=JSON.stringify(S());G.kills+=9;saveRun();G.mode='over';clearRun();window.z=z");check(ev("z===JSON.stringify(S())"),'rien ne compte en mode test')
    # enregistrement
    ev("clr();Object.assign(S(),{runs:12,lose:7,win:3,kill:1234,cap:80,boss:60,fmax:9,time:150000,best:2712,'pt:5':900,'pt:4':700,'pt:25':1200,'pt:16':300,'pt:92':40,'win:4':2,'win:1':1,champ:14,secret:9})")
    check(ev("(()=>{const v=JSON.parse(JSON.stringify(Store.slotData()));v.stat[1].foo=3;v.stat[1]['pt:x']=2;v.stat[1].kill=v.stat[1].kill;Store.readSlots(v);return Store.stat.time===150000&&Store.stat['pt:5']===900&&Store.stat.foo===undefined&&Store.stat['pt:x']===undefined&&Store.stat['win:4']===2})()"),'les compteurs survivent au rechargement, le reste est ignoré')
    f=ev("statFavs()");check(f[0]=={'id':5,'t':1600,'m':900} and f[1]['id']==25,f'créature fétiche : la lignée est réunie {f[:2]}')
    # écran
    ev("[1,4,5,25,145,144].forEach(i=>Store.caught[i]=true);Store.shiny[5]=true;Store.seen[146]=true;delete Store.caught[151];G={mode:'slotmenu',msel:0}");pg.wait_for_timeout(700)
    pg.locator('#game').screenshot(path='/tmp/st_menu.png')
    check(ev("(()=>{const L=MENUS.slotmenu(),c=LI(L.length-1,'slotmenu');return L.length===8&&c.y+c.h<=608})()"),'menu de la sauvegarde : 8 panneaux, tout tient')
    ev("MENUS.slotmenu().find(o=>o.t==='Statistiques').a()");pg.wait_for_timeout(1700);check(ev("G.mode")=='stats','écran des statistiques');pg.locator('#game').screenshot(path='/tmp/st_full.png')
    r=ev("(()=>{const o=ctx.fillText,L=[];ctx.fillText=function(s){L.push(String(s));return o.apply(this,arguments)};drawStats();ctx.fillText=o;return L})()");check(not any('Croo' == x or x==ev('sp(151).name') for x in r),'le fabuleux n’est pas nommé tant qu’il n’est pas capturé')
    ev("Store.caught[151]=true");pg.wait_for_timeout(200);pg.locator('#game').screenshot(path='/tmp/st_croo.png');ev("delete Store.caught[151]")
    pg.keyboard.press('Escape');pg.wait_for_timeout(100);check(ev("G.mode==='slotmenu'&&MENUS.slotmenu()[G.msel].t==='Statistiques'"),'Échap : retour sur la bonne ligne')
    ev("switchSlot(3);Store.runs[3]=null;Store.slots[3]={};Store.caught=Store.slots[3];Store.statSlots[3]={};Store.stat=Store.statSlots[3];Store.achSlots[3]={};Store.ach=Store.achSlots[3];G={mode:'stats'}");pg.wait_for_timeout(1500);pg.locator('#game').screenshot(path='/tmp/st_vide.png')
    # sauvegardes
    ev("switchSlot(1);Store.runs[1]=sanitizeRun(q2);G={mode:'options',msel:5}");pg.keyboard.press('Enter');pg.wait_for_timeout(700)
    check(ev("G.mode==='saves'&&G.msel===0"),'Options → Sauvegardes : dans le jeu');pg.locator('#game').screenshot(path='/tmp/st_saves.png')
    check(ev("savDis(5)&&savDis(6)&&!savDis(3)"),'rien à effacer sur un emplacement vide')
    pg.keyboard.press('ArrowDown');check(ev("G.msel")==3,'flèches : Effacer');pg.keyboard.press('Enter');pg.wait_for_timeout(100)
    check(ev("G.mode==='erase'&&G.slot===1&&G.msel===1"),'confirmation, Annuler par défaut');pg.locator('#game').screenshot(path='/tmp/st_erase.png')
    pg.keyboard.press('Enter');pg.wait_for_timeout(100);check(ev("G.mode==='saves'&&G.msel===3&&Store.stat.runs===12"),'Annuler : retour, rien n’est perdu')
    pg.keyboard.press('Enter');pg.keyboard.press('ArrowLeft');pg.keyboard.press('Enter');pg.wait_for_timeout(400);check(ev("G.mode==='saves'&&!slotUsed(1)&&!Store.stat.runs"),'Effacer : compteurs compris')
    ev("Store.custom[4]=sanitize(JSON.parse(JSON.stringify(sp(4))))||{};Store.slots[2][7]=true;openSaves(6)");pg.wait_for_timeout(200);check(ev("G.msel")==6,'apparences modifiées : on peut les réinitialiser')
    pg.keyboard.press('Enter');pg.wait_for_timeout(150);pg.locator('#game').screenshot(path='/tmp/st_looks.png');pg.keyboard.press('ArrowLeft');pg.keyboard.press('Enter');pg.wait_for_timeout(500);check(ev("G.mode==='saves'&&looksN()===0&&!!Store.slots[2][7]"),'apparences d’origine, captures intactes')
    bx=pg.locator('#game').bounding_box();k=bx['width']/960;c=ev("SVB(1)");pg.mouse.click(bx['x']+(c['x']+30)*k,bx['y']+(c['y']+15)*k);pg.wait_for_timeout(150);check(ev("G.mode==='slotmenu'&&Store.slot===2"),'souris : ouvrir la sauvegarde 2')
    pg.mouse.move(bx['x']+8,bx['y']+8);ev("openSaves()");pg.keyboard.press('Escape');pg.wait_for_timeout(100);check(ev("G.mode==='options'&&MENUS.options()[G.msel].t==='Sauvegardes'"),'Échap : retour aux Options')
    check(not errs,f'aucune erreur JS {errs[:2]}');b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
