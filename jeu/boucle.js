/* Capture Donjon — jeu/boucle.js */
/* ================= boucle & commandes ================= */
let last=performance.now();
/* la boucle ne s'arrête jamais sur une erreur : elle est notée (journal pour Claude) et le jeu continue */
const ERRLOG=[];let errSaveT=null;
function logErr(where,e){if(!ERRLOG.some(x=>x.k===where+':'+String(e&&e.message||e)))setTimeout(()=>{throw e},0);const m=String(e&&e.message||e),st=String(e&&e.stack||'').split('\n').slice(0,6).join(' | ');const k=where+':'+m;const r=G&&G.rooms&&G.cur?G.rooms[G.cur]:null;
 const old=ERRLOG.find(x=>x.k===k);if(old){old.n++;old.at=new Date().toISOString();}else{ERRLOG.push({k,where,m,st,mode:G&&G.mode,floor:G&&G.floor,cur:G&&G.cur,room:r&&r.type,n:1,at:new Date().toISOString()});if(ERRLOG.length>12)ERRLOG.shift();try{msg('Petit souci technique : noté pour Claude, le jeu continue')}catch(_){}}
 try{localStorage.setItem('cd_errlog',JSON.stringify(ERRLOG))}catch(_){}
 clearTimeout(errSaveT);errSaveT=setTimeout(()=>{try{if(Store.col)Store.col.doc('errlog').set({list:ERRLOG.slice(-12),ua:navigator.userAgent.slice(0,120)})}catch(_){}},1500)}
function ctxReset(){try{for(let i=0;i<24;i++)ctx.restore();ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.filter='none';ctx.setLineDash([]);ctx.shadowBlur=0}catch(_){}}
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.033,(now-last)/1000);last=now;
 try{SND.want=musicWant();if(G.mode==='play'&&!overlayOpen())update(dt);else if(G.mode==='cine')updCine(dt);else if(G.mode==='descend'&&!overlayOpen())updDescend(dt);updFx(dt)}catch(e){logErr('update',e)}
 try{draw()}catch(e){ctxReset();logErr('draw',e)}}
const pos=e=>{if(TC.g)return tcPos(e);const b=cv.getBoundingClientRect();return{x:(e.clientX-b.left)*W/b.width,y:(e.clientY-b.top)*H/b.height}};
const inR=(p,c)=>p.x>c.x&&p.x<c.x+c.w&&p.y>c.y&&p.y<c.y+c.h;
cv.addEventListener('mousemove',e=>{const p=pos(e);mouse.x=p.x;mouse.y=p.y;mouse.moved=true;if(G.mode==='menu'&&G.drag)invMove(p);if(G.mode==='trade')tradeHover(p);if(G.mode==='brume')brumeHover(p);if(G.mode==='barna')barnHover(p)});
cv.addEventListener('mousedown',e=>{const p=pos(e);mouse.x=p.x;mouse.y=p.y;cv.focus();if(!['play','intro','cine','descend'].includes(G.mode))uiSnd('tap');
 if(G.mode==='intro'){introNext();return}
 if(G.mode==='trade'){tradeClick(p);return}
 if(G.mode==='brume'){brumeClick(p);return}
 if(G.mode==='barna'){barnClick(p);return}
 if(G.mode==='achv'){achvNext();return}
 if(G.mode==='fusion'){fusClick(p);return}
 /* une seule ligne par clic : l'action peut changer d'écran, et les lignes du nouvel écran ne doivent pas répondre au même clic */
 if(MENUS[G.mode]){const it=MENUS[G.mode](),md=G.mode;it.some((o,i)=>{const c=LI(i,md);if(inR(p,c)){if(o.dis)return true;if(o.bar!=null&&o.adj)o.adj(p.x<c.x+c.w/2?-1:1);else o.a();return true}});return}
 if(G.mode==='slots'){for(let i=0;i<3;i++)if(inR(p,SC(i)))pickSlot(i+1);return}
 if(G.mode==='ach'){achClick(p);return}
 if(G.mode==='encounter'){encClick(p);return}
 if(G.mode==='test'){tstClick(p);return}
 if(G.mode==='geant'){gtClick(p);return}if(G.mode==='rtfin'){rtClick(p);return}
 if(G.mode==='talk'){advanceTalk();return}
 if(G.mode==='evolve'){evoKey(false);return}
 if(G.mode==='rules'){guideClick(p);return}if(G.mode==='erase'){eraseClick(p);return}if(G.mode==='stats'){const i=stR2On()?[0,1].findIndex(k=>inR(p,STPG(k))):-1;if(i>=0)stPage(i);else statBack();return}if(G.mode==='saves'){savClick(p);return}if(G.mode==='quit'){G={mode:'home',msel:3};return}
 if(G.mode==='title'){titleClick(p);return}
 if(G.mode==='release'){relClick(p);return}
 if(G.mode==='menu'){for(let i=0;i<MTABS.length;i++)if(inR(p,TBR(i))){G.menuTab=MTABS[i][0];G.pendCard=null;G.pendCT=null;G.invSel=null;return}
  if(G.menuTab==='inv'){invDown(p);return}if(abSwapClick(p))return;
  if(G.menuTab==='stats'&&G.team[G.menuSel]&&pouvN(G.team[G.menuSel])&&inR(p,PVB)){G.menuTab='pouv';uiSnd('ok');return}
  G.team.forEach((m,i)=>{if(inR(p,MT(i))){G.menuSel=i;G.pendCard=null;G.pendCT=null;teamGrab(p,i)}});
  if(G.menuTab==='up'){for(let i=0;i<3;i++)if(inR(p,OC(i)))chooseCard(i);for(let k=0;k<2;k++)if(inR(p,SL(k)))placeSlot(k);if(inR(p,SKIP))skipOffer();for(let i=0;i<UPS.length;i++)if(inR(p,UR(i)))spend(i)}return}
 if(G.mode==='confirm'){CB.forEach((b,i)=>{if(inR(p,b))confirmNew(i===0)});return}
 if(G.mode==='over'||G.mode==='win'){if(G.mode==='win'&&performance.now()-(G.endT||0)<1500)return;G={mode:'home',msel:0};return}
 if(e.button===2)throwBall(p.x+CAM.x-P.x,p.y+CAM.y-P.y);else if(e.button===0)mouse.down=true});
window.addEventListener('mouseup',e=>{mouse.down=false;if(G.mode==='menu'&&G.drag)invUp(pos(e))});
cv.addEventListener('contextmenu',e=>e.preventDefault());
window.addEventListener('blur',()=>{for(const k in keys)keys[k]=false;mouse.down=false});
const ARROW={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
const BLOCK=new Set(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','Tab']);
window.addEventListener('keyup',e=>{keys[e.code]=false});
window.addEventListener('keydown',e=>{
 if(overlayOpen()||(e.target&&e.target.closest&&e.target.closest('input,textarea,select,button')))return;
 if(BLOCK.has(e.code))e.preventDefault();if(G.mode==='play')keys[e.code]=true;if(e.repeat)return;try{uiKeySnd(e)}catch(_){}
  if(G.mode==='trade'){e.preventDefault();tradeKey(e);return}
  if(G.mode==='brume'){e.preventDefault();brumeKey(e);return}
  if(G.mode==='barna'){e.preventDefault();barnKey(e);return}
  if(G.mode==='achv'){e.preventDefault();if(['Enter','NumpadEnter','Space','Escape'].includes(e.code))achvNext();return}
  if(G.mode==='fusion'){e.preventDefault();fusKey(e);return}
  if(G.mode==='intro'){if(e.code==='Escape')introNext(true);else if(!e.repeat&&!/^(Shift|Control|Alt|Meta|F\d)/.test(e.code)){e.preventDefault();introNext()}return}
 if(e.code==='Backquote'||e.code==='F9'||e.key==='²'){e.preventDefault();if(G.mode==='play')openTest();else if(G.mode==='test')closeTest();return}
 if(G.mode==='test'){if(e.code==='Escape')closeTest();return}
 if(G.mode==='geant'){e.preventDefault();gtKey(e);return}if(G.mode==='rtfin'){e.preventDefault();rtKey(e);return}
 if(e.key==='m'||e.key==='M'){toggleMusic();return}
 if(MENUS[G.mode]){const it=MENUS[G.mode](),mv=d=>{for(let k=0;k<it.length;k++){G.msel=((G.msel||0)+d+it.length)%it.length;if(!it[G.msel].dis)break}};
  if(e.code==='ArrowUp'||e.code==='KeyW')mv(-1);else if(e.code==='ArrowDown'||e.code==='KeyS')mv(1);else if((e.code==='ArrowLeft'||e.code==='ArrowRight'||e.code==='KeyA'||e.code==='KeyD')&&it[G.msel||0]&&it[G.msel||0].adj)it[G.msel||0].adj(e.code==='ArrowLeft'||e.code==='KeyA'?-1:1);else if(e.code==='Enter'||e.code==='NumpadEnter'||e.code==='Space'){const o=it[G.msel||0];if(o&&!o.dis)o.a()}else if(e.code==='Escape'&&BACK[G.mode])BACK[G.mode]();return}
 if(G.mode==='slots'){if(e.code==='ArrowLeft'||e.code==='KeyA')G.msel=(G.msel+2)%3;else if(e.code==='ArrowRight'||e.code==='KeyD')G.msel=(G.msel+1)%3;else if(e.code==='Enter'||e.code==='NumpadEnter'||e.code==='Space')pickSlot(G.msel+1);else if(e.code==='Escape')G={mode:'home',msel:0};return}
 if(G.mode==='rules'){e.preventDefault();guideKey(e);return}if(G.mode==='erase'){e.preventDefault();eraseKey(e);return}if(G.mode==='stats'){e.preventDefault();statKey(e);return}if(G.mode==='saves'){e.preventDefault();savKey(e);return}if(G.mode==='quit'){G={mode:'home',msel:3};return}
if(G.mode==='evolve'){e.preventDefault();evoKey(e.code==='Escape');return}
 if(G.mode==='talk'){if(!/^(Tab|Shift|Control|Alt|Meta|CapsLock|F\d)/.test(e.code))advanceTalk();return}
 const m=e.code.match(/^(Digit|Numpad)(\d)$/),n=m?+m[2]:0;
 if(G.mode==='title'){titleKey(e,n);return}
 if(G.mode==='confirm'){if(e.code==='Enter'||e.code==='NumpadEnter'||e.code==='KeyO'||e.code==='KeyY')confirmNew(true);else if(e.code==='Escape'||e.code==='KeyN')confirmNew(false);return}
 if(e.code==='KeyR'&&G.mode!=='ach'){askNew();return}
 if(e.code==='KeyB'&&G.mode==='play'){placeBomb();return}
 if(e.code==='KeyF'&&G.mode==='play'){openMenu();return}
 if(G.mode==='release'){e.preventDefault();relKey(e,n);return}
 if(G.mode==='ach'){e.preventDefault();achKey(e);return}
 if(G.mode==='encounter'){if(['Space','Enter','NumpadEnter','Escape'].includes(e.code))closeEncounter();e.preventDefault();return}
 if(G.mode==='descend'){if(e.code==='Space'||e.code==='Enter'||e.code==='Escape')skipDescend();return}
 if(G.mode==='menu'){e.preventDefault();const clr=()=>{G.pendCard=null;G.pendCT=null;G.pendCTm=null;G.invSel=null;G.drag=null};
  if(e.code==='Escape'&&G.pendCT!=null){G.pendCT=null;G.pendCTm=null}else if(e.code==='Escape'&&G.pendCard!=null)G.pendCard=null;else if(e.code==='Escape'&&G.invSel)G.invSel=null;else if(e.code==='KeyF'||e.code==='Escape')closeMenu();
  else if(e.code==='Tab'){const i=MTABS.findIndex(t=>t[0]===G.menuTab);G.menuTab=MTABS[(i+1)%MTABS.length][0];clr()}
  else if(teamKey(e)){}
  else if(e.code==='KeyV')swapAb(G.team[G.menuSel]);
  else if(e.code==='ArrowLeft'){G.menuSel=(G.menuSel+G.team.length-1)%G.team.length;G.pendCard=null}else if(e.code==='ArrowRight'){G.menuSel=(G.menuSel+1)%G.team.length;G.pendCard=null}
  else if(G.menuTab==='pouv'&&(e.code==='ArrowUp'||e.code==='ArrowDown'))pouvScroll(e.code==='ArrowUp'?-70:70);
  else if(G.menuTab==='inv')invKey(e.code);
  else if(G.menuTab==='up'){if(G.pendCard!=null&&(e.code==='KeyQ'||e.code==='KeyE'))placeSlot(e.code==='KeyQ'?0:1);else if((G.team[G.menuSel]||{offers:[]}).offers.length&&n>=1&&n<=3)chooseCard(n-1);else if(e.code==='Digit0'||e.code==='Numpad0')skipOffer();else if(n>=1&&n<=UPS.length)spend(n-1)}return}
 if(G.mode==='over'||G.mode==='win'){if((e.code==='Enter'||e.code==='Space')&&!(G.mode==='win'&&performance.now()-(G.endT||0)<1500))G={mode:'home',msel:0};return}
 if(e.code==='Escape'&&G.mode==='play'){G.mode='pause';G.msel=0;for(const k in keys)keys[k]=false;mouse.down=false;return}
 if(e.code==='Space')toggleHold();
 else if(G.hold&&ARROW[e.code]){const[dx,dy]=ARROW[e.code];throwBall(dx,dy);G.noFire=true}
 else if(e.code==='KeyX')swapNext();
 else if(e.code==='KeyV')swapAb(act());
 else if(e.code==='KeyQ')useAbility(0);
 else if(e.code==='KeyE')useAbility(1);
 else if(e.code==='KeyC')G.sel=BK[(BK.indexOf(G.sel)+1)%3];
 else if(n>=1&&n<=4)swapTo(n-1)});

Store.loadLocal();rebuild();buildGrid();updCount();setState('Sauvegarde : ce navigateur');
requestAnimationFrame(loop);
initStore();
