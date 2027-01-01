const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function stellarParams(p){
 const {T,K,U,lambda0,c}=p;
 if(![T,K,U,lambda0,c].every(Number.isFinite)||T<=0||K<=0||lambda0<=0||c<=0||(Math.abs(U)+K)/c>=0.01)throw new RangeError('stellar radial params');
 return {T,K,U,lambda0,c};
}
export function stellarState(p,phase,inclination){
 if(!Number.isFinite(phase)||phase<0||phase>1||!Number.isFinite(inclination)||inclination<0||inclination>90)throw new RangeError('stellar phase/inclination');
 const theta=2*Math.PI*phase,s=Math.sin(theta),q=Math.cos(theta),project=Math.sin(inclination*Math.PI/180);
 const delta=p.K*s*project,v=p.U+delta;
 return {phase,inclination,theta,s,q,delta,v,lambda:p.lambda0*(1+v/p.c),amplitude:p.K*project,t:p.T*phase};
}
const n=x=>x.toFixed(3);
function arrow(x,y,dx,dy){
 const h=Math.hypot(dx,dy);if(h<1e-8)return '';
 const ex=x+dx,ey=y+dy,u=dx/h,v=dy/h;
 return '<path d="M'+n(x)+' '+n(y)+'L'+n(ex)+' '+n(ey)+'M'+n(ex-6*u-3*v)+' '+n(ey-6*v+3*u)+'L'+n(ex)+' '+n(ey)+'L'+n(ex-6*u+3*v)+' '+n(ey-6*v-3*u)+'" stroke="#925510" fill="none" stroke-width="2"/>';
}
export function stellarOrbit(p,phase,i){
 const s=stellarState(p,phase,i),cx=245,cy=92,x=cx-22*s.q,y=cy+22*s.s,px=cx+70*s.q,py=cy-70*s.s;
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 190" role="img" aria-label="軌道面上の恒星と伴星、共通重心、視線の軌道面内方向"><g stroke="#718396" stroke-width="1.3" fill="none"><circle cx="245" cy="92" r="22" stroke-dasharray="3 3"/><circle cx="245" cy="92" r="70" stroke-dasharray="3 3"/><path d="M93 92H325" stroke-dasharray="4 4"/><path d="M'+n(x)+' '+n(y)+'L'+n(px)+' '+n(py)+'"/></g><rect x="12" y="75" width="75" height="34" rx="3" fill="#e5eff6" stroke="#354758"/><circle cx="245" cy="92" r="2.5" fill="#354758"/><circle data-stellar-star cx="'+n(x)+'" cy="'+n(y)+'" r="9" fill="#e7ae55" stroke="#925510"/><circle data-stellar-companion cx="'+n(px)+'" cy="'+n(py)+'" r="5" fill="#246a9c"/>'+arrow(x,y,36*s.s,36*s.q)+'<g fill="#263746" font-size="12" text-anchor="middle"><text x="50" y="96">観測者側</text><text x="130" y="82">投影方向 →</text><text x="245" y="82">C</text><text x="86" y="166" fill="#925510">橙：恒星・接線速度</text><text x="280" y="166" fill="#246a9c">青：伴星</text><text x="190" y="184">軌道面内の模式図（半径比を誇張）</text></g></svg>';
}
export function stellarGraph(p,phase,i){
 const s=stellarState(p,phase,i),x=46+306*phase,y=72-45*s.delta/p.K;
 const points=Array.from({length:101},(_,j)=>{const q=stellarState(p,j/100,i);return n(46+306*j/100)+','+n(72-45*q.delta/p.K)}).join(' ');
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 151" role="img" aria-label="平均速度からの差の正弦曲線と現在の位相"><g stroke="#718396" fill="none"><path d="M46 18V124M46 72H359" stroke="#354758"/><path d="M46 27H352M46 117H352" stroke-dasharray="4 4"/></g><polyline data-stellar-curve points="'+points+'" fill="none" stroke="#246a9c" stroke-width="2"/><circle data-stellar-point cx="'+n(x)+'" cy="'+n(y)+'" r="4" fill="#925510"/><g font-size="12" fill="#263746" text-anchor="middle"><text x="22" y="31">'+p.K+'</text><text x="22" y="76">0</text><text x="22" y="121">−'+p.K+'</text><text x="46" y="138">0</text><text x="199" y="138">0.5</text><text x="352" y="138">1</text><text x="294" y="149"><tspan class="svg-math-label">t/T</tspan></text><text x="93" y="13"><tspan class="svg-math-label">v</tspan> − <tspan class="svg-math-label">U</tspan> (m/s)</text></g></svg>';
}
export function stellarOutput(s){
 const delta=Math.abs(s.delta)<0.005?0:s.delta;
 return '時刻 '+(s.t/1e5).toFixed(2)+'×10⁵ s / 傾斜角 '+s.inclination+'° / 速度差 '+delta.toFixed(1)+' m/s / 振幅 '+s.amplitude.toFixed(1)+' m/s / 波長 '+s.lambda.toFixed(6)+' nm';
}
export function stellarAnimation(a){
 const p=stellarParams(a.params),s=stellarState(p,0,90);
 return '<section class="animation" data-animation-kind="stellar-radial" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="恒星の視線速度"><h4>軌道と観測波長</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-stellar-orbit>'+stellarOrbit(p,0,90)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">位相（周期の割合） <input data-time type="range" min="0" max="1" step="0.01" value="0"></label><label class="slider-label">傾斜角（度） <input data-inclination type="range" min="0" max="90" step="1" value="90"></label></div><figure><div data-stellar-graph>'+stellarGraph(p,0,90)+'</div></figure><output data-state aria-live="off">'+esc(stellarOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
