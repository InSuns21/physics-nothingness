import {pendulumTrajectory,pendulumState,pendulumGraphic,pendulumOutput} from './physics/inverted-pendulum-wall.mjs';
export function attachInvertedPendulumWall(root){
 const tr=pendulumTrajectory(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-pendulum-graphic]'),out=root.querySelector('[data-state]');let timer=null,current=0;
 function draw(t){current=t;const s=pendulumState(tr,t);slider.value=String(Math.round(1000*t/tr.end));slider.setAttribute('aria-valuetext',t.toFixed(2)+' s');graphic.innerHTML=pendulumGraphic(tr,s);out.textContent=pendulumOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function jump(t){stop();draw(t);}
 slider.addEventListener('input',()=>jump(Number(slider.value)*tr.end/1000));
 for(const [selector,t] of [['[data-reset]',0],['[data-release]',tr.release],['[data-bounce]',tr.bounce],['[data-apex]',tr.end]])root.querySelector(selector).addEventListener('click',()=>jump(t));
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(current>=tr.end)draw(0);const start=performance.now(),initial=current;play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{draw(Math.min(tr.end,initial+tr.end*(performance.now()-start)/(1000*tr.p.duration)));if(current>=tr.end)stop();},30);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
