/* Capture Donjon — jeu/succes-route.js */
/* ================= succès de la route 2 et leurs récompenses =================
   Treize succès, rubrique « Route 2 ». Liste et récompenses validées par l'auteur. Rien ne compte en mode test.
   Suivi pendant la route, dans G.rt : bon (vagues bonus réussies, enregistré), gh0 (coups reçus avant le géant), oubOk et oubNo (cercles de couleur).
   Compteurs dans Store.stat : r2run, r2win, r2lose, r2deep, r2wave, r2bon, r2best, gt:<géant>. */
/* ---- nouvelles capacités ---- */
const CTR={
 nuee:psAdd('tenebres',['Nuée d\'ombres','nuee',{n:6,m:1.5},12,'Six corbeaux s\'envolent et foncent l\'un après l\'autre sur les ennemis, par-dessus les rochers']),
 tourl:psAdd('acier',['Tourelle','tourl',{dur:8,m:.55},18,'Pose une tourelle qui tire toute seule sur l\'ennemi le plus proche pendant 8 s']),
 souvn:psAdd('psy',['Souvenir','souvn',{},14,'Relance la dernière capacité utilisée par une autre créature de ton équipe, sans malus de type'])};
Object.assign(KIND,{nuee:'Frappe globale',tourl:'Allié',souvn:'Copie'});
PST.nuee=(m,A,d)=>{G.fxs.nuee={n:A.p.n,t:0,k:0,d:d*A.p.m};atkSnd('warble')};
PST.tourl=(m,A,d)=>{G.fxs.tourl={t:A.p.dur,d0:A.p.dur,x:clamp(P.x,IX0+16,IX1-16),y:clamp(P.y,IY0+16,IY1-16),a:Math.atan2(P.ay,P.ax),d:d*A.p.m,cd:.45,rec:0};atkSnd('thud');burst(P.x,P.y,'#aab6cc',18,140)};
/* dernière capacité de chacun ; un K.O. reste un souvenir. Ni soin, ni souvenir d'un souvenir */
let souvOn=false;const souvId=m=>{let b=null;for(const x of G.team||[])if(x!==m&&x.lastAb&&abGet(x.lastAb.id)&&(!b||x.lastAb.n>b.n))b=x.lastAb;return b&&b.id};
{const o=useAbility;useAbility=function(i){const m=act(),id=m&&m.ab&&m.ab[i],b=m&&m.cds?m.cds[i]:1,A=id&&abGet(id);o(i);if(!souvOn&&A&&b<=0&&m.cds[i]>0&&A.k!=='souvn'&&!isHealAb(A))m.lastAb={id,n:G.abN=(G.abN||0)+1}}}
PST.souvn=(m,A)=>{const id=souvId(m),i=m.ab.indexOf(CTR.souvn);if(!id||i<0){msg('Aucun souvenir : une autre créature de l\'équipe doit d\'abord utiliser une capacité');return false}
 const cd=m.cds[i],h=m.held;souvOn=true;try{m.ab[i]=id;m.cds[i]=0;m.held='joker';useAbility(i)}finally{m.ab[i]=CTR.souvn;m.cds[i]=cd;m.held=h;souvOn=false}burst(P.x,P.y,'#ff9ad8',16,130);atkSnd('chime')};
/* ---- nouveaux tirs ---- */
const TIRS_R={os:'T:dragon:4',lune:'T:fee:2'};
Object.assign(TIRX,{[TIRS_R.os]:['Tir d\'os','Tes tirs se plantent au sol en fin de course. Arrête de tirer : ils reviennent tous vers toi en traversant les ennemis',{os:1}],
 [TIRS_R.lune]:['Tir des deux lunes','Deux petites lunes tournent autour de chacun de tes tirs et touchent aussi (30 % des dégâts)',{lune:1}]});
const OS_MAX=14;
{const o=fire;fire=function(){const tm=PS().tm,big=relHas('coeurG');if(!tm.os&&!tm.lune&&!big)return o();const old=new Set(G.pb);o();G.osT=0;for(const b of G.pb){if(old.has(b))continue;if(big){b.r*=2;if(b.r0)b.r0*=2}if(tm.os){b.os=1;(G.osTr=G.osTr||new Set()).add(b)}if(tm.lune&&!b.drg)b.lune={h:new Set()}}}}
function rtTirUpd(dt){G.osT=(G.osT||0)+dt;
 for(const b of G.osTr||[]){if(G.pb.includes(b)){b.osx=b.x;b.osy=b.y;continue}G.osTr.delete(b);const L=G.os=G.os||[];L.push({x:clamp(b.osx==null?b.x:b.osx,IX0+8,IX1-8),y:clamp(b.osy==null?b.y:b.osy,IY0+8,IY1-8),d:(b.d0||b.dmg)*.45,a:Math.atan2(b.vy,b.vx),l:8});if(L.length>OS_MAX)L.shift()}
 if(G.os&&G.os.length){for(const q of G.os)q.l-=dt;if(G.osT>.32&&!(G.osTr&&G.osTr.size)){for(const q of G.os){const v=dist(P.x,P.y,q.x,q.y)||1;if(v>24)G.pb.push({x:q.x,y:q.y,vx:(P.x-q.x)/v*560,vy:(P.y-q.y)/v*560,l:v/560,dmg:q.d,base:q.d,type:'dragon',pierce:true,ghost:true,home:0,bounce:0,r:8,hit:new Set(),fx:null,col:'#e6d8b8',ab:true,own:true,osR:1})}G.os=[];atkSnd('whoosh')}else G.os=G.os.filter(q=>q.l>0)}
 for(const b of G.pb)if(b.lune&&b.l>0){const t=G.lunT||0;for(let k=0;k<2;k++){const a=t*9+k*3.1416,x=b.x+Math.cos(a)*(b.r+17),y=b.y+Math.sin(a)*(b.r+17);for(const e of foes())if(!b.lune.h.has(e)&&!(b.hit&&b.hit.has(e))&&dist(x,y,e.x,e.y)<e.r+7){b.lune.h.add(e);abHit(e,(b.d0||b.dmg)*.3,'fee',{})}}}
 G.lunT=(G.lunT||0)+dt}
/* ---- breloques et objets de boss ---- */
BRE.lanterne=['Lanterne sourde','+15 % de dégâts sur les ennemis à plus de la moitié de leurs PV',{},'#e8b85a'];
BRE.cupuleD=['Cupule du dresseur','Dans le sac ou tenue : une Super Cupule offerte à chaque nouvelle couche',{},'#a45ce0'];
BRE.verre=['Verre intact','+30 % de dégâts tant que tu n\'as pas été touché dans la salle (sur la route 2 : depuis la dernière pause)',{},'#c8f4ff'];
BRE.eclat=['Éclat noir','+3 % de dégâts par ennemi vaincu dans la salle, jusqu\'à +30 % (sur la route 2 : depuis la dernière pause)',{},'#8a5ae0'];
BRE.carnet=['Carnet de route','+25 % d\'expérience et +10 % de chances de capture',{xp:1.25,cap:1.1},'#b07c48'];
RELS.dentG={n:'Dent de géant',u:'Dégâts sur les boss +40 %',v:'Dégâts sur les autres −10 %',e:{}};
RELS.coeurG={n:'Cœur de géant',u:'Tirs 2 fois plus gros, Force +30 %',v:'Tu es plus gros, vitesse −10 %',e:{dmg:1.3,spd:.9}};
const relHas=k=>(G.rel||[]).includes(k),rtBossE=t=>!!t&&(t.kind==='geant'||t.kind==='trainer'||!!t.boss||psBig(t));
{const o=ownMult;ownMult=function(t){let k=o(t);const m=act(),h=m&&m.held;if(relHas('dentG'))k*=rtBossE(t)?1.4:.9;if(h==='lanterne'&&t.max&&t.hp>t.max/2)k*=1.15;else if(h==='verre'&&!G.vCut)k*=1.3;else if(h==='eclat')k*=1+Math.min(.3,.03*(G.roomKills||0));return k}}
{const o=enter;enter=function(k,d){o(k,d);G.vCut=false;G.os=[];G.osTr=new Set()}}
{const o=hurt;hurt=function(...a){const n=G.bossHits||0;o(...a);if((G.bossHits||0)>n)G.vCut=true}}
{const o=nextFloor;nextFloor=function(){const f=G.floor;o();if(G.floor>f&&G.team&&ownedCharms().includes('cupuleD')){G.balls.super=(G.balls.super||0)+1;msg('La Cupule du dresseur t\'offre une Super Cupule')}}}
{const o=update;update=function(dt){if(G.team)P.r=relHas('coeurG')?20:16;o(dt);if(G.mode==='play'&&G.pb&&G.team&&G.rooms)try{rtTirUpd(dt)}catch(e){logErr('tirs route',e)}}}
{const o=psUpd;psUpd=function(dt){o(dt);const X=G.fxs;if(!X)return;let F;
 if(F=X.nuee){F.t-=dt;while(F.t<=0&&F.n>0){F.t+=.13;F.n--;const L=foes().sort((a,b)=>dist(a.x,a.y,P.x,P.y)-dist(b.x,b.y,P.x,P.y)),e=L.length?L[F.k%Math.min(L.length,6)]:null,a=e?Math.atan2(e.y-P.y,e.x-P.x):Math.atan2(P.ay,P.ax)+(F.k%3-1)*.3;F.k++;G.pb.push({x:P.x,y:P.y-8,vx:Math.cos(a)*420,vy:Math.sin(a)*420,l:1.6,dmg:F.d,base:F.d,type:'tenebres',pierce:false,ghost:true,home:3,bounce:0,r:9,hit:new Set(),fx:null,col:'#5f56a0',ab:true,own:true,crow:1});atkSnd('fwip',P.x,P.y,.4)}if(F.n<=0)delete X.nuee}
 if(F=X.tourl){F.t-=dt;F.rec=Math.max(0,F.rec-dt*6);F.cd-=dt;let e=null,bd=440;for(const q of foes()){const v=dist(q.x,q.y,F.x,F.y);if(v<bd){bd=v;e=q}}if(e){F.a=Math.atan2(e.y-F.y,e.x-F.x);if(F.cd<=0){F.cd=.38;F.rec=1;const c=Math.cos(F.a),s=Math.sin(F.a);G.pb.push({x:F.x+c*18,y:F.y-9+s*18,vx:c*470,vy:s*470,l:1,dmg:F.d,base:F.d,type:'acier',pierce:false,home:0,bounce:0,r:6,hit:new Set(),fx:null,col:'#d8e2f0',ab:true,own:true});shotSnd('acier',false)}}if(F.t<=0){burst(F.x,F.y,'#aab6cc',16,120);delete X.tourl}}}}
/* ---- dessin ---- */
{const o=drawPShot;drawPShot=function(b,t){const a=Math.atan2(b.vy,b.vx);
 if(b.crow){const s=b.vx<0?-1:1,f=Math.sin(t*26+b.l*9)>0;for(const[x,y,w,h,c]of[[-4,-2,8,4,'#120e1c'],[-3,-1,6,2,'#5f56a0'],[3,-2,3,3,'#120e1c'],[6,-1,2,1,'#f2c14e'],[4,-1,1,1,'#ff5040'],[-6,-1,2,2,'#120e1c'],[-2,f?-5:1,4,4,'#2a2352'],[-1,f?-6:3,2,2,'#120e1c']])psP(b.x+(s<0?-(x+w):x)*3,b.y+y*3,c,w,h);return}
 if(b.osR){osDraw(b.x,b.y,t*16);return}o(b,t);
 if(b.lune&&!b.held)for(let k=0;k<2;k++){const q=(G.lunT||0)*9+k*3.1416,x=b.x+Math.cos(q)*(b.r+17),y=b.y+Math.sin(q)*(b.r+17);tnDisc(x,y,6,'#2a1a3a');tnDisc(x,y,4,k?'#fff0b0':'#ffb8e8');psP(x-3,y-3,'#ffffff')}}}
function osDraw(x,y,a){const c=Math.cos(a),s=Math.sin(a);for(const k of[-9,-6,-3,0,3,6,9])psP(x+c*k-3,y+s*k-3,'#2a2032',3,3);for(const k of[-6,-3,0,3,6])psP(x+c*k-1,y+s*k-1,'#e6d8b8',1,1);for(const k of[-9,9])for(const d of[-3,3])psP(x+c*k-s*d-1,y+s*k+c*d-1,'#fff6dc',1,1)}
{const o=drawSpecial;drawSpecial=function(r,t){o(r,t);for(const q of G.os||[]){if(q.l<1.5&&Math.sin(t*22)>.4)continue;ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(GR(q.x)-9,GR(q.y)+3,21,3);osDraw(q.x,q.y-3,q.a+.6)}
 const F=G.fxs&&G.fxs.tourl;if(F){const x=GR(F.x),y=GR(F.y),c=Math.cos(F.a),s=Math.sin(F.a),f=(a,b,w,h,k)=>{ctx.fillStyle=k;ctx.fillRect(x+a*3,y+b*3,w*3,h*3)};ctx.save();if(F.t<1.5&&Math.sin(t*22)>.4)ctx.globalAlpha=.55;ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(x-24,y+12,48,6);
  for(const d of[-1,1]){f(d*5-2,2,4,4,'#10121e');f(d*5-1,3,2,2,'#5a6478')}f(-4,0,8,5,'#10121e');f(-3,1,6,3,'#7a8498');f(-3,1,6,1,'#c2d4e6');for(let k=1;k<8;k++){const g=k*3-F.rec*4;psP(F.x+c*g-6,F.y-9+s*g-6,'#10121e',4,4)}for(let k=1;k<8;k++){const g=k*3-F.rec*4;psP(F.x+c*g-3,F.y-9+s*g-3,k>5?'#ffd84a':'#aab6cc',2,2)}
  tnDisc(F.x,F.y-9,12,'#10121e');tnDisc(F.x,F.y-9,9,'#5a6478');psP(F.x-6,F.y-15,'#c2d4e6',2,1);psP(F.x-3,F.y-12,Math.sin(t*8)>0?'#7af0e0':'#2a9a90',2,2);ctx.fillStyle='#120d1a';ctx.fillRect(x-18,y+21,36,6);ctx.fillStyle='#7af0e0';ctx.fillRect(x-17,y+22,34*Math.max(0,F.t/F.d0),4);ctx.restore()}}}
/* plus gros avec le Cœur de géant */
{const o=drawMon;drawMon=function(c,d,x,y,s,q){if(c===ctx&&q&&q.ent===P&&relHas('coeurG'))s*=1.25;return o(c,d,x,y,s,q)}}
Object.assign(PSIC,{nuee:['v.......v','vv..v..vv','.vvvvvvv.','..v7v7v..','...vyv...','v...v...v','.vvv.vvv.'],tourl:['.....sss.','...ssssss','..sssyy..','..sscs...','...ss....','..ssss...','.s.ss.s..'],souvn:['..ppppp..','.p.....p.','.....pp..','...pp..w.','...p..www','.......w.','...p.....']});Object.assign(PSC,{s:'#aab6cc',c:'#7af0e0'});
const pxIc=(R0,C,u)=>{const g=IX,h=R0.length,w=R0[0].length,at=(i,j)=>R0[j]&&R0[j][i]&&R0[j][i]!=='.';g.save();for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++){const x=(i-w/2)*u,y=(j-h/2)*u;if(at(i,j))g.fillStyle=C[R0[j][i]];else if(at(i-1,j)||at(i+1,j)||at(i,j-1)||at(i,j+1))g.fillStyle='#140f1c';else continue;g.fillRect(x,y,u+.2,u+.2)}g.restore()};
for(const k in CTR)ABSP[CTR[k]]=()=>pxIc(PSIC[k],PSC,3);
{const R={lanterne:['...bbb...','..b...b..','..bbbbb..','..kyyyk..','..kywyk..','..kyyyk..','..bbbbb..','.bbbbbbb.'],cupuleD:['....b....','...bbb...','.bbbbbbb.','bbbbbbbbb','vvvwwvvvv','vVVVVVVVv','.vVVVVVv.','..vvvvv..','....v....'],
  verre:['....w....','...wcw...','..wcccw..','.wccwccw.','wcccwcccw','.wcccccw.','..wcccw..','...wcw...','....w....'],eclat:['....v....','...vVv...','...vVv...','..vVpVv..','..vVpVv..','.vVVpVVv.','.vVVVVVv.','..vVVVv..','...vvv...'],carnet:['bbbbbbbb.','bttttttb.','bwwwwwwbb','bwggwwwbb','bwwwrwwbb','bwggwwwbb','bwwwwwwbb','bttttttb.','bbbbbbbb.']},C={b:'#b07c48',k:'#5a4030',y:'#ffd84a',w:'#ffffff',v:'#4a2c80',V:'#8a5ae0',p:'#ff7ad8',c:'#a8e4f8',t:'#e8b85a',g:'#7ad15a',r:'#ff5040'};
 const o=charmIcon;charmIcon=function(k,r){const M=R[k];if(!M)return o(k,r);const h=M.length,w=M[0].length,u=r*2/9;ctx.save();const at=(i,j)=>M[j]&&M[j][i]&&M[j][i]!=='.';for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++){if(at(i,j))ctx.fillStyle=C[M[j][i]];else if(at(i-1,j)||at(i+1,j)||at(i,j-1)||at(i,j+1))ctx.fillStyle='#120c18';else continue;ctx.fillRect((i-w/2)*u,(j-h/2)*u,u+.3,u+.3)}ctx.restore()}}
{const mk=(R0,p)=>({p,d:R0.map(l=>l.padEnd(16,'.').slice(0,16)).join('')});
 RELPX.dentG=mk(['....aaaaaa......','...afffffda.....','..affbbffdca....','..afbffbfdca....','..aaaaaaaaaaa...','...aedddccba....','...aedddcccba...','...aeddddccba...','....aedddccba...','....aedddccba...','.....aeddccba...','......aedccba...','.......aedcba...','........aedba...','.........aaca...','...........aa...'],['#10121e','#8a7a60','#d8c8a0','#fff4d8','#ffffff','#b8433a']);
 RELPX.coeurG=mk(['..a..........a..','.afa........afa.','.affa..aa..affa.','..afaaaddaaafa..','...adddccdddca..','..addeccccccdca.','..adeccccccccba.','..adcccggcccccba','..accccggccccbba','...accccccccbba.','...accccccccba..','....acccccbba...','.....acccbba....','......acbba.....','.......aba......','........a.......'],['#10121e','#7a1a34','#d83a5a','#ff6a7a','#ffd0d0','#e8dcc8','#ffd84a']);
}
/* ---- les treize succès ---- */
const ACHR=[
 {id:'r2in',n:'Nouvelle route',d:'Entrer sur la route 2',u:{k:'bre',id:'lanterne'},tip:'Le passage s\'ouvre dans la salle de départ de la couche 1, une fois les trois oiseaux légendaires capturés. Il se referme dès que tu quittes la salle.'},
 {id:'r2f1',n:'Sous-bois',d:'Vaincre le géant du Cœur de la forêt',u:{k:'ct',id:CTR.nuee},tip:'La forêt compte deux couches, avec dix vagues et un géant chacune.'},
 {id:'r2f2',n:'Dernière braise',d:'Vaincre le géant de la Fonderie noire',u:{k:'ct',id:CTR.tourl},tip:'La forge compte deux couches. Contourne les boucliers d\'acier.'},
 {id:'r2f3',n:'Repos des dragons',d:'Vaincre le géant du Grand Ossuaire',u:{k:'tir',id:TIRS_R.os},tip:'Le cimetière compte deux couches. Une machine de fusion attend dans la première.'},
 {id:'r2fin',n:'Au bout de la route',d:'Libérer le dresseur perdu',u:{k:'bre',id:'cupuleD'},tip:'Il t\'attend tout au bout de la route, au bord de la source. Garde des soins : ses créatures passent d\'abord.'},
 {id:'gt5',n:'Tueur de géants',d:'Vaincre 5 géants différents',u:{k:'rel',id:'dentG'},tip:'Le compte se garde d\'une route à l\'autre. Une même route ne montre jamais deux fois le même géant.'},
 {id:'gt10',n:'Les dix géants',d:'Vaincre les 10 géants',u:{k:'rel',id:'coeurG'},tip:'Une route en montre sept, tirés au sort : il en faut au moins deux.'},
 {id:'gtnet',n:'Sans une égratignure',d:'Vaincre un géant sans être touché',u:{k:'bre',id:'verre'},tip:'Seul le combat contre le géant compte, pas les vagues d\'avant.'},
 {id:'gourm',n:'Gourmand',d:'Réussir 5 vagues bonus sur une même route',u:{k:'bre',id:'eclat'},tip:'Après chaque géant, touche deux fois l\'éclat du cristal. Il y a sept vagues bonus par route. Capturer la créature n\'est pas obligatoire.'},
 {id:'souvi',n:'Il se souvient',d:'Vaincre le dresseur seul sans jamais rater la couleur',u:{k:'ct',id:CTR.souvn},tip:'Quand il efface tout, sois dans un cercle de couleur au moment du flash, à chaque fois, jusqu\'à la fin du combat.'},
 {id:'g2_35',n:'Carnet entamé',d:'Capturer 35 créatures de la génération 2',u:{k:'bre',id:'carnet'},tip:'Les évolutions comptent aussi. Le compteur est dans le bestiaire, onglet Génération 2.'},
 {id:'g2_70',n:'Carnet bien rempli',d:'Capturer 70 créatures de la génération 2',u:{k:'tir',id:TIRS_R.lune},tip:'Chaque vague bonus réussie offre une créature. Fais évoluer celles que tu gardes.'},
 {id:'g2_105',n:'Maître de la nuit',d:'Capturer les 105 créatures de la génération 2',u:{k:'perm',id:'nuit'},tip:'Les créatures rares sont annoncées en doré avant la vague bonus. Celles qui te manquent passent en premier.'}];
for(const{tip,...a}of ACHR){ACH.push({cat:'route',...a});ACH_TIP[a.id]=tip;UNLOCK[a.u.k+':'+a.u.id]=a.id}
const gtNb=()=>Object.keys(GTD).filter(k=>(Store.stat||{})['gt:'+k]>0).length;
{const o=achProg;achProg=function(id){if(id==='gt5'||id==='gt10')return`Géants : ${gtNb()} / ${id==='gt5'?5:10}`;if(/^g2_\d+$/.test(id))return`Espèces : ${Math.min(dex2Nb(Store.caught),+id.slice(3))} / ${id.slice(3)}`;return o(id)}}
/* médailles */
{const mon=(id,s=1.3)=>(x,y)=>drawMon(ctx,sp(id),x,y+22,s*SPR_K,{still:true,noShadow:true}),nom=n=>G2N.find(i=>sp(i).name===n),nb=(f,n)=>(x,y,t)=>{f(x,y-8,t);goldTxt(n,x,y+44,17,'center')};
 Object.assign(ACHV_ART,{r2in:(x,y)=>{ctx.save();ctx.imageSmoothingEnabled=false;const c=pasCv(true);ctx.drawImage(c,x-c.width*1.2,y-c.height*1.2,c.width*2.4,c.height*2.4);ctx.restore()},r2f1:mon(nom('Racinoire')),r2f2:mon(nom('Enclumor')),r2f3:mon(nom('Anneloss')),
  r2fin:(x,y)=>{ctx.save();ctx.translate(x,y+46);ctx.scale(.62,.62);drawPerdu(5,0,0,0);ctx.restore()},gt5:nb(mon(nom('Gloutombre'),1.1),'5'),gt10:nb(mon(nom('Givrecorne'),1.1),'10'),gtnet:(x,y)=>{mon(nom('Miroitelle'),1.1)(x,y);achvMap('shield',x+32,y+26,30)},
  gourm:(x,y)=>{ctx.save();ctx.imageSmoothingEnabled=false;const c=rtCrystalCv(true,0);ctx.drawImage(c,x-c.width*1.5,y-c.height*1.7,c.width*3,c.height*3);ctx.restore();goldTxt('5',x+2,y+44,17,'center')},souvi:(x,y,t)=>{for(let k=0;k<24;k++){const a=k/24*6.283+t*.4;ctx.fillStyle=['#7ad15a','#ff9a4a','#7af0e0'][k%3];ctx.fillRect(x+Math.cos(a)*42-3,y+Math.sin(a)*42-3,6,6)}mon(nom('Grimoth'),1.05)(x,y)},
  g2_35:nb((x,y)=>achvMap('book',x,y,76),'35'),g2_70:nb((x,y)=>achvMap('book',x,y,76),'70'),g2_105:nb((x,y)=>achvMap('book',x,y,76),'105')})}
/* ---- suivi ---- */
/* les couches de la route ne valent pas celles du donjon (Mi-chemin, Grandes profondeurs, Roc inébranlable) */
{const o=achFloor;achFloor=function(f){if(!G.rt)o(f)}}
{const o=rtStart;rtStart=function(...a){o(...a);statAdd('r2run');ach('r2in')}}
{const o=rtArrive;rtArrive=function(){if(!G.test&&(Store.stat.r2deep||0)<G.rt.i+1)Store.stat.r2deep=G.rt.i+1;o()}}
{const o=rtPause;rtPause=function(){statAdd('r2wave',G.rt.w>=RTW?1:3);G.vCut=false;G.roomKills=0;o()}}
{const o=rtBoss;rtBoss=function(){G.rt.gh0=G.bossHits||0;o()}}
{const o=rtBossDone;rtBossDone=function(){const F=G.rt,fin=rtL().fin;if(fin){if(F.oubOk&&!F.oubNo)ach('souvi')}else{statAdd('gt:'+F.boss);if((G.bossHits||0)===F.gh0)ach('gtnet');const n=gtNb();if(n>=5)ach('gt5');if(n>=10)ach('gt10');const f={1:'r2f1',3:'r2f2',5:'r2f3'}[F.i];if(f)ach(f)}o()}}
function rtBonFait(n){statAdd('r2bon');if(n>=5)ach('gourm')}
{const o=rtEnd;rtEnd=function(win){const F=G.rt;if(!F.res&&!G.test){if(win){statAdd('r2win');const s=Math.max(1,Math.round(F.T));if(F.de===0&&(!Store.stat.r2best||s<Store.stat.r2best))Store.stat.r2best=s;ach('r2fin')}else statAdd('r2lose')}o(win)}}
/* temps, captures et ennemis de la route comptés avant que la partie normale revienne ; pas la profondeur du donjon */
{const o=rtRend;rtRend=function(){statFlush();o()}}
{const o=statFlush;statFlush=function(){const f=Store.stat&&Store.stat.fmax;o();if((RTCH||G&&G.rt)&&Store.stat&&!G.test)/* rtOn est faux un instant, entre deux couches */{if(f)Store.stat.fmax=f;else delete Store.stat.fmax}}}
function g2Ach(){const n=dex2Nb(Store.caught);for(const k of[35,70,105])if(n>=k)ach('g2_'+k)}
{const o=updCount;updCount=function(){o();if(G&&G.team)g2Ach()}}
{const o=newGame;newGame=function(...a){o(...a);g2Ach()}}
{const o=achSlotLoad;achSlotLoad=function(v,slot){o(v,slot);for(const n of[1,2,3]){const s=v&&v.stat&&v.stat[n];if(s&&typeof s==='object')for(const k in s)if(/^(r2(run|win|lose|deep|wave|bon|best)|gt:[a-z]{3,16})$/.test(k)&&Number.isInteger(s[k])&&s[k]>=0)Store.statSlots[n][k]=Math.min(s[k],1e8)}Store.stat=Store.statSlots[slot]}}
/* ---- mode test, onglet « Route 2 » ---- */
TST_TABS.push('Route 2');
const TST_R2=[['Capacités et tirs',[...Object.values(CTR).map(id=>[abGet(id).n,()=>tstAb(id)]),...Object.values(TIRS_R).map(id=>[pasGet(id).n,()=>{const m=act(),on=m.pas.includes(id);if(on)m.pas=m.pas.filter(x=>x!==id);else m.pas.push(id);tstSay(`${pasGet(id).n} : ${on?'retiré':'ajouté'}`)},()=>act()&&act().pas.includes(id)?'  ✔':''])]],
 ['Breloques',['lanterne','cupuleD','verre','eclat','carnet'].map(k=>[BRE[k][0],()=>{const m=act();if(m.held)G.charms.push(m.held);G.charms=G.charms.filter(x=>x!==k);m.held=k;tstSay(`${sp(m.id).name} tient : ${BRE[k][0]}`)},()=>act()&&act().held===k?'  ✔':''])],
 ['Objets de boss',['dentG','coeurG'].map(k=>[RELS[k].n,()=>{G.rel=relHas(k)?G.rel.filter(x=>x!==k):[...(G.rel||[]),k];relSync();tstSay(`${RELS[k].n} : ${relHas(k)?'ajouté':'retiré'}`)},()=>relHas(k)?'  ✔':''])]];
{const o=tstCols;tstCols=function(){return tstTab===TST_TABS.indexOf('Route 2')?TST_R2:o()}}
