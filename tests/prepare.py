import shutil,os
import pathlib
src=str(pathlib.Path(__file__).resolve().parent.parent)
dst='/tmp/cdt'
if os.path.exists(dst):shutil.rmtree(dst)
shutil.copytree(src,dst,ignore=shutil.ignore_patterns('.git','tests'))
h=open(dst+'/index.html').read()
hook="<script>window.ACHV_OFF=true;window.LEG_LIBRE=true;window.T={openMenu,initRoom,newGame,get G(){return G},R,act,P,enter,sp,nb,nbRaw,clearRoom,saveRun,Store,killEnemy,nextFloor,genFloor,crackHit,giftHit,sanitizeRun,PS,placeBomb,openChest,bossEnd,startFinal,gainKey,BOSSES,askNew,confirmNew,levelUp,gainCharm,gainCT,drawTrainer,takeVit,VIT,startDescend,updDescend,invApply,teachCT};</script>"
i=h.rfind('</body>')
h=h[:i]+hook+h[i:] if i>=0 else h+hook
open(dst+'/test.html','w').write(h)
