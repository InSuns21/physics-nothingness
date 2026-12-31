import {fallingTargetParams,fallingTargetGraphic,fallingTargetOutput} from './physics/falling-target.mjs';
export function attachFallingTargetPlayer(root){
 const initial=JSON.parse(root.dataset.animation),speed=root.querySelector('[data-speed]'),e=root.querySelector('[data-restitution]'),time=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-falling-graphic]'),impact=root.querySelector('[data-impact]');
 let p=fallingTargetParams(initial),timer=null;
 function draw(){const t=Math.min(p.T,Number(time.value));graphic.innerHTML=fallingTargetGraphic(p,t);out.textContent=fallingTargetOutput(p,t)+' / u = '+p.u.toFixed(2)+' m/s / e = '+p.e.toFixed(2);impact.disabled=!p.hit;}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(t){stop();time.value=String(t);draw();}
 function change(){stop();p=fallingTargetParams({...initial,u:Number(speed.value),e:Number(e.value)});time.value='0';draw();}
 speed.addEventListener('input',change);e.addEventListener('input',change);
 time.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{speed.value=String(initial.u);e.value=String(initial.e);change();});
 impact.addEventListener('click',()=>{if(p.hit)move(p.tc);});
 root.querySelector('[data-land]').addEventListener('click',()=>move(p.T));
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(time.value)>=p.T-1e-9)time.value='0';const start=performance.now()-1000*p.duration*Number(time.value)/p.T;play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const t=Math.min(p.T,p.T*(performance.now()-start)/(1000*p.duration));time.value=String(t);draw();if(t>=p.T)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',ev=>{if(!ev.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw();return stop;
}
