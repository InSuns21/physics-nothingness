import {filmParams,filmState,filmGraphic,filmOutput} from './physics/two-film-spring.mjs';
export function attachTwoFilmPlayer(root){
 const p=filmParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-film-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 const draw=()=>{const s=filmState(p,Number(slider.value)*p.period/1000);graphic.innerHTML=filmGraphic(p,s);out.textContent=filmOutput(p,s);};
 const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');};
 slider.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(+slider.value>=1000)slider.value='0';draw();const initial=+slider.value,start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const step=Math.min(1000,Math.round(initial+(performance.now()-start)/p.duration));slider.value=String(step);draw();if(step>=1000)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
