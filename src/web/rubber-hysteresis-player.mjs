import {rubberParams,rubberState,rubberDevice,rubberGraph,rubberOutput} from './physics/rubber-hysteresis.mjs';
export function attachRubberPlayer(root){
 const p=rubberParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),device=root.querySelector('[data-rubber-device]'),graph=root.querySelector('[data-rubber-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const s=rubberState(p,Number(slider.value));device.innerHTML=rubberDevice(s);graph.innerHTML=rubberGraph(s);out.textContent=rubberOutput(s);slider.setAttribute('aria-valuetext',s.phase+' '+(s.q*50).toFixed(0)+'%');}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function move(q){stop();slider.value=String(q);draw();}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=2)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-1000*p.duration*Number(slider.value)/2;timer=setInterval(()=>{slider.value=String(Math.min(2,2*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=2)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>move(0));
 root.querySelector('[data-rubber-turn]').addEventListener('click',()=>move(1));
 root.querySelector('[data-rubber-end]').addEventListener('click',()=>move(2));
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw();return stop;
}
