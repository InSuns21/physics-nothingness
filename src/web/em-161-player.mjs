import {neonParams,neonGraphic,neonOutput} from './physics/em-161.mjs';
export function attachNeonPlayer(root){
 const p=neonParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-neon-graphic]');
 let timer=null;
 const time=()=>Number(slider.value)>=1000*p.end-1e-10?p.end:Math.max(0,Number(slider.value)/1000);
 function draw(){const t=time();graphic.innerHTML=neonGraphic(p,t);out.textContent=neonOutput(p,t);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
 function set(t){stop();slider.value=String(1000*t);draw();}
 btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(time()>=p.end)set(0);btn.textContent='停止';btn.setAttribute('aria-pressed','true');const rate=p.end/5,start=performance.now()-1000*time()/rate;timer=setInterval(()=>{slider.value=String(1000*Math.min(p.end,rate*(performance.now()-start)/1000));draw();if(time()>=p.end)stop();},40);});
 root.querySelector('[data-reset]').addEventListener('click',()=>set(0));root.querySelector('[data-half]').addEventListener('click',()=>set(p.T1));root.querySelector('[data-end]').addEventListener('click',()=>set(p.end));slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
