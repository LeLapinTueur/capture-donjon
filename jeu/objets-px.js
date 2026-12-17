/* Capture Donjon — jeu/objets-px.js */
/* ================= objets en pixel art (charte §1 : grille de 3 px) =================
   Cupules (3 tailles × 3 sortes, ouverture sur charnière), pièces (qui tournent), Baie Boum, passe-partout,
   vitamines, cœurs, coffres : dessinés pixel par pixel. Les autres objets (breloques, CT, Super Bonbon,
   clés de boss, objets de boutique) passent par pxIcon : leur dessin est réduit puis agrandi ×3 sans lissage.
   Remplace drawCupule, coin, drawBomb, drawPKey, drawVit, drawChest ; enveloppe drawCharm, drawCT, drawCandy,
   drawKey et itemIcon. */
const OBJC={};
/* dessins vectoriels d'origine, gardés pour la mini-carte, la grande carte et les cartes d'équipe (PXVEC) ;
   PXFINE : pixels de 2 px au lieu de 3, pour les petites icônes de la barre de ressources */
const VEC={cupule:drawCupule,coin:coin,bomb:drawBomb,pkey:drawPKey,vit:drawVit,chest:drawChest};
var PXVEC=false,PXFINE=false;const pxU=()=>PXFINE?2:PXU;
function sprC(key,rows,pal){if(OBJC[key])return OBJC[key];const h=rows.length,w=Math.max(...rows.map(r=>r.length)),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 rows.forEach((r,y)=>{for(let x=0;x<r.length;x++){const col=pal[r[x]];if(col){g.fillStyle=col;g.fillRect(x,y,1,1)}}});return OBJC[key]=c}
function sprDraw(g,c,x,y,o={}){const s=(o.s||1)*pxU(),w=c.width*s,h=c.height*s;g.save();g.imageSmoothingEnabled=false;g.translate(Math.round(x),Math.round(y));if(o.rot)g.rotate(Math.round(o.rot/.2)*.2);if(o.flip)g.scale(-1,1);if(o.a!=null)g.globalAlpha*=o.a;
 g.drawImage(c,-Math.round((o.ax!=null?o.ax:c.width/2))*s,-Math.round((o.ay!=null?o.ay:c.height/2))*s,w,h);g.restore()}

/* ---------- Cupule ---------- */
const CUPS={
 S:{cap:['...S...','.ooooo.','ockckKo','oKKgKKo'],body:['oawmmdo','oammddo','.odddo.','..ooo..']},
 M:{cap:['....oSo....','...ooooo...','..ockckko..','.ockckckKo.','ockckckkKKo','oKKKKgKKKKo'],body:['oawmmmmmmdo','oammmmmmddo','.ommmmmmdo.','.odmmmmddo.','..odddddo..','...ooooo...']},
 L:{cap:['.......oSo.....','......oSo......','....ooooooo....','...ockckckko...','..ockckckckKo..','.ockckckckkKKo.','ockckckckckkKKo','oKKKKKKgKKKKKKo'],
    body:['oawwmmmmmmmmddo','oawmmmmmmmmmddo','oammmmmmmmmmddo','.ommmmmmmmmddo.','.odmmmmmmmdddo.','..odddmmmdddo..','...odddddddo...','....ooooooo....']}};
const CUPB={basic:['#ff9a8a','#e94444','#9a2030'],super:['#9ac4ff','#3f7bff','#1e3e9a'],hyper:['#d8a8ff','#8a4ad8','#4a2080']};
function cupPal(k){const B=CUPB[k]||CUPB.basic,M=CUPM[k]||CUPM.basic;return{o:'#15101c',S:'#5a3a1a',c:M[0],k:M[1],K:M[2],g:'#9af4ff',a:B[0],m:B[1],d:B[2],w:'#ffffff'}}
drawCupule=function(g,x,y,r,k,rot=0,op=0){if(PXVEC)return VEC.cupule(g,x,y,r,k,rot,op);const sz=PXFINE?'M':r<=10.5?'S':r<=16.5?'M':'L',D=CUPS[sz],P=cupPal(k),kk=BALLS[k]?k:'basic';
 const cap=sprC(`cup:${sz}:${kk}:c`,D.cap,P),body=sprC(`cup:${sz}:${kk}:b`,D.body,P),W2=cap.width,hc=cap.height,hb=body.height,s=pxU(),tot=(hc+hb)*s;
 g.save();g.imageSmoothingEnabled=false;g.translate(Math.round(x),Math.round(y));if(rot)g.rotate(Math.round(rot/.2)*.2);
 const ox=-W2*s/2,oy=-tot/2+s;
 g.drawImage(body,ox,oy+hc*s,W2*s,hb*s);
 if(op>0){/* lumière qui sort de la cupule ouverte */g.save();g.globalAlpha*=op;g.fillStyle='#fff8d8';g.fillRect(ox+s,oy+hc*s-s,(W2-2)*s,s*2);g.globalCompositeOperation='lighter';
  for(let i=1;i<10;i++){g.globalAlpha=op*.5*(1-i/10);g.fillStyle='#fffad2';const hw=Math.max(1,Math.round((W2-2)/2-i*.3));g.fillRect(-hw*s,oy+hc*s-s-i*s*2,hw*2*s,s*2)}g.restore();
  /* le chapeau pivote sur sa charnière, à droite */
  g.save();g.translate(ox+W2*s,oy+hc*s);g.rotate(Math.round(op*.95/.2)*.2);g.drawImage(cap,-W2*s,-hc*s,W2*s,hc*s);g.restore()}
 else g.drawImage(cap,ox,oy,W2*s,hc*s);
 g.restore()}

/* ---------- pièces ---------- */
const COINP={o:'#6a3e00',Y:'#fff6c8',y:'#ffd84a',D:'#c98a10',E:'#9a6400'};
const COINS={s:['.oooo.','oYYyyo','oYyyDo','oyyyDo','oyDDDo','.oooo.'],b:['..oooo..','.oYYyyo.','oYyyyyDo','oYyDDyDo','oyyDDyDo','oyyyyDDo','.oyDDDo.','..oooo..']};
function coinFrame(big,f){const key=`coin:${big?'b':'s'}:${f}`;if(OBJC[key])return OBJC[key];const R=COINS[big?'b':'s'],w=R[0].length,ws=[w,Math.max(2,Math.round(w*.62)),2,Math.max(2,Math.round(w*.62))][f];
 const rows=R.map(r=>{let s='';for(let i=0;i<ws;i++){const sx=Math.min(w-1,Math.floor((i+.5)*w/ws));let ch=r[sx];if(ws===2&&ch!=='.'&&ch!=='o')ch=i?'E':'D';s+=ch}return s});return sprC(key,rows,COINP)}
coin=function(x,y,s,big){if(PXVEC)return VEC.coin(x,y,s,big);const b=big||s>7.5;sprDraw(ctx,coinFrame(b,0),x,y)}
function coinSpin(x,y,s,big,t){const b=big||s>7.5,f=Math.floor(t*6)%8;sprDraw(ctx,coinFrame(b,f<4?0:f-4),x,y,{flip:f===7})}

/* ---------- Baie Boum ---------- */
const BOMBR=['.....F...','....oSo..','...ogGo..','..ooooo..','.oKkkkko.','oKKkkkkmo','oKkkkkkmo','okkkkkmmo','.okkkmmo.','..ooooo..'];
drawBomb=function(x,y,s,fuse){if(PXVEC)return VEC.bomb(x,y,s,fuse);const t=performance.now()/1000,sp2=fuse?(Math.floor(t*14)%3):0,P={o:'#2a0a14',S:'#6a4a2a',g:'#3fa04e',G:'#8ad46a',K:'#ffc0cc',k:'#ff5a7a',m:'#a02040',F:fuse?['#fff6a0','#ffb040','#ff6a2d'][sp2]:null};
 const c=sprC('bomb:'+(fuse?sp2:'n'),BOMBR,P);sprDraw(ctx,c,x,y-3);
 if(fuse&&s>1.45){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=Math.min(.7,(s-1.4)*3);sprDraw(ctx,sprC('bomb:w',BOMBR.map(r=>r.replace(/[KkmgGS]/g,'w')),{w:'#ffffff'}),x,y-3);ctx.restore()}}

/* ---------- passe-partout ---------- */
const PKEYR=['.ooo.....','oShSo....','oS.So....','oShSoo...','.ooohSo..','....ohSo.','.....oSSo','....oSoSo','....oo.o.'];
drawPKey=function(x,y,s){if(PXVEC)return VEC.pkey(x,y,s);sprDraw(ctx,sprC('pkey',PKEYR,{o:'#1a1e28',S:'#a8b4c4',h:'#f0f4f8'}),x,y)}

/* ---------- vitamines ---------- */
drawVit=function(x,y,s,v,rot){if(PXVEC)return VEC.vit(x,y,s,v,rot);const[c1,c2]=vitLook(v),key='vit:'+c1+c2;const c=sprC(key,['.ooooooo.','oLLLLMMMo','o1111222o','o1111222o','oDDDDEEEo','.ooooooo.'],{o:'#140c18',1:c1,2:c2,L:shade(c1,.45),M:shade(c2,.45),D:shade(c1,-.35),E:shade(c2,-.35)});
 ctx.save();ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(Math.round(x/3)*3-9,Math.round(y/3)*3+9,18,3);ctx.restore();sprDraw(ctx,c,x,y,{rot:rot==null?-.6:rot})}

/* ---------- cœurs ---------- */
const HEARTR=['.oo.oo.','oRrorro','oRrrrro','orrrrdo','.orrdo.','..odo..','...o...'];
function pxHeart(x,y,mini,beat){const c=sprC('heart:'+(mini?'m':'n'),HEARTR,mini?{o:'#1a0810',R:'#d8ffd0',r:'#7dff8a',d:'#3a9a4a'}:{o:'#2a0810',R:'#ffc0ca',r:'#ff4d6a',d:'#a01a3a'});
 sprDraw(ctx,c,x,y,{s:beat>=1?2:1});if(mini)sprDraw(ctx,sprC('leaf',['..gG','.gg.','o...'],{g:'#3fa04e',G:'#8ad46a',o:'#2a5a2a'}),x+6,y-12)}

/* ---------- coffres ---------- */
const CHB=['ooooooooooo','obbbbbbbbbo','oBBBBlBBBBo','obbbbbbbbbo','oddddddddDo','ooooooooooo'],CHL=['..ooooooo..','.ollllllloo','olllllllllo','oLLLLLLLLLo','obbbbkbbbbo'],CHO=['..ooooooo..','.oLLLLLLLo.','oxxxxxxxxxo'];
drawChest=function(p,t){if(PXVEC)return VEC.chest(p,t);const iron=p.t==='iron',o=p.open?Math.min(1,(performance.now()-p.ot)/350):0,x=p.x,y=p.y;
 const P=iron?{o:'#1a1e26',b:'#6a7484',B:'#c8d0dc',d:'#3a4250',D:'#2a3038',l:'#9aa4b4',L:'#c8d0dc',k:'#e8c84a',x:'#120c16'}:{o:'#2a1608',b:'#a8703c',B:'#c8a060',d:'#6a4220',D:'#4a2a10',l:'#c88a4c',L:'#e0b070',k:'#ffd84a',x:'#120c16'};
 ctx.save();ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(Math.round(x/3)*3-18,Math.round(y/3)*3+12,36,3);ctx.restore();
 const kk=iron?'i':'w',body=sprC('chb:'+kk,CHB,P);sprDraw(ctx,body,x,y+6);
 if(!p.open||o<.5){sprDraw(ctx,sprC('chl:'+kk,CHL,P),x,y-6);if(!p.open){const ph=(t*.4+x*.01)%1;if(ph<.1)glowAt(x+8,y-8,10,'255,255,220',.6*(1-ph*10))}}
 else{sprDraw(ctx,sprC('cho:'+kk,CHO,P),x,y-3);if(o<1)glowAt(x,y-6,30,'255,224,140',.6*(1-o))}}

/* ---------- le reste : dessin réduit puis agrandi au pixel ---------- */
function pxWrapDraw(key,S,draw,x,y){if(PXBUILD||PXVEC){draw(x,y);return}const c=pxIcon(key,S,()=>draw(0,0));if(c)pxIconDraw(c,x,y);else draw(x,y)}
{const oCharm=drawCharm;drawCharm=function(k,x,y,s=1){if(PXBUILD||PXVEC)return oCharm(k,x,y,s);pxWrapDraw('ch:'+k+':'+s.toFixed(2),Math.ceil(30*s),(a,b)=>oCharm(k,a,b,s),x,y)};}
{const oCT=drawCT;drawCT=function(id,x,y,s=1){if(PXBUILD||PXVEC)return oCT(id,x,y,s);pxWrapDraw('ct:'+id+':'+s.toFixed(2),Math.ceil(30*s),(a,b)=>oCT(id,a,b,s),x,y)};}
{const oCandy=drawCandy;drawCandy=function(x,y,s=1){if(PXBUILD||PXVEC)return oCandy(x,y,s);pxWrapDraw('candy:'+s.toFixed(2),Math.ceil(30*s),(a,b)=>oCandy(a,b,s),x,y)};}
{const oKey=drawKey;drawKey=function(x,y,s,c,spin){if(PXBUILD||PXVEC)return oKey(x,y,s,c,spin);const q=spin==null?null:Math.round(((spin%(Math.PI*2))+Math.PI*2)%(Math.PI*2)/(Math.PI/6))*(Math.PI/6);pxWrapDraw('key:'+c+':'+s.toFixed(2)+':'+q,Math.ceil(26*s),(a,b)=>oKey(a,b,s,c,q),x,y)};}
{const oItem=itemIcon;itemIcon=function(k,x,y){if(PXBUILD||PXVEC||BALLS[k]||k==='bomb'||k==='pkey'||k==='candy')return oItem(k,x,y);pxWrapDraw('it:'+k,39,(a,b)=>oItem(k,a,b),x,y)};}
