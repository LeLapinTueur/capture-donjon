/* Capture Donjon — jeu/cimetiere.js */
/* ================= le Cimetière des dragons (route 2, cinquième couche) =================
   Même principe que foret.js et forge.js : cimMake() dessine toute la salle une fois, appelé par foretMake() quand FORMODE commence par 'cim'.
   Sable ridé par le vent, falaises rouges où dort un squelette géant, crâne, cage thoracique, nids d'œufs brisés,
   petites tombes des créatures abandonnées par le dresseur ; au centre, le cristal a poussé dans un nid. Du sable vole.
   'cim2:' : le Grand Ossuaire (sixième couche) : sable violet, squelette entier d'un dragon couché en travers de la salle,
   le cristal à la place du cœur ; cristaux sur les os, œufs noircis, longue rangée de tombes. */
BIOMES.cimetiere={n:'Cimetière des dragons',floor:'#5a453c',wall:'#2a1418',line:'rgba(255,220,170,.04)',rock:['#5a3a38','#2a1618','#8a625a'],pit:'rgba(200,60,50,.5)',door:'#e8c890'};
function cimMake(key){const V2=FORMODE.startsWith('cim2'),DO=FORMODE.split(':')[1],big=COLS>20,has=c=>DO.includes(c);
const ww=worldW(),wh=worldH(),LW=Math.ceil(ww/3),LH=Math.ceil(wh/3),X0=IX0/3,Y0=Math.round(IY0/3),X1=IX1/3,Y1=Math.round(IY1/3),MX=Math.round(CX/3),MY=Math.round(CY/3);
const rn=mulberry(V2?(big?8117:811):big?7331:733),BA=[[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]],cv=document.createElement('canvas');cv.width=LW;cv.height=LH;const g=cv.getContext('2d');
const px=(x,y,c,w=1,h=1)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
const NG=[...Array(4096)].map(()=>rn()),ns=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,q=(a,b)=>NG[((b&63)<<6)|(a&63)],s=t=>t*t*(3-2*t),a=s(u),b=s(v);return(q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b},fb=(x,y)=>ns(x,y)*.6+ns(x*2.1+9,y*2.1+4)*.28+ns(x*4.3+3,y*4.3+7)*.12;
const LIG=[],GLO=[],CRY=[],cr=(x,y,s)=>{foretCryst(px,x,y,s);CRY.push([x,y,s])};
const inR=(x,y)=>x>=X0&&x<X1&&y>=Y0&&y<Y1;
/* ---- os : tubes à trois tons ---- */
const OS=['#8a7462','#cdb89a','#f2e6cc'],OSD=['#5a4440','#8e7666','#b8a088'],OSM=['#6a5650','#9e8a7a','#c6b49c'],OU='#1c1012';
const disc=(x,y,q,c)=>{for(let j=-Math.ceil(q);j<=q;j++){const w=Math.sqrt(Math.max(0,q*q-j*j));px(x-w,y+j,c,Math.max(1,Math.round(w*2)),1)}};
const tube=(P,wf,C=OS)=>{const n=P.length-1;for(const[k,c]of[[1.2,OU],[0,C[0]],[-.7,C[1]]])P.forEach(([x,y],i)=>{const w=wf(i/n)+k;if(w>.2)disc(x-(k<0?.5:0),y-(k<0?.6:0),w,c)});P.forEach(([x,y],i)=>{const w=wf(i/n);if(w>1.6)px(x-w*.45,y-w*.5,C[2],Math.max(1,Math.round(w*.5)),1)})};
const cur=(x0,y0,cx,cy,x1,y1,n=26)=>[...Array(n+1)].map((_,i)=>{const t=i/n,u=1-t;return[u*u*x0+2*u*t*cx+t*t*x1,u*u*y0+2*u*t*cy+t*t*y1]});
const shad=(x,y,w,h)=>{for(let j=-h;j<=h;j++){const q=Math.round(w*Math.sqrt(1-(j/(h+.5))**2));for(let i=-q;i<=q;i++)if(Math.abs(i)<q*.8||(i+j)&1)px(x+i,y+j,'rgba(18,8,12,.5)')}};
const os=(x,y,a,l,w,C)=>{const c=Math.cos(a),s=Math.sin(a),e=[[x-c*l/2,y-s*l/2],[x+c*l/2,y+s*l/2]];const K=C||OS;for(const[k,q]of[[1.1,OU],[0,K[1]]]){for(const[u,v]of e)for(const z of[-1,1])disc(u-s*z*w*.8,v+c*z*w*.8,w*.95+k,q)}tube(cur(...e[0],x,y,...e[1],Math.round(l)),()=>w*.7,K)};
/* ---- sol : sable tramé, rides du vent ---- */
const SA=V2?['#2a2130','#352a3a','#423446','#504052','#625060']:['#3c2c2c','#4a3733','#5a443b','#6a5244','#7c624f'];
for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){const d=(BA[y&3][x&3]+.5)/16-.5,v=fb(x/34,y/22),rp=Math.sin(y*.72+fb(x/22+30,y/22)*11+x*.05),pd=Math.hypot((x-MX)/1.4,y-MY)/60,k=(v-.3)*6.4+(rp>.62?.75:rp<-.8?-.6:0)-(pd<1?(1-pd)*.8:0)+d*1.05;px(x,y,SA[Math.max(0,Math.min(4,Math.floor(k)))])}
for(let i=0;i<(big?260:90);i++){const x=X0+rn()*(X1-X0),y=Y0+rn()*(Y1-Y0),q=rn();if(q<.5){px(x,y,'#8a6c5a',2,1);px(x,y+1,'#2c1e20',2,1)}else if(q<.8){px(x,y,'#cdb89a',2,1);px(x+1,y+1,'#6a5244')}else{px(x,y,'#7a3a34',2,1);px(x,y+1,'#341a1c',2,1)}}
/* traînées de rouille, comme si la terre se souvenait */
for(let k=0;k<(big?7:3);k++){const cx=X0+rn()*(X1-X0),cy=Y0+rn()*(Y1-Y0),q=12+rn()*14;for(let y=-q;y<q;y++)for(let x=-q*1.8;x<q*1.8;x++){const X=Math.floor(cx+x),Y=Math.floor(cy+y);if(!inR(X,Y))continue;const d=Math.hypot(x/1.8,y)/q+(fb(X/6,Y/5)-.5)*.7;if(d<1&&(1-d)*11>BA[Y&3][X&3]+1)px(X,Y,V2?'rgba(110,50,170,.3)':'rgba(120,34,34,.34)')}}
/* ---- falaises ---- */
const ST=V2?['#150c18','#211325','#2f1b30','#40263c','#54344a']:['#1c0e13','#2a151a','#3a1d20','#4c2828','#623834'];
const cliff=(x,y,h)=>{const v=fb(x/11,h/7),st=Math.floor((h+Math.sin(x/17)*3+v*5)/5),k=[2,3,1,3,2,1,2][((st%7)+7)%7]+(v>.62?1:v<.34?-1:0);return ST[Math.max(0,Math.min(4,k))]};
for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){if(y<Y0){const e=fb(x/8,3)*5;if(y<Y0-46)px(x,y,(x*3+y*5)%17<2?'#160a10':'#100810');else px(x,y,y>Y0-2-e*.3?'#1c0e13':cliff(x,y,Y0-y))}}
const ed=(x,y)=>fb(x/6+20,y/6)*6;
for(let y=Y0-4;y<LH;y++)for(let x=0;x<LW;x++){const eg=X0-1-ed(1,y),dd=X1+ed(9,y),b=Y1+2+ed(x,5)*.7;if(x<eg||x>=dd){const h=x<eg?eg-x:x-dd;px(x,y,h<1.5?(V2?'#7a5668':'#8a5a4c'):h<3?ST[4]:h>26?'#100810':cliff(y+40,x,h*1.3+4))}else if(y>=b){const h=y-b;px(x,y,h<1.3?(V2?'#8a6478':'#9a6a58'):h<3?ST[4]:h>17?'#100810':cliff(x+9,y,h*1.4+3))}}
for(let x=X0;x<X1;x++)for(let j=0;j<10;j++)if((10-j)*1.6>BA[j&3][x&3])px(x,Y0+j,'rgba(18,8,12,.5)');
const gate=x=>has('h')&&Math.abs(x-MX)<24;
/* le squelette dans la falaise : colonne et côtes, d'un bout à l'autre */
{const yy=x=>Y0-32+Math.sin(x/(big?46:30))*3;for(let x=X0+8;x<X1-6;x+=big?17:15){if(gate(x)||gate(x+9))continue;const y=yy(x),s=x<MX?1:-1,l=22+Math.sin((x-X0)/(X1-X0)*3.14)*7;tube(cur(x+2,y+3,x+2+s*9,y+l*.55,x+2-s*1,y+l),t=>2.1*(1-t*.6),OSD)}
 for(let x=X0+2;x<X1-2;x+=8){if(gate(x))continue;const y=yy(x);tube([[x,y-1],[x+1,y-6]],()=>1.2,OSD);disc(x,y,4.2,OU);disc(x,y,3.2,OSD[0]);disc(x-.5,y-.6,2.4,OSD[1]);px(x-2,y-2,OSD[2],2,1)}}
/* côtes qui sortent des falaises et du sable, sur les bords */
if(big){for(const[y,s]of[[Y0+28,1],[Y0+48,1.15],[Y1-52,1.1],[Y1-34,.9]]){tube(cur(X0-7,y,X0+12*s,y-13*s,X0+17*s,y+7*s),t=>2.8*(1-t*.75));tube(cur(X1+7,y+5,X1-12*s,y-9*s,X1-17*s,y+11*s),t=>2.8*(1-t*.75))}}
/* ---- nid central ---- */
if(big&&!V2){const sx=43,sy=30;for(let y=-sy;y<=sy;y++)for(let x=-sx;x<=sx;x++){const d=Math.hypot(x/sx,y/sy)+(fb((x+60)/5,(y+60)/5)-.5)*.12;if(d<.86)px(MX+x,MY+5+y,d>.74?'#241418':fb((x+80)/3,(y+80)/2.4)>.6?'#4a3733':d<.5?'#3c2c2c':'#33242a')}
 for(let k=0;k<58;k++){const a=k/58*6.283+rn()*.1,q=.84+rn()*.16;const x=MX+Math.cos(a)*sx*q,y=MY+5+Math.sin(a)*sy*q;if(Math.abs(Math.cos(a))<.12&&rn()<.5)continue;os(x,y,a+1.57+(rn()-.5)*1.1,9+rn()*7,1.5+rn()*.7,rn()<.4?OSD:OS)}}
/* ---- objets ---- */
const oeuf=(x,y,s,h=.45)=>{/* œuf brisé : h = part de coquille restante au-dessus du milieu */shad(x,y+5*s,8*s,2*s);const w=6.5*s,H=8*s,jag=i=>-H*h+Math.abs((((i+40*s)*.9)%5)-2.5)*1.3;for(let j=-H;j<=H*.85;j++){const q=w*Math.sqrt(Math.max(0,1-(j/H)**2));for(let i=-q-1;i<=q+1;i++){if(j<jag(i)-1)continue;const e=Math.abs(i)>q-.6||j>H*.85-1||j<jag(i);px(x+i,y+j-2*s,e?OU:i<-q*.35?'#f6ecd8':i>q*.45?'#a8907c':'#dcc8ac')}}
 if(h<1)for(let j=-H*h;j<-H*h+3.5*s;j++)for(let i=-w*.72;i<=w*.72;i++)if(j>jag(i)+1.2&&j<-H*h+3.5*s-Math.abs(i)*.2)px(x+i,y+j-2*s,'#2a1218');for(const[a,b]of[[-2,1],[2,3],[0,4.5],[3,0]])px(x+a*s,y+b*s-2*s,'#a83c38',Math.max(1,Math.round(1.6*s)),Math.max(1,Math.round(1.2*s)))};
const eclat=(x,y)=>{px(x-1,y-1,OU,6,4);px(x,y,'#dcc8ac',4,2);px(x,y,'#f6ecd8',2,1);if(rn()<.5)px(x+2,y+1,'#a83c38')};
const BR=['#3e2a22','#6a4a36','#94704e'];
const nid=(x,y)=>{/* brindilles sombres, œufs clairs : deux brisés, un intact et froid */shad(x,y+10,32,7);const br=(a,q)=>{const X=x+Math.cos(a)*q,Y=y+7+Math.sin(a)*q*.36,r=a+1.57+(rn()-.5)*.8,l=7+rn()*5;tube(cur(X-Math.cos(r)*l,Y-Math.sin(r)*l*.5,X,Y-2,X+Math.cos(r)*l,Y+Math.sin(r)*l*.5,14),()=>1.1,BR)};
 for(let k=0;k<34;k++)br(3.14+k/34*3.14,25+rn()*3);for(let j=-8;j<=8;j++){const q=24*Math.sqrt(1-(j/8.5)**2);px(x-q,y+7+j,'#24141a',Math.round(q*2),1)}
 oeuf(x-12,y+1,1.35,.12);oeuf(x+1,y-2,1.5,1.2);oeuf(x+14,y+2,1.3,-.05);for(let k=0;k<44;k++)br(k/44*3.14,25+rn()*4);for(const[a,b]of[[-30,17],[25,19],[33,9],[-8,20]])eclat(x+a,y+b)};
const crane=(x,y,s)=>{/* crâne de dragon, de profil, à demi enfoui */shad(x-4*s,y+15*s,38*s,5*s);
 for(const[a,b,c,d,e]of[[16,-12,44,-24,50,-3],[12,-14,30,-34,46,-27]])tube(cur(x+a*s,y+b*s,x+c*s,y+d*s,x+e*s,y+(b-6)*s*(e<48?1.6:.3)),t=>5.2*s*(1-t*.82));
 const E=[[8,-3,17,14],[-10,1,18,10],[-27,4,14,7.5],[14,7,12,8]],ins=(i,j)=>E.some(([a,b,w,h])=>((i-a)/w)**2+((j-b)/h)**2<1)&&j<11;
 for(let j=-22*s;j<=14*s;j++)for(let i=-46*s;i<=30*s;i++){const u=i/s,v=j/s,q=1.1/s;if(ins(u,v)){const e=!ins(u-q,v)||!ins(u+q,v)||!ins(u,v-q)||!ins(u,v+q);const sh=v+u*.12+(fb((x+i)/5,(y+j)/5)-.5)*7;px(x+i,y+j,e?OU:sh<-7?'#f6ecd8':sh<1?'#e0cfb0':sh<7?'#c0a88a':'#8a7462')}}
 /* orbite, narine, fêlures, dents */for(let j=-7;j<=7;j++)for(let i=-8;i<=8;i++){const d=(i/7.5)**2+(j/6)**2+(i*j)*.008;if(d<1)px(x+(4+i)*s,y+(-4+j)*s,d>.72?OU:'#180a10',Math.ceil(s),Math.ceil(s))}px(x+3*s,y-3*s,'#a45ce0',2,2);px(x+3*s,y-3*s,'#e0b8ff');
 for(let j=-2;j<=2;j++)px(x-34*s+j,y+j*.6,'#180a10',Math.round(5*s),1);let u=x+11*s,v=y-15*s;for(let k=0;k<11*s;k++){px(u,v,OU);u+=k%3?-1:1;v+=1}
 for(let k=0;k<8;k++){const X=x+(-38+k*6)*s,h=(k%2?7:9)*s*(k>5?.7:1);for(let j=0;j<h;j++){const w=Math.max(0,2.4*s*(1-j/h));px(X-w-1,y+10*s+j,OU,Math.round(w*2)+3,1)}for(let j=0;j<h-1;j++){const w=Math.max(0,2.4*s*(1-j/h));px(X-w,y+10*s+j,j<2?'#c0a88a':'#f6ecd8',Math.round(w*2)+1,1)}}
 for(let i=-44*s;i<34*s;i++)for(let j=0;j<4;j++)if((j+1)*4>BA[j&3][(Math.floor(x+i))&3]+2)px(x+i,y+17*s+j+Math.sin(i/7)*1.5,SA[2+(j&1)])};
const cage=(x,y)=>{/* cage thoracique couchée : on marche entre les côtes */shad(x,y+4,44,5);for(let k=0;k<7;k++){const X=x-36+k*12,h=24-Math.abs(k-3)*2.6;tube(cur(X,y,X-7,y-h*.8,X+5,y-h),t=>2.5*(1-t*.65),OSD)}for(let i=-46;i<=44;i+=7){disc(x+i,y+1,4.6,OU);disc(x+i,y+1,3.5,OS[0]);disc(x+i-.6,y,2.7,OS[1]);px(x+i-2,y-2,OS[2],2,1)}for(let k=0;k<7;k++){const X=x-36+k*12,h=15-Math.abs(k-3)*1.7;tube(cur(X+1,y+3,X-8,y+h*.8,X+4,y+h),t=>2.6*(1-t*.65))}};
const CUP=['...s...','.ccccc.','cCCcccc','ccccccd','.bbbbb.','.bBvbb.','..bvb..','...b...'],CUC={s:'#6a6078',c:'#443d50',C:'#7a7090',d:'#2c2636',b:'#2a2532',B:'#4a4456',v:'#c07aff'};
const cup=(x,y)=>{x=Math.round(x)-3;y=Math.round(y)-4;for(const[u,v]of[[-1,0],[1,0],[0,-1],[0,1]])CUP.forEach((l,j)=>[...l].forEach((k,i)=>{if(k!=='.')px(x+i+u,y+j+v,'#08070b')}));CUP.forEach((l,j)=>[...l].forEach((k,i)=>{if(k!=='.')px(x+i,y+j,CUC[k])}))};
const tombe=(x,y,k)=>{/* petite tombe : une pierre, une patte gravée, une Cupule éteinte */shad(x,y+6,11,3);for(let j=0;j<7;j++){const q=10-Math.abs(j-2)*.9;px(x-q-1,y+2+j,OU,Math.round(q*2)+3,1);px(x-q,y+2+j,j<2?SA[4]:j<4?SA[3]:SA[2],Math.round(q*2)+1,1)}for(let j=-13;j<=3;j++){const q=j<-9?Math.round(6*Math.sqrt(1-((j+9)/5)**2)):6;px(x-q-1,y+j-1,OU,2*q+3,2)}for(let j=-13;j<=3;j++){const q=j<-9?Math.round(6*Math.sqrt(1-((j+9)/5)**2)):6;px(x-q,y+j,'#7a6a70',2*q+1,1);px(x-q,y+j,'#a4929a',2,1);px(x+q-1,y+j,'#54464e',2,1)}
 /* patte : un coussinet large, quatre doigts */px(x-2,y-4,'#3a2e36',5,2);px(x-1,y-5,'#3a2e36',3,1);px(x-1,y-2,'#3a2e36',3,1);for(const[i,j]of[[-4,-6],[-2,-8],[1,-8],[3,-6]])px(x+i,y+j,'#3a2e36',2,i===-2||i===1?2:1);if(k)cup(x+11,y+6);else{/* fleur séchée */px(x+9,y+1,'#5a6a4a',1,6);px(x+8,y-1,'#a83c38',3,2);px(x+9,y-1,'#e07a6a')}};
const at=(c,r)=>[X0+c*16+8,Y0+r*16+8];
const CE=big&&V2?[[3,4],[4,4],[5,4],[20,11],[21,11],[18,3],[4,11],[5,11]]:big?[[4,3],[5,3],[6,3],[18,10],[19,10],[20,10],[5,11],[19,3]]:[];
/* dragon entier, couché : cou vers le crâne en haut à gauche, queue vers le bas à droite, côtes autour du cristal */
const dragon=()=>{const S=[...cur(X0+84,Y0+76,X0+104,MY+14,MX-58,MY+3,30),...cur(MX-56,MY+3,MX,MY+1,MX+56,MY+6,30),...cur(MX+58,MY+6,MX+112,MY+12,MX+122,MY+46,26),...cur(MX+123,MY+48,MX+130,MY+66,X1-46,Y1-46,14)];
 /* pattes repliées */for(const[a,b,c,d,e,f]of[[MX-58,MY+6,MX-78,MY+34,MX-52,MY+46],[MX+64,MY+8,MX+62,MY+44,MX+88,MY+50],[MX-54,MY-2,MX-74,MY-30,MX-46,MY-42],[MX+70,MY+4,MX+92,MY-22,MX+72,MY-38]]){tube([[a,b],...cur(a,b,(a+c)/2,(b+d)/2,c,d,16)],()=>2.7,OSD);disc(c,d,4.4,OU);disc(c,d,3.4,OSD[1]);tube(cur(c,d,(c+e)/2,(d+f)/2,e,f,14),()=>2.1,OSD);for(const z of[-5,0,5])tube(cur(e,f,e+(e>c?5:-5),f+z*.6,e+(e>c?9:-9),f+z,8),t=>1.5*(1-t*.6),OSD)}
 /* aile : longs doigts étalés dans le sable */for(const[x,y]of[[MX+8,Y0+22],[MX+46,Y0+16],[MX+84,Y0+26],[MX+112,Y0+50]])if(Math.abs(x-MX)>30)tube(cur(MX+48,MY-4,(MX+48+x)/2+6,(MY+y)/2-8,x,y,34),t=>2*(1-t*.7),OSD);
 /* côtes : de part et d'autre, elles se referment sur le cristal */for(let k=0;k<9;k++){const x=MX-52+k*13,m=1-Math.abs(k-4)/6.5,L=k-4;tube(cur(x,MY+4,x+L*1.6-3,MY-26*m-8,x-L*2.2,MY-34*m-8,28),t=>3*(1-t*.62),OSM);tube(cur(x,MY+6,x+L*1.6-3,MY+30*m+12,x-L*2.2,MY+36*m+12,28),t=>3.2*(1-t*.62),OSM)}
 /* vertèbres */let q=9;for(let i=0;i<S.length;i++){if(i&&(q+=Math.hypot(S[i][0]-S[i-1][0],S[i][1]-S[i-1][1]))<7.5)continue;q=0;const[x,y]=S[i],u=i/S.length,w=(u<.3?3.4+u*4:u<.6?4.6:4.6-(u-.6)*8.5);disc(x,y,w+1,OU);disc(x,y,w,OSM[0]);disc(x-.6,y-.7,w*.76,OSM[1]);if(w>2)px(x-w*.5,y-w*.55,OSM[2],2,1);if(u>.02&&u<.9)tube([[x,y-w*.6],[x+1,y-w-3]],()=>1,OSD)}};
/* nid aux œufs noircis, éclatés par les cristaux */
const nidN=(x,y)=>{const ox=CRY.length;nid(x,y);cr(x-12,y,.72);cr(x+13,y+1,.62)};
if(big&&V2){dragon();crane(at(4,4)[0]+6,at(0,4)[1]-6,1);nidN(at(4,11)[0]+8,at(0,11)[1]-4);cr(at(20,11)[0]+8,at(0,11)[1]+5,1.6);cr(at(20,11)[0]-12,at(0,11)[1]+9,.8);cr(at(20,11)[0]+30,at(0,11)[1]+8,.7);
 for(let k=0;k<6;k++)tombe(X1-140+k*22,Y0+(k%2?36:29),k%3!==1);cr(X0+84,Y0+92,.7);cr(MX-46,MY-22,.55);cr(MX+52,MY+34,.6);cr(X0+20,Y0+26,1);cr(X1-20,Y1-16,.9);cr(X0+128,Y1-10,.7);cr(X1-20,Y0+92,.6);eclat(X0+130,Y0+30);eclat(X0+100,Y1-22);oeuf(X0+118,Y0+26,.85,.1);os(X0+128,Y1-34,.4,20,2,OSD)}
else if(V2){cr(X0+17,Y1-16,1.05);cr(X0+34,Y1-12,.6);if(DO==='g')os(X1-40,Y1-15,.25,24,2.2);else crane(X1-44,Y1-19,.6);if(DO!=='g'||COLS!==15){cr(X1-20,Y0+22,.8);tombe(X0+20,Y0+20,1)}tube(cur(X0-6,MY+34,X0+11,MY+24,X0+15,MY+42),t=>2.5*(1-t*.75))}
else if(big){crane(at(5,3)[0]+3,at(5,3)[1]-3,.92);cage(at(19,10)[0],at(0,10)[1]);nid(at(5,11)[0],at(5,11)[1]-3);tombe(at(19,3)[0],at(0,3)[1],1);tombe(at(19,3)[0]-27,at(0,3)[1]-7,0);tombe(at(19,3)[0]+27,at(0,3)[1]-5,1);
 os(X0+140,Y1-22,.3,26,2.3);os(X1-120,Y0+22,-.5,20,2,OSD);os(X0+40,Y0+112,1.1,18,1.9,OSD);eclat(X0+150,Y0+34);eclat(X1-140,Y1-40);oeuf(X0+148,Y0+40,.8,.1);oeuf(X1-26,Y1-24,.9,.3);cr(X0+22,Y1-16,.8);cr(X1-20,Y0+96,.7);cr(X0+128,Y1-9,.55);cr(at(6,3)[0]+22,at(0,3)[1]+13,.6)}
else{if(!has('b')&&!has('h')){crane(X1-46,Y1-19,.6)}else os(X1-34,Y1-16,.3,22,2.1);oeuf(X0+17,Y1-18,.95,.15);oeuf(X0+31,Y1-13,.8,.45);eclat(X0+42,Y1-14);if(DO!=='d'){cr(X0+18,Y0+22,.8);os(X0+38,Y0+16,-.3,16,1.7,OSD)}tube(cur(X0-6,MY+30,X0+11,MY+20,X0+15,MY+38),t=>2.5*(1-t*.75))}
/* ---- portes : deux défenses qui se rejoignent ; fermées par un rideau de côtes ---- */
const arch=(x,y,rot,col,lock)=>{const Q=(a,b)=>rot===0?[x+a,y+b]:rot===2?[x+a,y-b]:rot===1?[x-b,y+a]:[x+b,y+a],P=(a,b,c)=>{const[u,v]=Q(a,b);px(u,v,c)};
 for(let a=-17;a<=17;a++)for(let b=-20;b<=2;b++){const q=(a/16)**2+(Math.min(0,b+5)/14)**2;if(q<1)P(a,b,q>.78?'#12080c':b>-4&&((a+b)&1)?col[1]:b>-1?col[1]:'#07040a')}
 const T=(p,w,C)=>tube(p.map(([a,b])=>Q(a,b)),w,C);
 if(lock==='ronces'){for(let k=-2;k<=2;k++)T(cur(k*6,3,k*6+(k%2?3:-3),-7,k*4.4,-17,16),t=>1.9*(1-t*.5),OSD);for(let k=0;k<3;k++)for(let a=-13;a<=13;a++){const b=-13+k*5+Math.round(Math.sin(a/2.4+k*2)*1.6);P(a,b,k%2?'#4c2c6c':'#33204c');if((a+k*3)%6===0)P(a,b-1,'#a45ce0')}}
 if(lock==='grille')for(let a=-12;a<=12;a+=4)for(let b=-15;b<=2;b++)if((a/16)**2+(Math.min(0,b+5)/14)**2<.8){P(a,b,'#7a869c');if(b%5===0)for(const z of[-1,1])P(a+z,b,'#b8c4da')}
 for(const s of[-1,1])T(cur(s*18,4,s*21,-19,s*2,-22,30),t=>4*(1-t*.62));for(const s of[-1,1]){const[u,v]=Q(s*18,3);disc(u,v,5,OU);disc(u,v,4,OS[0]);disc(u-.6,v-.6,3,OS[1])}
 const[u,v]=Q(0,-23);px(u-3,v-3,OU,7,7);px(u-2,v-2,col[0],5,5);px(u-1,v-1,'#ffffff',2,2)};
const doorAt=(side,col,lock)=>arch(side==='g'?X0+1:side==='d'?X1-1:MX,side==='h'?Y0+1:side==='b'?Y1-1:MY,{h:0,d:1,b:2,g:3}[side],col,lock);
/* ---- sable qui vole, pénombre, halos ---- */
const FL=[...Array(big?46:20)].map(()=>[rn()*(X1-X0)*3,Y0*3+rn()*(Y1-Y0)*3,rn(),rn()*6.28]);
const dk=document.createElement('canvas');dk.width=LW;dk.height=LH;const dg=dk.getContext('2d'),base=new Float32Array(LW*LH),top=new Float32Array(LW*LH);
const ligs=[[MX,MY,70,.55],...(big?[...(V2?[[at(4,4)[0]+6,at(0,4)[1],46,.45],[MX,MY,92,.3],[MX+90,MY+20,50,.25],[X1-86,Y0+30,50,.3]]:[]),[at(5,3)[0],at(0,3)[1],44,V2?0:.4],[at(19,10)[0],at(0,10)[1],46,.35],[at(5,11)[0],at(0,11)[1],32,.4],[at(19,3)[0],at(0,3)[1],36,.35]]:[]),...CRY.map(c=>[c[0],c[1]-7,18+c[2]*9,.5]),...(has('b')?[[MX,Y1+4,42,1]]:[]),...(has('h')?[[MX,Y0-6,44,1]]:[]),...(has('g')?[[X0-5,MY,42,1]]:[]),...(has('d')?[[X1+5,MY,42,1]]:[])];
for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){let L=0;for(const[a,c,q,s]of ligs){const d=Math.hypot(x-a,(y-c)*1.12)/q;if(d<1)L+=s*(1-d*d)}const i=y*LW+x;base[i]=L;top[i]=inR(x,y)?(V2?.5:.46):V2?.6:.56}
const im=dg.createImageData(LW,LH);for(let i=0;i<LW*LH;i++){im.data[i*4]=18;im.data[i*4+1]=6;im.data[i*4+2]=16}
const hc=document.createElement('canvas');hc.width=ww;hc.height=wh;const hg=hc.getContext('2d');hg.globalCompositeOperation='lighter';
for(const c of CRY){const Q=60+c[2]*42,x=c[0]*3,y=(c[1]-8*c[2])*3,G2=hg.createRadialGradient(x,y,0,x,y,Q);G2.addColorStop(0,'rgba(164,92,224,.22)');G2.addColorStop(1,'rgba(0,0,0,0)');hg.fillStyle=G2;hg.fillRect(x-Q,y-Q,2*Q,2*Q)}
return FORS[key]={key,doorAt,cv,FL,dk,dg,base,top,im,LW,LH,BA,hc,cells:CE.map(([c,r])=>r*COLS+c),t:0,flc:V2?['190,160,210','#c8b4d8','#7a688c']:['230,190,140','#e8c890','#a07c5c'],vent:(X1-X0)*3,vx:X0*3}}
