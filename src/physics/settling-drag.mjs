// Analytic release from rest under constant buoyancy and quadratic drag.
export function settlingParams(p){
  for(const k of ['g','rho','volume','b','duration','depth','initialDepth'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
  if(!Array.isArray(p.masses)||!p.masses.length||new Set(p.masses).size!==p.masses.length||p.masses.some(m=>!Number.isFinite(m)||m<=p.rho*p.volume))throw new RangeError('masses');
  if(p.initialDepth>=p.depth||p.masses.some(m=>p.initialDepth+settlingState(p,m,p.duration).x>=p.depth))throw new RangeError('tank clearance');
  return {...p,masses:[...p.masses]};
}
export function settlingState(p,m,t){
  if(!p.masses.includes(m)||!Number.isFinite(t)||t<0||t>p.duration)throw new RangeError('mass or time');
  const buoyancy=p.rho*p.volume*p.g,weight=m*p.g,effective=weight-buoyancy,a0=effective/m,terminal=Math.sqrt(effective/p.b),z=a0*t/terminal;
  const v=terminal*Math.tanh(z);
  // log(cosh(z)), evaluated stably including very small z.
  const logCosh=z<1e-3?Math.log1p(2*Math.sinh(z/2)**2):z+Math.log1p(Math.exp(-2*z))-Math.LN2;
  const x=terminal**2/a0*logCosh,drag=p.b*v*v,a=(effective-drag)/m;
  return {t,m,x,v,a,a0,terminal,weight,buoyancy,drag};
}
export function settlingOutput(s){return 'm = '+(s.m*1000).toFixed(1)+' g / t = '+s.t.toFixed(2)+' s / x = '+s.x.toFixed(3)+' m / v = '+s.v.toFixed(3)+' m/s / a = '+s.a.toFixed(3)+' m/s² / 重力 = '+s.weight.toFixed(3)+' N / 浮力 = '+s.buoyancy.toFixed(3)+' N / 抵抗 = '+s.drag.toFixed(3)+' N';}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function settlingGraphic(p,m,t){
  const s=settlingState(p,m,t),vMax=Math.max(...p.masses.map(x=>settlingState(p,x,0).terminal)),gX=u=>60+280*u/p.duration,gY=v=>400-125*v/vMax,waterY=d=>32+190*d/p.depth;
  const cy=waterY(p.initialDepth+s.x),curve=Array.from({length:101},(_,i)=>{const u=p.duration*i/100;return (i?'L':'M')+gX(u).toFixed(3)+' '+gY(settlingState(p,m,u).v).toFixed(3);}).join(' ');
  const forceScale=80/Math.max(...p.masses.map(x=>x*p.g));
  function arrow(x,y,dy,color){if(Math.abs(dy)<0.01)return '<circle cx="'+x+'" cy="'+y+'" r="3" fill="'+color+'"/>';const end=y+dy,back=end-Math.sign(dy)*7;return '<path d="M'+x+' '+y+'V'+end+'M'+(x-5)+' '+back+'L'+x+' '+end+'L'+(x+5)+' '+back+'" fill="none" stroke="'+color+'" stroke-width="2"/>';}
  return '<svg viewBox="0 0 400 450" role="img" aria-label="水槽内の物体の位置、自由物体図、速度対時刻グラフ。時刻に応じて物体とグラフの点が移動する。">'
    +'<rect x="22" y="32" width="135" height="190" fill="#e5f2fa"/><path d="M22 21V222H157V21" fill="none" stroke="#435462" stroke-width="2"/><path d="M22 32H157" stroke="#4286bb" stroke-width="2"/>'
    +'<path d="M90 '+waterY(p.initialDepth)+'V208" stroke="#64748b" stroke-dasharray="4 3"/><rect data-settling-body x="72" y="'+(cy-7)+'" width="36" height="14" rx="4" fill="#e9edf1" stroke="#435462" stroke-width="2"/><text x="89" y="248" text-anchor="middle">位置</text><text x="22" y="20">液面</text>'
    +'<text x="280" y="26" text-anchor="middle">力の比較</text><rect x="262" y="113" width="36" height="14" rx="4" fill="#e9edf1" stroke="#435462"/>'
    +arrow(280,120,s.weight*forceScale,'#9b4d19')+arrow(274,120,-s.buoyancy*forceScale,'#195f99')+arrow(286,120,-s.drag*forceScale,'#216b55')
    +'<g><text x="192" y="86" fill="#195f99">浮力</text><path d="M229 82L270 108" stroke="#195f99" fill="none"/><text x="305" y="73" fill="#216b55">抵抗</text><path d="M307 78L289 106" stroke="#216b55" fill="none"/><text x="301" y="197" fill="#9b4d19">重力</text><path d="M299 185L284 157" stroke="#9b4d19" fill="none"/></g>'
    +'<path d="M60 270V400H352" fill="none" stroke="#435462" stroke-width="1.5"/><path d="M60 '+gY(s.terminal)+'H340" stroke="#64748b" stroke-dasharray="5 4"/><path d="'+curve+'" fill="none" stroke="#195f99" stroke-width="2.5"/><path d="M'+gX(t)+' 270V400" stroke="#9b4d19" stroke-dasharray="3 3"/><circle data-settling-point cx="'+gX(t)+'" cy="'+gY(s.v)+'" r="4.5" fill="#9b4d19" stroke="white"/>'
    +'<text x="9" y="264">v (m/s)</text><text x="50" y="280" text-anchor="end">'+vMax.toFixed(2)+'</text><text x="50" y="405" text-anchor="end">0</text><text x="60" y="422" text-anchor="middle">0</text><text x="200" y="422" text-anchor="middle">'+(p.duration/2).toFixed(1)+'</text><text x="340" y="422" text-anchor="middle">'+p.duration.toFixed(1)+'</text><text x="355" y="443" text-anchor="end">t (s)</text></svg>';
}
export function settlingAnimation(a){
  const p=settlingParams(a.params),m=p.masses[0];
  return '<section class="animation" data-animation-kind="settling-drag" data-animation="'+esc(JSON.stringify(p))+'" aria-label="沈降運動の解説アニメーション"><h4>抵抗力と終端速度</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-settling-graphic>'+settlingGraphic(p,m,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>質量 <select data-mass>'+p.masses.map(m=>'<option value="'+m+'">'+(m*1000).toFixed(1)+' g</option>').join('')+'</select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 (s)<input data-time type="range" min="0" max="'+p.duration+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+settlingOutput(settlingState(p,m,0))+'</output></section>';
}
