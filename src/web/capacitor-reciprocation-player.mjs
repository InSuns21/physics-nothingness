import {reciprocationParams,reciprocationState,reciprocationMotion,reciprocationGraph,reciprocationOutput} from './physics/capacitor-reciprocation.mjs';
export function attachReciprocationPlayer(root){
 const p=reciprocationParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]');
 let timer=null;
 const draw=()=>{const s=reciprocationState(p,Number(slider.value));root.querySelector('[data-motion]').innerHTML=reciprocationMotion(p,s);root.querySelector('[data-graph]').innerHTML=reciprocationGraph(p,s);out.textContent=reciprocationOutput(s);slider.setAttribute('aria-valuetext',(s.f*p.T).toFixed(3)+' 秒');};
 const stop=()=>{if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');};
 slider.addEventListener('input',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1)slider.value='0';const initial=Number(slider.value),start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const f=Math.min(1,initial+(performance.now()-start)/(1000*p.duration));slider.value=String(f);draw();if(f>=1)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);draw();return stop;
}
