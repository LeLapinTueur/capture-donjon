"""Génère beaucoup de couches et vérifie les règles de placement des salles."""
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate("T.newGame(4)");pg.wait_for_timeout(200);pg.evaluate("T.G.intro=null;T.G.mode='title'")
    r=pg.evaluate("""(()=>{const G=T.G,SP=['shop','capture','prison','tresor','autel','pension','arene'];const st={floors:0,bossBad:0,specAdj:0,secretAdj:0,noShop:0,noTres:0,counts:{}};
     for(let f=1;f<=8;f++)for(let k=0;k<150;k++){G.floor=f;T.genFloor();st.floors++;const R=G.rooms,nb=r=>[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>R[(r.gx+a)+','+(r.gy+b)]).filter(Boolean);
      const rs=Object.values(R);for(const r of rs)st.counts[r.type]=(st.counts[r.type]||0)+1;
      const bo=rs.find(r=>r.type==='boss');if(nb(bo).some(n=>n.type!=='combat'&&n.type!=='secret'))st.bossBad++;
      for(const r of rs)if(SP.includes(r.type)&&nb(r).some(n=>SP.includes(n.type)||n.type==='boss'))st.specAdj++;
      if(!rs.some(r=>r.type==='shop'))st.noShop++;if(!rs.some(r=>r.type==='tresor'))st.noTres++}
     return JSON.stringify(st)})()""")
    import json;d=json.loads(r);print(r)
    if d['bossBad'] or d['specAdj'] or d['noShop'] or d['noTres']:errs.append('Error: règle de placement violée')
    print(errs[:2]);b.close()
