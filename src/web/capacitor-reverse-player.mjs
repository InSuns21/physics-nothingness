import {reverseParams,reverseState,reverseGraphic,reverseGraph,reverseOutput} from './physics/capacitor-reverse.mjs';
export function attachReversePlayer(root){
 const raw=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),ratio=root.querySelector('[data-reverse-ratio]'),stage=root.querySelector('[data-reverse-stage]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),device=root.querySelector('[data-reverse-device]'),graph=root.querySelector('[data-reverse-graph]');
 let p=reverseParams(raw),timer=null;
 function draw(){const z=reverseState(p,Number(slider.value));device.innerHTML=reverseGraphic(p,z);graph.innerHTML=reverseGraph(p,z);out.textContent=reverseOutput(p,z);slider.setAttribute('aria-valuetext',z.t.toFixed(3)+' 秒');}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 function change(){p=reverseParams(raw,Number(ratio.value),Number(stage.value));reset();}
 slider.addEventListener('input',()=>{stop();draw();});ratio.addEventListener('change',change);stage.addEventListener('change',change);root.querySelector('[data-reset]').addEventListener('click',reset);
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';const start=performance.now(),initial=Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,initial+(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=1)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);draw();return stop;
}
