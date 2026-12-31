import {returnParams,returnState,returnGraphic,returnOutput} from './physics/projectile-return.mjs';
export function attachReturnPlayer(root){
 const p=returnParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-return-graphic]'),out=root.querySelector('[data-state]'),select=root.querySelector('[data-e]');let timer=null;
 function draw(){const e=Number(select.value),s=returnState(p,e,Number(slider.value));slider.setAttribute('aria-valuetext',s.t.toFixed(2)+' s');graphic.innerHTML=returnGraphic(p,e,s.t);out.textContent=returnOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.max=String(Number((p.T+p.T/Number(select.value)).toFixed(10)));slider.value='0';draw();}
 slider.addEventListener('input',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',reset);select.addEventListener('change',reset);
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}const end=Number(slider.max);if(Number(slider.value)>=end-1e-9)slider.value='0';const start=performance.now(),initial=Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(end,Math.round(100*(initial+end*(performance.now()-start)/(1000*p.duration)))/100));draw();if(Number(slider.value)>=end-1e-9)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
