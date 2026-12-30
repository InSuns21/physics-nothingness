// Discrete equilibrium states, not elapsed physical time.
export function thm018Params(p){
 if(!['a','P0','v','T','R','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.a<=1||!Number.isInteger(p.cycles)||p.cycles<1||p.cycles>12)throw new RangeError('THM-018 parameters');
 return {...p,r:p.a/(p.a+1),limit:p.a*p.a*p.P0};
}
export function thm018Pressure(p,n){return p.limit+(p.P0-p.limit)*p.r**n;}
export function thm018State(p,step){
 if(!Number.isInteger(step)||step<0||step>2*p.cycles)throw new RangeError('THM-018 step');
 const n=Math.floor(step/2),shared=step%2===1,small=thm018Pressure(p,n),q=(small+p.a*p.P0)/(p.a+1),leftSmall=n%2===0,VL=p.v*(leftSmall?1:p.a),VR=p.v*(leftSmall?p.a:1);
 const pL=shared?q:leftSmall?small:p.P0,pR=shared?q:leftSmall?p.P0:small;
 const N=(pL*VL+pR*VR)/(p.R*p.T);
 return {step,n,shared,VL,VR,pL,pR,N,small,q,stage:step===0?'初期':shared?'連通・平衡':'圧縮終了',inletV:q*p.v/p.P0};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const f=v=>v.toFixed(2);
export function thm018Output(s){return '完了 '+s.n+' 回 / '+s.stage+' / 左 '+f(s.pL/1000)+' kPa / 右 '+f(s.pR/1000)+' kPa / 全物質量 '+s.N.toFixed(4)+' mol';}
export function thm018Graphic(p,s){
 const x=40+320*s.VL/(s.VL+s.VR),w=320;
 return '<svg viewBox="0 0 400 210" role="img" aria-label="左右の気室の体積と圧力、連通弁"><rect x="40" y="64" width="'+(x-40)+'" height="104" fill="#dbeafe"/><rect x="'+x+'" y="64" width="'+(360-x)+'" height="104" fill="#ffedd5"/><g fill="none" stroke="#344658" stroke-width="2.4"><rect x="40" y="64" width="'+w+'" height="104"/><rect x="'+(x-4)+'" y="64" width="8" height="104" fill="#a6b5bf"/><path d="M'+x+' 64V35H200M10 110H40M360 110H390"/><path d="M32 102V118M368 102V118" stroke="#a64b21"/><path d="M'+(x-8)+' 110h16" stroke="'+(s.shared?'#54926e':'#a64b21')+'" stroke-width="5"/>'+(s.shared?'':'<path d="M'+(x-7)+' 103l14 14m0 -14l-14 14" stroke="#a64b21"/>')+'</g><g font-size="12" fill="#263746" text-anchor="middle"><text x="200" y="20">'+s.stage+'</text><text x="'+((40+x)/2)+'" y="90">左室</text><text x="'+((40+x)/2)+'" y="107">'+f(s.VL*1000)+' L</text><text x="'+((40+x)/2)+'" y="145">'+f(s.pL/1000)+' kPa</text><text x="'+((x+360)/2)+'" y="90">右室</text><text x="'+((x+360)/2)+'" y="107">'+f(s.VR*1000)+' L</text><text x="'+((x+360)/2)+'" y="145">'+f(s.pR/1000)+' kPa</text><text x="200" y="190">吸気弁：端では閉／連通弁：'+(s.shared?'開':'閉')+'</text></g></svg>';
}
export function thm018Graph(p,s){
 const X=n=>48+302*n/p.cycles,Y=v=>175-145*(v-p.P0)/(p.limit-p.P0);
 return '<svg viewBox="0 0 380 215" role="img" aria-label="圧縮終了時の圧力の離散グラフ"><path d="M48 25V175H355" stroke="#344658" fill="none"/><path d="M48 30H355" stroke="#a64b21" stroke-dasharray="5 4"/><g fill="#263746" font-size="12"><text x="43" y="34" text-anchor="end">'+f(p.limit/1000)+'</text><text x="43" y="179" text-anchor="end">'+f(p.P0/1000)+'</text><text x="9" y="14">p (kPa)</text><text x="355" y="208" text-anchor="end">圧縮回数 n</text>'+Array.from({length:p.cycles+1},(_,n)=>'<text x="'+X(n)+'" y="192" text-anchor="middle">'+n+'</text>').join('')+'</g>'+Array.from({length:p.cycles+1},(_,n)=>'<circle cx="'+X(n)+'" cy="'+Y(thm018Pressure(p,n))+'" r="'+(n===s.n?6:3)+'" fill="'+(n===s.n?'#a64b21':'#195f99')+'"/>').join('')+'</svg>';
}
export function thm018Animation(a){const p=thm018Params(a.params),s=thm018State(p,0);return '<section class="animation" data-animation-kind="thm-018" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="二室交互圧縮"><h4>連通と圧縮の反復</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-thm018-graphic>'+thm018Graphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">操作段階 <input data-time type="range" min="0" max="'+2*p.cycles+'" step="1" value="0"></label><button data-next type="button">次の段階</button></div><output data-state aria-live="off">'+esc(thm018Output(s))+'</output><figure><div data-thm018-graph>'+thm018Graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';}
