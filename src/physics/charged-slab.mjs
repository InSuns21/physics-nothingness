export function slabParams(p){
 if(!['a','m','q','E0','slow','fast','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0))throw RangeError('slab parameters');
 return {...p,w:Math.sqrt(p.q*p.E0/(p.m*p.a))};
}
export function slabOrbit(p,v){
 if(!Number.isFinite(v)||v<=0)throw RangeError('initial speed');
 const w=p.w,limit=w*p.a;
 if(v<=limit)return {v,A:v/w,t1:Math.PI/(2*w),t2:0,T:2*Math.PI/w,vb:0};
 const vb=Math.sqrt(v*v-limit*limit),t1=Math.asin(limit/v)/w,t2=vb/(w*w*p.a);
 return {v,A:p.a+vb*vb/(2*w*w*p.a),t1,t2,T:4*(t1+t2),vb};
}
export function slabState(p,phase,mode='slow'){
 if(!Number.isFinite(phase)||phase<0||phase>1||!['slow','fast'].includes(mode))throw RangeError('slab state');
 const o=slabOrbit(p,p[mode]),quarter=o.T/4,t=phase*o.T,z=phase===1?0:t,segment=Math.min(3,Math.floor(z/quarter)),u=z-segment*quarter,s=segment%2===0?u:quarter-u,sign=segment<2?1:-1;
 const w=p.w,d=Math.max(0,s-o.t1);let x,v;
 if(s<=o.t1){x=o.v/w*Math.sin(w*s);v=o.v*Math.cos(w*s);}
 else{x=p.a+o.vb*d-w*w*p.a*d*d/2;v=o.vb-w*w*p.a*d;}
 x*=sign;v*=sign*(segment%2===0?1:-1);
 const F=-p.q*p.E0*Math.max(-1,Math.min(1,x/p.a)),U=p.q*p.E0*(Math.abs(x)<=p.a?x*x/(2*p.a):Math.abs(x)-p.a/2);
 return {...o,t,x,v,F,U,K:p.m*v*v/2,mode};
}
const f=(x,n=3)=>((Math.abs(x)<.5*10**(-n)?0:x)).toFixed(n);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function slabOutput(s){return '時刻 '+f(s.t)+' s ／ 位置 '+f(s.x)+' m ／ 速度 '+f(s.v)+' m/s ／ 力 '+f(s.F*1000)+' mN ／ 周期 '+f(s.T)+' s';}
export function slabGraphic(p,s){
 const scale=156/Math.max(s.A,p.a,slabOrbit(p,p.fast).A),x=200+s.x*scale,L=200-p.a*scale,R=200+p.a*scale,F=45*s.F/(p.q*p.E0),end=x+F;
 return '<svg viewBox="0 0 400 160" role="img" aria-label="帯電板と往復運動する小球、軸方向の電気力"><rect x="'+L+'" y="15" width="'+(R-L)+'" height="100" fill="#f7e9d5" stroke="#9c6b33"/><path d="M28 75H372" stroke="#435462"/><path d="M200 18V130" stroke="#a7b4bf" stroke-dasharray="4 4"/><g fill="#263746" font-size="14" text-anchor="middle"><text x="'+L+'" y="140">−a</text><text x="200" y="140">0</text><text x="'+R+'" y="140">a</text><text x="200" y="34">正に帯電した板</text></g><circle data-slab-ball cx="'+x+'" cy="75" r="10" fill="#e2edf8" stroke="#195f99"/><text x="'+x+'" y="80" text-anchor="middle" font-size="15">−</text>'+(Math.abs(F)>1?'<path d="M'+x+' 52H'+end+'m'+(-Math.sign(F)*7)+' -5 '+(Math.sign(F)*7)+' 5 '+(-Math.sign(F)*7)+' 5" fill="none" stroke="#a05a1b" stroke-width="2"/>':'')+'</svg>';
}
export function slabAnimation(a){
 const p=slabParams(a.params),s=slabState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="charged-slab" data-animation="'+esc(JSON.stringify(p))+'"><h4>板内外の往復運動</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-slab-graphic>'+slabGraphic(p,s)+'</div></figure><div class="controls"><label>初速 <select data-slab-mode><option value="slow">板内のみ</option><option value="fast">板外にも出る</option></select></label><label class="slider-label">周期内の位置 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button></div><output data-state aria-live="off">'+esc(slabOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
