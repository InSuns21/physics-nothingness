export function params(p){
  for(const k of ['M','m','r','g','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
  if(![.01,.02,.04].includes(p.ratio))throw new RangeError('ratio');
  return p;
}
export function exactMass(m,r,x){if(!(m>0&&r>0&&x>0&&x<r))throw new RangeError('turning point');const z=x/r;return m*z*(3-2*z)/(2*(1-z)**2);}
export function state(p,f,ratio=p.ratio){
  params(p);if(!Number.isFinite(f)||f<0||f>1||![.01,.02,.04].includes(ratio))throw new RangeError('state');
  const omega=Math.sqrt(3*p.m*p.g/((p.M+p.m)*p.r)),P=2*Math.PI/omega,t=2*P*f,A=p.r*ratio/3;
  const x=A*(1-Math.cos(omega*t)),v0=Math.sqrt(p.m*p.g*p.r/p.M);
  const theta=v0/p.r*(t+2*A/p.r*(t-Math.sin(omega*t)/omega));
  return {P,t,x,A,theta,ratio,delta:p.m*ratio,rho:p.r-x};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const text=(x,y,s)=>'<text x="'+x+'" y="'+y+'" font-size="13">'+s+'</text>';
export function output(s){return '時刻 '+s.t.toFixed(2)+' s ／ 蜂 '+(s.delta*1000).toFixed(3)+' g ／ 変位 '+(s.x*1000).toFixed(2)+' mm ／ 周期 '+s.P.toFixed(2)+' s';}
export function motion(p,s){
  const R=60*s.rho/p.r,bx=105+R*Math.cos(s.theta),by=89-R*Math.sin(s.theta),y=126+32*s.x/(p.r*.08/3),side=310+66*s.rho/p.r;
  return '<svg viewBox="0 0 420 190" role="img" aria-label="上面で小球が回転し、側面で吊りおもりと蜂が上下する。側面の上下変位は拡大"><g stroke="#526575" stroke-width="2" fill="none"><circle cx="105" cy="89" r="60" stroke-dasharray="4 4"/><path d="M105 89L'+bx+' '+by+'"/><path d="M225 80H398M310 73H'+side+'M310 73V'+y+'"/><path d="M290 126H330" stroke-dasharray="4 4" stroke="#aab4be"/></g><rect x="225" y="80" width="173" height="8" fill="#dbe4eb"/><circle cx="105" cy="89" r="3" fill="#526575"/><circle cx="'+bx+'" cy="'+by+'" r="7" fill="#195f99"/><circle cx="'+side+'" cy="73" r="7" fill="#195f99"/><rect x="299" y="'+y+'" width="22" height="15" rx="3" fill="#a4521c"/><ellipse cx="321" cy="'+(y+3)+'" rx="4" ry="3" fill="#d6a536"/>'+text(68,17,'上面')+text(268,17,'側面（変位拡大）')+text(339,y+12,'蜂')+text(20,179,'破線：初期円軌道')+'</svg>';
}
export function graph(p,s){
  const px=f=>50+340*f,max=p.r*.08/3,py=x=>162-125*x/max;
  const path=Array.from({length:161},(_,i)=>{const f=i/160;return (i?'L':'M')+px(f).toFixed(2)+' '+py(state(p,f,s.ratio).x).toFixed(2)}).join(' ');
  return '<svg viewBox="0 0 420 205" role="img" aria-label="吊り荷の変位と時刻のグラフ。2周期分"><path d="M50 18V162H400l-7-4m7 4-7 4M50 18l-4 7m4-7 4 7" stroke="#526575" fill="none"/><path d="M50 99.5H390M50 37H390" stroke="#aab4be" stroke-dasharray="4 4" fill="none"/><path d="'+path+'" stroke="#195f99" stroke-width="2.5" fill="none"/><circle cx="'+px(s.t/(2*s.P))+'" cy="'+py(s.x)+'" r="4" fill="#a4521c"/>'+text(3,15,'<tspan class="svg-math-label">x</tspan> (mm)')+text(24,166,'0')+text(22,104,(max*500).toFixed(0))+text(22,41,(max*1000).toFixed(0))+text(128,180,'<tspan class="svg-math-label">P</tspan>/2')+text(214,180,'<tspan class="svg-math-label">P</tspan>')+text(294,180,'3<tspan class="svg-math-label">P</tspan>/2')+text(377,180,'2<tspan class="svg-math-label">P</tspan>')+text(390,199,'<tspan class="svg-math-label">t</tspan>')+'</svg>';
}
export function animation(a){
  const p=params(a.params),s=state(p,0);
  return '<section class="animation animation-focus" data-animation-kind="shm-682" data-animation="'+esc(JSON.stringify(p))+'"><h4>蜂がとまった後の運動</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+motion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>リセット</button><label class="slider-label">時刻 <input type="range" data-time min="0" max="1" step="0.001" value="0"></label><label>蜂の質量比 <select data-ratio><option value="0.01">1%</option><option value="0.02" selected>2%</option><option value="0.04">4%</option></select></label></div><output data-state aria-live="off">'+esc(output(s))+'</output><figure class="animation-graph"><div data-graph>'+graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
