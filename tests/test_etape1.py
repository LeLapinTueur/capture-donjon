# Sauvegardes réunies, file d'attente des arrivées (œuf + capture), sac en rubriques, tirs ramassés dans le sac
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();cx=b.new_context(viewport={'width':1000,'height':800});pg=cx.new_page();ev=pg.evaluate
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:300]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    # sauvegardes
    ev("""(()=>{window.D=(o={})=>({slot:1,s:{1:o.s||[],2:[],3:[]},seen:{1:[],2:[],3:[]},sh:{1:o.sh||[],2:[],3:[]},kn:{1:[],2:[],3:[]},ach:{1:o.ach||['v2'],2:['v2'],3:['v2']},stat:{1:o.stat||{},2:{},3:{}},runs:{1:o.run||null,2:null,3:null},at:{1:o.at||0,2:0,3:0},wiped:{1:o.w||0,2:0,3:0},uid:o.uid});
     window.fake=(doc)=>{const st={v:doc,n:0,ko:false};const D0={get:async()=>{if(st.ko)throw 1;return{exists:!!st.v,data:()=>st.v&&JSON.parse(JSON.stringify(st.v))}},set:async v=>{if(st.ko)throw 1;st.v=JSON.parse(JSON.stringify(v));st.n++}};return{st,doc:()=>D0}};
     window.snap=v=>({empty:!v,docs:v?[{id:'progress',data:()=>v}]:[]})})()""")
    r=ev("(()=>{const t=Date.now()-1e5,m=mergeSave(D({s:[1,2,3],stat:{win:4,best:900,kill:10},at:t+50,ach:['v2','final'],uid:'u'}),D({s:[1,9],stat:{win:3,best:700,kill:90},at:t,sh:[9],ach:['v2','oeuf']}));return[m.s[1].sort((a,b)=>a-b).join(),m.stat[1],m.ach[1].sort().join(),m.sh[1].join()]})()");check(r==['1,2,3,9',{'win':4,'best':700,'kill':90},'final,oeuf,v2','9'],f'deux copies réunies sans rien perdre {r}')
    r=ev("(()=>{const t=Date.now()-1e5,R=f=>({floor:f});const m=(a,b)=>mergeSave(D(a),D(b)).runs[1];return[m({at:t+5,run:R(3)},{at:t,run:R(7)}).floor,m({at:t,run:R(3)},{at:t+5,run:R(7)}).floor,m({at:t+5},{at:t,run:R(7)}),m({run:R(3)},{run:R(7)}).floor]})()");check(r==[3,7,None,7],f'partie en cours : la copie la plus récente {r}')
    r=ev("(()=>{const t=Date.now()-1e5;const e=mergeSave(D({w:t+10}),D({s:[1,2],at:t,stat:{win:3}})),f=mergeSave(D({s:[5],w:t+10,at:t+20}),D({s:[1,2],at:t})),g=mergeSave(D({s:[1],at:t}),D({s:[7],w:t+10,at:t+30}));return[e.s[1].length,e.stat[1].win||0,f.s[1].join(),g.s[1].join()]})()");check(r==[0,0,'5','7'],f'un emplacement effacé le reste {r}')
    r=ev("(()=>{const m=mergeSave(D({ach:['couche2','final']}),D({ach:['v2','oeuf']}));return[m.ach[1].includes('x:starter:25'),m.ach[1].includes('x:starter:147'),m.ach[1].includes('oeuf')]})()");check(r==[True]*3,f'anciens déblocages traduits avant de réunir {r}')
    # la victoire perdue : le compte est injoignable, on gagne, puis on recharge
    r=ev("""(async()=>{const F=fake(D({s:[1,4,7],stat:{win:3,'win:1':1,'win:4':1,'win:7':1}}));SAV.uid=null;await savStart('u1',F,snap(F.st.v));const a=Store.stat.win;F.st.ko=true;Store.stat.win=4;Store.caught[25]=true;await Store.saveProgress();const loc=JSON.parse(localStorage.getItem('cd.slots'));const old=F.st.v.stat[1].win;clearTimeout(SAV.retry);
      Store.col=null;Store.readSlots(D());SAV.uid=null;Store.readSlots(loc);F.st.ko=false;await savStart('u1',F,snap(F.st.v));await new Promise(r=>setTimeout(r,50));return[a,old,loc.uid,Store.stat.win,!!Store.caught[25],F.st.v.stat[1].win]})()""");check(r==[3,3,'u1',4,True,4],f'victoire faite sans le compte : gardée au rechargement {r}')
    r=ev("(async()=>{const F=fake(D({s:[1]}));await savStart('u2',F,snap(F.st.v));const a=Object.keys(Store.caught).join();const G2=fake(null);await savStart('u3',G2,snap(null));return[a,Object.keys(Store.caught).length,SAV.uid]})()");check(r==['1',0,'u3'],f'jamais mélangée au compte d’une autre personne {r}')
    r=ev("(async()=>{const F=fake(D({s:[1],uid:'u3'}));await savStart('u3',F,snap(F.st.v));F.st.v=D({s:[1,2,3],stat:{win:9},at:Date.now(),uid:'u3'});SAV.sync=0;Store.caught[8]=true;await Store.saveProgress();return[Object.keys(Store.caught).join(),Store.stat.win,F.st.v.s[1].length]})()");check(r==['1,2,3,8',9,4],f'autre appareil : relu et réuni avant d’écrire {r}')
    ev("(async()=>{await eraseSlot(1)})()");r=ev("(async()=>{const F=Store.col;SAV.sync=0;await Store.saveProgress();return[Object.keys(Store.caught).length,Store.stat.win||0]})()");check(r==[0,0],f'effacer reste effacer {r}')
    p2=cx.new_page();p2.goto('file:///tmp/cdt/test.html');p2.wait_for_timeout(700);p2.evaluate("Store.uid=0;SAV.uid='u3';Store.caught[44]=true;Store.saveProgress();0");p2.wait_for_timeout(250);p2.close();pg.wait_for_timeout(150)
    check(ev("(()=>{SAV.uid='u3';Store.caught[45]=true;Store.saveLocal();const f=JSON.parse(localStorage.getItem('cd.slots'));return f.s[1].includes(44)&&f.s[1].includes(45)})()"),'deux onglets : rien ne s’écrase')
    ev("Store.col=null;clearTimeout(SAV.retry)")
    # œuf et capture
    full="T.newGame(4);G.intro=null;G.mode='play';G.test=false;for(const i of[1,7,25])G.team.push(makeMon(i,5));"
    r=ev("(()=>{"+full+"""const r=R();r.type='combat';r.cleared=false;r.enemies=[];G.egg={id:30,n:1};r.wild={id:16,lvl:4,x:CX,y:CY,hp:1,max:9};finishCap(r);const a=[G.mode,G.pending&&G.pending.id,(G.arr||[]).length];G.arr[0].at=0;update(.016);const b=[G.pending.id,G.arr.length];const s=JSON.parse(JSON.stringify(Store.runs[Store.slot]));release(0);G.arr[0].at=0;arrUpd();const c=[G.mode,G.pending.id,G.team.some(m=>m.id===16)];release(4);const d=[G.mode,G.pending,G.team.length,G.arr.length];
      T.newGame(null,sanitizeRun(s));G.mode='play';G.intro=null;const n=G.arr.length;for(const a of G.arr)a.at=0;arrUpd();const e1=G.pending.id;release(0);arrUpd();return JSON.stringify([a,b,c,d,n,e1,G.pending.id])})()""");check(r=='[["release",16,1],[16,1],["release",30,true],["play",null,4,0],2,16,30]',f'capture puis œuf : un choix, puis l’autre, même après rechargement {r}')
    r=ev("(()=>{"+full+"G.team.pop();G.arr=[{id:30,lvl:4,how:'x',egg:true,at:0},{id:33,lvl:4,how:'x',at:0}];G.mode='menu';arrUpd();const a=G.arr.length;G.mode='play';arrUpd();const b=[G.team.length,G.pending];arrUpd();return JSON.stringify([a,b,G.pending.id,G.mode])})()");check(r=='[2,[4,null],33,"release"]',f'attend la fin des menus {r}')
    # sac
    r=ev("(()=>{"+full+"G.charms=Object.keys(BRE).slice(0,30);G.cts=['T:feu:0','T:feu:0','feu:0'];G.vits=[1,1,2];G.candies=3;openMenu();G.menuTab='inv';G.invTab='bre';const seen=new Set();for(let s=0;s<40;s++){invLayout().cells.forEach(c=>seen.add(c.id));draw();invScroll(46)}const ct=invRows('ct').map(x=>x.id+'x'+x.n).join(),v=invRows('vit').map(x=>x.n).join();for(const t of['ct','vit','bre']){invSetTab(t);draw()}G.invSel=null;for(let i=0;i<30;i++)invKey('ArrowDown');draw();const last=G.invSel&&invLayout().cells.some(c=>c.i===G.invSel.i);const k=G.charms[G.invSel.i];invKey('Enter');return JSON.stringify([seen.size,ct,v,last,act().held===k])})()");check(r=='[30,"T:feu:0x2,feu:0x1","2,1,3",true,true]',f'sac : les 30 breloques visibles et utilisables, doublons regroupés {r}')
    r=ev("(()=>{"+full+"const r=R();r.enemies=[];r.cleared=true;r.pick=[{x:P.x,y:P.y,k:'tir',id:'T:feu:0'}];const n=act().pas.length;G.cts=[];for(let i=0;i<5;i++)update(.016);return JSON.stringify([G.cts,act().pas.length===n])})()");check(r=='[["T:feu:0"],true]',f'un tir ramassé va dans le sac {r}')
    check(not errs,'aucune erreur '+str(errs[:3]));b.close()
print('\nÉTAPE 1 :','OK' if ok else 'ÉCHEC');sys.exit(0 if ok else 1)
