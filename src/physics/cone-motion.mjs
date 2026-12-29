// Cone z=k*r: integrate the exact reduced radial equation with conserved h=r*v_phi.
export function coneParams(p){
  const {r0,k,g,duration}=p;
  if(![r0,k,g,duration].every(x=>Number.isFinite(x)&&x>0)||duration>10)throw new RangeError('cone parameters');
  return {r0,k,g,duration};
}
export const coneSpeed=(p,trial)=>{const scale=Math.sqrt(p.g*p.k*p.r0);if(trial==='slow')return scale/Math.sqrt(3);if(trial==='circle')return scale;if(trial==='fast')return scale*Math.sqrt(8/3);throw new RangeError('trial');};
export function coneTurn(p,v){const beta=v*v/(p.g*p.k*p.r0);return p.r0*(beta+Math.sqrt(beta*beta+8*beta))/4;}
export function coneTrajectory(p,trial,dt=.001){
  p=coneParams(p);if(!(dt>0&&dt<=.01))throw new RangeError('step');
  const v=coneSpeed(p,trial),h=p.r0*v,n=Math.ceil(p.duration/dt),step=p.duration/n;
  const rhs=([r,u,phi])=>[u,(h*h/r**3-p.g*p.k)/(1+p.k*p.k),h/r**2];
  const add=(a,b,s)=>a.map((x,i)=>x+s*b[i]);
  let y=[p.r0,0,0];const points=[];
  for(let i=0;i<=n;i++){
    const [r,u,phi]=y;if(!(r>0)||!y.every(Number.isFinite))throw new RangeError('trajectory');
    points.push({t:i*step,r,u,phi,z:p.k*r,vphi:h/r,energy:(1+p.k*p.k)*u*u/2+h*h/(2*r*r)+p.g*p.k*r,normalPerMass:(p.g+p.k*h*h/r**3)/Math.sqrt(1+p.k*p.k)});
    if(i===n)break;
    const a=rhs(y),b=rhs(add(y,a,step/2)),c=rhs(add(y,b,step/2)),d=rhs(add(y,c,step));
    y=y.map((x,j)=>x+step*(a[j]+2*b[j]+2*c[j]+d[j])/6);
  }return points;
}
export function coneState(points,t){
  if(!Number.isFinite(t)||t<0||t>points.at(-1).t+1e-10)throw new RangeError('time');
  return points[Math.min(points.length-1,Math.round(t/points.at(-1).t*(points.length-1)))];
}
const num=x=>Number(x.toFixed(3));
export function coneGraphic(p,s){
  const maxR=2.2*p.r0,scale=68/maxR,x=102+scale*s.r*Math.cos(s.phi),y=91-scale*s.r*Math.sin(s.phi);
  const sx=300+scale*s.r,sy=162-68*s.r/maxR,edge=scale*maxR;
  return '<svg viewBox="0 0 420 184" role="img" aria-label="上面図と半径高さ断面。青い小球の位置は同期する。"><text x="102" y="16" text-anchor="middle">上面図</text><circle cx="102" cy="91" r="68" fill="#e4edf3" stroke="#293941"/><circle cx="102" cy="91" r="'+num(scale*p.r0)+'" fill="none" stroke="#8595a0" stroke-dasharray="4 4"/><circle cx="102" cy="91" r="2" fill="#293941"/><path d="M102 91L'+num(x)+' '+num(y)+'" stroke="#8595a0" stroke-dasharray="3 3"/><circle data-cone-ball="top" cx="'+num(x)+'" cy="'+num(y)+'" r="5" fill="#195f99"/><text x="300" y="16" text-anchor="middle">半径・高さ断面</text><path d="M'+(300-edge)+' 94L300 162L'+(300+edge)+' 94" stroke="#293941" stroke-width="3" fill="none"/><path d="M300 31V170M300 '+num(sy)+'H'+num(sx)+'" stroke="#8595a0" stroke-dasharray="4 4" fill="none"/><circle data-cone-ball="section" cx="'+num(sx)+'" cy="'+num(sy)+'" r="5" fill="#195f99"/><text x="300" y="183" text-anchor="middle">小球の方位に合わせた断面</text><text x="102" y="178" text-anchor="middle">破線円：初期半径</text></svg>';
}
export function coneOutput(s){return 't = '+s.t.toFixed(2)+' s / r = '+s.r.toFixed(3)+' m / z = '+s.z.toFixed(3)+' m / 接線速度 = '+s.vphi.toFixed(2)+' m/s / エネルギー（質量あたり） = '+s.energy.toFixed(3)+' J/kg';}
export function coneAnimation(a){
  const p=coneParams(a.params),s=coneTrajectory(p,'circle')[0],esc=x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  return '<section class="animation" data-animation-kind="cone-motion" data-animation="'+esc(JSON.stringify(p))+'" aria-label="円錐面上の運動"><h4>半径の往復運動</h4><p>'+esc(a.learningGoal)+'</p><div class="animation-focus"><figure class="animation-motion" data-cone-graphic>'+coneGraphic(p,s)+'</figure><div class="controls"><label>初速度 <select data-cone-trial><option value="circle">円運動：'+coneSpeed(p,'circle').toFixed(2)+' m/s</option><option value="slow">遅い：'+coneSpeed(p,'slow').toFixed(2)+' m/s</option><option value="fast">速い：'+coneSpeed(p,'fast').toFixed(2)+' m/s</option></select></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="'+p.duration+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(coneOutput(s))+'</output></div><p>'+esc(a.caption)+'</p></section>';
}
