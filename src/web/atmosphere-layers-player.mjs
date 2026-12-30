import {layerParams,layerRows,layerGraphic,layerOutput} from './physics/atmosphere-layers.mjs';
export function attachLayerPlayer(root){
 const p=layerParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),choice=root.querySelector('[data-layer-choice]'),play=root.querySelector('[data-play]'),out=root.querySelector('[data-state]'),graphic=root.querySelector('[data-layer-graphic]');
 let timer=null;
 function draw(){const i=Number(slider.value),cold=choice.value==='cold';graphic.innerHTML=layerGraphic(p,cold,i);out.textContent=layerOutput(layerRows(p,cold)[i]);}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=4)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(4,Number(slider.value)+1));draw();if(Number(slider.value)>=4)stop();},1000);});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 slider.addEventListener('input',()=>{stop();draw();});choice.addEventListener('change',()=>{stop();draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
