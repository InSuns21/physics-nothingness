import {loopParams,loopState,loopOutput,loopMotion,loopGraph} from './physics/em-045.mjs';
export function attachLoopPlayer(root){
 const p=loopParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),shape=root.querySelector('[data-a]'),play=root.querySelector('[data-play]');
 let timer=null;
 function draw(){const s=loopState(p,Number(shape.value),Number(slider.value));slider.setAttribute('aria-valuetext',s.t.toFixed(3)+' s');shape.setAttribute('aria-valuetext',s.a.toFixed(3)+' m × '+s.b.toFixed(3)+' m');root.querySelector('[data-motion]').innerHTML=loopMotion(p,s);root.querySelector('[data-graph]').innerHTML=loopGraph(p,s);root.querySelector('[data-state]').textContent=loopOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 for(const e of [slider,shape])e.addEventListener('input',()=>{stop();draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.tMax)slider.value='0';const initial=Number(slider.value),start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.tMax,Math.round((initial+(performance.now()-start)*p.tMax/5000)*200)/200));draw();if(Number(slider.value)>=p.tMax)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw();return stop;
}
