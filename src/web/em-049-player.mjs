import {particleParams,particleState,particleOutput,particleMotion,particleGraph} from './physics/em-049.mjs';
export function attachParticlePlayer(root){
 const p=particleParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),trial=root.querySelector('[data-trial]'),play=root.querySelector('[data-play]');
 let timer=null;
 function draw(){const s=particleState(p,Number(trial.value),Number(slider.value));slider.setAttribute('aria-valuetext',s.t.toFixed(2)+' s');root.querySelector('[data-motion]').innerHTML=particleMotion(p,s);root.querySelector('[data-graph]').innerHTML=particleGraph(p,s);root.querySelector('[data-state]').textContent=particleOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 for(const e of [slider,trial])e.addEventListener('input',()=>{stop();draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';const initial=Number(slider.value),start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,Math.round((initial+(performance.now()-start)/6000)*100)/100));draw();if(Number(slider.value)>=1)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw();return stop;
}
