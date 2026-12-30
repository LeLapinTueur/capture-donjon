/* Capture Donjon — jeu/seuil.js */
/* ================= le Seuil de la source (route 2, septième couche) =================
   Même principe que foret.js, forge.js et cimetiere.js : seuMake() dessine toute la salle une fois, appelé par foretMake() quand FORMODE commence par 'seuil'.
   Une île de dalles grises dans le vide ; la source aspire les couleurs. Des restes des couches d'avant (champignon, enclume, os et œuf,
   tente du dresseur) se dissolvent, cristaux noirs partout, dalle gravée au centre.
   'source:' : la Source (dernière couche), presque vide, un puits à la place de la dalle ; 'sourcelib:' : la même, couleurs revenues.
   anim(t) : îlots qui flottent dans le vide, dessinés à chaque image. */
BIOMES.seuil={n:'Seuil de la source',floor:'#3a3a48',wall:'#0c0a16',line:'rgba(200,190,255,.04)',rock:['#4a4860','#1a1826','#8480a4'],pit:'rgba(150,90,240,.5)',door:'#c8b4ff'};
function seuMake(key){const SRC=FORMODE.startsWith('source'),LIB=FORMODE.startsWith('sourcelib'),DO=FORMODE.split(':')[1],big=COLS>20,has=c=>DO.includes(c);
const ww=worldW(),wh=worldH(),LW=Math.ceil(ww/3),LH=Math.ceil(wh/3),X0=IX0/3,Y0=Math.round(IY0/3),X1=IX1/3,Y1=Math.round(IY1/3),MX=Math.round(CX/3),MY=Math.round(CY/3);
const rn=mulberry(SRC?(big?5519:551):big?9341:934),BA=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},cv=mk(LW,LH);let g=cv.getContext('2d');const g0=g;
const px=(x,y,c,w=1,h=1)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
const pick1=l=>l[Math.floor(rn()*l.length)];const NG=[...Array(4096)].map(()=>rn()),ns=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,q=(a,b)=>NG[((b&63)<<6)|(a&63)],s=t=>t*t*(3-2*t),a=s(u),b=s(v);return(q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b},fb=(x,y)=>ns(x,y)*.6+ns(x*2.1+9,y*2.1+4)*.28+ns(x*4.3+3,y*4.3+7)*.12;
const WX=MX,WY=SRC&&big?Y0+52:MY;/* le puits */const LIG=[],GLO=[],CRY=[],OU='#0a0812',cr=(x,y,s)=>{foretCryst(px,x,y,s);CRY.push([x,y,s])};
/* ---- le vide : nébuleuse tramée, étoiles ---- */
const VD=['#05040c','#090716','#100b22','#1a1034','#281848'];
for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){const v=fb(x/44+3,y/30+8)*1.25+fb(x/15,y/11)*.25,d=(BA[y&3][x&3]+.5)/16-.5;px(x,y,VD[Math.max(0,Math.min(4,Math.floor((v-.42)*6+d*1.1)))])}
for(let i=0;i<(big?170:90);i++){const x=rn()*LW,y=rn()*LH,q=rn();px(x,y,q<.6?'#4c4678':q<.9?'#8e86c0':'#efe8ff');if(q>.95){px(x-1,y,'#6a60a0',3,1);px(x,y-1,'#6a60a0',1,3)}}
/* ---- l'île : dalles cassées, chacune un peu décolorée ---- */
const CW=20,CH=15,NX=Math.ceil(LW/CW)+3,NY=Math.ceil(LH/CH)+3,VO=[...Array(NX*NY)].map((_,k)=>{const i=k%NX-1,j=(k/NX)|0;return{x:(i+.15+rn()*.7+(j&1)*.5)*CW,y:(j-1+.15+rn()*.7)*CH,c:rn(),t:rn(),k:rn()}});
const near=(x,y)=>{const i=Math.floor(x/CW)+1,j=Math.floor(y/CH)+1;let a=1e9,b=1e9,A=null;for(let v=j-2;v<=j+2;v++)for(let u=i-2;u<=i+2;u++){if(u<0||v<0||u>=NX||v>=NY)continue;const q=VO[v*NX+u],d=Math.hypot(q.x-x,(q.y-y)*1.3);if(d<a){b=a;a=d;A=q}else if(d<b)b=d}return[A,b-a]};
const GR0=[['#2a2a36','#343442','#3f3f50','#4c4c60'],['#2a2e34','#343a40','#3e464c','#4c565c'],['#302a34','#3c3440','#483e4c','#564c5c']],TE={v:['#24342e','#2e443a','#3a5648','#4a6a58'],o:['#3a2c26','#4a372e','#5c4436','#705442'],s:['#3a332c','#4a4236','#5c5242','#706450']};
/* restes de couleur : forêt en haut à gauche, forge en haut à droite, sable en bas à droite */
const teint=(q)=>{if(LIB)return q.t<.52?TE.v:q.t<.68?TE.s:q.t<.8?TE.o:null;if(!big||SRC)return null;const d=(a,b)=>Math.hypot(q.x-a,(q.y-b)*1.3);return d(X0+78,Y0+62)<36&&q.t<.8?TE.v:d(X1-82,Y0+62)<34&&q.t<.8?TE.o:d(X1-88,Y1-52)<36&&q.t<.8?TE.s:null};
const E=(x,y)=>fb(x/7+11,y/7+5)*9-2,dedans=(x,y)=>x>=X0-2-E(1,y)&&x<X1+2+E(9,y)&&y>=Y0-3-E(x,2)*.6&&y<Y1+2+E(x,7)*.7;
const IN=new Uint8Array(LW*LH);for(let y=0;y<LH;y++)for(let x=0;x<LW;x++)IN[y*LW+x]=dedans(x,y)?1:0;const isl=(x,y)=>x>=0&&y>=0&&x<LW&&y<LH&&IN[y*LW+x];
/* dessous de l'île, qui s'effrite dans le vide */
for(let x=0;x<LW;x++){let y=LH-1;while(y>0&&!isl(x,y))y--;if(y<=0)continue;const h=12+fb(x/9,1)*22+fb(x/3,4)*6;for(let j=1;j<h;j++){const u=j/h,v=fb(x/5,j/4+9);if(u>.55&&(u-.55)*34>BA[j&3][x&3]+3)continue;px(x,y+j,j<2?'#12101c':v<.42?'#1c1a2a':v<.6?'#2a2738':'#3a364c')}}
for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){if(!isl(x,y))continue;const bord=!isl(x-1,y)||!isl(x+1,y)||!isl(x,y-1);if(bord){px(x,y,'#7a7698');continue}if(!isl(x,y+1)){px(x,y,'#5a5674');continue}
 const[q,w]=near(x,y),C=teint(q)||GR0[q.c<.6?0:q.c<.8?1:2],pd=Math.hypot((x-WX)/1.45,y-WY),d=(BA[y&3][x&3]+.5)/16-.5;
 if(w<1.5){const lum=Math.max(0,1-pd/150)*.9+fb(x/12+40,y/10)*.55;px(x,y,LIB?'#16201c':w<.75&&lum+d*.35>.82?(lum+d*.3>1.08?'#d8b8ff':'#8a4ac8'):lum+d*.3>.66?'#2c1848':'#14121e');continue}
 const[,w2]=near(x-1,y-1),hi=w2<1.5,n=fb(x/8,y/6)+(q.k-.5)*.5-(pd>120?(pd-120)/260:0);px(x,y,hi?C[3]:C[Math.max(0,Math.min(2,Math.floor(n*3.4-.2+d*.9)))])}
/* grains, éclats de cristal */
for(let i=0;i<(big?170:60)*(LIB?2.4:1);i++){const x=X0+rn()*(X1-X0),y=Y0+rn()*(Y1-Y0),q=LIB?.5+rn()*.5:rn();if(q<.75){px(x,y,'#5c5a72',2,1);px(x,y+1,'#1a1826',2,1)}else if(LIB){/* herbe et fleurs revenues */px(x,y,'#7ad15a',1,3);px(x+1,y+1,'#3a8a4a',1,2);if(q>.88)px(x-1,y-2,pick1(['#ffd84a','#ff7ad8','#ffffff','#ff9a4a']),3,2)}else{px(x,y,'#8a4ac8',1,2);px(x+1,y,'#2c1848',1,2)}}
/* ---- le puits de la source : on n'en voit jamais le fond ---- */
if(SRC&&big){for(let y=-26;y<=26;y++)for(let x=-54;x<=54;x++){const n=(fb((x+70)/6,(y+70)/6)-.5)*.1,d=Math.hypot(x/52,y/24)+n;if(d>1.02)continue;const X=WX+x,Y=WY+y,in2=Math.hypot(x/46,(y-3)/19.5),k=(BA[Y&3][X&3]+.5)/16;let c;if(d>.98)c=OU;else if(in2>1)c=y<2?(d>.93?'#a49fc4':'#6e6a8a'):d>.94?'#8480a4':'#4a4660';else{const u=(y+17)/40;c=y<-8&&Math.hypot(x/46,(y-9)/19.5)>1?((x+((y/3)|0)*5)%8===0?'#0c0a16':y%4===0?'#4a4660':'#2c2940'):in2+k*.25>1.06?'#1a1530':in2+k*.4>.9?'#0c0919':'#030208'}px(X,Y,c)}
 for(const[a,q]of[[-68,12],[-84,4],[68,12],[84,4]]){const x=WX+a,y=WY+q;for(let j=0;j<8;j++){px(x-6,y+j,OU,13,2);px(x-5,y+j,j<3?'#8480a4':'#4a4660',11,1)}/* les quatre Cupules vides du dresseur */const C=LIB?['#8a5430','#b87a48','#c0453a','#e06a54']:['#3c3a48','#5c5a6a','#2e2c38','#4a4856'];px(x-4,y-9,OU,9,10);px(x-3,y-8,C[0],7,3);px(x-3,y-8,C[1],4,1);px(x-2,y-5,C[2],5,4);px(x-2,y-5,C[3],2,2);px(x-1,y-1,C[2],3,1);px(x,y-10,C[0],1,2)}
 LIG.push([WX,WY,80,.5]);GLO.push([WX,WY,150,LIB?'120,220,200':'170,160,230',.16])}
/* ---- dalle gravée du centre ---- */
if(big&&!SRC){for(let y=-33;y<=33;y++)for(let x=-49;x<=49;x++){const d=Math.hypot(x/48,y/32);if(d>1)continue;const a=Math.atan2(y*1.5,x),X=MX+x,Y=MY+4+y;let c=d>.96?OU:d>.9?(y<0?'#8480a4':'#5a5674'):d>.87?'#1a1826':((x*3+y*7)&15)<2?'#32303f':'#2a2836';if(d<.8&&d>.765||d<.52&&d>.485)c='#6a5a94';if(d<.765&&d>.52&&Math.abs(((a*6/6.283)%1+1)%1-.5)<.018/d)c='#6a5a94';px(X,Y,c)}
 for(let k=0;k<12;k++){const a=(k+.5)/12*6.283,x=Math.round(MX+Math.cos(a)*31),y=Math.round(MY+4+Math.sin(a)*20.6);for(let j=-2;j<=2;j++)for(let i=-1;i<=1;i++)if(((k*37+j*5+i*11)%7+7)%7<3)px(x+i,y+j,k%3?'#8a4ac8':'#d8b8ff')}LIG.push([MX,MY+4,64,.35])}
/* ---- restes qui se dissolvent : dessinés à part, puis effrités vers le haut à droite ---- */
const disc=(x,y,q,c)=>{for(let j=-Math.ceil(q);j<=q;j++){const w=Math.sqrt(Math.max(0,q*q-j*j));px(x-w,y+j,c,Math.max(1,Math.round(w*2)),1)}};
const cur=(x0,y0,cx,cy,x1,y1,n=26)=>[...Array(n+1)].map((_,i)=>{const t=i/n,u=1-t;return[u*u*x0+2*u*t*cx+t*t*x1,u*u*y0+2*u*t*cy+t*t*y1]});
const tube=(P,wf,C)=>{for(const[k,c]of[[1.2,OU],[0,C[0]],[-.7,C[1]]])P.forEach(([x,y],i)=>{const w=wf(i/(P.length-1))+k;if(w>.2)disc(x-(k<0?.5:0),y-(k<0?.6:0),w,c)})};
const reste=(x,y,f,seuil=.42)=>{const w=76,h=70,c=mk(w,h),gg=c.getContext('2d');g=gg;f(34,56);g=g0;const D=gg.getImageData(0,0,w,h).data;for(let j=-4;j<=4;j++){const q=Math.round(22*Math.sqrt(1-(j/4.5)**2));px(x-q,y+j+3,'rgba(6,5,12,.5)',2*q,1)}
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=(j*w+i)*4;if(!D[k+3])continue;const u=(i/w*.75+(1-j/h)*.75)-seuil,gr=(D[k]*.35+D[k+1]*.45+D[k+2]*.25),z=Math.max(0,Math.min(1,.3+u*.9)),mix=(a,b)=>Math.round(a*(1-z)+b*z),col=`rgb(${mix(D[k],gr)},${mix(D[k+1],gr)},${mix(D[k+2],Math.min(255,gr*1.18))})`;const X=x-34+i,Y=y-56+j;if(u>0&&u*2.6*16>BA[j&3][i&3]+1){if(((i*7+j*13)%11)<2){const s=u*(20+((i*31+j*17)%23));px(X+s*.8,Y-s,col)}continue}px(X,Y,col)}};
const champi=(x,y)=>{for(let j=0;j<20;j++){const q=4+(j<4?1:0);px(x-q-1,y-j,OU,2*q+3,1);px(x-q,y-j,'#8fa9a4',2*q+1,1);px(x-q,y-j,'#dcefe0',2,1)}for(let j=0;j<=13;j++){const q=Math.round(21*Math.sqrt(1-(j/13.6)**2));px(x-q-1,y-19-j,OU,2*q+3,1);px(x-q,y-19-j,'#5fc098',2*q+1,1);px(x-q,y-19-j,'#a8f0c8',Math.round(q*.9),1);px(x+q-Math.round(q*.4),y-19-j,'#3a8a74',Math.round(q*.4)+1,1)}px(x-21,y-19,'#e8ffe8',43,1);for(const[a,b]of[[-11,-25],[-3,-29],[6,-24],[-15,-22],[11,-27]])px(x+a,y+b,'#f4fff0',3,2);for(const s of[-15,-10,12,17]){px(x+s,y-3,'#4a9a6a',1,4);px(x+s+1,y-1,'#2b6a4a',1,2)}};
const enclume=(x,y)=>{for(let j=0;j<11;j++){px(x-11,y-j,OU,23,1);px(x-10,y-j,j===2||j===8?'#7a8398':'#7a4e34',21,1);px(x-10,y-j,j===2||j===8?'#aab4c8':'#a8704a',4,1)}for(const[a,b,l,r]of[[-14,-11,9,9],[-18,-15,5,5],[-24,-19,17,12]])for(let j=a;j<=b;j++){px(x-l-1,y+j-1,OU,l+r+3,3)}for(const[a,b,l,r]of[[-14,-11,9,9],[-18,-15,5,5],[-24,-19,17,12]])for(let j=a;j<=b;j++){px(x-l,y+j,'#5a6376',l+r+1,1);px(x-l,y+j,'#8a94aa',4,1)}px(x-17,y-24,'#d4deee',30,1);px(x-4,y-26,OU,12,3);px(x-3,y-26,'#ff9a4a',10,2);px(x-1,y-26,'#ffe0a0',5,1)};
const osd=(x,y)=>{const O=['#a08868','#e8d4b0'];for(let k=0;k<4;k++)tube(cur(x-20+k*11,y,x-28+k*11,y-24,x-12+k*11,y-31+k*2),t=>2.8*(1-t*.6),O);for(let i=-24;i<=20;i+=7){disc(x+i,y,4.4,OU);disc(x+i,y,3.4,O[0]);disc(x+i-.6,y-.7,2.5,O[1])}for(let j=-9;j<=7;j++){const q=7*Math.sqrt(Math.max(0,1-(j/9.5)**2));px(x+17-q-1,y-3+j,OU,Math.round(q*2)+3,1)}for(let j=-3;j<=6;j++){const q=7*Math.sqrt(Math.max(0,1-(j/9.5)**2));px(x+17-q,y-3+j,'#f0e0c4',Math.round(q*2)+1,1)}for(const[a,b]of[[-3,0],[2,3],[0,-2]])px(x+17+a,y-3+b,'#c04a40',2,2)};
const tente=(x,y)=>{for(let j=0;j<32;j++){const q=Math.round(j*.8);px(x-q-1,y-32+j,OU,2*q+3,1);px(x-q,y-32+j,j%9<1?'#8a4a3a':'#c0704e',q+1,1);px(x+1,y-32+j,j%9<1?'#5c3440':'#84484a',q,1);if(j>11){const o=Math.round((j-11)*.42);px(x-o,y-32+j,'#140e1a',2*o+1,1)}}px(x-1,y-35,'#b8a090',2,4)};
const at=(c,r)=>[X0+c*16+8,Y0+r*16+8];
const CE=SRC?(big?[[10,3],[11,3],[12,3],[13,3],[14,3],[11,2],[12,2],[13,2],[11,4],[12,4],[13,4]]:[]):big?[[4,3],[5,3],[19,3],[20,3],[18,11],[19,11],[4,11],[5,11],[12,1]]:[];
if(SRC){if(!LIB){if(big){cr(X0+18,Y0+20,1.2);cr(X0+34,Y0+13,.7);cr(X1-20,Y0+22,1.1);cr(X1-38,Y0+13,.7);cr(X0+17,Y1-16,1);cr(X1-18,Y1-15,1.2);cr(X1-34,Y1-9,.7)}else{cr(X0+17,Y1-14,.9);cr(X1-18,Y1-14,1)}}}
else if(big){const p=(c,r)=>[at(c,r)[0]+8,at(c,r)[1]+3];reste(...p(4,3),champi,.64);reste(...p(19,3),enclume,.55);reste(...p(18,11),osd,.56);reste(...p(4,11),tente,.54);
 /* carnet du dresseur, pages envolées */
 {const[x,y]=[at(7,12)[0],at(0,12)[1]-3];px(x-8,y-4,OU,17,10);px(x-7,y-3,'#4a3a5a',15,8);px(x-6,y-3,'#d8d2e0',6,7);px(x+1,y-3,'#c4bccf',6,7);for(let j=0;j<3;j++){px(x-5,y-2+j*2,'#7a7290',4,1);px(x+2,y-2+j*2,'#7a7290',j<2?4:2,1)}for(const[a,b]of[[15,-8],[24,-15],[30,-5]]){px(x+a-1,y+b-1,OU,7,6);px(x+a,y+b,'#c4bccf',5,4);px(x+a+1,y+b+1,'#7a7290',3,1)}}
 cr(X0+16,MY-34,1.3);cr(X0+20,MY+42,.9);cr(X1-18,MY-36,1);cr(X1-16,MY+38,1.4);cr(X0+128,Y0+12,1.1);cr(X0+144,Y0+8,.7);cr(X1-128,Y0+11,.9);cr(X0+132,Y1-10,.8);cr(X1-128,Y1-9,1.2);cr(X1-146,Y1-6,.7);cr(MX-66,MY+30,.6);cr(MX+68,MY-24,.7);cr(X0+30,Y0+16,.9);cr(X1-26,Y0+14,.8);cr(X1-24,Y1-14,1);cr(X0+22,Y1-12,.8)}
else{const boutique=G.rooms&&R()&&R().type==='shop';if(!boutique){cr(X0+18,Y0+24,1.3);cr(X0+36,Y0+15,.8);cr(X1-22,Y0+22,1)}cr(X0+18,Y1-14,1.1);cr(X1-20,Y1-14,1.4);cr(X1-40,Y1-9,.7);cr(X0+37,Y1-8,.6)}
/* ---- îlots qui flottent dans le vide ---- */
const IL=[];const ilot=(x,y,w,s)=>{const c=mk(w+4,w+10),n=Math.floor(w/2);g=c.getContext('2d');for(let i=-n;i<=n;i++){const h=Math.round((1-(i/n)**2)*w*.55+fb(i/3+w,2)*4);for(let j=0;j<h;j++){const v=fb((i+40)/3,j/3+w);px(n+2+i,5+j,j<1?'#8480a4':j<3?'#5a5674':v<.45?'#1c1a2a':v<.62?'#2a2738':'#3a364c')}}if(s)foretCryst(px,n+2,5,s*.5);g=g0;IL.push([c,x,y,rn()*6.28,.5+rn()*.5])};
const lst=big?[[8,Y0+20,20,1],[20,MY+20,12,0],[4,Y1-34,16,0],[LW-30,Y0+44,18,0],[LW-20,MY+26,24,1],[LW-34,Y1-12,12,0],[X0+60,Y0-30,16,0],[X0+124,Y0-22,10,0],[X1-90,Y0-32,22,1],[X1-34,Y0-20,12,0]]:[[6,Y0+12,18,1],[16,Y1-30,12,0],[LW-30,Y0+30,20,0],[LW-22,Y1-22,14,1],[X0+50,Y0-26,14,0],[X1-60,Y0-30,18,0]];for(const l of lst)ilot(...l);
const anim=t=>{for(const[c,x,y,p,v]of IL)ctx.drawImage(c,x*3,Math.round(y+Math.sin(t*v+p)*3)*3,c.width*3,c.height*3)};
/* ---- portes : blocs suspendus en arche ; fermées par des cristaux ---- */
const arch=(x,y,rot,col,lock)=>{const Q=(a,b)=>rot===0?[x+a,y+b]:rot===2?[x+a,y-b]:rot===1?[x-b,y+a]:[x+b,y+a],P=(a,b,c)=>{const[u,v]=Q(a,b);px(u,v,c)},B=(a,b,w,h,k)=>{for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++)P(a+i,b+j,i<0||j<0||i>=w||j>=h?OU:j===0||i===0?'#a49fc4':j===h-1||i===w-1?'#4a4660':k?'#6e6a8a':'#7e7a9c')};
 for(let a=-16;a<=16;a++)for(let b=-19;b<=2;b++){const q=(a/15)**2+(Math.min(0,b+6)/13)**2;if(q<1)P(a,b,q>.8?'#0c0a16':b>-4&&((a+b)&1)?col[1]:b>-1?col[1]:q<.3&&((a*3+b*5)%13===0)?'#8e86c0':'#040308')}
 if(lock==='grille')for(let a=-12;a<=12;a+=4)for(let b=-15;b<=2;b++)if((a/15)**2+(Math.min(0,b+6)/13)**2<.8){P(a,b,'#7a869c');if(b%5===0)for(const z of[-1,1])P(a+z,b,'#b8c4da')}
 if(lock==='ronces')for(const[a,w,h,le]of[[-9,3,13,.12],[-3,3.6,18,.03],[4,3.4,16,-.05],[10,2.8,12,-.14]])for(let j=0;j<h;j++){const u=j/h,q=u>.5?w*(1-(u-.5)/.5):w;for(let i=-Math.ceil(q);i<=q;i++){const v=(i+q)/(2*q||1);P(Math.round(a+i+j*le),2-j,v<.2?'#6a4a9c':v<.36?'#c9a0ff':v<.72?'#241738':'#130c20')}}
 for(const s of[-1,1]){B(s*18-3,-3,7,6,0);B(s*18-3+s,-11,6,6,1);B(s*15-3,-18,7,5,0)}B(-9,-23,8,5,1);B(2,-24,8,5,0);
 const[u,v]=Q(0,-28);px(u-3,v-3,OU,7,7);px(u-2,v-2,col[0],5,5);px(u-1,v-1,'#ffffff',2,2)};
const doorAt=(side,col,lock)=>arch(side==='g'?X0+1:side==='d'?X1-1:MX,side==='h'?Y0+1:side==='b'?Y1-1:MY,{h:0,d:1,b:2,g:3}[side],col,lock);
/* ---- poussière, pénombre, halos ---- */
const FL=[...Array(big?40:18)].map(()=>[X0*3+rn()*(X1-X0)*3,Y0*3+rn()*(Y1-Y0)*3,rn(),rn()*6.28]);
const dk=mk(LW,LH),dg=dk.getContext('2d'),base=new Float32Array(LW*LH),top=new Float32Array(LW*LH);
const ligs=[[MX,MY,70,.5],...LIG,...(big?[[at(5,3)[0],at(0,3)[1]-8,40,.45],[at(19,3)[0]+8,at(0,3)[1]-8,40,.45],[at(18,11)[0]+8,at(0,11)[1]-8,40,.45],[at(5,11)[0],at(0,11)[1]-8,40,.45]]:[]),...CRY.map(c=>[c[0],c[1]-7,16+c[2]*11,.5]),...(has('b')?[[MX,Y1+4,42,1]]:[]),...(has('h')?[[MX,Y0-6,46,1]]:[]),...(has('g')?[[X0-5,MY,42,1]]:[]),...(has('d')?[[X1+5,MY,42,1]]:[])];
for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){let L=0;for(const[a,c,q,s]of ligs){const d=Math.hypot(x-a,(y-c)*1.12)/q;if(d<1)L+=s*(1-d*d)}const i=y*LW+x;base[i]=L;top[i]=LIB?.06:IN[i]?(SRC?.52:.46):.12}
const im=dg.createImageData(LW,LH);for(let i=0;i<LW*LH;i++){im.data[i*4]=8;im.data[i*4+1]=6;im.data[i*4+2]=20}
const hc=mk(ww,wh),hg=hc.getContext('2d');hg.globalCompositeOperation='lighter';
for(const[x,y,q,c,a]of GLO){const G2=hg.createRadialGradient(x*3,y*3,0,x*3,y*3,q*2);G2.addColorStop(0,`rgba(${c},${a})`);G2.addColorStop(1,'rgba(0,0,0,0)');hg.fillStyle=G2;hg.fillRect(x*3-q*2,y*3-q*2,4*q,4*q)}
for(const c of CRY){const Q=56+c[2]*40,x=c[0]*3,y=(c[1]-8*c[2])*3,G2=hg.createRadialGradient(x,y,0,x,y,Q);G2.addColorStop(0,'rgba(150,90,240,.18)');G2.addColorStop(1,'rgba(0,0,0,0)');hg.fillStyle=G2;hg.fillRect(x-Q,y-Q,2*Q,2*Q)}
return FORS[key]={key,doorAt,cv,FL,dk,dg,base,top,im,LW,LH,BA,hc,cells:CE.map(([c,r])=>r*COLS+c),t:0,flc:LIB?['220,240,150','#f4ffb0','#a8d07a']:['150,150,190','#b4b4cc','#5c5c78'],rise:Y1*3-Y0*3,ry:Y0*3,anim}}
