import {weighParams,weighState,weighGraphic,weighOutput} from './physics/weigh-immersion.mjs';
export function attachWeighPlayer(root){
 const p=weighParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-weigh-graphic]'),out=root.querySelector('[data-state]');let timer=null;
 function draw(){const s=weighState(p,Number(slider.value));slider.setAttribute('aria-valuetext',s.mode+' '+(s.x*100).toFixed(2)+' cm');graphic.innerHTML=weighGraphic(p,s);out.textContent=weighOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function set(v){stop();slider.value=String(v);draw();}
 slider.addEventListener('input',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',()=>set(0));root.querySelector('[data-weigh-float]').addEventListener('click',()=>set(1));
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=2)slider.value='0';const start=performance.now(),initial=Number(slider.value);play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(2,Math.round(100*(initial+2*(performance.now()-start)/(1000*p.duration)))/100));draw();if(Number(slider.value)>=2)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);return stop;
}
