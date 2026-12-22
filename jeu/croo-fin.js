/* Capture Donjon — jeu/croo-fin.js */
/* ================= quête de Croo (étape 4) : Caprice, succès secrets, Dame Brume, mode test =================
   · Caprice (attaque unique) : lance au hasard Cerf-volant d'orage, Miroir de givre, Double psychique ou une gerbe de feu ;
     1 fois sur 10, les quatre ensemble. CT via « Le grand jeu ».
   · Succès secrets : nom, défi, conseil et récompense restent « ??? » tant qu'ils ne sont pas obtenus (la rumeur reste une
     rumeur). Trouvé ! → breloque Grelot de Croo · Quatre étoiles → Tir stellaire · Le grand jeu → CT Caprice · Rose irisé
     → breloque Couronne étoilée. Rien ne compte en mode test.
   · Dame Brume : il n'est pas dans sa liste ; une fois les quatre légendaires capturés (et pas encore Croo), elle accueille
     le joueur avec une seule phrase. */
/* ---- l'attaque unique ---- */
AB.psy.push(['Caprice','caprice',{},13,'Au hasard : cerf-volant, miroir, double ou gerbe de feu… et parfois tout à la fois !']);
const SIG_CROO='psy:'+(AB.psy.length-1);KIND.caprice='Caprice';
const CAPR=['orage','givre','double','feu'];
{const o=useAbility;useAbility=function(i){const m=act(),id=m&&m.ab&&m.ab[i],A=id&&abGet(id),before=m&&m.cds?m.cds[i]:1;o(i);if(A&&A.k==='caprice'&&before<=0&&m.cds[i]>0)startCaprice(m)}}
function startCaprice(m,force){const l=force||(Math.random()<.1?CAPR:[pick(CAPR)]);crooLaugh(.06);burst(P.x,P.y,'#ff7ad8',20,170);
 for(const k of l){if(k==='orage')startKite(m,abGet(SIG_PETAIX));if(k==='givre')startMirror(m,abGet(SIG_QUA));if(k==='double')startDouble(m,abGet(SIG_LUP));if(k==='feu')capriceFire(m)}
 const N={orage:'Cerf-volant !',givre:'Miroir !',double:'Double !',feu:'Gerbe de feu !'};txt(P.x,P.y-56,l.length>1?'TOUT À LA FOIS !':N[l[0]],l.length>1?'#ffe066':'#ff9ee2');if(l.length>1){G.shake=.25;burst(P.x,P.y,'#ffe066',40,260)}G.capr={t0:performance.now(),x:P.x,y:P.y,all:l.length>1};return l}
/* deux couronnes de flammes qui brûlent tout autour */
function capriceFire(m){const d=monDmg(m)*(G.buff.dmg>0?G.buff.dmgM:1)*PS(m).abdmg*(offType(m,'psy')?OFF_DMG:1);atkSnd('breath');for(let r=0;r<2;r++)for(let i=0;i<12;i++){const a=(i+r*.5)/12*Math.PI*2,v=r?250:360;G.pb.push({x:P.x+Math.cos(a)*14,y:P.y+Math.sin(a)*14,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:.75,dmg:d*1.1,base:d*1.1,type:'feu',pierce:false,home:0,bounce:0,r:8,hit:new Set(),fx:'burn',col:r?'#ffd060':'#ff8a2a',ab:true,own:true})}}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);const C=G.capr;if(!C)return;const u=(performance.now()-C.t0)/600;if(u>=1){G.capr=null;return}ctx.globalAlpha=1-u;const n=C.all?16:9;for(let k=0;k<n;k++){const a=k/n*6.283+u*2,R0=14+u*(C.all?120:66);crooStar(C.x+Math.cos(a)*R0,C.y+Math.sin(a)*R0,C.all&&k%2?3:2,k%2?'#ffe066':'#ff9ee2')}ctx.globalAlpha=1}}
{const o=enter;enter=function(k,d){o(k,d);G.capr=null}}
ABSP[SIG_CROO]=()=>{const g=IX;g.save();g.lineJoin='round';g.lineWidth=2;const st=(x,y,r,c,s)=>{g.fillStyle=c;g.strokeStyle=s;g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fill();g.stroke()};st(0,1,11,'#ff7ad8','#5a1448');st(-9,-9,4.4,'#7af0ff','#1a3a50');st(9,-9,4.4,'#ffb030','#4a1206');st(-10,9,4.4,'#e8fbff','#1a3a58');st(10,9,4.4,'#c49bff','#2a1250');g.fillStyle='#fff';g.fillRect(-3,-3,2,3);g.fillRect(1,-3,2,3);g.restore()};
/* ---- récompenses ---- */
BRE.rire=['Grelot de Croo','+10 % de vitesse, et il tinte dans les salles voisines d\'une salle secrète',{spd:1.1},'#ff9ee2'];
BRE.etoilee=['Couronne étoilée','+8 % de dégâts, de cadence, de vitesse et de vitesse des tirs',{dmg:1.08,rate:1.08,spd:1.08,ss:1.08},'#ffe066'];
TIRX['T:psy:1']=['Tir stellaire','Tes tirs éclatent en 2 petites étoiles qui cherchent un ennemi',{stella:1}];
{const o=fire;fire=function(){const old=new Set(G.pb);o();if(PS().tm.stella)for(const b of G.pb)if(!old.has(b))b.stella=1}}
{const o=shotFx;shotFx=function(b,t,w){o(b,t,w);if(!b.stella)return;b.stella=0;const a0=Math.atan2(b.vy,b.vx);for(const s of[-1,1]){const a=a0+s*1.1;G.pb.push({x:b.x,y:b.y,vx:Math.cos(a)*300,vy:Math.sin(a)*300,l:1,dmg:(b.base||b.dmg)*.3,base:(b.base||b.dmg)*.3,type:b.type,pierce:false,bounce:0,home:5,r:4,hit:new Set([t]),fx:null,col:s>0?'#ffe066':'#ff9ee2',own:true})}burst(b.x,b.y,'#ffe066',5,80)}}
/* le grelot : deux notes en entrant à côté d'une salle secrète encore cachée */
{const o=enter;enter=function(k,d){o(k,d);const r=R();if(!r||!G.team||!G.team.some(m=>m.held==='rire'))return;const s=DIRS.some(([a,b])=>{const n=G.rooms[(r.gx+a)+','+(r.gy+b)];return n&&n.type==='secret'&&n.hidden});G.bell=s?1:0;if(!s)return;const c=G.cur;setTimeout(()=>{if(G.cur!==c||G.mode!=='play')return;atkSnd('chime');setTimeout(()=>atkSnd('tink'),140);txt(P.x,P.y-46,'ding ding !','#ff9ee2')},500)}}
/* ---- succès secrets ---- */
const CROO_ACH=[
 {id:'crootrouve',n:'Trouvé !',d:'Réussir une première cachette de Croo',tip:'Un petit rire en entrant dans une salle, un détail rose, et quatre légendaires déjà capturés.',u:{k:'bre',id:'rire'}},
 {id:'croo4',n:'Quatre étoiles',d:'Réussir les quatre cachettes de Croo dans une même partie',tip:'Une cachette toutes les deux couches, et pas une seule erreur.',u:{k:'tir',id:'T:psy:1'}},
 {id:'croo',n:'Le grand jeu',d:'Capturer Croo, le fabuleux',tip:'Avec les quatre étoiles, vaincs le boss final, puis monte vers le ciel rose. Chaque jeu réussi sans être touché augmente tes chances.',u:{k:'ct',id:SIG_CROO}},
 {id:'crooch',n:'Rose irisé',d:'Capturer Croo chromatique',tip:'Une fois Croo capturé, il peut revenir chromatique : gagne ses trois jeux sans être touché pour augmenter tes chances.',u:{k:'bre',id:'etoilee'}}];
const achHidden=a=>!!(a&&a.secret&&!Store.ach[a.id]);
for(const a of CROO_ACH){const e={id:a.id,u:a.u,secret:true};Object.defineProperty(e,'n',{enumerable:true,get(){return Store.ach[a.id]?a.n:'???'}});Object.defineProperty(e,'d',{enumerable:true,get(){return Store.ach[a.id]?a.d:'Une rumeur… personne n\'en sait plus.'}});ACH.push(e);UNLOCK[a.u.k+':'+a.u.id]=a.id;Object.defineProperty(ACH_TIP,a.id,{enumerable:true,configurable:true,get(){return Store.ach[a.id]?a.tip:'Certains disent avoir entendu rire, tout au fond de la grotte.'}})}
{const o=unlockName;unlockName=function(u){const id=u&&UNLOCK[u.k+':'+u.id];return id&&achHidden(ACH.find(a=>a.id===id))?'???':o(u)}}
{const o=achRewardInfo;achRewardInfo=function(u){const id=u&&UNLOCK[u.k+':'+u.id];return id&&achHidden(ACH.find(a=>a.id===id))?{t:'???',d:'Personne ne sait ce que c\'est.'}:o(u)}}
function drawSecretMedal(x,y,t){const p=3,q=v=>Math.round(v/p)*p,f=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(q(x)+a*p,q(y)+b*p,w*p,h*p)};const Q=['.####.','##..##','....##','...##.','..##..','......','..##..'];Q.forEach((l,j)=>[...l].forEach((c,i)=>{if(c==='#'){f(i*2-6,j*2-7,2,2,'#ff9ee2')}}));ctx.globalAlpha*=.6+.4*Math.sin(t*3);crooStar(x+30,y-24,1,'#ffe066');crooStar(x-30,y+18,1,'#ffffff')}
const crooArt=(id,fn)=>{ACHV_ART[id]=(x,y,t)=>{ctx.save();Store.ach[id]?fn(x,y,t):drawSecretMedal(x,y,t);ctx.restore()}};
crooArt('crootrouve',(x,y,t)=>{drawCroo(x,y+22+Math.max(0,Math.sin(t*2))*10,1.2,{still:true,noShadow:true});ctx.fillStyle='#3a2a4a';ctx.fillRect(x-42,y+30,84,24);ctx.fillStyle='#5a4a6e';for(let k=0;k<5;k++)ctx.fillRect(x-42+k*18,y+27+(k%2)*3,15,6)});
crooArt('croo4',(x,y,t)=>{for(let k=0;k<4;k++){const a=-Math.PI/2+k*Math.PI/2+Math.sin(t)*.15;crooStar(x+Math.cos(a)*24,y+Math.sin(a)*24,4,'#c8781a');crooStar(x+Math.cos(a)*24,y+Math.sin(a)*24,3,'#ffe066');crooStar(x+Math.cos(a)*24,y+Math.sin(a)*24,1,'#ffffff')}crooStar(x,y,2,'#ff7ad8')});
crooArt('croo',(x,y,t)=>drawCroo(x,y+20-Math.abs(Math.sin(t*3))*8,1.45,{still:true,noShadow:true}));
crooArt('crooch',(x,y,t)=>{drawCroo(x,y+20,1.45,{still:true,noShadow:true,sh:true});const h=(t*90)%360;for(let k=0;k<4;k++){const a=t*2.4+k*1.57;ctx.fillStyle=`hsl(${(h+k*90)%360},90%,70%)`;ctx.fillRect(Math.round(x+Math.cos(a)*46),Math.round(y+Math.sin(a)*40),4,4)}});
/* déclencheurs */
{const o=crooEnd;crooEnd=function(C,win){o(C,win);if(!win)return;ach('crootrouve');if(G.croo&&G.croo.stars===4)ach('croo4')}}
{const o=finishCap;finishCap=function(r){const w=r.wild,c=!!(w&&w.croo),sh=!!(w&&w.sh);o(r);if(!c)return;ach('croo');if(sh)ach('crooch');const m=[...G.team].reverse().find(m=>m.id===CROO_ID);if(m){m.ab=[SIG_CROO,...(m.ab||[]).filter(id=>id!==SIG_CROO)].slice(0,2);m.cds=[0,0]}}}
/* ---- icônes des breloques ---- */
{const o=charmIcon;charmIcon=function(k,r){const g=ctx;
 if(k==='rire'){g.save();g.lineWidth=r*.14;g.strokeStyle='#5a1448';g.fillStyle='#ff9ee2';g.beginPath();g.arc(0,r*.1,r*.72,0,7);g.fill();g.stroke();g.fillStyle='#ffd8f4';g.beginPath();g.arc(-r*.26,-r*.18,r*.18,0,7);g.fill();g.strokeStyle='#5a1448';g.beginPath();g.moveTo(-r*.7,r*.1);g.lineTo(r*.7,r*.1);g.stroke();g.fillStyle='#5a1448';g.beginPath();g.arc(0,r*.42,r*.15,0,7);g.fill();g.fillRect(-r*.06,r*.42,r*.12,r*.38);g.fillStyle='#ffe066';g.strokeStyle='#8a5a10';g.lineWidth=r*.1;g.beginPath();g.arc(0,-r*.76,r*.2,0,7);g.fill();g.stroke();g.restore();return}
 if(k==='etoilee'){g.save();g.lineJoin='round';g.lineWidth=r*.14;g.strokeStyle='#5a3a08';g.fillStyle='#ffd040';g.beginPath();g.moveTo(-r*.85,r*.6);g.lineTo(-r*.95,-r*.35);g.lineTo(-r*.42,r*.05);g.lineTo(0,-r*.75);g.lineTo(r*.42,r*.05);g.lineTo(r*.95,-r*.35);g.lineTo(r*.85,r*.6);g.closePath();g.fill();g.stroke();g.fillStyle='#c8901a';g.fillRect(-r*.8,r*.34,r*1.6,r*.16);g.fillStyle='#ff7ad8';g.beginPath();g.arc(0,r*.14,r*.17,0,7);g.fill();g.fillStyle='#fff';for(const[x,y]of[[-.95,-.45],[0,-.88],[.95,-.45]]){g.beginPath();g.arc(r*x,r*y,r*.13,0,7);g.fill()}g.restore();return}
 return o(k,r)}}
/* ---- Dame Brume : une seule phrase ---- */
const BRUME_CROO='Tiens… tu n\'as pas entendu rire, toi ?';
{const o=openBrume;openBrume=function(){o();if(crooReady()&&!Store.caught[CROO_ID]&&G.brumeOpen)G.brumeOpen.line=BRUME_CROO}}
/* ---- mode test ---- */
TST_ACTS.push(['Récompenses',[
 ['Caprice (touche A)',()=>{const m=act();m.ab=[SIG_CROO,(m.ab||[]).find(id=>id&&id!==SIG_CROO)].filter(Boolean);m.cds=[0,0];tstSay('Caprice est sur la touche A')}],
 ['Caprice : tout à la fois',()=>{G.tstCap=1;tstSay('Les quatre pouvoirs partent en fermant ce menu')}],
 ['Tir stellaire',()=>{const m=act();m.pas=[...(m.pas||[]).filter(id=>!id.startsWith('T:')),'T:psy:1'];tstSay('Tes tirs éclatent en étoiles')}],
 ['Tenir le Grelot',()=>{act().held='rire';tstSay('Grelot de Croo tenu')}],
 ['Tenir la Couronne',()=>{act().held='etoilee';tstSay('Couronne étoilée tenue')}]]]);
{const o=closeTest;closeTest=function(){const L=G.tstCap;G.tstCap=0;o();if(L&&G.mode==='play')startCaprice(act(),CAPR)}}
