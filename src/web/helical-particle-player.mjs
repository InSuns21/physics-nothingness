import {helixParams,helixState,helixGraphic,helixOutput} from './physics/helical-particle.mjs';
export function attachHelixPlayer(root){
 const p=helixParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),field=root.querySelector('[data-helix-field]'),sign=root.querySelector('[data-helix-sign]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-helix-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const h=helixState(p,+field.value,+slider.value,+sign.value);graphic.innerHTML=helixGraphic(h);out.textContent=helixOutput(h);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';draw();}
 slider.addEventListener('input',()=>{stop();draw();});field.addEventListener('change',()=>{stop();draw();});sign.addEventListener('change',()=>{stop();draw();});root.querySelector('[data-reset]').addEventListener('click',reset);
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(+slider.value>=1)reset();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=Math.min(1,+slider.value+.01).toFixed(2);draw();if(+slider.value>=1)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',()=>{if(!root.closest('details').open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw();return stop;
}
