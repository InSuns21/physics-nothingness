import {kundtParams,kundtGraphic,kundtGraph,kundtOutput} from './physics/kundt-tube.mjs';
export function attachKundtPlayer(root){
 const p=kundtParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),gas=root.querySelector('[data-kundt-gas]'),graphic=root.querySelector('[data-kundt-graphic]'),graph=root.querySelector('[data-kundt-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const i=Number(gas.value),phase=Number(slider.value);graphic.innerHTML=kundtGraphic(p,i,phase);graph.innerHTML=kundtGraph(p,i,phase);out.textContent=kundtOutput(p,i,phase);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';draw();const start=performance.now()-1000*p.duration*Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=1)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 slider.addEventListener('input',()=>{stop();draw();});gas.addEventListener('change',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
