import {quadParams,quadState,quadGraphic,quadOutput} from './physics/em-369.mjs';
export function attachQuadPlayer(root){
 const p=quadParams(JSON.parse(root.dataset.animation)),setting=root.querySelector('[data-setting]'),height=root.querySelector('[data-height]'),slider=root.querySelector('[data-time]'),btn=root.querySelector('[data-play]'),graphic=root.querySelector('[data-quad-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const s=quadState(p,+setting.value,+height.value,+slider.value);graphic.innerHTML=quadGraphic(p,s);out.textContent=quadOutput(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;btn.textContent='再生';btn.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 for(const input of [setting,height,slider])input.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',reset);
 btn.addEventListener('click',()=>{if(timer!==null){stop();return;}if(+slider.value>=1)slider.value='0';btn.textContent='停止';btn.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=Math.min(1,+slider.value+.01).toFixed(2);draw();if(+slider.value>=1)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);draw();return stop;
}
