const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function fallingTargetParams(q){
 if(!['H','L','g','m','M','u','duration'].every(k=>Number.isFinite(q[k])&&q[k]>0)||!Number.isFinite(q.e)||q.e<0||q.e>1)throw RangeError('falling target params');
 const T=Math.sqrt(2*q.H/q.g),tc=q.L/q.u,hit=tc<T-1e-12;
 const va=hit?(q.m-q.e*q.M)*q.u/(q.m+q.M):q.u,vb=hit?(1+q.e)*q.m*q.u/(q.m+q.M):0;
 return {...q,T,tc,hit,va,vb,xA:hit?q.L+va*(T-tc):q.u*T,xB:hit?q.L+vb*(T-tc):q.L};
}
export function fallingTargetState(p,t){
 if(!Number.isFinite(t)||t<0||t>p.T+1e-9)throw RangeError('time');
 t=Math.min(t,p.T);
 const after=p.hit&&t>=p.tc-1e-12,d=Math.max(0,t-p.tc);
 return {t,y:Math.max(0,p.H-p.g*t*t/2),xA:after?p.L+p.va*d:p.u*t,xB:after?p.L+p.vb*d:p.L,stage:t>=p.T-1e-9?'着床':after?'衝突後':'落下中'};
}
export function fallingTargetOutput(p,t){
 const s=fallingTargetState(p,t);
 return s.stage+' / '+(p.hit?'空中で命中':'空中では命中しない')+' / t = '+s.t.toFixed(3)+' s / A：'+s.xA.toFixed(3)+' m / B：'+s.xB.toFixed(3)+' m';
}
export function fallingTargetGraphic(p,t){
 const s=fallingTargetState(p,t),f=x=>x.toFixed(2);
 const xmin=Math.min(0,p.xA)-.15*p.L,xmax=Math.max(p.L,p.xA,p.xB)+.15*p.L;
 const X=x=>35+(x-xmin)*290/(xmax-xmin),Y=y=>156-116*y/p.H;
 const curve=(which)=>Array.from({length:51},(_,i)=>{const q=fallingTargetState(p,p.T*i/50);return (i?'L':'M')+f(X(q[which]))+' '+f(Y(q.y));}).join(' ');
 const cx=X(s.xA),bx=X(s.xB),cy=Y(s.y),hitX=X(p.L),hitY=p.hit?Y(p.H-p.g*p.tc*p.tc/2):156;
 return '<svg viewBox="0 0 360 195" role="img" aria-label="球Aと球Bの落下軌道と現在位置"><path d="M20 156H340" stroke="#344658" stroke-width="2"/><path d="'+curve('xA')+'" fill="none" stroke="#24678b" stroke-dasharray="5 3"/><path d="'+curve('xB')+'" fill="none" stroke="#a64b21" stroke-dasharray="3 4"/>'+(p.hit?'<circle cx="'+f(hitX)+'" cy="'+f(hitY)+'" r="8" fill="none" stroke="#344658" stroke-dasharray="2 2"/>':'')+'<circle data-falling-ball="A" cx="'+f(cx)+'" cy="'+f(cy)+'" r="5" fill="#b8d8ea" stroke="#24678b"/><circle data-falling-ball="B" cx="'+f(bx)+'" cy="'+f(cy)+'" r="3" fill="#ecd1a2" stroke="#a64b21"/><g fill="#263746" font-size="12"><text x="'+f(cx)+'" y="'+f(cy-10)+'" text-anchor="end">A</text><text x="'+f(bx)+'" y="'+f(cy-10)+'" text-anchor="start">B</text><text x="25" y="180">床</text><text x="100" y="180">青：A　茶：B</text></g></svg>';
}
export function fallingTargetAnimation(a){
 const p=fallingTargetParams(a.params);
 return '<section class="animation" data-animation-kind="falling-target" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="落下する標的との衝突"><h4>2球の軌道</h4><figure><div data-falling-graphic>'+fallingTargetGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label class="slider-label">初速度 (m/s) <input data-speed type="range" min="'+p.L/p.T*.6+'" max="'+p.L/p.T*3.5+'" step="0.01" value="'+p.u+'"></label><label class="slider-label">反発係数 <input data-restitution type="range" min="0" max="1" step="0.05" value="'+p.e+'"></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>初期状態</button><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="'+p.T+'" step="any" value="0"></label><button type="button" data-impact>衝突</button><button type="button" data-land>着床</button></div><output data-state aria-live="off">'+esc(fallingTargetOutput(p,0))+'</output><p>'+esc(a.learningGoal)+'</p></section>';
}
