"""Reprendre une partie (« Continuer ») : la barre du haut doit être redessinée (pas de zone de dessin restée limitée)."""
from playwright.sync_api import sync_playwright
import sys
ok=True
def check(c,m):
    global ok
    print(('ok    ' if c else 'ÉCHEC ')+m);ok=ok and c
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':760})
    logs=[];pg.on('console',lambda m:logs.append(m.text[:300]) if m.type in('warning','error') and 'net::' not in m.text else None)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1200);pg.evaluate("localStorage.clear()");pg.reload();pg.wait_for_timeout(1200)
    pg.locator('#game').click(position={'x':5,'y':5})
    for k in ['Enter','Enter','Enter','Enter']:pg.keyboard.press(k);pg.wait_for_timeout(1400)
    pg.keyboard.press('Escape');pg.wait_for_timeout(400)
    pg.evaluate("()=>{const r=R();for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(r.gx+dx)+','+(r.gy+dy);if(G.rooms[k]){enter(k,[dx,dy]);break}}}");pg.wait_for_timeout(700)
    pg.reload();pg.wait_for_timeout(1200);pg.locator('#game').click(position={'x':5,'y':5})
    for k in ['Enter','Enter','Enter']:pg.keyboard.press(k);pg.wait_for_timeout(1400)
    pg.keyboard.press('Escape');pg.wait_for_timeout(900)
    check(pg.evaluate("G.mode")=='play','partie reprise')
    px=pg.evaluate("(()=>{ctx.save();ctx.fillStyle='#ff0000';ctx.fillRect(0,0,4,4);const d=ctx.getImageData(1,1,1,1).data;ctx.restore();return [d[0],d[1],d[2]]})()")
    check(px[0]>240 and px[1]<20,f'on peut dessiner dans la barre du haut {px}')
    check(not [l for l in logs if 'glissement' in l],'pas d\'échec du glissement '+str([l for l in logs if 'glissement' in l][:1]))
    check(not errs,'aucune erreur JS '+str(errs[:2]))
    b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
