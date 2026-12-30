import {comparisonParams,comparisonState,comparisonGraphic,comparisonOutput} from './physics/heat-capacity-comparison.mjs';
export function attachComparisonPlayer(root){
 const p=comparisonParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-comparison-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const s=comparisonState(p,Number(slider.value));graphic.innerHTML=comparisonGraphic(p,s);out.textContent=comparisonOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(v){stop();slider.value=String(v);draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxDeltaT)slider.value='0';draw();const start=performance.now()-1000*p.duration*Number(slider.value)/p.maxDeltaT;play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.maxDeltaT,p.maxDeltaT*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=p.maxDeltaT)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 root.querySelector('[data-comparison-ten]').addEventListener('click',()=>move(Math.min(10,p.maxDeltaT)));
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
