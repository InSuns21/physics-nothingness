// Ideal Kepler ellipses; SI inputs, time fraction x=t/T.
export function orbitParams(p){
 if(!['mu','r0','R','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.R>=p.r0||!Array.isArray(p.ratios)||!p.ratios.length||!p.ratios.every(q=>Number.isFinite(q)&&q>0&&q<2&&Math.min(1,q/(2-q))*p.r0>p.R))throw new RangeError('params');
 return {...p};
}
export function orbitElements(p,q){
 if(!p.ratios.includes(q))throw new RangeError('q');
 const r1=p.r0*q/(2-q),a=(p.r0+r1)/2,e=Math.abs(r1-p.r0)/(r1+p.r0),b=a*Math.sqrt(1-e*e),T=2*Math.PI*Math.sqrt(a**3/p.mu);
 return {r1,a,e,b,T,energy:-p.mu/(2*a),sign:q>=1?1:-1,start:q>=1?0:Math.PI};
}
export function orbitState(p,q,x){
 if(!Number.isFinite(x)||x<0||x>1)throw new RangeError('time');
 const o=orbitElements(p,q),M=o.start+2*Math.PI*x;
 let lo=M-o.e,hi=M+o.e;
 for(let i=0;i<52;i++){const mid=(lo+hi)/2;if(mid-o.e*Math.sin(mid)<M)lo=mid;else hi=mid;}
 const E=(lo+hi)/2,X=o.sign*o.a*(Math.cos(E)-o.e),Y=o.sign*o.b*Math.sin(E),r=Math.hypot(X,Y),n=2*Math.PI/o.T,rate=n/(1-o.e*Math.cos(E)),vx=-o.sign*o.a*Math.sin(E)*rate,vy=o.sign*o.b*Math.cos(E)*rate,v=Math.hypot(vx,vy);
 return {...o,x,t:x*o.T,X,Y,r,v,vx,vy,K:v*v/2,U:-p.mu/r};
}
export function orbitOutput(s){return 't = '+(s.t/60).toFixed(1)+' min / r = '+(s.r/1e6).toFixed(2)+' × 10⁶ m / v = '+(s.v/1000).toFixed(2)+' km/s / 全エネルギー = '+(s.energy/1e6).toFixed(2)+' MJ/kg';}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function orbitGraphic(p,q,x){
 const s=orbitState(p,q,x),maxR=Math.max(p.r0,...p.ratios.map(q=>orbitElements(p,q).r1)),scale=85/maxR,ox=110,oy=117,X=v=>ox+v*scale,Y=v=>oy-v*scale,px=X(s.X),py=Y(s.Y),center=X(-s.sign*s.a*s.e),arrow=18/Math.max(s.v,1),ax=px+s.vx*arrow,ay=py-s.vy*arrow;
 const minR=Math.min(p.r0,...p.ratios.map(q=>orbitElements(p,q).r1)),emin=-p.mu/minR,emax=-emin,tx=u=>246+155*u,ey=e=>126-76*e/emax;
 const line=k=>Array.from({length:101},(_,i)=>{const u=i/100;return (i?'L':'M')+tx(u).toFixed(2)+' '+ey(orbitState(p,q,u)[k]).toFixed(2);}).join('');
 return '<svg viewBox="0 0 440 255" role="img" aria-label="楕円軌道と運動・位置・全エネルギーの時間グラフ"><g font-size="13" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round"><text x="110" y="19" text-anchor="middle">衛星の軌道</text><ellipse cx="'+center+'" cy="'+oy+'" rx="'+s.a*scale+'" ry="'+s.b*scale+'" stroke="#195f99" stroke-width="2" fill="none"/><circle cx="'+ox+'" cy="'+oy+'" r="'+p.R*scale+'" fill="#dce8d9" stroke="#45684a"/><circle cx="'+ox+'" cy="'+oy+'" r="2.5" fill="#334155"/><text x="'+ox+'" y="'+(oy+14)+'" text-anchor="middle">O</text><path d="M'+ox+' '+oy+'L'+px+' '+py+'" stroke="#64748b" stroke-dasharray="4 3"/><path d="M'+px+' '+py+'L'+ax+' '+ay+'" stroke="#195f99" stroke-width="2.5"/><circle data-orbit-point cx="'+px+'" cy="'+py+'" r="4" fill="#195f99" stroke="white"/><text x="'+X(p.r0)+'" y="'+(oy+18)+'" text-anchor="middle">P</text><text x="110" y="229" text-anchor="middle">中心距離は共通縮尺</text><text x="246" y="19">エネルギー (MJ/kg)</text><path d="M246 43V210M246 126H405" stroke="#334155" fill="none"/><text x="240" y="130" text-anchor="end">0</text><text x="240" y="54" text-anchor="end">'+(emax/1e6).toFixed(0)+'</text><text x="240" y="207" text-anchor="end">'+(emin/1e6).toFixed(0)+'</text><path d="'+line('K')+'" stroke="#195f99" stroke-width="2" fill="none"/><path d="'+line('U')+'" stroke="#a64b21" stroke-width="2" fill="none"/><path d="M246 '+ey(s.energy)+'H401" stroke="#45684a" stroke-width="2" fill="none"/><path d="M'+tx(x)+' 43V210" stroke="#64748b" stroke-dasharray="4 3"/><circle cx="'+tx(x)+'" cy="'+ey(s.K)+'" r="3.5" fill="#195f99"/><circle cx="'+tx(x)+'" cy="'+ey(s.U)+'" r="3.5" fill="#a64b21"/><text x="246" y="224">0</text><text x="401" y="224" text-anchor="end">T</text><text x="246" y="245" fill="#195f99">運動</text><text x="300" y="245" fill="#a64b21">位置</text><text x="355" y="245" fill="#45684a">全</text></g></svg>';
}
export function orbitAnimation(a){
 const p=orbitParams(a.params),q=p.ratios[0],opts=p.ratios.map((q,i)=>'<option value="'+q+'">'+['A（加速）','B（減速）','C（移行）'][i]+'</option>').join('');
 return '<section class="animation" data-animation-kind="orbit-shift" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="軌道とエネルギーの比較"><h4>速度変更後の軌道</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-orbit-graphic>'+orbitGraphic(p,q,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>試行 <select data-orbit-trial>'+opts+'</select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">周期内の進み具合 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(orbitOutput(orbitState(p,q,0)))+'</output></section>';
}
