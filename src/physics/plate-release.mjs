export function plateParams(raw){
 const {A,omega,g,m}=raw;if(![A,omega,g,m].every(v=>Number.isFinite(v)&&v>0)||A*omega**2<=g)throw new RangeError('release parameters');
 const phase=Math.acos(-g/(A*omega**2)),td=phase/omega,yd=g/omega**2,vd=Math.sqrt((A*omega)**2-(g/omega)**2),end=td+vd/g;
 if(omega*end>=2*Math.PI-phase)throw new RangeError('apex beyond supported interval');
 return {...raw,phase,td,yd,vd,end,duration:4};
}
export function plateState(p,u){
 if(!Number.isFinite(u)||u<0||u>1)throw new RangeError('time');
 const t=u*p.end,yp=-p.A*Math.cos(p.omega*t),tau=Math.max(0,t-p.td),contact=t<=p.td;
 const y=contact?yp:p.yd+p.vd*tau-p.g*tau*tau/2,v=contact?p.A*p.omega*Math.sin(p.omega*t):p.vd-p.g*tau,N=contact?Math.max(0,p.m*(p.g+p.A*p.omega**2*Math.cos(p.omega*t))):0;
 return {t,yp,y,v,N,contact,gap:y-yp};
}
const fmt=x=>(Math.abs(x)<.0005?0:x).toFixed(3);
export function plateOutput(p,u){const s=plateState(p,u);return (s.contact?'接触中':'離脱後')+' / t = '+fmt(s.t)+' s / N = '+fmt(s.N)+' N / 小球 y = '+fmt(s.y)+' m';}
export function plateGraphic(p,u){
 const s=plateState(p,u),Y=y=>120-75*y/Math.max(p.A,p.yd+p.vd*p.vd/(2*p.g)),Yp=Y(s.yp),Yb=Y(s.y);
 return '<svg viewBox="0 0 360 230" role="img" aria-label="板と小球の高さ。"><path d="M26 120H322" stroke="#718096" stroke-dasharray="4 4"/><path d="M25 200V24l-5 8m5-8 5 8" stroke="#344658" fill="none"/><text x="10" y="22" font-size="14">y</text><text x="10" y="124" font-size="12">0</text><path d="M85 '+Yp+'H273" stroke="#344658" stroke-width="4"/><circle data-plate-ball cx="180" cy="'+(Yb-9)+'" r="9" fill="#216b99" stroke="#344658"/><text x="285" y="'+(Yp+4)+'" font-size="13">板</text><text x="200" y="'+(Yb-12)+'" font-size="13">小球</text><text x="180" y="224" text-anchor="middle" font-size="13">'+(s.contact?'接触中':'離脱後')+'</text></svg>';
}
export function plateAnimation(a){
 const p=plateParams(a.params),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 return '<section class="animation" data-animation-kind="plate-release" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="板と小球の離脱"><h4>板と小球の高さ</h4><figure><div data-plate-motion>'+plateGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(plateOutput(p,0))+'</output><p>'+esc(a.learningGoal)+'</p></section>';
}
