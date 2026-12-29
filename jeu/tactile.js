/* Capture Donjon — jeu/tactile.js */
/* ================= téléphone, tablette et plein écran =================
   TC.on : commandes tactiles (dès le chargement sur un écran tactile, ou au premier toucher ; une souris ou un clavier les
   retire). Le jeu remplit alors toute la page (.cab en position fixe) et les commandes se posent autour ou par-dessus.
   Paysage : image au centre, commandes dans les marges. Portrait : image en haut, commandes dessous, façon console de poche.
   Bouton « tourner » : fait pivoter l'image de 90° quand le téléphone est tenu droit (rotation de l'écran bloquée).
   Pouce gauche : bouger. Pouce droit : viser et tirer ; Cupule en main, viser puis relâcher pour la lancer.
   Les menus reçoivent les touchers comme des clics ; glisser fait défiler. FS : plein écran du navigateur. */
const TC={on:false,rot:false,mv:[0,0],am:[0,0],L:null,A:null,ui:null,g:null,b:{},n:0,mode:'',modeAt:0};
const FS={root:document.documentElement,pend:false,
 can(){return!!(document.fullscreenEnabled||document.webkitFullscreenEnabled)},
 is(){return!!(document.fullscreenElement||document.webkitFullscreenElement)},
 async go(){FS.pend=false;const r=FS.root;try{if(FS.is()){await(document.exitFullscreen||document.webkitExitFullscreen).call(document);return}
   await(r.requestFullscreen||r.webkitRequestFullscreen).call(r);if(TC.on)try{await screen.orientation.lock('landscape')}catch(_){}}catch(_){fsHelp()}},
 /* sur écran tactile, le navigateur n'accepte la demande qu'au relâcher du doigt */
 ask(){if(!FS.can()){fsHelp();return}if(TC.on)FS.pend=true;else FS.go()}};
const tcEl=(c,p,t)=>{const e=document.createElement('div');if(c)e.className=c;if(t)e.textContent=t;if(p)p.append(e);return e};
const tcCab=document.querySelector('.cab');
{const s=document.createElement('style');s.textContent=`
html.tcfull,html.tcfull body{overflow:hidden;height:100%;overscroll-behavior:none;background:#0a0710}
html.tcfull .cab{position:fixed;left:0;top:0;z-index:6;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:#0a0710;transform-origin:0 0;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
html.tcfull #game{position:absolute;border-radius:0;max-width:none}html.tcfull #game:focus-visible{box-shadow:none}
.tcu{display:none}html.tcfull.tcon .tcu{display:block}
.tcb{position:absolute;display:none;align-items:center;justify-content:center;background:#7a4a22;border:3px solid #1a0f08;box-shadow:inset 0 3px #b57a3c,inset 0 -3px #4c2a10;color:#ffe9a0;font:700 13px "Pixelify Sans",Rubik,sans-serif;opacity:.88}
.tcb.v{display:flex}.tcb.p{background:#a8702f;box-shadow:inset 0 3px #4c2a10;opacity:1}.tcb.d{opacity:.4}.tcb.hot{border-color:#f2c14e;opacity:1}
.tcb canvas{width:74%;height:74%;image-rendering:pixelated;pointer-events:none}.tcb.ab canvas{width:100%;height:100%;image-rendering:auto}.tcb.ab{background:none;border:0;box-shadow:none}.tcb.ab.p{transform:scale(.92)}
.tcb i{position:absolute;right:-5px;top:-6px;min-width:20px;padding:0 4px;text-align:center;font-style:normal;font-size:14px;line-height:18px;background:#17121f;border:2px solid #8a5a28;color:#ffe08a;pointer-events:none}
.tcb s{position:absolute;left:0;right:0;bottom:-17px;white-space:nowrap;text-align:center;text-decoration:none;font-size:11px;color:#c8bcd8;text-shadow:0 1px 2px #000,0 0 3px #000;pointer-events:none}
.tcs{position:absolute;display:none;border-radius:50%;border:3px solid #c8a06a66;background:#17121f55;pointer-events:none}.tcs.v{display:block}.tcs.a{border-color:#f2c14e;background:#17121f88}.tcs.thr{border-color:#ff7a5a}
.tcs b{position:absolute;left:50%;top:50%;border-radius:50%;background:#b57a3c;border:3px solid #1a0f08;opacity:.75}.tcs.a b{opacity:1;background:#f2c14e}
.tch{position:absolute;left:0;right:0;text-align:center;color:#b3a6c6;font:600 14px/1.4 Rubik,sans-serif;display:none;padding:0 24px;pointer-events:none}.tch.v{display:block}
.tcp{position:absolute;inset:0;background:#08050ce0;display:none;align-items:center;justify-content:center;z-index:3}.tcp.v{display:flex}
.tcp div{max-width:420px;margin:16px;padding:16px 18px;background:#1d1628;border:3px solid #8a6a42;color:#efe9f7;font:15px/1.5 Rubik,sans-serif;text-align:center}.tcp b{display:block;color:#f2c14e;font:700 20px "Pixelify Sans",sans-serif;margin-bottom:6px}`;document.head.append(s)}
/* ---- icônes : une lettre = une couleur ---- */
const TCI={pause:['.......','.WW.WW.','.WW.WW.','.WW.WW.','.WW.WW.','.WW.WW.','.......'],
 back:['...W...','..WW...','.WWWWW.','WWWWWWW','.WWWWW.','..WW...','...W...'],
 full:['WWW.WWW','W.....W','W.....W','.......','W.....W','W.....W','WWW.WWW'],
 rot:['..WWWW.','.W....W','W....WWW','W.....W.','W.......','.W....W.','..WWWW..'],
 sac:['...KK...','..K..K..','.BBBBBB.','BBLLLLBB','BBBBBBBB','BLLYYLLB','BBBBBBBB','.BBBBBB.'],
 carte:['PP.PP.PP','PRPPPPPP','PPRPGGPP','PPPRPGPP','PGPPRPPP','PGGPPRXP','PPPPPXPP','PP.PP.PP'],
 swap:['...W....','..WW....','.WWWWWW.','..WW....','....CC..','.CCCCCC.','....CC..','....C...']};
const TCIC={W:'#fff0c4',K:'#c98a2b',B:'#8a4a2a',L:'#b5673a',Y:'#f2c14e',P:'#e8dfc4',R:'#c8503a',X:'#e0301a',G:'#7aa85a',C:'#9be7ff'};
function tcIcon(k){const c=document.createElement('canvas'),R0=TCI[k],w=Math.max(...R0.map(r=>r.length));c.width=c.height=Math.max(w,R0.length);const g=c.getContext('2d'),oy=(c.height-R0.length)>>1,ox=(c.width-w)>>1;R0.forEach((r,y)=>{for(let x=0;x<r.length;x++)if(TCIC[r[x]]){g.fillStyle=TCIC[r[x]];g.fillRect(x+ox,y+oy,1,1)}});return c}
/* touche simulée : les écrans gardent un seul code pour le clavier et le doigt */
const tcKey=(code,key)=>document.body.dispatchEvent(new KeyboardEvent('keydown',{code,key:key||code,bubbles:true,cancelable:true}));
const tcMouse=(type,e)=>cv.dispatchEvent(new MouseEvent(type,{clientX:e.clientX,clientY:e.clientY,button:0,buttons:type==='mouseup'?0:1,bubbles:true,cancelable:true}));
const TCB={
 pause:{ic:'pause',a:()=>tcKey('Escape')},back:{ic:'back',a:()=>tcKey('Escape')},full:{ic:'full',a:()=>FS.ask()},rot:{ic:'rot',a:()=>{TC.rot=!TC.rot;tcLayout()}},
 a:{ab:0,a:()=>useAbility(0)},e:{ab:1,a:()=>useAbility(1)},
 cup:{cv:1,lb:'Cupule',a:()=>toggleHold()},bomb:{cv:1,lb:'Baie Boum',a:()=>placeBomb()},
 sac:{ic:'sac',lb:'Équipe',a:()=>openMenu()},carte:{ic:'carte',lb:'Carte',a:()=>{keys.Tab=!keys.Tab;TC.n=0}},
 swap:{ic:'swap',lb:'Changer',a:()=>swapNext()},type:{cv:1,lb:'Sorte',a:()=>{for(let i=0;i<BK.length;i++){G.sel=BK[(BK.indexOf(G.sel)+1)%BK.length];if(G.balls[G.sel]>0)break}}}};
function tcBuild(){if(TC.ui)return;const u=TC.ui=tcEl('tcu',tcCab);
 for(const k in TCB){const D=TCB[k],b=tcEl('tcb'+(D.ab!=null?' ab':''),u);b.dataset.k=k;if(D.ic)b.append(tcIcon(D.ic));else{const c=document.createElement('canvas');c.width=c.height=D.ab!=null?80:24;b.append(c);D.c=c}
  if(k==='cup'||k==='bomb')b.append(D.num=document.createElement('i'));if(D.lb){const s=document.createElement('s');s.textContent=D.lb;b.append(s)}TC.b[k]=b}
 TC.sL=tcEl('tcs',u);TC.sA=tcEl('tcs',u);for(const s of[TC.sL,TC.sA])s.append(s.k=document.createElement('b'));
 TC.hint=tcEl('tch',u);TC.pop=tcEl('tcp',tcCab);TC.pop.append(tcEl());TC.pop.addEventListener('pointerdown',e=>{e.stopPropagation();TC.pop.classList.remove('v')})}
function fsHelp(){tcBuild();const d=TC.pop.firstChild;d.textContent='';const b=document.createElement('b');b.textContent='Plein écran';d.append(b,document.createTextNode(/iPhone|iPod/.test(navigator.userAgent)?'L\'iPhone ne laisse pas un site passer en plein écran. Ouvre le jeu dans Safari, puis Partager et « Sur l\'écran d\'accueil » : lancé depuis cette icône, il aura plus de place.':'Ton navigateur a refusé le plein écran ici. Ouvre le jeu dans son propre onglet et réessaie.'));TC.pop.classList.add('v')}
/* ---- mise en page ---- */
const tcFull=()=>TC.on||FS.is();
function tcLayout(){tcBuild();const full=tcFull(),H0=document.documentElement;H0.classList.toggle('tcfull',full);H0.classList.toggle('tcon',TC.on);const st=tcCab.style,cs=cv.style;
 if(!full){TC.g=null;TZK=0;for(const k of['width','height','transform'])st[k]='';for(const k of['left','top','width','height'])cs[k]='';return}
 const vw=innerWidth,vh=innerHeight,rot=TC.on&&TC.rot&&vh>vw,SW=rot?vh:vw,SH=rot?vw:vh,port=TC.on&&SH>SW;
 st.width=SW+'px';st.height=SH+'px';st.transform=rot?`translate(${vw}px,0) rotate(90deg)`:'';
 const gw=port?SW:Math.min(SW,SH*W/H),gh=gw*H/W,x=(SW-gw)/2,y=port?Math.min(56,Math.max(0,(SH-gh)*.12)):(SH-gh)*(TC.on?.3:.5);
 TC.g={x,y,w:gw,h:gh,SW,SH,rot,port,vw};TZK=TC.on&&gw<800?.42:0;cs.left=x+'px';cs.top=y+'px';cs.width=gw+'px';cs.height=gh+'px';if(!TC.on)return;
 const s=Math.round(clamp((port?SW:SH)*.145,46,68)),r=Math.round(clamp((port?SW:SH)*.13,44,70)),gap=8,lb=14;TC.r=r;
 const put=(k,x,y,z=s)=>{const e=TC.b[k].style;e.left=Math.round(x)+'px';e.top=Math.round(y)+'px';e.width=e.height=z+'px'};
 const m=8,cy=SH-r-(port?Math.max(24,SH*.05):18),lx=Math.max(r+m,x/2),row=s+gap+lb,y0=port?Math.max(y+gh+10,cy-r-20-2*row):Math.max(50,cy-r-10-2*row),xr=SW-m-s;
 TC.home={L:[lx,cy],A:[SW-lx,cy]};
 put('sac',m,y0);put('carte',m+s+gap,y0);put('swap',m,y0+row);put('type',m+s+gap,y0+row);
 put('a',xr-s-gap,y0);put('e',xr,y0);put('bomb',xr-s-gap,y0+row);put('cup',xr,y0+row);
 put('pause',SW-m-42,port?4:4,42);put('back',m,4,42);put('full',SW-m-42,4,42);put('rot',SW-m-42-50,4,42);
 for(const e of[TC.sL,TC.sA]){e.style.width=e.style.height=2*r+'px';e.k.style.width=e.k.style.height=r+'px'}
 TC.hint.style.top=(y+gh+18)+'px';tcSticks()}
function tcSticks(){for(const[S,e,h]of[[TC.L,TC.sL,'L'],[TC.A,TC.sA,'A']]){const[x,y]=S?[S.x,S.y]:TC.home[h],r=TC.r;e.style.left=(x-r)+'px';e.style.top=(y-r)+'px';e.classList.toggle('a',!!S);const d=S?S.d:[0,0];e.k.style.transform=`translate(calc(-50% + ${d[0]*r*.62}px),calc(-50% + ${d[1]*r*.62}px))`}TC.sA.classList.toggle('thr',!!(TC.A&&TC.A.thr)||!!(G.hold))}
/* ---- repères : page → scène (tournée ou non) ---- */
const tcLoc=e=>TC.g.rot?{x:e.clientY,y:TC.g.vw-e.clientX}:{x:e.clientX,y:e.clientY};
function tcPos(e){const p=tcLoc(e),g=TC.g;return{x:(p.x-g.x)*W/g.w,y:(p.y-g.y)*H/g.h}}
/* ---- manches ---- */
function tcMove(S,p){let dx=p.x-S.x,dy=p.y-S.y;const l=Math.hypot(dx,dy),R0=TC.r;if(l>R0*1.35){/* le manche suit le pouce */S.x+=dx/l*(l-R0*1.35);S.y+=dy/l*(l-R0*1.35);dx=p.x-S.x;dy=p.y-S.y}const q=Math.hypot(dx,dy)/R0,k=q>1?1/q:1;S.d=[dx/R0*k,dy/R0*k];const on=q>.22;
 if(S===TC.L)TC.mv=on?S.d:[0,0];else if(G.hold||S.thr){S.thr=on;TC.am=[0,0];if(on){const L=Math.hypot(...S.d);P.ax=S.d[0]/L;P.ay=S.d[1]/L;P.aimT=performance.now()}}else TC.am=on?S.d:[0,0]}
function tcFree(){TC.L=TC.A=null;TC.mv=[0,0];TC.am=[0,0];if(TC.ui&&TC.g&&TC.home)tcSticks()}
function tcOn(v){if(TC.on===v)return;TC.on=v;tcFree();if(!v)keys.Tab=false;tcLayout()}
/* ---- doigts ---- */
const tcScroll=()=>G.mode==='rules'||(G.mode==='menu'&&G.menuTab==='pouv');
/* liste du sac : glisser défile, un appui bref choisit l'objet, un appui long (0,26 s) l'attrape pour le porter sur une créature */
const tcList=c=>G.mode==='menu'&&G.menuTab==='inv'&&c.x>INV_BAG.x&&c.x<INV_BAG.x+INV_BAG.w&&c.y>INV_LY&&c.y<INV_LY+INV_LH;
/* au doigt, acheter et relâcher demandent deux touchers : le premier choisit, le second confirme */
function tcArm(c){let k=-1;if(G.mode==='trade'&&G.trade&&!G.trade.pick){const n=stallItems(G.trade.r,G.trade.i);k=n.findIndex((it,i)=>!it.dead&&inR(c,TL(i)));if(k>=0)G.trade.sel=k}else if(G.mode==='release')for(let i=0;i<=G.team.length;i++)if(inR(c,RC(i)))k=i;
 if(k<0){TC.arm=null;return false}if(TC.arm===k){TC.arm=null;return false}TC.arm=k;try{uiSnd('move')}catch(_){}return true}
let tcTap=null;
tcCab.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){if(TC.on&&e.isTrusted)tcOn(false);return}tcOn(true);e.preventDefault();const p=tcLoc(e),bt=e.target.closest&&e.target.closest('.tcb');
 if(bt){bt.classList.add('p');setTimeout(()=>bt.classList.remove('p'),130);try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}TCB[bt.dataset.k].a();return}
 if(G.mode==='play'&&!overlayOpen()){const c=tcPos(e);if(keys.Tab){keys.Tab=false;return}
  if(c.y>0&&c.y<TOP&&c.x>0&&c.x<340){const i=Math.floor((c.x-8)/81);if(i>=0&&i<G.team.length){swapTo(i);return}}
  const k=p.x<TC.g.SW/2?'L':'A';if(TC[k])return;const h=TC.home[k],S={id:e.pointerId,x:p.x,y:p.y,d:[0,0],t0:performance.now()};
  /* près du manche dessiné, on garde son centre : pas de saut */if(Math.hypot(p.x-h[0],p.y-h[1])<TC.r*1.1){S.x=h[0];S.y=h[1]}TC[k]=S;tcMove(S,p);tcSticks();return}
 /* juste après un changement d'écran, un pouce encore en mouvement ne doit rien valider */
 if(performance.now()-TC.modeAt<350)return;
 if(G.mode==='descend'){tcKey('Space',' ');return}
 if(tcArm(tcPos(e)))return;
 tcTap={id:e.pointerId,x:p.x,y:p.y,ly:p.y,acc:0,mv:false,wait:tcScroll()||tcList(tcPos(e))};tcMouse('mousemove',e);if(!tcTap.wait)tcMouse('mousedown',e);else if(G.mode==='menu'&&G.menuTab==='inv'){const T=tcTap,q={clientX:e.clientX,clientY:e.clientY};setTimeout(()=>{if(tcTap!==T||T.mv||G.mode!=='menu')return;T.wait=false;tcMouse('mousedown',q);try{navigator.vibrate&&navigator.vibrate(15)}catch(_){}},260)}});
window.addEventListener('pointermove',e=>{if(!TC.on||!TC.g)return;if(e.pointerType==='mouse')return;const p=tcLoc(e);
 for(const S of[TC.L,TC.A])if(S&&S.id===e.pointerId){tcMove(S,p);tcSticks();return}
 if(!tcTap||tcTap.id!==e.pointerId)return;if(Math.hypot(p.x-tcTap.x,p.y-tcTap.y)>9)tcTap.mv=true;if(G.mode==='menu'&&G.drag){tcMouse('mousemove',e);return}
 if(tcTap.mv){tcTap.acc+=tcTap.ly-p.y;const st=G.mode==='rules'?50*TC.g.h/H:26;while(Math.abs(tcTap.acc)>st){const s=Math.sign(tcTap.acc);tcTap.acc-=s*st;cv.dispatchEvent(new WheelEvent('wheel',{deltaY:s*50,bubbles:true,cancelable:true}))}}tcTap.ly=p.y});
function tcEnd(e){if(FS.pend)FS.go();if(e.type==='pointerup')try{audioUnlock()}catch(_){}
 for(const k of['L','A']){const S=TC[k];if(!S||S.id!==e.pointerId)continue;if(k==='A'&&S.thr&&G.hold&&G.mode==='play'&&e.type==='pointerup'){throwBall(S.d[0],S.d[1]);G.noFire=true}/* appui bref sur une breloque du bas de l'écran : son effet s'affiche 4 s */if(e.type==='pointerup'&&performance.now()-S.t0<260&&!S.d.some(v=>Math.abs(v)>.25)){const c=tcPos(e);if(c.y>H-64&&c.x>0&&c.x<W){mouse.x=c.x;mouse.y=c.y;clearTimeout(TC.tipT);TC.tipT=setTimeout(()=>{if(G.mode==='play')mouse.x=mouse.y=-999},4000)}}
  TC[k]=null;TC[k==='L'?'mv':'am']=[0,0];tcSticks()}
 if(tcTap&&tcTap.id===e.pointerId){const T=tcTap;tcTap=null;if(e.type==='pointerup'){if(T.wait&&!T.mv){tcMouse('mousemove',e);tcMouse('mousedown',e)}tcMouse('mouseup',e)}else{G.drag=null;mouse.down=false}}}
window.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')tcEnd(e)});window.addEventListener('pointercancel',e=>{if(e.pointerType!=='mouse')tcEnd(e)});
window.addEventListener('touchend',()=>{if(FS.pend)FS.go();try{audioUnlock()}catch(_){}});
/* pas de souris simulée par le navigateur, pas de zoom ni de défilement de la page */
for(const t of['touchstart','touchmove'])tcCab.addEventListener(t,e=>{if(TC.on&&e.cancelable)e.preventDefault()},{passive:false});
for(const t of['gesturestart','dblclick'])tcCab.addEventListener(t,e=>{if(TC.on)e.preventDefault()});
window.addEventListener('keydown',e=>{if(e.isTrusted&&TC.on&&!overlayOpen())tcOn(false)});
window.addEventListener('blur',()=>{if(TC.on)tcFree()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&TC.on){tcFree();if(G.mode==='play'){G.mode='pause';G.msel=0}}});
for(const t of['resize','orientationchange'])window.addEventListener(t,()=>{tcFree();tcLayout()});
for(const t of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(t,()=>{tcFree();tcLayout()});
/* ---- à chaque image : boutons utiles, nombres, visée de la Cupule ---- */
const TC_NOBACK=['geant','home','play','release','talk','descend','cine','intro','over','win','quit','confirm'];
function tcTick(){if(G.mode!==TC.mode){TC.mode=G.mode;TC.modeAt=performance.now();TC.arm=null;if(TC.on)mouse.x=mouse.y=-999;if(G.mode!=='play'){keys.Tab=false;if(TC.L||TC.A)tcFree()}}
 if(!TC.on||!TC.g)return;const ov=overlayOpen(),pl=G.mode==='play'&&!ov,vis=(k,v)=>TC.b[k].classList.toggle('v',!!v);TC.n++;
 const mp=!!keys.Tab;for(const k of['pause','carte'])vis(k,pl);for(const k of['a','e','cup','bomb','sac'])vis(k,pl&&!mp);vis('swap',pl&&!mp&&G.team.filter(m=>!m.ko).length>1);vis('type',pl&&!mp&&BK.filter(k=>G.balls[k]>0).length>1);
 vis('back',!pl&&!ov&&!TC_NOBACK.includes(G.mode));const mn=!pl&&!ov&&(!!MENUS[G.mode]||G.mode==='title');vis('full',mn);vis('rot',mn&&innerHeight>innerWidth);
 TC.sL.classList.toggle('v',pl&&!mp);TC.sA.classList.toggle('v',pl&&!mp);TC.hint.classList.toggle('v',TC.g.port&&!pl&&!ov);if(TC.g.port&&!pl)TC.hint.textContent='Tourne ton téléphone pour voir plus grand. S\'il ne tourne pas, touche ↻ en haut.';
 if(G.mode==='release'&&TC.arm!=null){const c=RC(TC.arm);ctx.save();ctx.strokeStyle='#ff5040';ctx.lineWidth=4;ctx.strokeRect(c.x-3,c.y-3,c.w+6,c.h+6);ctx.restore()}
 if(!pl)return;const r=R(),w=r&&r.wild;
 if(G.hold&&TC.A&&TC.A.thr){/* pointillés de visée */const x=P.x-CAM.x,y=P.y-CAM.y;for(let i=2;i<9;i++){ctx.fillStyle=i%2?'#fff':'#ff7a5a';ctx.fillRect(Math.round((x+P.ax*i*24)/3)*3-3,Math.round((y+P.ay*i*24)/3)*3-3,6,6)}}
 TC.b.cup.classList.toggle('hot',!!w);TC.b.cup.classList.toggle('d',!w);TC.b.bomb.classList.toggle('d',!(G.bombs>0));TC.sA.classList.toggle('thr',!!G.hold);
 for(const k of['cup','bomb']){const n=String(k==='cup'?G.balls[G.sel]:G.bombs||0);if(TCB[k].num.textContent!==n)TCB[k].num.textContent=n}
 if(TC.n%6===1){for(const k of['a','e']){const g=TCB[k].c.getContext('2d');g.clearRect(0,0,80,80);g.drawImage(cv,552+(k==='e'?57:-57)-39,0,78,78,1,1,78,78);TC.b[k].classList.toggle('d',!act().ab[TCB[k].ab])}
  const key=G.sel+(G.hold?1:0);if(TC.ck!==key){TC.ck=key;for(const k of['cup','type']){const g=TCB[k].c.getContext('2d');g.clearRect(0,0,24,24);const nx=k==='type'?BK[(BK.indexOf(G.sel)+1)%BK.length]:G.sel;drawCupule(g,12,12,10,nx,0,k==='cup'&&G.hold?.6:0)}
   const g=TCB.bomb.c.getContext('2d');g.clearRect(0,0,24,24);const C={F:'#ffe066',S:'#fff',s:'#8ad07a',g:'#5a9a4a',G:'#3a7a3a',o:'#120c1a',K:'#5a4a7a',k:'#3a2e58',m:'#2a2040'};BOMBR.forEach((q,y)=>{for(let x=0;x<q.length;x++)if(q[x]!=='.'){g.fillStyle=C[q[x]]||'#888';g.fillRect(x*2+3,y*2+2,2,2)}})}}}
{const o=draw;draw=function(){o();tcTick()}}
/* ---- textes : les touches du clavier deviennent des gestes ---- */
const TCT=[[/^ZQSD : bouger.*/,'Pouce gauche : bouger    Pouce droit : viser et tirer'],[/^Espace \+ flèche : cupule.*/,'Les boutons : Cupule, capacités, Baie Boum, Équipe'],
 [/Puis Espace pour prendre une cupule, et une flèche pour la lancer/,'Puis touche Cupule, vise avec le pouce droit et relâche'],[/Ball en main : une flèche pour la lancer, Espace pour la ranger/,'Cupule en main : vise avec le pouce droit et relâche'],
 [/^F \/ Échap : fermer.*/,'Touche un onglet pour changer   ·   Flèche en haut à gauche : fermer   ·   jeu en pause'],[/^[↑←] [↓→] : choisir .*Échap.*/,'Touche pour choisir   ·   Flèche en haut à gauche : partir'],
 [/^Espace : suivant.*/,'Touche l\'écran : suivant'],[/Espace : jouer/,'Touche l\'écran : jouer'],[/Espace : passer/,'Touche l\'écran : passer'],[/Clic ou (Espace|Entrée)/,'Touche l\'écran'],[/Une touche ou un clic pour/,'Touche l\'écran pour'],
 [/^Appuie sur une touche pour (continuer|commencer)/,'Touche l\'écran pour $1'],[/^Échap : passer l'intro$/,''],[/Appuie sur une touche ou clique pour/,'Touche l\'écran pour'],[/appuyer sur une touche/,'toucher l\'écran'],[/← → pour régler/,'À gauche : moins · à droite : plus'],[/Touche M : couper ou remettre/,'Ambiance et combats'],[/relâche Tab pour fermer/,'touche l\'écran pour fermer'],[/^Glisse un objet sur une créature,.*/,'Touche un objet, puis la créature. Appui long : le porter. Glisse la liste pour défiler.'],[/ dans la fiche \(F\)/,' dans la fiche'],[/\(touches A et E\)/,'(A et E)'],[/^(Entrée|Échap)$/,''],[/^★ connue dès le départ.*/,''],[/^Touche 1 à \d ou clic\./,'Touche une carte, puis encore une fois pour confirmer.'],[/clique une carte ou touches.*/,'touche une carte'],[/^Sélectionnée · clique sur une créature.*/,'Sélectionnée · touche la créature qui la reçoit'],[/^Flèches ou souris : parcourir.*/,'Touche un succès pour l\'agrandir   ·   Flèche en haut à gauche : retour'],
 [/^Échap pendant l'animation pour/,'Pendant l\'animation : flèche en haut à gauche pour'],[/^Survole un élément/,'Touche un élément'],[/Pose-la avec B : elle/,'Posée, elle'],[/survole pour le détail/,'touche pour le détail'],[/ \(touche A\)/,''],[/sur la touche A\b/,'sur le premier bouton']];
const tcTxt=s=>{if(!TC.on||typeof s!=='string')return s;if(G.mode==='trade'&&/Entrée \/ clic : acheter/.test(s))return'Touche un article, puis encore une fois pour l\'acheter   ·   Flèche : partir';if(s==='Tab')return'';if(s.length<5)return s;for(const[a,b]of TCT)if(a.test(s))return s.replace(a,b);return s};
/* ---- textes grossis (TZK, jeu/regles.js) : ceux qui déborderaient de leur cadre sont réduits juste ce qu'il faut ----
   d'abord quelques textes précis (largeur permise), puis le bord droit du panneau de chaque écran */
const TCW=[[/œuf scellé attend/,214],[/^À gauche : moins/,205],[/^La partie reprendra à/,262],[/^Vitesse des tirs$/,()=>G.mode==='title'?114:96],[/choix entre \d pouvoir/,282],[/^\d+\s?\/\s?\d+ xp$/,56],[/^La partie en cours, le bestiaire/,566],[/ · \d+ \/ \d+$/,()=>G.mode==='ach'&&ctx.textAlign==='center'?ATB(0).w-14:999],[/^\S{3}$/,()=>G.mode==='rules'&&G.gtab===2&&ctx.textAlign==='center'?22:999]];
const TCR={title:872,menu:916,rules:908,trade:868,barna:868,brume:868};
function tcFit(s,x,y){if(!TZK||typeof s!=='string'||s.length<3)return null;let max=1e9;for(const[a,b]of TCW)if(a.test(s)){max=typeof b==='function'?b():b;break}
 if(ctx.textAlign==='left'){if(TCR[G.mode])max=Math.min(max,Math.max(40,TCR[G.mode]-x));else if(G.mode==='ach'&&y<570&&ACH.some(a=>a.n===s)){/* nom d'un succès : bord droit de sa carte (4 colonnes) */const w=(W-2*ACG.x-3*ACG.gap)/4+ACG.gap;max=Math.min(max,ACG.x+Math.ceil((x-ACG.x)/w)*w-ACG.gap-8-x)}}
 if(max>=1e9)return null;const w=ctx.measureText(s).width;if(w<=max)return null;const f=ctx.font;ctx.font=f.replace(/([\d.]+)px/,(_,n)=>Math.max(8,Math.floor(n*max/w*2)/2)+'px');return f}
for(const k of['fillText','strokeText']){const o=ctx[k];ctx[k]=function(s,x,...a){if(!TC.on)return o.call(ctx,s,x,...a);s=tcTxt(s);const f=tcFit(s,x,a[0]),r=o.call(ctx,s,x,...a);if(f)ctx.font=f;return r}}
{const o=keyHints;keyHints=function(y,L){if(!TC.on)o(y,L)}}
{const o=msg;msg=function(s,...a){return o(tcTxt(s),...a)}}
/* ---- option « Plein écran » ---- */
{const o=optItems;optItems=function(){const L=o();L.splice(L.length-1,0,{t:`Plein écran : ${FS.is()?'activé':'désactivé'}`,sub:FS.can()?'Le jeu remplit tout l\'écran':'Comment faire sur cet appareil',a:()=>FS.ask()});return L}}
if(window.matchMedia&&matchMedia('(hover: none) and (pointer: coarse)').matches)tcOn(true);
