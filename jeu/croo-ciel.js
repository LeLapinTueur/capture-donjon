/* Capture Donjon — jeu/croo-ciel.js */
/* ================= quête de Croo (étape 2) : le ciel s'ouvre, la montée =================
   · Boss final vaincu avec les quatre étoiles (r.bye.sky) : la voûte s'ouvre sur un ciel rose, une pluie d'étoiles tombe
     au centre de la salle. On peut y entrer (monter), sortir à l'air libre ou, si l'épreuve de Lupior est aussi réussie,
     prendre l'ascenseur : une seule sortie, au choix.
   · La montée (non jouable, G.desc.croo) : la roche, la surface à l'aube, les nuages, la nuit, puis le ciel de Croo ; les
     quatre légendaires s'allument en constellations. Ensuite enterCroo() (étape 3).
   · Reprise : devant les sorties (G.lab={st:'asc',sky,team}), voir lupior.js. */
const crooSkyReady=()=>crooOn()&&G.croo.stars===4;
const CSK_OPEN=3.4,CSK_P=3;
const cskPt=()=>[CX,CY+6];
function cskUpd(dt){const r=R(),B=r&&r.bye;if(!B||!B.sky||B.ph!=='choice'||G.mode!=='play')return;const t0=B.sk||0;B.sk=B.old&&!t0?CSK_OPEN+1:t0+dt;const at=(k,f)=>{if(t0<k&&B.sk>=k)f()};
 at(.05,()=>{atkSnd('rumble',null,null,2);G.shake=Math.max(G.shake||0,.3)});at(1.1,()=>{atkSnd('thud');G.shake=Math.max(G.shake||0,.25);for(let k=0;k<5;k++)burst(CX+rnd(-70,70),CY+rnd(-30,30),'#8a7a8a',8,120)});at(1.5,()=>crooLaugh(.09));at(2.1,()=>atkSnd('chime'));at(CSK_OPEN,()=>{atkSnd('ring');burst(...cskPt(),'#ff9ee2',40,230)});
 if(B.sk<CSK_OPEN)return;const[x,y]=cskPt(),d=dist(P.x,P.y,x,y);if(d>62)B.skA=1;/* il faut y entrer exprès */if(B.skA&&d<24)crooRise()}
{const o=update;update=function(dt){o(dt);if(G.team&&G.rooms)try{cskUpd(dt)}catch(e){logErr('ciel rose',e)}}}
/* ---- la voûte ouverte et la colonne d'étoiles ---- */
let CSKH=null;
function cskHole(){if(CSKH)return CSKH;const w=88,h=26,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),RN=mulberry(151);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const e=Math.hypot((x-w/2+.5)/(w/2-1),(y+.5)/(h-1))+(volNoise(x>>2,y>>1,7)-.5)*.22;if(e>1)continue;const v=y/h;g.fillStyle=e>.88?'#2a2028':e>.8?'#5a4650':v<.35?'#5a2a7a':v<.65?'#9a3f96':'#e070b8';g.fillRect(x,y,1,1);if(e<.76&&RN()<.035){g.fillStyle=RN()<.5?'#ffffff':'#ffe8a0';g.fillRect(x,y,1,1)}}return CSKH=c}
function drawCskColumn(x,y,k,t,top){const p=CSK_P,w=46*k,q=v=>Math.round(v/p)*p;ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createLinearGradient(x-w,0,x+w,0);g.addColorStop(0,'rgba(255,120,215,0)');g.addColorStop(.3,`rgba(255,120,215,${.3*k})`);g.addColorStop(.5,`rgba(255,215,245,${.5*k})`);g.addColorStop(.7,`rgba(255,120,215,${.3*k})`);g.addColorStop(1,'rgba(255,120,215,0)');ctx.fillStyle=g;ctx.fillRect(x-w,top,w*2,y-top);
 const g2=ctx.createRadialGradient(x,y,6,x,y,130*k+8);g2.addColorStop(0,`rgba(255,150,225,${.55*k})`);g2.addColorStop(1,'rgba(255,150,225,0)');ctx.fillStyle=g2;ctx.save();ctx.translate(0,y);ctx.scale(1,.55);ctx.translate(0,-y);{const q2=130*k+8;ctx.fillRect(x-q2,y-q2,q2*2,q2*2)}ctx.restore();ctx.restore();
 for(let i=0;i<26;i++){const u=(t*(.35+(i%5)*.06)+i*.173)%1,sx=x+Math.sin(i*2.3+t*.6)*w*.75,sy=top+(y-top)*u;ctx.globalAlpha=k*Math.min(1,(1-u)*4);crooStar(sx,sy,i%6===0?2:1,i%3===0?'#ffffff':i%3===1?'#ffe066':'#ff9ee2')}ctx.globalAlpha=1;
 for(let i=0;i<18;i++){const a=i/18*6.283+t*.8;ctx.fillStyle=i%2?'#ffe066':'#ff9ee2';ctx.globalAlpha=k*.9;ctx.fillRect(q(x+Math.cos(a)*w*.95),q(y+Math.sin(a)*w*.42),p,p)}ctx.globalAlpha=1}
function drawCskRoom(t){const r=R(),B=r&&r.bye;if(!B||!B.sky||B.ph!=='choice'||!(B.sk>0))return;const s=B.sk,open=clamp((s-1)/1.6,0,1),e=open*open*(3-2*open),k=clamp((s-2)/1.4,0,1),[x,y]=cskPt(),top=CAM.y+TOP,p=CSK_P;
 if(k>0)drawCskColumn(x,y,k,t,top);
 if(e>0){const C=cskHole(),w=C.width*p*e,h=C.height*p*e;ctx.imageSmoothingEnabled=false;ctx.drawImage(C,Math.round((x-w/2)/p)*p,top,Math.round(w/p)*p,Math.round(h/p)*p);
  /* Croo passe la tête, une seconde */if(s>1.5&&s<3.2){const u=Math.sin(clamp((s-1.5)/1.7,0,1)*Math.PI);ctx.save();ctx.beginPath();ctx.rect(x-140,top,280,90);ctx.clip();drawCroo(x+34,top-34+u*80,.95,{still:true,noShadow:true});ctx.restore()}}
 if(s<2.4)for(let i=0;i<20;i++){const u=(t*.9+i*.21)%1;ctx.fillStyle=i%2?'#6a5a64':'#4a3e48';ctx.globalAlpha=1-s/2.4;ctx.fillRect(Math.round((x-110+(i*53)%220)/p)*p,Math.round((top+u*(y-top+60))/p)*p,p*(1+i%3),p*(1+i%2))}ctx.globalAlpha=1;
 if(s>=CSK_OPEN){const d=dist(P.x,P.y,x,y);if(d<250){ctx.textAlign='center';ctx.font=F(13,700);ctx.globalAlpha=Math.min(1,(250-d)/60)*(.75+.25*Math.sin(t*4));ctx.fillStyle='#ffd0f0';ctx.fillText('Monter vers les étoiles…',x,y+58);ctx.globalAlpha=1}}}
{const o=drawAbilityFx;drawAbilityFx=function(t){o(t);try{drawCskRoom(t)}catch(e){logErr('ciel roseD',e)}}}
/* ================= la montée ================= */
const CR_LIFT=1.9,CR_TOP=12.2,CR_LAND=13.4,CR_END=16.4,CR_W=320,CR_H=1500,CR_V=214;
const CR_LEG=[[145,640,76],[146,520,244],[144,400,76],[150,280,244]];/* [n°, hauteur, x] dans le décor réduit */
function crooRise(){if(G.mode!=='play'||G.desc)return;G.mode='descend';for(const k in keys)keys[k]=false;mouse.down=false;G.desc={croo:true,t:0,hideP:true,px:P.x,py:P.y,id:act().id,sh:act().shiny,from:9,to:11,gen:true};atkSnd('warble');atkSnd('rise',null,null,1.6);crooLaugh(.07);try{crooSkyCv()}catch(e){logErr('décor du ciel',e)}}
let CRC=null;const CRS={};
function crooSilh(id){if(CRS[id])return CRS[id];const c=document.createElement('canvas');c.width=c.height=240;const h=c.getContext('2d');drawMon(h,sp(id),120,150,2.7,{still:true,dir:'front',noShadow:true,noAura:true});h.globalCompositeOperation='source-atop';h.fillStyle='rgba(255,225,248,.88)';h.fillRect(0,0,240,240);return CRS[id]=c}
/* le décor, de bas (roche) en haut (ciel de Croo), en pixels réduits (×3 à l'écran) */
function crooSkyCv(){if(CRC)return CRC;const c=document.createElement('canvas');c.width=CR_W;c.height=CR_H;const g=c.getContext('2d'),RN=mulberry(1151),px=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)},GR=1240;
 const ST=[[0,'#3a1a5e'],[180,'#5e2478'],[330,'#7a2f8a'],[480,'#4a2470'],[640,'#2a1c54'],[800,'#3a3a7e'],[930,'#7a5a9e'],[1040,'#d07a9a'],[1140,'#ffb08a'],[1240,'#ffe0a8']],mix=(a,b,u)=>{const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);return'rgb('+[16,8,0].map(s=>Math.round(((A>>s)&255)+(((B>>s)&255)-((A>>s)&255))*u)).join(',')+')'};
 for(let y=0;y<GR;y+=4){let i=0;while(i<ST.length-2&&y>=ST[i+1][0])i++;const u=(y-ST[i][0])/(ST[i+1][0]-ST[i][0]);px(0,y,CR_W,4,mix(ST[i][1],ST[i+1][1],u))}
 /* étoiles */for(let k=0;k<520;k++){const y=RN()*RN()*860,x=RN()*CR_W,b=RN();px(x,y,1,1,b<.5?'#ffffff':b<.75?'#ffe8a0':'#ffb8ea');if(b>.94){px(x-1,y,3,1,'#fff0fa');px(x,y-1,1,3,'#fff0fa')}}
 /* nappes roses */for(let k=0;k<15;k++){const cx=RN()*CR_W,cy=RN()*470,rx=26+RN()*52,ry=8+RN()*16,tl=(RN()-.5)*.7,c2=k%3===2?'rgba(140,150,255,.10)':'rgba(255,130,215,.10)';for(let y=-ry-rx*.4;y<=ry+rx*.4;y++)for(let x=-rx;x<=rx;x++){const yy=y-x*tl,d=Math.hypot(x/rx,yy/ry)+Math.sin(x*.21+k)*.1+Math.sin(x*.09+y*.3+k*2)*.1;if(d>1)continue;const X=Math.round(cx+x),Y=Math.round(cy+y);if(d>.7&&(X+Y)%2)continue;px(X,Y,1,1,c2);if(d<.45)px(X,Y,1,1,c2)}}
 /* soleil levant, collines, entrée de la grotte */for(let y=-22;y<=0;y++)for(let x=-22;x<=22;x++)if(x*x+y*y<480)px(232+x,1196+y,1,1,x*x+y*y<330?'#fff6d0':'#ffe08a');
 for(const[h0,a,f,c2]of[[1176,16,.021,'#c8788e'],[1196,12,.034,'#8a5a80'],[1214,8,.05,'#5a4a6e']])for(let x=0;x<CR_W;x++){const y=h0+Math.sin(x*f+h0)*a+Math.sin(x*f*2.7)*a*.3;px(x,y,1,GR-y,c2)}
 for(let k=0;k<34;k++){const x=RN()*CR_W,h=9+RN()*13,y=GR-2;if(Math.abs(x-160)<34)continue;for(let j=0;j<h;j++){const w=Math.max(1,Math.round((j/h)*5));px(x-w/2,y-h+j-3,w,1,j%4<2?'#2f5a44':'#3f7050')}px(x-.5,y-3,1,4,'#4a3428')}
 /* sol et roche */for(let y=GR;y<CR_H;y++)for(let x=0;x<CR_W;x++){const d=y-GR,hole=Math.abs(x-160)<20+volNoise(x>>2,y>>2,9)*7;if(hole){if(x%1===0)px(x,y,1,1,Math.abs(x-160)<13?'#4a1e48':'#33152f');continue}const n=volNoise(x>>2,y>>2,41),m=volNoise(x>>3,y>>3,17);px(x,y,1,1,d<3?(x%3?'#7ac060':'#9ad870'):d<6?'#4f8a44':d<14?(n>.5?'#7a5a40':'#6a4c38'):m*.6+n*.4>.6?'#4a3a40':m>.3?'#382c34':'#2a2028')}
 /* nuages */const cloud=(x,y,s,a)=>{for(let k=0;k<7;k++){const r=(5+RN()*6)*s,cx=x+(k-3)*6*s,cy=y-RN()*4*s;for(let j=-r;j<=r*.45;j++){const w=Math.sqrt(Math.max(0,r*r-j*j));px(cx-w,cy+j,Math.round(w*2),1,j<-r*.4?`rgba(255,248,252,${a})`:j<r*.1?`rgba(255,226,236,${a})`:`rgba(228,170,206,${a})`)}}};
 for(let k=0;k<13;k++)cloud(RN()*CR_W,820+k*24+RN()*14,.8+RN()*1.1,.92);
 /* petites planètes */const pl=(x,y,r,a,b,ring)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=i*i+j*j;if(d>r*r)continue;const n=volNoise((x+i)>>1,(y+j)>>1,r);px(x+i,y+j,1,1,d>(r-1)*(r-1)?'#2a1240':Math.hypot(i+r*.4,j+r*.45)<r*.38?'#ffffff':Math.hypot(i+r*.45,j+r*.45)>r*1.12?b:n>.72?b:a)}if(ring)for(let i=-r-7;i<=r+7;i++){const y2=Math.round(i*.28);if(Math.abs(i)>r-1||i%1===0&&Math.abs(i)<=r){px(x+i,y+y2,1,2,Math.abs(i)<=r?'#ffe066':'#e0a840')}}};
 pl(58,176,13,'#8ad8f0','#4a8ac0',1);pl(262,146,10,'#ffd080','#d08a40');pl(236,236,7,'#a8f0b0','#58a878');pl(92,352,8,'#e0b0ff','#9a68d0',1);pl(276,428,6,'#ffb0b0','#c86a78');pl(40,540,7,'#b0c8ff','#6a80c8');
 /* la planète d'arrivée, tout en haut */const X=160,Y=196,r=62;for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){const d=i*i+j*j;if(d>r*r)continue;const n=volNoise((X+i)>>2,(Y+j)>>2,23),e=d>(r-2)*(r-2),top=j<-r*.2&&d>(r-7)*(r-7);px(X+i,Y+j,1,1,e?'#4a1a4e':top?(d>(r-4)*(r-4)?'#ffd8f4':'#ff9ee2'):Math.hypot(i+r*.4,j+r*.5)>r*1.22?'#a8408a':n>.7?'#c858a4':n<.2?'#f090cc':'#e070b8')}
 for(const[a,b]of[[-22,20],[14,34],[26,8],[-6,44]])for(let j=-4;j<=4;j++)for(let i=-6;i<=6;i++)if((i/6)**2+(j/4)**2<1)px(X+a+i,Y+b+j,1,1,j<-1?'#8a306e':'#b04a90');
 for(const[a,h]of[[-30,7],[-18,5],[24,8],[33,5]]){const gy=Y-Math.sqrt(r*r-a*a);px(X+a,gy-h,1,h+1,'#8ad870');px(X+a-1,gy-h-2,3,3,a%2?'#ffe066':'#ffffff');px(X+a,gy-h-1,1,1,'#ff7ad8')}
 return CRC=c}
{const o=updDescend;updDescend=function(dt){const d=G.desc;if(!d||!d.croo){o(dt);return}const t0=d.t;d.t+=dt;const at=(k,f)=>{if(t0<k&&d.t>=k)f()};
 at(CR_LIFT,()=>atkSnd('wind',null,null,2));CR_LEG.forEach((L,i)=>at(CR_LIFT+cskLegT(i),()=>{atkSnd('chime');const a=SND.ctx;if(a&&a.state==='running'&&SND.on)[523,659,784,1047].slice(0,i+1).forEach((f,j)=>tone(a.currentTime+.02+j*.09,f,.35,'triangle',.05,SND.fx||SND.master))}));at(CR_TOP-.2,()=>crooLaugh(.09));at(CR_LAND,()=>{atkSnd('tap');atkSnd('chime')});
 if(d.t>=CR_END){G.desc=null;if(typeof enterCroo==='function')enterCroo();else winNow()}}}
/* moment où chaque constellation passe à mi-écran */
const crooOff=u=>{const e=u<.1?u*u/.2*1:u>.85?1-(1-u)*(1-u)/.3:.05+(u-.1)*(.875/.75);return(CR_H-CR_V)*(1-clamp(e,0,1))};
function cskLegT(i){const y=CR_LEG[i][1];for(let u=0;u<1;u+=.005)if(crooOff(u)<=y-45)return u*(CR_TOP-CR_LIFT);return CR_TOP-CR_LIFT}
{const o=skipDescend;skipDescend=function(){const d=G.desc;if(d&&d.croo){if(d.t>CR_LIFT&&d.t<CR_TOP)d.t=CR_TOP;return}o()}}
{const o=drawDescend;drawDescend=function(){const d=G.desc;if(!d||!d.croo){o();return}const t=d.t,p=CSK_P,q=v=>Math.round(v/p)*p,ease=u=>u*u*(3-2*u);ctx.textAlign='center';
 if(t<CR_LIFT){const u=t/CR_LIFT,x=d.px+(CX-d.px)*Math.min(1,u*2)-CAM.x,y=d.py-CAM.y-ease(clamp((u-.15)/.85,0,1))*(d.py-CAM.y+80);ctx.save();ctx.translate(-CAM.x,-CAM.y);drawCskColumn(CX,CY+6,1+u*.6,t*1.8,CAM.y+TOP);ctx.restore();drawMon(ctx,sp(d.id),x,y,1.1*SPR_K,{sh:d.sh,still:true,dir:'front',noShadow:u>.2});for(let k=0;k<8;k++){const a=t*6+k*.785;crooStar(x+Math.cos(a)*32,y-6+Math.sin(a)*14,1,k%2?'#ffe066':'#ff9ee2')}ctx.fillStyle=`rgba(255,200,240,${Math.max(0,(u-.72)/.28)})`;ctx.fillRect(0,0,W,H);return}
 const C=crooSkyCv(),u=clamp((t-CR_LIFT)/(CR_TOP-CR_LIFT),0,1),off=Math.round(crooOff(u));ctx.imageSmoothingEnabled=false;ctx.fillStyle='#3a1a5e';ctx.fillRect(0,0,W,H);ctx.drawImage(C,0,off,CR_W,CR_V,0,0,CR_W*p,CR_V*p);
 /* étoiles qui scintillent */for(let k=0;k<34;k++){const y=((k*173)%860-off)*p;if(y<0||y>H)continue;ctx.globalAlpha=.4+.6*Math.abs(Math.sin(t*2+k));crooStar((k*331)%W,y,1,k%3?'#ffffff':'#ffb8ea')}ctx.globalAlpha=1;
 /* constellations des quatre légendaires */CR_LEG.forEach(([id,y0,x0],i)=>{const y=(y0-off)*p,x=x0*p;if(y<-160||y>H+160)return;const a=clamp((t-CR_LIFT-cskLegT(i))/.5,0,1),S=crooSilh(id);ctx.globalAlpha=.10+.72*a;ctx.drawImage(S,x-120,y-120);ctx.globalAlpha=1;if(a>0)for(let k=0;k<9;k++){const an=k*.698+i,R0=78+((k*37)%30);ctx.globalAlpha=a*(.6+.4*Math.sin(t*5+k));crooStar(x+Math.cos(an)*R0,y+Math.sin(an)*R0*.85,k%3===0?2:1,k%2?'#ffe066':'#ffffff')}ctx.globalAlpha=1});
 /* la créature, portée par les étoiles, puis posée sur la planète */
 const land=ease(clamp((t-CR_TOP)/(CR_LAND-CR_TOP),0,1)),gy=(196-62)*p-14,fx=SCX+Math.sin(t*1.1)*46*(1-land)-land*66,fy=(360+Math.sin(t*1.7)*12)*(1-land)+gy*land-Math.sin(land*Math.PI)*46;
 if(land<1)for(let k=0;k<22;k++){const v=(t*1.1+k/22)%1;ctx.globalAlpha=(1-v)*(1-land);crooStar(fx+Math.sin(k*2.1+t*3)*(10+v*26),fy+24+v*170,k%5===0?2:1,k%3===0?'#ffffff':k%3===1?'#ffe066':'#ff9ee2')}ctx.globalAlpha=1;
 ctx.save();ctx.translate(fx,fy);ctx.rotate(Math.sin(t*1.3)*.16*(1-land));drawMon(ctx,sp(d.id),0,0,1.5*SPR_K,{sh:d.sh,lx:land>=1?1:0,ly:land>=1?0:-1,still:true,dir:land>=1?undefined:'back',noShadow:true});ctx.restore();
 if(t>CR_TOP-.6){const a=clamp((t-CR_TOP+.6)/.5,0,1),hop=Math.abs(Math.sin(t*5))*10;ctx.globalAlpha=a;drawCroo(SCX+78,gy-6-hop,1.35,{still:true,noShadow:true});ctx.globalAlpha=1;if(t>CR_LAND+.3&&t<CR_END-.5)crooBubble(SCX+78,gy-106,'Tu m\'as trouvé !')}
 if(t<CR_LIFT+.6){ctx.fillStyle=`rgba(255,200,240,${1-(t-CR_LIFT)/.6})`;ctx.fillRect(0,0,W,H)}
 const cap=(a,b,s,c2)=>{if(u<a||u>b)return;ctx.globalAlpha=Math.min(1,(u-a)*16,(b-u)*16);ctx.font=F(17,600);ctx.strokeStyle='rgba(42,18,64,.8)';ctx.lineWidth=5;ctx.strokeText(s,SCX,H-54);ctx.fillStyle=c2;ctx.fillText(s,SCX,H-54);ctx.globalAlpha=1};
 cap(.12,.36,'Tu quittes la grotte, plus haut que les arbres, plus haut que les nuages…','#fff4e0');cap(.46,.86,'Ceux que tu as rencontrés veillent encore sur toi.','#ffe0f8');
 if(t>CR_LIFT+1&&t<CR_TOP-.5){ctx.fillStyle='rgba(255,240,250,.65)';ctx.font=F(12);ctx.fillText('Espace : passer',SCX,H-16)}
 if(t>CR_LAND+.5){const a=clamp((t-CR_LAND-.5)/.5,0,1);ctx.globalAlpha=a;const ts=(s,y,f,c2)=>{ctx.font=F(f,700);ctx.strokeStyle='#4a1a4e';ctx.lineWidth=8;ctx.strokeText(s,SCX,y);ctx.fillStyle=c2;ctx.fillText(s,SCX,y)};ts('TOUT LÀ-HAUT',H-140,17,'#ffe066');ts('Chez Croo',H-84,54,'#ffffff');ctx.globalAlpha=1}
 if(t>CR_END-.6){ctx.fillStyle=`rgba(255,200,240,${(t-CR_END+.6)/.6})`;ctx.fillRect(0,0,W,H)}}}
/* ---- musique : berceuse de boîte à musique ---- */
TRK.crooRise={bpm:84,style:'organ',drum:'none',amb:true,lead:'triangle',echo:true,arp:'sparkle',gain:.85,bars:[
 ['F','C6 . . . A5 . . . F5 . . . A5 . . .'],['Dm','D6 . . . . . A5 . F5 . . . . . . .'],['Bb','D6 . . . F6 . . . D6 . . . Bb5 . . .'],['C','C6 . . . . . . . G5 . . . . . . .'],
 ['F','A5 . . . C6 . . . F6 . . . E6 . . .'],['Dm','D6 . . . . . F6 . A6 . . . . . . .'],['Bb','G6 . . . F6 . . . D6 . . . F6 . . .'],['C','E6 . . . C6 . . . . . . . - - - -']]};
TRK.crooRise.bars=TRK.crooRise.bars.map(([c,l])=>({c,t:l.split(' '),cm:null}));
{const o=musicWant;musicWant=function(){if(G.desc&&G.desc.croo)return'crooRise';const r=G.team&&G.rooms&&R(),B=r&&r.bye;if(B&&B.sky&&!B.solo&&B.ph==='choice'&&B.sk>CSK_OPEN&&G.mode==='play')return'crooRise';return o()}}
/* ---- mode test ---- */
function tstCrooSky(solo){tstSoloEnd();if(!solo)G.team.push({...act(),ab:[...(act().ab||[])],pas:[...(act().pas||[])],offers:[],id:25,held:null});G.croo=crooPlan();G.croo.plan.forEach(e=>e.st='done');G.croo.stars=4;const B=R().bye;B.solo=solo;B.sky=true;B.ph=solo?'dark':'choice';B.t=0;G.lab={st:'asc',sky:true,team:!solo}}
TST_ACTS.push(['La suite',[
 ['Le ciel s\'ouvre (équipe)',()=>{G.tstSky=1;tstSay('La voûte s\'ouvre en fermant ce menu')}],
 ['Ciel et ascenseur (solo)',()=>{G.tstSky=2;tstSay('Les trois sorties s\'ouvrent en fermant ce menu')}],
 ['La montée',()=>{G.tstSky=3;tstSay('La montée commence en fermant ce menu')}]]]);
{const o=closeTest;closeTest=function(){const L=G.tstSky;G.tstSky=0;o();if(!L)return;tstCrooSky(L===2);if(L===3){R().bye.sk=CSK_OPEN;P.x=CX;P.y=CY;crooRise()}}}
