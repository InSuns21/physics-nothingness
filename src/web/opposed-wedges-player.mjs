import {wedgeParams,wedgeGraphic,wedgeOutput} from './physics/opposed-wedges.mjs';
export function attachWedgePlayer(root){
 const initial=JSON.parse(root.dataset.animation),q=s=>root.querySelector(s),r=q('[data-wedge-r]'),e=q('[data-wedge-e]'),fixed=q('[data-wedge-fixed]'),time=q('[data-wedge-time]'),play=q('[data-play]'),graphic=q('[data-wedge-graphic]'),out=q('[data-state]');
 let p=wedgeParams(initial),timer=null;
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function draw(){const t=Math.min(p.T,Number(time.value));graphic.innerHTML=wedgeGraphic(p,t);out.textContent=wedgeOutput(p,t)+' / M/m = '+p.r.toFixed(2)+' / e = '+p.e.toFixed(2);}
 function move(t){stop();time.value=String(t);draw();}
 function change(){stop();p=wedgeParams({r:Number(r.value),e:Number(e.value),fixed:fixed.checked});r.disabled=fixed.checked;time.max=String(p.T);move(0);}
 for(const x of [r,e,fixed])x.addEventListener('input',change);
 time.addEventListener('input',()=>{stop();draw();});
 q('[data-wedge-impact]').addEventListener('click',()=>move(2));
 q('[data-wedge-end]').addEventListener('click',()=>move(p.T));
 q('[data-reset]').addEventListener('click',()=>{r.value=String(initial.r);e.value=String(initial.e);fixed.checked=initial.fixed;change();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(time.value)>=p.T-1e-9)time.value='0';const start=performance.now()-4000*Number(time.value)/p.T;play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const t=Math.min(p.T,p.T*(performance.now()-start)/4000);time.value=String(t);draw();if(t>=p.T)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',ev=>{if(!ev.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 change();return stop;
}
