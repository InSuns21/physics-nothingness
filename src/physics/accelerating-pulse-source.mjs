// A pulse propagates from its emission point, not the current source position.
export const pulsePosition=(p,t)=>p.u0*t+p.a*t*t/2;
export function pulseEvents(p){
 return Array.from({length:p.count},(_,n)=>{const t=n*p.T,x=pulsePosition(p,t);return {n,t,x,left:t+(p.L+x)/p.c,right:t+(p.L-x)/p.c};});
}
export const pulseEnd=p=>Math.max(...pulseEvents(p).flatMap(e=>[e.left,e.right]));
export function pulseParams(p){
 if(!['L','c','T'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!['u0','a'].every(k=>Number.isFinite(p[k])&&p[k]>=0)||!Number.isInteger(p.count)||p.count<2||p.count>20)throw new RangeError('pulse parameters');
 const end=pulseEnd(p);
 if(pulsePosition(p,end)>=p.L||p.u0+p.a*end>=p.c)throw new RangeError('source must remain between receivers and subsonic');
 return p;
}
export function pulseState(p,t){
 if(!Number.isFinite(t)||t<0||t>pulseEnd(p)+1e-9)throw new RangeError('pulse time');
 const events=pulseEvents(p),eps=1e-9;
 return {t,x:pulsePosition(p,t),left:events.filter(e=>e.left<=t+eps).length,right:events.filter(e=>e.right<=t+eps).length,waves:events.filter(e=>e.t<=t+eps).map(e=>({n:e.n,x:e.x,r:p.c*Math.max(0,t-e.t)}))};
}
export function pulseRecover(L,left,right){
 if(!(L>0&&left.length===right.length&&left.length>=3&&left[0]>0))throw new RangeError('pulse observations');
 const c=L/left[0],T=((left[1]-left[0])+(right[1]-right[0]))/2,x=left.map((l,n)=>c*(l-right[n])/2);
 const a=(x[2]-2*x[1]+x[0])/(T*T),u0=(x[1]-x[0])/T-a*T/2;
 return {c,T,x,a,u0};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function pulseOutput(s){return '時刻 '+s.t.toFixed(3)+' s / 音源の位置 '+s.x.toFixed(2)+' m / 左受信 '+s.left+' 回 / 右受信 '+s.right+' 回';}
export function pulseGraphic(p,t){
 const s=pulseState(p,t),scale=165/p.L,X=x=>210+x*scale;
 const waves=s.waves.map(w=>'<circle data-pulse-wave="'+w.n+'" cx="'+X(w.x)+'" cy="86" r="'+(w.r*scale)+'" stroke="#195f99" stroke-width="1.6" fill="none"/>').join('');
 return '<svg viewBox="0 0 420 178" role="img" aria-label="左右の固定受音器、移動音源と各放出点を中心に広がる波面の断面。"><defs><clipPath id="wav012-window"><rect x="45" y="22" width="330" height="116"/></clipPath></defs><rect x="45" y="22" width="330" height="116" rx="3" fill="#edf4f8"/><g clip-path="url(#wav012-window)">'+waves+'</g><path d="M30 86H390l-8-5m8 5-8 5M210 79V93" stroke="#657785" fill="none"/><g fill="#435c6e"><rect x="38" y="77" width="14" height="18" rx="2"/><rect x="368" y="77" width="14" height="18" rx="2"/></g><circle data-pulse-source cx="'+X(s.x)+'" cy="86" r="6" stroke="white" stroke-width="2" fill="#a05a1b"/><g font-size="13" text-anchor="middle" fill="#344652"><text x="45" y="15">A</text><text x="375" y="15">B</text><text x="45" y="154">−L</text><text x="210" y="154">0</text><text x="375" y="154">+L</text><text x="395" y="77">x</text><text x="210" y="171">青：波面　茶：音源</text></g></svg>';
}
export function pulseAnimation(a){
 const p=pulseParams(a.params);
 return '<section class="animation" data-animation-kind="accelerating-pulse-source" data-animation="'+esc(JSON.stringify(p))+'" aria-label="加速する音源と受信時刻"><h4>音の伝播と受信</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-pulse-graphic>'+pulseGraphic(p,0)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">初期値</button><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="'+pulseEnd(p).toFixed(3)+'" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(pulseOutput(pulseState(p,0)))+'</output><p>'+esc(a.caption)+'</p></section>';
}
