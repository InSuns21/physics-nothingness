import {packetGraphic,packetOutput} from './physics/string-packets.mjs';
export function attachPacketPlayer(root){
 const p=JSON.parse(root.dataset.animation),slider=root.querySelector('[data-time]'),button=root.querySelector('[data-play]'),graphic=root.querySelector('[data-packet-graphic]'),out=root.querySelector('[data-state]');
 let timer=null;
 const draw=()=>{const t=Number(slider.value);graphic.innerHTML=packetGraphic(p,t);out.textContent=packetOutput(p,t);};
 const stop=()=>{clearInterval(timer);timer=null;button.textContent='再生';button.setAttribute('aria-pressed','false');};
 slider.addEventListener('input',()=>{stop();draw();});
 root.querySelector('[data-reset]').addEventListener('click',()=>{stop();slider.value=String(p.initialTime);draw();});
 button.addEventListener('click',()=>{if(timer!==null){stop();return;}if(Number(slider.value)>=3){slider.value=String(p.initialTime);draw();}button.textContent='停止';button.setAttribute('aria-pressed','true');timer=setInterval(()=>{slider.value=String(Math.min(3,Math.round((Number(slider.value)+.01)*100)/100));draw();if(Number(slider.value)>=3)stop();},40);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
 root.closest('details')?.addEventListener('toggle',e=>{if(!e.target.open)stop();});
 matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',stop);
 if('IntersectionObserver'in window)new IntersectionObserver(es=>{if(!es[0].isIntersecting)stop();}).observe(root);
 return stop;
}
