import {coilParams,coilState,coilOutput,coilMotion,coilGraph} from './physics/em-155.mjs';
export function attachCoilPlayer(root){
 const p=coilParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]');
 let timer=null;
 function draw(){const s=coilState(p,Number(slider.value));slider.setAttribute('aria-valuetext',s.t.toFixed(3)+' s');root.querySelector('[data-motion]').innerHTML=coilMotion(p,s);root.querySelector('[data-graph]').innerHTML=coilGraph(p,s);root.querySelector('[data-state]').textContent=coilOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 slider.addEventListener('input',()=>{stop();draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.tMax)slider.value='0';const initial=Number(slider.value),start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.tMax,Math.round((initial+(performance.now()-start)*p.tMax/5000)*1000)/1000));draw();if(Number(slider.value)>=p.tMax)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw();return stop;
}
