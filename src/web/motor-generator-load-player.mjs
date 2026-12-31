import {motorParams,motorState,motorDevice,motorGraph,motorOutput} from './physics/motor-generator-load.mjs';
export function attachMotorPlayer(root){
 const p=motorParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),device=root.querySelector('[data-motor-device]'),graph=root.querySelector('[data-motor-graph]');
 let timer=null;
 const draw=()=>{const s=motorState(p,Number(slider.value));device.innerHTML=motorDevice(p,s);graph.innerHTML=motorGraph(p,s);out.textContent=motorOutput(s);};
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(x){stop();slider.value=String(x);draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=4)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-1000*p.duration*Number(slider.value)/4;timer=setInterval(()=>{slider.value=String(Math.min(4,4*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=4)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(1));
 root.querySelector('[data-motor-short]').addEventListener('click',()=>move(0));
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
