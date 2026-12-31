# Bestiaire de la génération 2 : onglet, compteur, fiches, sauvegarde, rien en mode test
import sys
from playwright.sync_api import sync_playwright
ok=True
def check(c,m):
    global ok;print(('OK   ' if c else 'ÉCHEC ')+m);ok=ok and bool(c)
with sync_playwright() as p:
    b=p.chromium.launch();cx=b.new_context(viewport={'width':1100,'height':800});pg=cx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.goto('file:///tmp/cdt/test.html');pg.wait_for_timeout(1000)
    ev=pg.evaluate;S='s' in sys.argv[1:]
    shot=lambda n:S and (pg.wait_for_timeout(250),pg.screenshot(path=f'/tmp/b2_{n}.png'))
    cnt=lambda:pg.inner_text('#dexCount')
    ev("openPanel('dex')");check(not pg.is_visible('#dexGens') and ev("grid.children.length")==158,'rien de changé tant que la route est inconnue')
    ev("closePanel();for(const i of PAS_IDS)Store.caught[i]=true;openPanel('dex')");check(pg.is_visible('#dexGens'),'les trois oiseaux capturés : les onglets se montrent')
    av=cnt();pg.click('#dexG2');check(ev("grid.children.length")==105 and '0/105 capturées' in cnt() and '105 créatures de la route 2' in pg.inner_text('.dexintro'),'page de la génération 2 : 105 cartes, 0 capturée');shot('vide')
    check(not pg.is_visible('#exp') and not pg.is_visible('#fMod'),'ni export ni filtre « Modifiées »')
    pg.click('#dexG1');check(cnt()==av and ev("grid.children.length")==158,'retour aux 151, compteur intact');ev('closePanel()')
    # rien en mode test
    r=ev("""()=>{T.newGame(4);G.mode='play';G.intro=null;G.test=true;rtStart(true,8,1.5,0);G.mode='play';drawCorrupt(mkMonEnemy(168,P.x+90,P.y,5));const r=R();spawnWild(r,170);finishCap({...r,wild:r.wild});return Object.keys({...Store.seen,...Store.caught}).filter(i=>+i>158).length}""");check(r==0,f'mode test : ni rencontre ni capture notée {r}')
    # une vraie partie sur la route
    r=ev("""()=>{G.test=false;G.pending=null;G.mode='play';const v=i=>[!!Store.seen[i],!!Store.caught[i]].join();drawCorrupt(mkMonEnemy(168,P.x+90,P.y,5));const a=v(168);G.team.length=1;const r=R();r.wsh=true;spawnWild(r,178);r.wild.sh=true;finishCap(r);const b=v(178)+!!Store.shiny[178];
      G.pending=null;G.mode='play';const m=G.team[0];m.id=173;m.evoHold=false;m.lvl=30;G.evoQ=[m];startEvo();finishEvo(false);const c=v(174);G.evo=null;G.evoQ=[];G.mode='play';
      G.team=[makeMon(20,30)];G.act=0;const d=sp(evoNext(20)).name;G.evoQ=[G.team[0]];startEvo();finishEvo(false);G.evo=null;G.evoQ=[];G.mode='play';G.geant={id:'gloutombre',ph:'intro',t:0};gtFoe('gloutombre');G.geant=null;R().enemies=[];return[a,b,c,d,v(252),v(170),dexNb(Store.caught)]}""")
    check(r==['true,false','false,truetrue','true,true','Droiblinde','true,true','true,false',4],f'ennemi croisé, capture chromatique, évolutions, géant ; les 151 ne bougent pas {r}')
    ev("G.pending=null;G.mode='pause'");check('gén. 2' in ev("MENUS.pause().find(x=>x.t==='Bestiaire').sub"),ev("MENUS.pause().find(x=>x.t==='Bestiaire').sub"));check('3/105 gén. 2' in ev("MENUS.slotmenu().find(x=>x.t==='Bestiaire').sub"),ev("MENUS.slotmenu().find(x=>x.t==='Bestiaire').sub"))
    ev("openPanel('dex')");check(ev('dexGen')==2 and '3/105 capturées' in cnt(),'en pause sur la route : ouvert à la bonne page · '+cnt());shot('page')
    # fiches
    pg.click('[data-id="174"]');pg.wait_for_timeout(200);t=pg.inner_text('#edView');check('Ossillon' in pg.inner_text('#edTitle') and 'Vertébrin' not in t and '#173 ???' in t and 'Modifier' not in t,'fiche : évolutions cachées si inconnues, pas de modification');shot('fiche')
    pg.click('#edNextB');check('Éclatine' in pg.inner_text('#edTitle'),'créature suivante');pg.click('#edNextB');check('Droiblinde' in pg.inner_text('#edTitle'),'et la suivante');t=pg.inner_text('#edView');check('#019' in t and 'Nv 20, route 2' in t,'famille des deux générations');shot('famille');ev('closeEd()')
    pg.fill('#q','éclat');check(ev("[...grid.children].filter(c=>!c.hidden).length")==1,'recherche par nom');pg.fill('#q','')
    pg.select_option('#fType','fee');check(ev("[...grid.children].filter(c=>!c.hidden).length")==1,'filtre par type (connues seulement)');pg.select_option('#fType','')
    ev("closePanel();dexTab(1);openEd(20)");check('Droiblinde' in pg.inner_text('#edView'),'fiche de Droion : sa nouvelle évolution, une fois connue');ev("closeEd()")
    r=ev("(()=>{const k=Store.caught;Store.caught={20:true};const s=Store.seen;Store.seen={};const r=evoChain(20).line.join();Store.caught=k;Store.seen=s;return r})()");check(r=='19,20',f'avant, elle ne se montre pas {r}')
    # rechargement et réunion de deux copies
    av=ev("JSON.stringify([Object.keys(Store.caught),Object.keys(Store.seen),Object.keys(Store.shiny)])");ev("Store.saveLocal()");pg.reload();pg.wait_for_timeout(1000)
    check(ev("JSON.stringify([Object.keys(Store.caught),Object.keys(Store.seen),Object.keys(Store.shiny)])")==av,'tout revient après rechargement')
    r=ev("(()=>{const m=mergeSave(Store.slotData(),{slot:1,s:{1:[200]},seen:{1:[201]},at:{1:5}});Store.readSlots(m);Store.readSlots({...m,s:{1:[...m.s[1],999,'x',-3]}});return[!!Store.caught[200],!!Store.caught[178],!!Store.seen[201],Object.keys(Store.caught).some(i=>i==999)]})()");check(r==[True,True,True,False],f'deux copies réunies, numéros inconnus refusés {r}')
    ev("eraseSlot(1)");pg.wait_for_timeout(200);ev("openPanel('dex')");check(not pg.is_visible('#dexGens'),'sauvegarde effacée : plus d’onglet');ev('closePanel()')
    # mode créateur : les 105 fiches
    r=ev("""()=>{Store.owner=true;openPanel('dex');dexTab(2);Store.creator=true;refreshAll();const bad=[];for(const i of G2N){try{openEd(i);renderEd();if($('edTitle').textContent.includes('???')||!$('edView').textContent.includes('PV'))bad.push(i)}catch(e){bad.push(i+e.message)}}closeEd();return bad}""");check(r==[],f'les 105 fiches s’ouvrent {r}');shot('createur')
    ev("Store.creator=false;refreshAll();closePanel()")
    pg.set_viewport_size({'width':390,'height':760});ev("openPanel('dex')");shot('tel');check(ev("document.getElementById('savePanel').scrollWidth<=document.getElementById('savePanel').clientWidth+1"),'pas de débordement sur téléphone')
    # créatures introuvables sur la route
    print('INFO  jamais proposées :',ev("G2N.filter(i=>!(EVO[i].len>1&&i>=168&&i<252&&RTL.some(L=>L.ty&&L.ty.some(t=>hasT(sp(i),t))))).map(i=>sp(i).name).join(', ')"))
    check(errs==[],f'aucune erreur {errs[:3]}');b.close()
sys.exit(0 if ok else 1)
