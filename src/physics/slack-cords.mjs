export function slackParams(p,A=p.A){
 for(const k of ['m','k','b','A','duration'])if(!Number.isFinite(k==='A'?A:p[k])||(k==='A'?A:p[k])<=0)throw new RangeError(k);
 if(!Number.isFinite(p.d)||p.d<0||p.d+A>=p.b)throw new RangeError('geometry');
 const omega=Math.sqrt(p.k/p.m),v0=A*omega,tau=Math.PI/(2*omega),c=2*p.d/v0,T=4*tau+2*c;
 return {...p,A,omega,v0,tau,c,T};
}
export function slackState(p,q){
 if(!Number.isFinite(q)||q<0||q>1)throw new RangeError('progress');
 const {d,A,omega,v0,tau,c,T,k,m}=p,t=q*T;
 let x,v;
 if(t<=tau){x=d+A*Math.cos(omega*t);v=-v0*Math.sin(omega*t);}
 else if(t<=tau+c){x=d-v0*(t-tau);v=-v0;}
 else if(t<=3*tau+c){const z=omega*(t-tau-c);x=-d-A*Math.sin(z);v=-v0*Math.cos(z);}
 else if(t<=3*tau+2*c){x=-d+v0*(t-3*tau-c);v=v0;}
 else {const z=omega*(t-3*tau-2*c);x=d+A*Math.sin(z);v=v0*Math.cos(z);}
 const ext=Math.max(0,Math.abs(x)-d),F=-Math.sign(x)*k*ext,K=m*v*v/2,U=k*ext*ext/2;
 return {t,x,v,F,K,U,side:ext<1e-9?'両方とも張力なし':x>0?'左ひもが張る':'右ひもが張る'};
}
const f=x=>(Math.abs(x)<.0005?0:x).toFixed(2);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function slackDevice(p,s){
 const X=x=>200+170*x/p.b,ball=X(s.x);
 const cord=(a,b,taut,color)=>'<path d="M'+a+' 69'+(taut?'H'+b:'Q'+((a+b)/2)+' 102 '+b+' 69')+'" fill="none" stroke="'+color+'" stroke-width="2"/>';
 return '<svg viewBox="0 0 400 146" role="img" aria-label="左右の弾性ひもと物体の位置"><path d="M30 29V106H370V29" stroke="#344454" stroke-width="2" fill="none"/><path d="M'+X(-p.d)+' 35V106M'+X(p.d)+' 35V106" stroke="#a9b5bd" stroke-dasharray="4 4"/>'+cord(30,ball,s.x>p.d+1e-9,'#195f99')+cord(ball,370,s.x<-p.d-1e-9,'#a4521c')+'<circle data-slack-ball cx="'+ball+'" cy="69" r="7" fill="#d6e7ef" stroke="#344454"/><g font-size="13" fill="#263746" text-anchor="middle"><text x="200" y="18">'+s.side+'</text><text x="'+X(-p.d)+'" y="122">−d</text><text x="'+X(p.d)+'" y="122">d</text><text x="200" y="139">O</text><text x="30" y="122">−b</text><text x="370" y="122">b</text></g></svg>';
}
export function slackGraph(p,s){
 const X=q=>53+315*q,Y=x=>89-62*x/(p.d+p.A),pts=Array.from({length:161},(_,i)=>[X(i/160),Y(slackState(p,i/160).x)].join(',')).join(' ');
 const marker='<circle data-slack-marker cx="'+X(s.t/p.T)+'" cy="'+Y(s.x)+'" r="4" fill="#a4521c"/>';
 return '<svg viewBox="0 0 400 191" role="img" aria-label="時刻と変位のグラフ。現在の点を表示"><path d="M53 89H380l-7-4m7 4-7 4M53 156V15l-4 7m4-7 4 7" fill="none" stroke="#64748b"/><path d="M53 '+Y(p.d)+'H368M53 '+Y(-p.d)+'H368" stroke="#a9b5bd" stroke-dasharray="4 4"/><polyline points="'+pts+'" fill="none" stroke="#195f99" stroke-width="2"/>'+marker+'<g font-size="12" fill="#263746"><text x="5" y="18">x (m)</text><text x="5" y="32">'+f(p.d+p.A)+'</text><text x="5" y="94">0</text><text x="5" y="154">'+f(-p.d-p.A)+'</text><text x="53" y="175">0</text><text x="195" y="175">'+f(p.T/2)+'</text><text x="340" y="175">'+f(p.T)+'</text><text x="362" y="188">t (s)</text></g></svg>';
}
export function slackOutput(p,s){return 't = '+f(s.t)+' s、x = '+f(s.x)+' m、v = '+f(s.v)+' m/s、F = '+f(s.F)+' N、K = '+f(s.K)+' J、U = '+f(s.U)+' J、周期 T = '+f(p.T)+' s';}
export function slackAnimation(a){
 const p=slackParams(a.params),s=slackState(p,0),opts=p.amplitudes.map(A=>'<option value="'+A+'"'+(A===p.A?' selected':'')+'>'+f(A)+' m</option>').join('');
 return '<section class="animation animation-focus" data-animation-kind="slack-cords" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>張力の有無と振動周期</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-slack-device>'+slackDevice(p,s)+'</div></figure><div class="controls"><label>最大の伸び A <select data-slack-amplitude>'+opts+'</select></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>最初に戻す</button><label class="slider-label">進行度 <input data-time type="range" min="0" max="1" step="any" value="0" aria-valuetext="0.00 秒"></label></div><output data-state aria-live="off">'+slackOutput(p,s)+'</output><div data-slack-graph>'+slackGraph(p,s)+'</div><p>'+esc(a.caption)+'</p></section>';
}
