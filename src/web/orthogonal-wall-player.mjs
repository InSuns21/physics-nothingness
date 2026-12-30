import {wallParams,wallState,wallGraphic,wallOutput} from './physics/orthogonal-wall.mjs';
export function attachWallPlayer(root){
 const p=wallParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-wall-graphic]'),out=root.querySelector('[data-state]'),b=root.querySelector('[data-wall-b]');let timer=null;
 function draw(){const s=wallState(p,Number(slider.value),Number(b.value));slider.setAttribute('aria-valuetext',s.t.toFixed(2)+' s');graphic.innerHTML=wallGraphic(p,s);out.textContent=wallOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 slider.addEventListener('input',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',reset);b.addEventListener('change',reset);
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.end)slider.value='0';const start=performance.now(),initial=Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.end,Math.round(100*(initial+p.end*(performance.now()-start)/(1000*p.duration)))/100));draw();if(Number(slider.value)>=p.end)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
