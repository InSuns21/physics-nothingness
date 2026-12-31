import {capstanParams,capstanState,capstanGraphic,capstanOutput} from './physics/capstan-pair.mjs';
export function attachCapstanPlayer(root){
 const p=capstanParams(JSON.parse(root.dataset.animation)),a=root.querySelector('[data-capstan-a]'),b=root.querySelector('[data-capstan-b]'),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-capstan-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 const draw=()=>{const s=capstanState(p,+a.value,+b.value,+slider.value);graphic.innerHTML=capstanGraphic(p,s);out.textContent=capstanOutput(s);};
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='張力比を増やす';play.setAttribute('aria-pressed','false');}
 function reset(){stop();a.value='90';b.value='90';slider.value='6';draw();}
 slider.addEventListener('input',()=>{stop();draw();});
 for(const sel of [a,b])sel.addEventListener('change',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',reset);
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(+slider.value>=40)slider.value='1';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=Math.min(40,+slider.value+1);draw();if(+slider.value>=40)stop();},160);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',()=>{if(!root.closest('details').open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw();return stop;
}
