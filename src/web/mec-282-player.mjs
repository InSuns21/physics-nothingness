import {rotorParams,rotorState,rotorTrajectory,rotorAt,rotorMotion,rotorGraph,rotorOutput} from './physics/mec-282.mjs';
export function attachRotorPlayer(root){
 const base=rotorParams(JSON.parse(root.dataset.animation)),radius=root.querySelector('[data-radius]'),k=root.querySelector('[data-k]'),slider=root.querySelector('[data-time]'),play=root.querySelector('[data-play]');
 let p=base,tr=rotorTrajectory(p),timer=null;
 function stop(){if(timer!==null)clearInterval(timer);timer=null;play.textContent='再生';play.setAttribute('aria-pressed','false');}
 function draw(){const time=tr.duration*Number(slider.value)/1000,s=rotorAt(p,tr,time);slider.setAttribute('aria-valuetext',time.toFixed(3)+' s');root.querySelector('[data-motion]').innerHTML=rotorMotion(p,s);root.querySelector('[data-graph]').innerHTML=rotorGraph(p,s);root.querySelector('[data-state]').textContent=rotorOutput(p,s);}
 function reset(){stop();p=rotorParams({...base,r:Number(radius.value),k:Number(k.value)});tr=rotorTrajectory(p);slider.value='0';root.querySelector('[data-radius-value]').textContent=p.r.toFixed(2);root.querySelector('[data-k-value]').textContent=p.k.toFixed(1);const over=rotorState(p,0).F>p.limit+1e-9;root.querySelector('[data-condition]').textContent=over?'許容張力を超える。グラフは糸が切れないと仮定した計算値。':'許容張力の範囲内で一周できる。';play.disabled=over;slider.disabled=over;draw();}
 radius.addEventListener('input',reset);k.addEventListener('input',reset);root.querySelector('[data-reset]').addEventListener('click',reset);slider.addEventListener('input',()=>{stop();draw();});
 play.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=1000)slider.value='0';const initial=Number(slider.value),start=performance.now();play.textContent='停止';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(1000,Math.round(initial+(performance.now()-start)/tr.duration)));draw();if(Number(slider.value)>=1000)stop();},25);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});root.closest('details')?.addEventListener('toggle',ev=>{if(!ev.target.open)stop();});matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 reset();return stop;
}
