import {rotorParams,rotorGraphic,rotorOutput} from './physics/rotor-pendulum.mjs';
export function attachRotorPlayer(root){
 const p=rotorParams(JSON.parse(root.dataset.animation)),q=s=>root.querySelector(s),time=q('[data-rotor-time]'),play=q('[data-play]'),graphic=q('[data-rotor-graphic]'),out=q('[data-state]');
 let timer=null;
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function draw(){const t=Math.min(p.T,Number(time.value));graphic.innerHTML=rotorGraphic(p,t);out.textContent=rotorOutput(p,t);}
 function move(t){stop();time.value=String(t);draw();}
 time.addEventListener('input',()=>{stop();draw();});
 q('[data-rotor-slack]').addEventListener('click',()=>move(p.tSlack));
 q('[data-rotor-end]').addEventListener('click',()=>move(p.T));
 q('[data-reset]').addEventListener('click',()=>move(0));
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(time.value)>=p.T-1e-9)time.value='0';const start=performance.now()-6000*Number(time.value)/p.T;play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const t=Math.min(p.T,p.T*(performance.now()-start)/6000);time.value=String(t);draw();if(t>=p.T)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',ev=>{if(!ev.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);move(0);return stop;
}
