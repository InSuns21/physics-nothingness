export function cyclotronParams(p){
 if(!['m','q','B','r0','V','R','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!Number.isInteger(p.max)||p.max<3||p.max>30||!Number.isInteger(p.miss)||p.miss<1||p.miss>p.max)throw new RangeError('cyclotron parameters');
 const omega=p.q*p.B/p.m;return {...p,omega,tau:Math.PI/omega,C:2*p.m*p.V/(p.q*p.B*p.B)};
}
export function cyclotronRadius(p,n,miss=false){
 if(!Number.isInteger(n)||n<0||n>p.max)throw new RangeError('arc number');
 const count=n-(miss&&n>=p.miss?1:0);return {count,r:Math.sqrt(p.r0*p.r0+p.C*count)};
}
export function cyclotronState(p,s,miss=false){
 if(!Number.isFinite(s)||s<0||s>p.max)throw new RangeError('arc coordinate');
 const n=Math.floor(s),phase=(s-n)*Math.PI,{count,r}=cyclotronRadius(p,n,miss),d=n%2===0?1:-1;
 let startY=0;for(let j=0;j<n;j++)startY+=2*(j%2===0?1:-1)*cyclotronRadius(p,j,miss).r;
 // Screen y is positive downward.
 return {s,n,count,r,t:s*p.tau,x:d*r*Math.sin(phase),y:startY+d*r*(1-Math.cos(phase)),v:p.omega*r,threshold:r>=p.R};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function cyclotronOutput(s){return '半円番号 = '+s.n+' / 加速回数 = '+s.count+' / r = '+s.r.toFixed(3)+' m / t = '+(s.t*1e6).toFixed(2)+' μs / '+(s.threshold?'半径条件を満たす':'半径条件未達');}
export function cyclotronGraphic(p,s,miss){
 const state=cyclotronState(p,s,miss),points=Array.from({length:p.max*24+1},(_,i)=>cyclotronState(p,i/24,miss)),other=Array.from({length:p.max*24+1},(_,i)=>cyclotronState(p,i/24,!miss));
 const span=Math.max(...[...points,...other].map(v=>Math.max(Math.abs(v.x),Math.abs(v.y))))||1,scale=100/span,X=x=>200+scale*x,Y=y=>146+scale*y;
 const path=a=>a.map((v,i)=>(i?'L':'M')+X(v.x).toFixed(2)+' '+Y(v.y).toFixed(2)).join(' '),active=points.filter(v=>v.s<s).concat(state);
 return '<svg viewBox="0 0 400 285" role="img" aria-label="境界上での加速を繰り返す半円軌道と現在位置。"><g font-size="14" fill="#263746"><rect x="36" y="35" width="328" height="214" rx="5" fill="#f5f8fb" stroke="#a6b3bc"/><path d="M200 38V246" stroke="#435462" stroke-dasharray="4 4"/><text x="43" y="25">⊙ B（手前向き）</text><text x="205" y="48">境界</text><path d="'+path(points)+'" stroke="#a6b3bc" stroke-width="1.6" stroke-dasharray="4 3" fill="none"/><path d="'+path(active)+'" stroke="#195f99" stroke-width="2.5" fill="none"/><circle cx="200" cy="146" r="3" fill="#435462"/><text x="207" y="143">O</text><circle data-cyclotron-point cx="'+X(state.x)+'" cy="'+Y(state.y)+'" r="5" fill="#a05a1b" stroke="white"/><text x="200" y="271" text-anchor="middle">'+(miss?'第2回だけ加速なし':'すべての通過で加速')+'</text></g></svg>';
}
export function cyclotronAnimation(a){
 const p=cyclotronParams(a.params);
 return '<section class="animation" data-animation-kind="cyclotron-count" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="半円軌道と加速回数"><h4>半円軌道と加速回数</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-cyclotron-graphic>'+cyclotronGraphic(p,0,false)+'</div></figure><div class="controls"><label>条件 <select data-cyclotron-mode><option value="normal">通常</option><option value="miss">第2回だけ加速なし</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">初期値</button><label class="slider-label">経過半周数 <input data-time type="range" min="0" max="'+p.max+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(cyclotronOutput(cyclotronState(p,0)))+'</output><p>'+esc(a.caption)+'</p></section>';
}
