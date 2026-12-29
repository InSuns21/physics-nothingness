import {thermalParams,thermalGeometry,thermalOutput} from './physics/thermal-compression.mjs';
export function attachThermalPlayer(root){
  const p=thermalParams(JSON.parse(root.dataset.animation)),q=s=>root.querySelector(s);
  const slider=q('[data-time]'),button=q('[data-play]'),output=q('[data-state]');
  let progress=0,playing=false,prev=null,raf=0;
  const attr=(selector,name,value)=>q(selector).setAttribute(name,String(value));
  function draw(){
    const g=thermalGeometry(p,progress);
    attr('[data-thermal-gas]','width',g.gasWidth);
    attr('[data-thermal-piston]','x',g.pistonX);
    attr('[data-thermal-rod]','d','M'+g.rodStart+' 76H350');
    attr('[data-thermal-leader]','d','M'+(g.pistonX+6)+' 45V30H278');
    attr('[data-thermal-area]','d',g.area);
    attr('[data-thermal-point]','cx',g.x);attr('[data-thermal-point]','cy',g.y);
    slider.value=String(progress);output.textContent=thermalOutput(p,progress);
  }
  function stop(){playing=false;prev=null;cancelAnimationFrame(raf);button.textContent='再生';button.setAttribute('aria-pressed','false');}
  function frame(now){
    if(!playing)return;
    if(prev!==null)progress=Math.min(1,progress+Math.min((now-prev)/1000,0.1)/5);
    prev=now;draw();
    if(progress>=1){stop();return;}
    raf=requestAnimationFrame(frame);
  }
  button.addEventListener('click',()=>{
    if(playing){stop();return;}
    if(progress>=1){progress=0;draw();}
    playing=true;prev=null;button.textContent='停止';button.setAttribute('aria-pressed','true');raf=requestAnimationFrame(frame);
  });
  q('[data-reset]').addEventListener('click',()=>{stop();progress=0;draw();});
  slider.addEventListener('input',()=>{stop();progress=Math.max(0,Math.min(1,Number(slider.value)));draw();});
  const details=root.closest('details');
  if(details)details.addEventListener('toggle',()=>{if(!details.open)stop();});
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)stop();}).observe(root);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches)stop();});
  stop();draw();return stop;
}
