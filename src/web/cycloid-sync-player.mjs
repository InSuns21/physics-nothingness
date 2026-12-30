import {syncParams,syncState,syncGraphic,syncGraph,syncOutput} from './physics/cycloid-sync.mjs';
export function attachCycloidPlayer(root){
 const raw=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),mode=root.querySelector('[data-cycloid-mode]'),amplitude=root.querySelector('[data-cycloid-amplitude]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),device=root.querySelector('[data-cycloid-device]'),graph=root.querySelector('[data-cycloid-graph]');
 let p=syncParams(raw),timer=null;
 function draw(){const z=syncState(p,Number(slider.value));device.innerHTML=syncGraphic(p,z);graph.innerHTML=syncGraph(p,z);out.textContent=syncOutput(p,z);slider.setAttribute('aria-valuetext',z.t.toFixed(3)+' 秒');}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 function change(){p=syncParams(raw,mode.value,Number(amplitude.value));reset();}
 slider.addEventListener('input',()=>{stop();draw();});mode.addEventListener('change',change);amplitude.addEventListener('change',change);root.querySelector('[data-reset]').addEventListener('click',reset);
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';const start=performance.now(),initial=Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1,initial+(performance.now()-start)/(1000*p.duration)));draw();if(Number(slider.value)>=1)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);draw();return stop;
}
