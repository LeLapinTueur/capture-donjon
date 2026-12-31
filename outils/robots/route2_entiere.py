import sys,json
from playwright.sync_api import sync_playwright
BOT="""()=>{window.bot=(dt)=>{const r=R(),es=r.enemies.filter(e=>e.hp>0);let vx=0,vy=0;for(const e of es){const d=dist(e.x,e.y,P.x,P.y)||1;if(d<190){const k=(190-d)/190*2.2;vx+=(P.x-e.x)/d*k;vy+=(P.y-e.y)/d*k}}for(const b of G.eb){const d=dist(b.x,b.y,P.x,P.y)||1;if(d<95){const s=Math.sign((P.x-b.x)*b.vy-(P.y-b.y)*b.vx)||1,l=Math.hypot(b.vx,b.vy)||1;vx+=b.vy/l*s*1.8;vy+=-b.vx/l*s*1.8}}
 vx+=(CX-P.x)/900;vy+=(CY+90-P.y)/700;let t=null,m=1e9;for(const e of es){const d=dist(e.x,e.y,P.x,P.y);if(d<m){m=d;t=e}}
 if(t&&m>230){vx+=(t.x-P.x)/m*.9;vy+=(t.y-P.y)/m*.9}const h=r.pick.find(p=>p.k==='heart'||p.k==='miniheart');if(h&&act().hp<act().max-1&&m>150){const d=dist(h.x,h.y,P.x,P.y)||1;vx+=(h.x-P.x)/d*1.2;vy+=(h.y-P.y)/d*1.2}
 for(const k of['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'])keys[k]=false;if(vx>.25)keys.KeyD=true;if(vx<-.25)keys.KeyA=true;if(vy>.25)keys.KeyS=true;if(vy<-.25)keys.KeyW=true;
 if(t){mouse.down=true;mouse.x=t.x-CAM.x;mouse.y=t.y-CAM.y}else mouse.down=false;if(t&&Math.random()<.02){useAbility(0);useAbility(1)}if(act().hp<act().max*.35){const i=G.team.findIndex(q=>!q.ko&&q!==act()&&q.hp>q.max*.5);if(i>=0)swapTo(i)}for(const q of G.team){while(q.offers.length){const a=G.menuSel;G.menuSel=G.team.indexOf(q);G.mode='menu';const n=q.offers.length;chooseCard(0);if(G.pendCard!=null)placeSlot(0);G.mode='play';G.menuSel=a;if(q.offers.length>=n)q.offers.shift()}while(q.pts>0){q.up[['dmg','rate','spd'][q.pts%3]]++;q.pts--}}}}"""
CFG=json.loads(sys.argv[1])
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.on('pageerror',lambda e:print('ERR',e,flush=True));pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(900);pg.evaluate(BOT)
    pg.evaluate("""()=>{const b0=bot;const mv=(vx,vy)=>{for(const k of['KeyW','KeyA','KeyS','KeyD'])keys[k]=false;if(vx>.25)keys.KeyD=true;if(vx<-.25)keys.KeyA=true;if(vy>.25)keys.KeyS=true;if(vy<-.25)keys.KeyW=true};
     window.bot2=()=>{b0();const F=G.geant;let vx=0,vy=0,z=0;for(const s of G.strikes||[]){const d=dist(s.x,s.y,P.x,P.y)||1;if(d<s.r+34&&s.t<.8){vx+=(P.x-s.x)/d;vy+=(P.y-s.y)/d;z=1}}if(F&&F.om)for(const q of F.om){const v=q.hz?P.y-q.c:P.x-q.c;if(Math.abs(v)<64){if(q.hz)vy+=v<0?-1:1;else vx+=v<0?-1:1;z=1}}if(F&&F.st==='oubli'&&F.abri&&F.abri.length){const q=F.abri.slice().sort((a,b)=>dist(a.x,a.y,P.x,P.y)-dist(b.x,b.y,P.x,P.y))[0],d=dist(q.x,q.y,P.x,P.y);vx=vy=0;z=1;if(d>30){vx=(q.x-P.x)/d;vy=(q.y-P.y)/d}}if(z)mv(vx*1.5,vy*1.5)};}""")
    pg.evaluate("""()=>{window.LG=[];const o=logErr;logErr=(a,e)=>{LG.push(a+' '+(e&&e.message||e));o(a,e)};PAS_OUVERT=true;
     const free=()=>{let z=0;while(z++<30&&G.mode!=='play'&&G.mode!=='rtfin'&&G.mode!=='over'){if(G.mode==='evolve'){if(G.evo&&G.evo.ph==='anim')finishEvo(false);G.evo=null;G.mode='play';if(G.evoQ&&G.evoQ.length)startEvo()}else if(G.mode==='release'||G.pending){const A=[...G.team,G.pending];let k=0;A.forEach((m,q)=>{if(m.lvl*(sp(m.id).stage||1)+(m.ko?-50:0)<A[k].lvl*(sp(A[k].id).stage||1)+(A[k].ko?-50:0))k=q});if(k===0&&A[0].st0)k=A.length-1;release(k);if(G.pending){G.pending=null;G.mode='play'}}else if(G.mode==='talk'){const T=G.talk;resumePlay();G.talk=null;T.done()}else{G.enc=null;G.mode='play'}}};
     const step=n=>{for(let i=0;i<n;i++){if(G.mode!=='play')free();if(G.mode!=='play')return;update(1/60)}};
     const hearts=()=>{for(const p of R().pick.filter(p=>['heart','miniheart'].includes(p.k))){let j=G.team.findIndex(m=>!m.ko&&m.hp<m.max);if(j<0)break;if(G.team[G.act].hp>=G.team[G.act].max){G.act=j}P.x=p.x;P.y=p.y;step(2)}for(const p of R().pick.filter(p=>!['heart','miniheart','charm','ct'].includes(p.k))){P.x=p.x;P.y=p.y;step(2)}};
     const shop=S=>{const k=Object.keys(G.rooms).find(k=>G.rooms[k].type==='shop');if(!k)return;const r=G.rooms[k];enterQ(k);const it=q=>r.items.find(x=>x.k===q&&!x.dead),try1=q=>{const x=it(q);if(!x||price(x)>G.coins)return false;const c=G.coins;G.healT=q==='rappel'?G.team.filter(m=>m.ko).sort((a,b)=>b.lvl-a.lvl)[0]:q==='nectar'?G.team.filter(m=>!m.ko).sort((a,b)=>(a.hp-a.max)-(b.hp-b.max))[0]:null;if(q==='rappel'&&!G.healT)return false;buy(r,x);S.dep+=c-G.coins;return G.coins<c};
       const man=()=>G.team.reduce((s,m)=>s+(m.ko?0:m.max-m.hp),0);if(G.team.some(m=>m.ko))try1('rappel');if(man()>=3)try1('potion');if(man()>=7)try1('nectar');free();enterQ('0,0')};
     const enterQ=k=>{enter(k,null);free();for(let i=0;i<3;i++)if(G.mode==='play')update(1/60)};
     window.CMAX=0;window.slideOn=()=>false;
     window.jouer=(st,o)=>{RTB=null;diffPick=o.diff||'normal';T.newGame(st);G.mode='play';G.intro=null;const S={dep:0,L:[],bon:0,cap:0,rep:0};saveRun();rtStart(false,1,'passage');if(o.amis)for(let k=0;k<o.amis;k++){const l=G2N.filter(i=>i>=168&&sp(i).stage===1&&EVO[i].len>1);G.team.push(joinMon(pick(l),1))}free();
       for(let c=0;c<8;c++){const F0=()=>G.rt;const t0=G.rt.T,h0=(G.bossHits||0),co=G.coins,fin=rtL().fin;
        /* recharger en arrivant */if(Math.random()<.4){saveRun();const s=sanitizeRun(JSON.parse(JSON.stringify(Store.runs[Store.slot])));if(!s||!s.rt){S.err='sauvegarde perdue';return S}T.newGame(null,s);free();S.rep++}
        for(const k in G.rooms)if(!G.rooms[k].locked&&G.rooms[k].rk==='charm'){enterQ(k);const p=R().pick.find(p=>p.k==='charm');if(p){P.x=p.x;P.y=p.y;step(3);const h=G.charms.pop();if(h){const m=G.team.find(m=>!m.held);if(m)m.held=h;else G.charms.push(h)}}enterQ('0,0')}
        let g=0;if(fin){P.x=CX;P.y=PERY()+110}
        for(let i=0;i<60*1500;i++){if(G.mode!=='play'){free();if(G.mode==='rtfin'||G.mode==='over')break}const F=G.rt;
         if(G.team.every(m=>m.ko)||F.res)break;
         if(fin){if(['libre','libere','fond'].includes(F.ph)){F.win=1;break}if(F.ph==='souffle'){hearts();shop(S);F.off=1;F.cd=0;P.x=CX;P.y=PERY()+100}}
         else if(F.ph==='attente'||F.ph==='pause'){hearts();shop(S);F.cd=0;P.x=CX;P.y=CY+150;if(F.w>=RTW){F.tb=F.T;F.pvb=G.team.map(m=>m.ko?'x':Math.round(m.hp)+'/'+m.max).join(' ');rtBoss()}else rtWave()}
         else if(F.ph==='bonus?'){hearts();shop(S);const pv=G.team.reduce((s,m)=>s+(m.ko?0:m.hp/m.max),0)/G.team.length;if(pv>.45||G.team.length<3){rtBonus();P.x=CX;P.y=CY+150;S.bon++}else break}
         else if(F.ph==='capture'||F.ph==='commun'){if(R().wild){if(Math.random()<.85){finishCap(R());S.cap++}else R().wild=null;free()}}
         else if(F.ph==='fini')break;
         bot2();if(i%6===0)updCam(true);update(1/60);G.msgs=[];G.texts=[]}
        const F=G.rt,ko=G.team.every(m=>m.ko)||F.res||G.mode==='over'||G.mode==='rtfin';hearts();
        if(CMAX&&c+1>=CMAX&&!ko){S.fin='ok';S.L.push([c+1,'ok',Math.round((F.T-t0)/60*10)/10+'min','',co+'>'+G.coins+'p',G.team.map(m=>m.lvl).join('/')].join(' '));break}S.L.push([c+1,(ko?'PERDU '+F.ph+' v'+F.w:'ok'),Math.round((F.T-t0)/60*10)/10+'min',((G.bossHits||0)-h0)+'c',co+'>'+G.coins+'p',G.team.map(m=>m.lvl+(m.ko?'x':'')).join('/')].join(' '));
        if(ko){S.fin=c+1;S.ph=F.ph+(F.ph==='vague'?F.w:'');break}if(fin){S.fin=9;break}shop(S);rtNext();free()}
       S.T=Math.round(G.rt.T/60);S.LG=LG.splice(0,3);S.ach=Object.keys(Store.ach).filter(k=>/^(r2|gt|gour|souv|g2_)/.test(k)).length;S.stat=Store.stat.r2deep;if(!G.rt.res)rtRestore();return S}}""")
    pg.evaluate("""(o)=>{if(o.k1||o.kf){const m=mkMonEnemy;mkMonEnemy=function(...a){const e=m(...a);if(rtOn()){let k=1;if(o.k1&&G.team.length===1)k*=o.k1;if(o.kf&&G.rt.i>=2)k*=o.kf;if(k!==1){e.max=Math.max(1,e.max*k);e.hp=e.max}}return e}}
 if(o.p1){const l=rtLayer;rtLayer=function(i){l(i);RTP.length=0;RTP.push(...(i===0?o.p1:[3,6,9]))}}
 if(o.nb1)RTL[0].nb=o.nb1;if(o.nb3)for(const i of[2,3,4,5,6])RTL[i].nb=o.nb3;
 if(o.lv0){const r=rtStart;rtStart=function(...a){r(...a);const m=G.team[0];while(m.lvl<o.lv0){levelUp(m);m.xp=0}m.hp=m.max}}
 if(o.cap){const p=rtPause;rtPause=function(){p();if(G.rt.i===0&&o.cap.includes(G.rt.w)&&Math.random()<.85&&G.team.length<4)G.team.push(joinMon(pick(G2N.filter(i=>i>=168&&sp(i).stage===1&&EVO[i].len>1)),lvlRef()))}}
 if(o.nbs){const n=rtNb;const w=rtWave;rtWave=function(){const L=rtL(),k=L.nb,t=G.team.length;if(t<=2&&G.rt.i===0)L.nb=k.map(x=>Math.max(3,Math.round(x*(t===1?o.nbs:(1+o.nbs)/2))));try{w()}finally{L.nb=k}}}}""",CFG['o'])
    pg.evaluate('window.CMAX=%d'%CFG['o'].get('max',0))
    for st in CFG['st']:
        for g in range(CFG['n']):
            r=pg.evaluate("([s,o])=>jouer(s,o)",[st,CFG['o']]);print(json.dumps(r,ensure_ascii=False),flush=True)
