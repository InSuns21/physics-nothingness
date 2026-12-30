// Two uncoupled projected harmonic markers. u=t/T; phi is a phase advance.
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function coincidenceParams(p){
 if(!['A','T','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0))throw new RangeError('coincidence params');
 return {...p,omega:2*Math.PI/p.T};
}
export function coincidenceState(p,u,phi=0){
 if(!Number.isFinite(u)||u<0||u>1||![0,Math.PI/2].includes(phi))throw new RangeError('coincidence state');
 const q=2*Math.PI*u,r=2*q+phi;
 const x1=p.A*Math.cos(q),x2=p.A*Math.cos(r),v1=-p.A*p.omega*Math.sin(q),v2=-2*p.A*p.omega*Math.sin(r);
 return {u,t:u*p.T,x1,x2,v1,v2,dx:x2-x1,dv:v2-v1};
}
export function coincidenceTimes(phi=0){
 if(![0,Math.PI/2].includes(phi))throw new RangeError('phase');
 const f=phi/(2*Math.PI),roots=[];
 for(let n=-1;n<=4;n++)for(const u of [n-f,(n-f)/3])if(u>=0&&u<1&&!roots.some(v=>Math.abs(u-v)<1e-12))roots.push(u);
 return roots.sort((a,b)=>a-b);
}
const fmt=n=>Math.abs(n)<0.0005?'0.000':n.toFixed(3);
export function coincidenceOutput(p,u,phi){
 const s=coincidenceState(p,u,phi);
 return '時刻 '+fmt(s.t)+' s / 印1 '+fmt(s.x1)+' m / 印2 '+fmt(s.x2)+' m / 相対速度 '+fmt(s.dv)+' m/s';
}
export function coincidenceGraphic(p,u,phi){
 const s=coincidenceState(p,u,phi),X=x=>220+130*x/p.A;
 const a=X(s.x1),b=X(s.x2);
 return '<svg viewBox="0 0 420 153" role="img" aria-label="別々の直線上の二つの光の印と共通の横座標。"><g stroke="#52616b" stroke-width="1.5" fill="none"><path d="M62 42H383M62 95H383M62 130H383l-7-4m7 4-7 4"/><path d="M220 20V130" stroke-dasharray="3 4"/><path d="M90 125V135M220 125V135M350 125V135"/></g><path d="M'+a+' 42V130M'+b+' 95V130" stroke="#718096" stroke-dasharray="2 3" fill="none"/><circle data-coincidence-marker="1" cx="'+a+'" cy="42" r="7" fill="#216b99"/><rect data-coincidence-marker="2" x="'+(b-6)+'" y="89" width="12" height="12" fill="#a4521c"/><g font-size="14" text-anchor="middle" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round"><text x="28" y="46">印1</text><text x="28" y="99">印2</text><text x="90" y="148">−A</text><text x="220" y="148">0</text><text x="350" y="148">A</text><text x="400" y="134">x</text></g></svg>';
}
export function coincidenceGraph(p,u,phi){
 const X=z=>45+350*z,Y=x=>115-78*x/p.A,s=coincidenceState(p,u,phi);
 const path=key=>Array.from({length:361},(_,i)=>{const z=i/360;return (i?'L':'M')+X(z).toFixed(2)+' '+Y(coincidenceState(p,z,phi)[key]).toFixed(2);}).join('');
 const ticks=[0,.25,.5,.75,1].map((v,i)=>'<path d="M'+X(v)+' 111V119" stroke="#52616b"/><text x="'+X(v)+'" y="215" text-anchor="middle">'+['0','1/4','1/2','3/4','1'][i]+'</text>').join('');
 const roots=[...coincidenceTimes(phi),...(phi===0?[1]:[])].map(z=>'<circle cx="'+X(z)+'" cy="'+Y(coincidenceState(p,z,phi).x1)+'" r="4" fill="white" stroke="#263746" stroke-width="1.5"/>').join('');
 return '<svg viewBox="0 0 440 245" role="img" aria-label="規格化した二つの変位の時刻グラフ。白丸は横位置が一致する点。"><g stroke="#52616b" fill="none"><path d="M45 26V193M45 115H395M45 193H395"/><path d="M45 37H395M45 193H395" stroke-dasharray="3 4"/></g><g font-size="13" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="12" y="20">x/A</text><text x="34" y="42" text-anchor="end">1</text><text x="34" y="119" text-anchor="end">0</text><text x="34" y="197" text-anchor="end">−1</text>'+ticks+'<text x="395" y="237" text-anchor="end">t/T</text><text x="128" y="20" fill="#216b99">印1（実線）</text><text x="260" y="20" fill="#a4521c">印2（破線）</text></g><path d="'+path('x1')+'" stroke="#216b99" stroke-width="2" fill="none"/><path d="'+path('x2')+'" stroke="#a4521c" stroke-width="2" stroke-dasharray="6 3" fill="none"/>'+roots+'<path d="M'+X(u)+' 27V193" stroke="#718096" stroke-dasharray="2 3"/><circle cx="'+X(u)+'" cy="'+Y(s.x1)+'" r="4" fill="#216b99"/><rect x="'+(X(u)-3)+'" y="'+(Y(s.x2)-3)+'" width="6" height="6" fill="#a4521c"/></svg>';
}
export function coincidenceAnimation(a){
 const p=coincidenceParams(a.params);
 return '<section class="animation animation-focus" data-animation-kind="shm-coincidence" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="二つの独立した単振動の比較"><h4>二つの印の横位置</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-coincidence-graphic>'+coincidenceGraphic(p,0,0)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label>印2の初期位相 <select data-coincidence-phase><option value="0">0</option><option value="1">π/2</option></select></label><label class="slider-label">時刻 (t/T) <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(coincidenceOutput(p,0,0))+'</output><figure><div data-coincidence-graph>'+coincidenceGraph(p,0,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
