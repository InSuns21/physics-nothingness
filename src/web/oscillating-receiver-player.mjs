import {receiverParams,receiverState,receiverGraphic,receiverGraph,receiverOutput} from './physics/oscillating-receiver.mjs';
export function attachReceiverPlayer(root){
 const p=receiverParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),button=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-receiver-graphic]'),graph=root.querySelector('[data-receiver-graph]');
 let timer=null;
 function draw(){const t=Number(slider.value);graphic.innerHTML=receiverGraphic(p,t);graph.innerHTML=receiverGraph(p,t);out.textContent=receiverOutput(receiverState(p,t));}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.T)slider.value='0';draw();const start=performance.now(),initial=Number(slider.value);button.textContent='停止';button.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.T,initial+p.T*(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=p.T)stop();},50);});
 slider.addEventListener('input',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',reset);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
