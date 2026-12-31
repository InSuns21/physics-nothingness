// Dimensionless distance s/r and time tau=t*vc/r. Initial point (1,0).
export const escapeX=Math.SQRT2-1;
export const touchX=rho=>1-Math.sqrt(2*rho/(1+rho));
export const nearRatio=x=>(1-x)**2/(2-(1-x)**2);
export function splitParams(p){
 if(!(p.rho>0&&p.rho<1&&Number.isFinite(p.duration)&&p.duration>0&&Array.isArray(p.trials)&&p.trials.length&&p.trials.every(x=>Number.isFinite(x)&&x>0&&x<1)))throw new RangeError('split params');
 return p;
}
export function splitElements(x,rho){
 const qa=(1+x)**2,qb=(1-x)**2;
 return {qa,qb,ea:(qa-2)/2,eb:(qb-2)/2,escape:x>=escapeX-1e-12,touch:x>=touchX(rho)-1e-12,near:nearRatio(x)};
}
export function splitPosition(q,theta){
 const s=q/(1+(q-1)*Math.cos(theta));
 return {s,X:s*Math.cos(theta),Y:s*Math.sin(theta),v:Math.sqrt(Math.max(0,q+2*(1/s-1)))};
}
const rate=(q,a)=>Math.sqrt(q)/splitPosition(q,a).s**2;
function advance(q,a,dt){
 const k1=rate(q,a),k2=rate(q,a+k1*dt/2),k3=rate(q,a+k2*dt/2),k4=rate(q,a+k3*dt);
 return a+dt*(k1+2*k2+2*k3+k4)/6;
}
// Exact contact angle from the conic; locate contact time within the RK4 step.
export function splitTrajectory(q,rho,touch=false,end=8,steps=1600){
 const dt=end/steps,limit=touch?Math.acos(Math.max(-1,Math.min(1,(q/rho-1)/(q-1)))):Infinity;
 let theta=0,contactTime=null;const states=[{...splitPosition(q,theta),theta,t:0,contact:false}];
 for(let i=1;i<=steps;i++){
  if(contactTime!==null){states.push(states.at(-1));continue;}
  const next=advance(q,theta,dt);
  if(next>=limit){
   let lo=0,hi=dt;for(let j=0;j<40;j++){const mid=(lo+hi)/2;if(advance(q,theta,mid)<limit)lo=mid;else hi=mid;}
   contactTime=(i-1)*dt+(lo+hi)/2;theta=limit;
   states.push({...splitPosition(q,theta),theta,t:contactTime,contact:true});
  }else{theta=next;states.push({...splitPosition(q,theta),theta,t:i*dt,contact:false});}
 }
 return states;
}
export function splitTrial(p,x){
 const e=splitElements(x,p.rho);
 return {...e,x,A:splitTrajectory(e.qa,p.rho),B:splitTrajectory(e.qb,p.rho,e.touch)};
}
export function splitOutput(trial,i){
 const a=trial.A[i],b=trial.B[i];
 return '時刻 τ = '+a.t.toFixed(2)+' / A: s/r = '+a.s.toFixed(3)+'・'+(Math.abs(trial.ea)<1e-12?'放物線':trial.escape?'双曲線':'楕円')+' / B: s/r = '+b.s.toFixed(3)+'・'+(b.contact?'地表接触（追跡終了）':trial.touch?'地表へ向かう':'楕円');
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function splitGraphic(p,trial,i){
 const panel=(states,center,scale,color,label,kind)=>{
  const ox=center,oy=112,xx=s=>ox+s.X*scale,yy=s=>oy-s.Y*scale;
  const path=states.filter((_,j)=>j%8===0||j===states.length-1).map((s,j)=>(j?'L':'M')+xx(s).toFixed(2)+' '+yy(s).toFixed(2)).join(' ');
  const s=states[i];
  return '<text x="'+ox+'" y="18" text-anchor="middle">'+label+'</text><circle cx="'+ox+'" cy="'+oy+'" r="'+scale+'" stroke="#64748b" stroke-dasharray="4 3" fill="none"/><path d="'+path+'" stroke="'+color+'" stroke-width="2" fill="none"/><circle cx="'+ox+'" cy="'+oy+'" r="'+p.rho*scale+'" fill="#dce8d9" stroke="#45684a"/><circle cx="'+ox+'" cy="'+oy+'" r="1.5" fill="#263746"/><circle cx="'+(ox+scale)+'" cy="'+oy+'" r="2" fill="#64748b"/><circle data-split-point="'+kind+'" cx="'+xx(s)+'" cy="'+yy(s)+'" r="4" stroke="white" fill="'+color+'"/><text x="'+ox+'" y="217" text-anchor="middle">初期円：破線</text>';
 };
 const extent=Math.max(1,...trial.A.map(s=>Math.max(Math.abs(s.X),Math.abs(s.Y))));
 const aScale=85/extent;
 return '<svg viewBox="0 0 440 236" role="img" aria-label="同じ時刻の衛星AとBの軌道。Bは地表で停止する。左右別縮尺。"><g font-size="13" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round">'+panel(trial.A,110,aScale,'#195f99','衛星 A','A')+panel(trial.B,330,85,'#a4521c','衛星 B','B')+'<path d="M220 26V207" stroke="#cbd5e1"/><text x="220" y="232" text-anchor="middle">左右別縮尺</text></g></svg>';
}
export function splitAnimation(a){
 const p=splitParams(a.params),trial=splitTrial(p,p.trials[0]);
 const labels=['弱い分離','Bの接触限界','Aの脱出限界','問(5)'];
 const options=p.trials.map((x,i)=>'<option value="'+i+'">'+esc(labels[i]??x.toFixed(4))+'</option>').join('');
 return '<section class="animation" data-animation-kind="satellite-split" data-animation="'+esc(JSON.stringify(p))+'" aria-label="二衛星の分離"><h4>二衛星の軌道</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-split-graphic>'+splitGraphic(p,trial,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>分離強度 <select data-split-trial>'+options+'</select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 τ <input data-time type="range" min="0" max="8" step="0.005" value="0"></label></div><output data-state aria-live="off">'+esc(splitOutput(trial,0))+'</output></section>';
}
