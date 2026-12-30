import {thm017Params,thm017State,thm017Graphic,thm017Graph,thm017Output} from './physics/thm-017.mjs';
export function attachThm017Player(root){
 const p=thm017Params(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-thm017-graphic]'),graph=root.querySelector('[data-thm017-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const s=thm017State(p,Number(slider.value));graphic.innerHTML=thm017Graphic(p,s);graph.innerHTML=thm017Graph(p,s);out.textContent=thm017Output(s);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 slider.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(+slider.value>=p.maxX)slider.value='0';draw();const start=performance.now(),initial=+slider.value;play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{const x=Math.min(p.maxX,initial+(performance.now()-start)*p.maxX/(1000*p.duration));slider.value=String(x);draw();if(x>=p.maxX)stop();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
