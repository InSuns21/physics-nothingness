// Quasi-static reversible adiabatic path; not physical time.
export function params(p){
 const keys=['r0','T0','p0','P0','cRatio','maxRatio','duration'];
 if(!keys.every(k=>Number.isFinite(p[k])&&p[k]>0)||p.P0>=p.p0||p.maxRatio<=1||p.maxRatio>=Math.sqrt(p.p0/(p.p0-p.P0)))throw new RangeError('THM-126 parameters');
 const nR=p.p0*4*Math.PI*p.r0**3/(3*p.T0),b=(p.p0-p.P0)*p.r0/(2*p.T0);
 return {...p,nR,b,C:(1.5+p.cRatio)*nR};
}
export function state(p,t){
 if(!Number.isFinite(t)||t<0||t>1)throw new RangeError('THM-126 stage');
 const u=1+t*(p.maxRatio-1),r=p.r0*u,A0=4*Math.PI*p.r0**2;
 const T=p.T0*Math.exp((p.b*A0*(u*u-1)-3*p.nR*Math.log(u))/p.C);
 const pressure=p.p0*(T/p.T0)/u**3,membrane=2*p.b*T/r,P=pressure-membrane;
 return {r,T,pressure,membrane,P,u,t};
}
const f=(x,d=2)=>x.toFixed(d);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export const output=s=>'半径 '+f(s.r*1000,1)+' mm / 温度 '+f(s.T,3)+' K / 内圧 '+f(s.pressure/1000,2)+' kPa / 外圧 '+f(s.P/1000,2)+' kPa / 圧力差 '+f(s.membrane/1000,2)+' kPa';
export function graphic(p,s){
 const radius=68*s.u;
 return '<svg viewBox="0 0 360 204" role="img" aria-label="球形膜の現在の半径と初期半径、外圧"><rect x="22" y="8" width="316" height="188" rx="5" fill="#f1f5f9" stroke="#344658"/><circle data-shell cx="180" cy="102" r="'+radius+'" fill="#dbeafe" stroke="#195f99" stroke-width="3"/><circle cx="180" cy="102" r="68" fill="none" stroke="#8295a5" stroke-dasharray="5 4"/><path d="M180 102H'+(180+radius)+'" stroke="#344658"/><circle cx="180" cy="102" r="3" fill="#344658"/><g fill="#263746" font-size="12" paint-order="stroke fill" stroke="white" stroke-width="2"><text x="34" y="26">外圧</text><text x="34" y="43">'+f(s.P/1000,1)+' kPa</text><text x="180" y="125" text-anchor="middle">'+f(s.T,2)+' K</text><text x="215" y="94" class="svg-math-label">r</text><text x="32" y="187">破線：初期半径</text></g></svg>';
}
export function graph(p,s){
 const last=state(p,1),x=t=>54+264*t,y=T=>28+110*(p.T0-T)/(p.T0-last.T);
 const path=Array.from({length:51},(_,i)=>{const v=state(p,i/50);return (i?'L':'M')+x(i/50)+' '+y(v.T)}).join(' ');
 return '<svg viewBox="0 0 360 188" role="img" aria-label="半径に対する断熱温度の曲線と現在の点"><path d="M54 16V148H336" fill="none" stroke="#344658"/><path d="'+path+'" fill="none" stroke="#195f99" stroke-width="2"/><circle data-temp-point cx="'+x(s.t)+'" cy="'+y(s.T)+'" r="4" fill="#a64b21"/><g font-size="12" fill="#263746" paint-order="stroke fill" stroke="white" stroke-width="2"><text x="9" y="14">T (K)</text><text x="48" y="32" text-anchor="end">'+f(p.T0,0)+'</text><text x="48" y="142" text-anchor="end">'+f(last.T,1)+'</text><text x="54" y="165" text-anchor="middle">'+f(p.r0*1000,0)+'</text><text x="318" y="165" text-anchor="middle">'+f(p.r0*p.maxRatio*1000,0)+'</text><text x="336" y="183" text-anchor="end">r (mm)</text></g></svg>';
}
export function animation(a){
 const p=params(a.params),s=state(p,0);
 return '<section class="animation" data-animation-kind="thm-126" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="球形膜の断熱膨張"><h4>球形膜の断熱膨張</h4><figure><div data-device>'+graphic(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">操作段階 <input data-time type="range" min="0" max="1" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(output(s))+'</output><figure><div data-graph>'+graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
