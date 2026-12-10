/* Capture Donjon — jeu/boucle.js */
/* ================= boucle & commandes ================= */
let last=performance.now();
function loop(now){const dt=Math.min(.033,(now-last)/1000);last=now;SND.want=musicWant();if(G.mode==='play'&&!overlayOpen())update(dt);else if(G.mode==='cine')updCine(dt);updFx(dt);draw();requestAnimationFrame(loop)}
const pos=e=>{const b=cv.getBoundingClientRect();return{x:(e.clientX-b.left)*W/b.width,y:(e.clientY-b.top)*H/b.height}};
const inR=(p,c)=>p.x>c.x&&p.x<c.x+c.w&&p.y>c.y&&p.y<c.y+c.h;
cv.addEventListener('mousemove',e=>{const p=pos(e);mouse.x=p.x;mouse.y=p.y;mouse.moved=true});
cv.addEventListener('mousedown',e=>{const p=pos(e);mouse.x=p.x;mouse.y=p.y;cv.focus();
 if(G.mode==='intro'){introNext();return}
 if(G.mode==='pension'){if(G.pension&&p.x>CX-230&&p.x<CX+230&&p.y>160&&p.y<230){pensionKey('R');return}for(let k=0;k<3;k++)if(inR(p,PC(k))){pensionKey(k);return}return}
 if(MENUS[G.mode]){const it=MENUS[G.mode]();it.forEach((o,i)=>{if(inR(p,LI(i,G.mode))&&!o.dis)o.a()});return}
 if(G.mode==='slots'){for(let i=0;i<3;i++)if(inR(p,SC(i)))pickSlot(i+1);return}
 if(G.mode==='talk'){advanceTalk();return}
 if(G.mode==='evolve'){evoKey(false);return}
 if(G.mode==='rules'){backRules();return}if(G.mode==='quit'){G={mode:'home',msel:3};return}
 if(G.mode==='title'){const c=CARDS.find(c=>inR(p,c));if(c)newGame(c.id);return}
 if(G.mode==='release'){for(let i=0;i<5;i++)if(inR(p,RC(i)))release(i);return}
 if(G.mode==='menu'){for(let i=0;i<4;i++)if(inR(p,TBR(i))){G.menuTab=['stats','pow','bre','ct'][i];G.pendCard=null;G.pendCT=null}G.team.forEach((m,i)=>{if(inR(p,MT(i))){G.menuSel=i;G.pendCard=null;G.pendCT=null}});
  if(G.menuTab==='ct'){if(G.pendCT!=null){for(let k=0;k<2;k++)if(inR(p,CS(k))){placeCT(k);return}}const y0=G.pendCT!=null?394:330;(G.cts||[]).slice(0,12).forEach((id,i)=>{if(inR(p,CTC(i,y0)))teachCT(i)});return}
  if(G.menuTab==='bre'){const m=G.team[G.menuSel];if(inR(p,UNEQ))unequipCharm(m);else{const bag=[...(G.charms||[])];bag.slice(0,18).forEach((k,i)=>{if(inR(p,BC(i)))equipCharm(m,k)})}return}
  if(G.menuTab==='pow'){for(let i=0;i<3;i++)if(inR(p,OC(i)))chooseCard(i);for(let k=0;k<2;k++)if(inR(p,SL(k)))placeSlot(k);if(inR(p,SKIP))skipOffer()}else{if(G.menuTab==='stats'){const vi=vitHit(p);if(vi>=0){vitClick(vi);return}G.vitSel=-1}for(let i=0;i<4;i++)if(inR(p,UR(i)))spend(i)}return}
 if(G.mode==='confirm'){CB.forEach((b,i)=>{if(inR(p,b))confirmNew(i===0)});return}
 if(G.mode==='over'||G.mode==='win'){if(G.mode==='win'&&performance.now()-(G.endT||0)<1500)return;G={mode:'home',msel:0};return}
 if(e.button===2)throwBall(p.x-P.x,p.y-P.y);else if(e.button===0)mouse.down=true});
window.addEventListener('mouseup',()=>mouse.down=false);
cv.addEventListener('contextmenu',e=>e.preventDefault());
window.addEventListener('blur',()=>{for(const k in keys)keys[k]=false;mouse.down=false});
const ARROW={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
const BLOCK=new Set(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','Tab']);
window.addEventListener('keyup',e=>{keys[e.code]=false});
window.addEventListener('keydown',e=>{
 if(overlayOpen()||(e.target&&e.target.closest&&e.target.closest('input,textarea,select,button')))return;
 if(BLOCK.has(e.code))e.preventDefault();if(G.mode==='play')keys[e.code]=true;if(e.repeat)return;
  if(G.mode==='pension'){const n=e.code.match(/^(Digit|Numpad)(\d)$/);if(e.code==='Escape')resumePlay();else if(e.code==='KeyR')pensionKey('R');else if(n&&+n[2]>=1&&+n[2]<=3)pensionKey(+n[2]-1);return}
  if(G.mode==='intro'){if(e.code==='Escape')introNext(true);else if(e.code==='Space'||e.code==='Enter'||e.code==='ArrowRight')introNext();return}
 if(e.key==='m'||e.key==='M'){toggleMusic();return}
 if(MENUS[G.mode]){const it=MENUS[G.mode](),mv=d=>{for(let k=0;k<it.length;k++){G.msel=((G.msel||0)+d+it.length)%it.length;if(!it[G.msel].dis)break}};
  if(e.code==='ArrowUp'||e.code==='KeyW')mv(-1);else if(e.code==='ArrowDown'||e.code==='KeyS')mv(1);else if(e.code==='Enter'||e.code==='NumpadEnter'||e.code==='Space'){const o=it[G.msel||0];if(o&&!o.dis)o.a()}else if(e.code==='Escape'&&BACK[G.mode])BACK[G.mode]();return}
 if(G.mode==='slots'){if(e.code==='ArrowLeft'||e.code==='KeyA')G.msel=(G.msel+2)%3;else if(e.code==='ArrowRight'||e.code==='KeyD')G.msel=(G.msel+1)%3;else if(e.code==='Enter'||e.code==='NumpadEnter'||e.code==='Space')pickSlot(G.msel+1);else if(e.code==='Escape')G={mode:'home',msel:0};return}
 if(G.mode==='rules'){backRules();return}if(G.mode==='quit'){G={mode:'home',msel:3};return}
if(G.mode==='evolve'){e.preventDefault();evoKey(e.code==='Escape');return}
 if(G.mode==='talk'){if(e.code==='Space'||e.code==='Enter'||e.code==='NumpadEnter'||e.code==='Escape'||ARROW[e.code])advanceTalk();return}
 const m=e.code.match(/^(Digit|Numpad)(\d)$/),n=m?+m[2]:0;
 if(G.mode==='title'){if(n>=1&&n<=3)newGame(CARDS[n-1].id);else if(e.code==='Escape')G={mode:'slotmenu',msel:Store.runs[Store.slot]?0:1};else if(e.code==='KeyB')$('dex').scrollIntoView({behavior:'smooth'});return}
 if(G.mode==='confirm'){if(e.code==='Enter'||e.code==='NumpadEnter'||e.code==='KeyO'||e.code==='KeyY')confirmNew(true);else if(e.code==='Escape'||e.code==='KeyN')confirmNew(false);return}
 if(e.code==='KeyR'){askNew();return}
 if(e.code==='KeyB'&&G.mode==='play'){placeBomb();return}
 if(e.code==='KeyF'&&G.mode==='play'){openMenu();return}
 if(G.mode==='release'){if(n>=1&&n<=5)release(n-1);return}
 if(G.mode==='menu'){e.preventDefault();if(e.code==='Escape'&&G.pendCT!=null)G.pendCT=null;else if(e.code==='Escape'&&G.pendCard!=null)G.pendCard=null;else if(e.code==='KeyF'||e.code==='Escape')closeMenu();else if(e.code==='Tab'){G.menuTab={stats:'pow',pow:'bre',bre:'ct',ct:'stats'}[G.menuTab]||'stats';G.pendCard=null;G.pendCT=null}else if(e.code==='ArrowLeft'){G.menuSel=(G.menuSel+G.team.length-1)%G.team.length;G.pendCard=null}else if(e.code==='ArrowRight'){G.menuSel=(G.menuSel+1)%G.team.length;G.pendCard=null}
  else if(G.menuTab==='ct'){if(G.pendCT!=null&&(e.code==='KeyQ'||e.code==='KeyE'))placeCT(e.code==='KeyQ'?0:1);else if(n>=1&&n<=9)teachCT(n-1)}
  else if(G.menuTab==='bre'){const m=G.team[G.menuSel];if(e.code==='Digit0'||e.code==='Numpad0')unequipCharm(m);else if(n>=1&&n<=9&&G.charms[n-1])equipCharm(m,G.charms[n-1])}
  else if(G.menuTab==='pow'){if(G.pendCard!=null&&(e.code==='KeyQ'||e.code==='KeyE'))placeSlot(e.code==='KeyQ'?0:1);else if(n>=1&&n<=3)chooseCard(n-1);else if(e.code==='Digit0'||e.code==='Numpad0')skipOffer()}else if(n>=1&&n<=4)spend(n-1);return}
 if(G.mode==='over'||G.mode==='win'){if((e.code==='Enter'||e.code==='Space')&&!(G.mode==='win'&&performance.now()-(G.endT||0)<1500))G={mode:'home',msel:0};return}
 if(e.code==='Escape'&&G.mode==='play'){G.mode='pause';G.msel=0;for(const k in keys)keys[k]=false;mouse.down=false;return}
 if(e.code==='Space')toggleHold();
 else if(G.hold&&ARROW[e.code]){const[dx,dy]=ARROW[e.code];throwBall(dx,dy);G.noFire=true}
 else if(e.code==='KeyX')swapNext();
 else if(e.code==='KeyQ')useAbility(0);
 else if(e.code==='KeyE')useAbility(1);
 else if(e.code==='KeyC')G.sel=BK[(BK.indexOf(G.sel)+1)%3];
 else if(n>=1&&n<=4)swapTo(n-1)});

Store.loadLocal();rebuild();buildGrid();updCount();setState('Sauvegarde : ce navigateur');
requestAnimationFrame(loop);
initStore();
