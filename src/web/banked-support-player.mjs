import {bankedParams,bankedGraphic,bankedGraph,bankedOutput} from './physics/banked-support.mjs';
export function attachBankedPlayer(root){
 const p=bankedParams(JSON.parse(root.dataset.animation)),q=s=>root.querySelector(s),slider=q('[data-time]'),mode=q('[data-mode]'),slope=q('[data-slope]'),btn=q('[data-play]');
 let timer=null;
 function draw(){const m=mode.value,v=Number(slider.value),t=Number(slope.value);q('[data-banked-graphic]').innerHTML=bankedGraphic(p,m,v,t);q('[data-banked-graph]').innerHTML=bankedGraph(p,m,v,t);q('[data-state]').textContent=bankedOutput(p,m,v,t);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value=slider.min;draw();}
 function configure(){stop();const wheel=mode.value==='wheel';slider.min=wheel?p.minRadius:0;slider.max=wheel?p.maxRadius:p.maxSpeed;slider.step=wheel?1:.1;slope.disabled=wheel;q('[data-slider-label]').textContent=wheel?'軌道半径 (m)':'速さ (m/s)';reset();}
 btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(+slider.value>=+slider.max)slider.value=slider.min;const start=+slider.value,lo=+slider.min,hi=+slider.max,step=+slider.step,t0=performance.now();btn.textContent='停止';btn.setAttribute('aria-pressed','true');draw();timer=setInterval(()=>{const v=Math.min(hi,start+(hi-lo)*(performance.now()-t0)/(p.duration*1000));slider.value=String(Math.min(hi,lo+Math.round((v-lo)/step)*step));draw();if(v>=hi)stop();},80);});
 q('[data-reset]').addEventListener('click',reset);slider.addEventListener('input',()=>{stop();draw();});mode.addEventListener('change',configure);slope.addEventListener('change',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
