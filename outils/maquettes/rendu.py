import base64,subprocess
from playwright.sync_api import sync_playwright
subprocess.run(['python3','tests/prepare.py'],cwd='/home/claude/capture-donjon',capture_output=True)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800});ev=pg.evaluate
    pg.on('pageerror',lambda e:print('ERR',str(e.stack)[:500]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1200);ev("window.requestAnimationFrame=()=>0;0")
    pg.add_script_tag(path='foret.js');pg.wait_for_timeout(300)
    ev("""(()=>{const r=R();for(const i of[7,16])joinTeam(i,8,'x');G.msgs=[];G.mode='play';
     const fi=(t,t2)=>DEX.filter(d=>d.id<=151&&d.stage===1&&(d.type===t||d.type2===t))[t2||0].id;
     r.enemies=[mkMonEnemy(fi('insecte'),CX-215,CY-150,4),mkMonEnemy(fi('spectre'),CX+190,CY-165,4),mkMonEnemy(fi('plante',3),CX+235,CY+55,4),mkMonEnemy(fi('insecte',2),CX-265,CY+10,4)];
     P.x=CX-70;P.y=CY+110;P.ax=.8;P.ay=-.6;P.inv=0;G.team.forEach((f,i)=>{f.fx=P.x-40-i*26;f.fy=P.y+20+i*14});G.pb=[];G.eb=[];
     eshot(CX+110,CY-80,2.3,0,TD.spectre.c,false,'spectre',8);eshot(CX+150,CY+80,3,0,TD.plante.c,false,'plante',8);eshot(CX-150,CY-60,1,0,TD.insecte.c,false,'insecte',8);
     hudDepth=((o)=>function(t){const c=COUCHES[1];COUCHES[1]='Forêt de nuit';try{o(t)}finally{COUCHES[1]=c}})(hudDepth);drawMinimap=()=>{};G.zoom=null;updCam(true)})()""")
    band="""(()=>{const x=SCX-60,y=TOP+12;ctx.save();ctx.fillStyle='#0a0812';ctx.fillRect(x-3,y-3,306,48);ctx.fillStyle='#8a5a28';ctx.fillRect(x,y,300,42);ctx.fillStyle='#17121f';ctx.fillRect(x+3,y+3,294,36);ctx.textAlign='center';ctx.font=FF(18);ctx.fillStyle='#f2c14e';ctx.fillText('Vague 3 / 10',x+98,y+22);ctx.font=F(12,700);ctx.fillStyle='#c8bcd8';ctx.fillText('suivante dans 9 s',x+226,y+21);for(let i=0;i<10;i++){ctx.fillStyle=i<2?'#f2c14e':i===2?'#a45ce0':'#3a3048';ctx.fillRect(x+18+i*27,y+29,21,5)}ctx.restore()})()"""
    d=ev("(draw(),"+band+",cv.toDataURL())");open('foret-en-jeu.png','wb').write(base64.b64decode(d.split(',')[1]))
    d=ev("""(()=>{const c=document.createElement('canvas');c.width=worldW();c.height=worldH()-TOP;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
      for(const cx of[0,worldW()-W])for(const cy of[0,worldH()-H]){CAM.x=cx;CAM.y=cy;draw();for(const nm of[0]){ctx.save();ctx.restore()}
       drawPlay();g.drawImage(cv,0,TOP,W,H-TOP,cx,cy,W,H-TOP)}return c.toDataURL()})()""");open('foret-salle.png','wb').write(base64.b64decode(d.split(',')[1]))
    b.close()
