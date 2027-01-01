import {stellarParams,stellarState,stellarOrbit,stellarGraph,stellarOutput} from './physics/stellar-radial.mjs';
export function attachStellarRadialPlayer(root){
 const p=stellarParams(JSON.parse(root.dataset.animation)),q=s=>root.querySelector(s),slider=q('[data-time]'),inc=q('[data-inclination]'),play=q('[data-play]'),out=q('[data-state]');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');let timer=null;
 function draw(){const phase=Number(slider.value),i=Number(inc.value);q('[data-stellar-orbit]').innerHTML=stellarOrbit(p,phase,i);q('[data-stellar-graph]').innerHTML=stellarGraph(p,phase,i);out.textContent=stellarOutput(stellarState(p,phase,i));}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(reduced.matches)return;if(Number(slider.value)>=1)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,Math.round((Number(slider.value)+.01)*100)/100));draw();if(Number(slider.value)>=1)stop();},60);});
 q('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';inc.value='90';draw();});
 for(const s of [slider,inc])s.addEventListener('input',()=>{stop();draw();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 function motionChanged(){if(reduced.matches)stop();play.disabled=reduced.matches;}
 reduced.addEventListener('change',motionChanged);motionChanged();
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 stop();draw();return stop;
}
