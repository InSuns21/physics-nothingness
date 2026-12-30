import {cellParams,cellState,cellOutput,cellGraphic,cellGraph} from './physics/cell-array.mjs';
export function attachCellPlayer(root){
 const p=cellParams(JSON.parse(root.dataset.animation)),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]'),graphic=root.querySelector('[data-cell-graphic]'),graph=root.querySelector('[data-cell-graph]'),out=root.querySelector('[data-state]');
 let timer=null;
 function draw(){const s=cellState(p,p.counts[Number(slider.value)]);graphic.innerHTML=cellGraphic(s);graph.innerHTML=cellGraph(s);out.textContent=cellOutput(s);slider.setAttribute('aria-valuetext',s.n+' 個直列');}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=p.counts.length-1)slider.value='0';draw();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(p.counts.length-1,Number(slider.value)+1));draw();if(Number(slider.value)===p.counts.length-1)stop();},1000*p.duration/p.counts.length);});
 slider.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value='0';draw();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
