import {thm023Params,thm023State,thm023Graphic,thm023Graph,thm023Output} from './physics/thm-023.mjs';
export function attachThm023Player(root){
 const p=thm023Params(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]');
 let timer=null;
 function draw(){const s=thm023State(p,+slider.value);root.querySelector('[data-graphic]').innerHTML=thm023Graphic(p,s);root.querySelector('[data-graph]').innerHTML=thm023Graph(p,s);root.querySelector('[data-state]').textContent=thm023Output(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 slider.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(+slider.value>=1)slider.value='0';draw();const initial=+slider.value,start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const t=Math.min(1,initial+(performance.now()-start)/(1000*p.duration));slider.value=String(t);draw();if(t>=1)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
