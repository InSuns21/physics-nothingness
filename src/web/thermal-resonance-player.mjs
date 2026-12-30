import {resonanceParams,resonanceState,resonanceGraphic,resonanceOutput} from './physics/thermal-resonance.mjs';
export function attachResonancePlayer(root){
 const p=resonanceParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),e=root.querySelector('[data-resonance-e]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-resonance-graphic]');
 let timer=null;
 function draw(){const s=resonanceState(p,Number(slider.value),Number(e.value));graphic.innerHTML=resonanceGraphic(p,s);out.textContent=resonanceOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(t){stop();slider.value=String(Math.min(p.maxTemp,t));draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.maxTemp)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-1000*p.duration*Number(slider.value)/p.maxTemp;timer=setInterval(()=>{slider.value=String(Math.min(p.maxTemp,p.maxTemp*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=p.maxTemp)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{e.value=String(p.e0);move(p.t0);});
 root.querySelector('[data-resonance-forty]').addEventListener('click',()=>move(40));
 slider.addEventListener('input',()=>{stop();draw();});e.addEventListener('change',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
