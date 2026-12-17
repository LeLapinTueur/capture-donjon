# En tirant d'un côté et en reculant, la créature reste tournée vers son tir (marche à reculons)
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and c
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1000,'height':800})
    pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    pg.evaluate("T.newGame(4);G.mode='play';G.msgs=[];R().enemies=[]")
    pg.keyboard.down('ArrowRight');pg.keyboard.down('KeyQ');pg.wait_for_timeout(400)
    a=pg.evaluate("(()=>{const e={_ax:P.x+5,_ay:P.y,_mt:performance.now()/1000,_mx:-1,_my:0};return animPick({lx:P.ax,ly:P.ay,ent:e,aimLock:performance.now()-(P.aimT||0)<260},P.x,P.y,performance.now()/1000)})()")
    check(a['dir']=='side' and not a['flip'] and a['mv'],f'tire à droite en reculant vers la gauche : tournée à droite, en marche {a}')
    pg.keyboard.up('ArrowRight');pg.wait_for_timeout(500)
    a=pg.evaluate("(()=>{const e={_ax:P.x+5,_ay:P.y,_mt:performance.now()/1000,_mx:-1,_my:0};return animPick({lx:P.ax,ly:P.ay,ent:e,aimLock:performance.now()-(P.aimT||0)<260},P.x,P.y,performance.now()/1000)})()")
    check(a['flip'],'sans tirer : tournée dans le sens de la marche')
    pg.keyboard.up('KeyQ');b.close()
print('Tout est bon.' if ok else 'Au moins un échec.');sys.exit(0 if ok else 1)
