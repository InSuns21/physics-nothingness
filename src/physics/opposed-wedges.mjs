// Dimensionless length a, speed u, time u/g. The next contact terminates the model.
export function wedgeParams({r,e,fixed=false}){
 if(!Number.isFinite(r)||r<=0||!Number.isFinite(e)||e<.5||e>1||typeof fixed!=='boolean')throw RangeError('wedge parameters');
 const b=fixed?e:(2*e*r-1)/(1+2*r), v=fixed?0:2*(1+e)/(1+2*r);
 const floor=b+Math.sqrt(b*b+2), end=Math.min(2,floor);
 const target=Math.abs(b-.5)<1e-12?'O':b>.5?'A':'床';
 return {r,e,fixed,b,v,end,T:2+end,target};
}
export function wedgeState(p,t){
 if(!Number.isFinite(t)||t<0||t>p.T+1e-9)throw RangeError('time');
 t=Math.min(t,p.T); const s=Math.max(0,t-2);
 return t<=2?{x:-1+t,y:1+t-t*t/2,d:0,t}:{x:1-p.b*s,y:Math.max(0,1+p.b*s-s*s/2),d:p.v*s,t};
}
export function wedgeOutput(p,t){
 const s=wedgeState(p,t);return (t>=p.T-1e-9?'次の接触：'+p.target:t>=2?'衝突後':'飛翔中')+' / b = '+p.b.toFixed(3)+' / V/u = '+p.v.toFixed(3)+' / x/a = '+s.x.toFixed(3)+' / y/a = '+s.y.toFixed(3);
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function wedgeGraphic(p,t){
 const s=wedgeState(p,t),L=5/3,max=Math.max(L+p.v*p.end,2),scale=Math.min(82,344/(max+L+.4)),X=x=>30+(x+L)*scale,Y=y=>180-y*scale,f=n=>n.toFixed(2);
 const point=(x,y)=>f(X(x))+' '+f(Y(y));
 const path=(a,b)=>Array.from({length:41},(_,i)=>{const z=wedgeState(p,a+(b-a)*i/40);return (i?'L':'M')+point(z.x,z.y);}).join(' ');
 return '<svg viewBox="0 0 420 212" role="img" aria-label="向かい合う斜面、小球の軌道と右台の現在位置"><path d="M12 180H408" stroke="#334155" stroke-width="2"/><path d="M'+point(-L,L)+'L'+point(-L,0)+'L'+point(0,0)+'Z" fill="#dce8ef" stroke="#334155"/><path d="M'+point(s.d,0)+'L'+point(s.d+L,0)+'L'+point(s.d+L,L)+'Z" fill="#f3e5d0" stroke="#334155"/><path d="'+path(0,2)+'" stroke="#24678b" stroke-width="2" fill="none" stroke-dasharray="4 3"/><path d="'+path(2,p.T)+'" stroke="#b45309" stroke-width="2" fill="none" stroke-dasharray="4 3"/><circle cx="'+f(X(s.x))+'" cy="'+f(Y(s.y))+'" r="4" fill="#1e293b" data-wedge-ball="true"/><circle cx="'+f(X(0))+'" cy="180" r="2.5" fill="#334155"/><g font-size="12" fill="#1e293b"><text x="'+f(X(-L*.75))+'" y="'+f(Y(.2))+'">A</text><text x="'+f(X(s.d+L*.75))+'" y="'+f(Y(.2))+'">B</text><text x="'+f(X(0))+'" y="196" text-anchor="middle">O</text></g></svg>';
}
export function wedgeAnimation(a){
 const p=wedgeParams(a.params);
 return '<section class="animation" data-animation-kind="opposed-wedges" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="対向斜面の小球"><h4>衝突後の行き先</h4><figure><div data-wedge-graphic>'+wedgeGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label class="slider-label">右台を固定 <input type="checkbox" data-wedge-fixed '+(p.fixed?'checked':'')+'></label><label class="slider-label">質量比 M/m <input type="range" data-wedge-r min="0.25" max="8" step="0.25" value="'+p.r+'"></label><label class="slider-label">反発係数 <input type="range" data-wedge-e min="0.5" max="1" step="0.05" value="'+p.e+'"></label><label class="slider-label">時刻 (u/g) <input type="range" data-wedge-time min="0" max="'+p.T+'" step="any" value="0"></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-wedge-impact>衝突</button><button type="button" data-wedge-end>次の接触</button><button type="button" data-reset>初期状態</button></div><output data-state aria-live="off">'+esc(wedgeOutput(p,0))+'</output><p>'+esc(a.learningGoal)+'</p></section>';
}
