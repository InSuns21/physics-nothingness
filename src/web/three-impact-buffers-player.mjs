import {bufferParams,bufferState,bufferDevice,bufferGraph,bufferOutput} from './physics/three-impact-buffers.mjs';
export function attachBufferPlayer(root){
 const p=bufferParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),device=root.querySelector('[data-buffer-device]'),graph=root.querySelector('[data-buffer-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const s=bufferState(p,Number(slider.value));device.innerHTML=bufferDevice(p,s);graph.innerHTML=bufferGraph(p,s);out.textContent=bufferOutput(p,s);slider.setAttribute('aria-valuetext',s.t.toFixed(3)+' 秒');}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=5)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');const start=performance.now()-1600*Number(slider.value);timer=setInterval(()=>{slider.value=String(Math.min(5,(performance.now()-start)/1600));draw();if(Number(slider.value)>=5)stop();},50);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 slider.addEventListener('input',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw();return stop;
}
