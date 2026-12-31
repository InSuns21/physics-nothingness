import {cubeParams,cubeState,cubeOutput,cubeGraphic} from './physics/cube-pendulum.mjs';
export function attachCubePendulum(root){
 const p=cubeParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),ratio=root.querySelector('[data-ratio]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-cube-graphic]'),out=root.querySelector('[data-state]');
 let timer=null,dir=1;
 const draw=()=>{const s=cubeState(p,+slider.value/100,+ratio.value/100);graphic.innerHTML=cubeGraphic(s);out.textContent=cubeOutput(p,s,+ratio.value/100);};
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='角度を走査';play.setAttribute('aria-pressed','false');}
 function reset(){stop();slider.value='0';ratio.value='100';dir=1;draw();}
 for(const i of [slider,ratio])i.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',reset);
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{if(+slider.value>=100)dir=-1;else if(+slider.value<=-100)dir=1;slider.value=String(Math.max(-100,Math.min(100,+slider.value+dir*2)));draw();},50);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 const details=root.closest('details');details?.addEventListener('toggle',()=>{if(!details.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 draw();return stop;
}
