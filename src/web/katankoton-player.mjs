import {katankotonParams,katankotonState,katankotonOutput,katankotonGraphic,katankotonGraph} from '../physics/katankoton.mjs';
export function attachKatankotonPlayer(root){
 const p=katankotonParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),pad=root.querySelector('[data-katankoton-pad]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-katankoton-graphic]'),graph=root.querySelector('[data-katankoton-graph]');
 let timer=null;
 function draw(){const s=katankotonState(p,pad.value,Number(slider.value));graphic.innerHTML=katankotonGraphic(s);graph.innerHTML=katankotonGraph(s);out.textContent=katankotonOutput(s);slider.setAttribute('aria-valuetext',out.textContent);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=4)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(4,Number(slider.value)+1));draw();if(Number(slider.value)===4)stop();},1000);});
 slider.addEventListener('input',()=>{stop();draw();});pad.addEventListener('change',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
