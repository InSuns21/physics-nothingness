// Quasi-static stage parameter, not physical time.
export function params(p){
 if(!['r','P','L','b','e','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.r<=1||p.b>=p.r-1||p.e>=1-(1+2/p.r)/3)throw new RangeError('THM-125 parameters');
 return {...p,K:p.P*p.L*(1+2/p.r)};
}
export function state(p,t){
 if(!Number.isFinite(t)||t<0||t>3)throw new RangeError('THM-125 stage');
 const {r,P,L,b,e,K}=p;
 const V=t<=1?(3+b*t)*L:t<=2?(3+b)*L:(3+b*(3-t))*L;
 const pressure=t<=1?P:t<=2?P*(1-e*(t-1)):P*(1-e*(3-t));
 const hot=r/(r-1)*(V-K/pressure),cold=V-hot;
 return {t,V,pressure,hot,cold,nh:pressure*hot/(r*K),nc:pressure*cold/K,stage:t===3?'A（帰着）':t<1?'A→B':t<2?'B→C':'C→A'};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const f=(v,d=2)=>v.toFixed(d);
export const output=s=>s.stage+' / 圧力 '+f(s.pressure/1000,1)+' kPa / 高温側 '+f(s.hot*1000,3)+' L / 低温側 '+f(s.cold*1000,3)+' L / 総体積 '+f(s.V*1000,3)+' L / 高温側物質量 '+f(s.nh*100,1)+'%';
export function graphic(p,s){
 const base=180,scale=125/((3+p.b)*p.L),h=base-s.hot*scale,c=base-s.cold*scale;
 const chamber=(x,y,key,color)=>'<path d="'+(key==='hot'?'M'+x+' 22V'+base+'h100V177 M'+(x+100)+' 170V22':'M'+x+' 22V170 M'+x+' 177V'+base+'h100V22')+'" stroke="#344658" stroke-width="2" fill="none"/><rect x="'+(x+1)+'" y="'+y+'" width="98" height="'+(base-y)+'" fill="'+color+'"/><rect data-piston="'+key+'" x="'+x+'" y="'+(y-7)+'" width="100" height="7" fill="#aab8c2" stroke="#344658"/><path d="M'+(x+50)+' '+(y-7)+'v-16" stroke="#344658" stroke-width="4"/>';
 return '<svg viewBox="0 0 400 224" role="img" aria-label="高温側と低温側のピストン、連通管と再生器">'+chamber(30,h,'hot','#ffedd5')+chamber(270,c,'cold','#dbeafe')+'<path d="M130 170H270M130 177H270" stroke="#344658" fill="none"/><rect x="180" y="158" width="40" height="31" rx="3" fill="#aab8c2" stroke="#344658"/><path d="M190 162v23m10-23v23m10-23v23" stroke="#566b7a"/><rect x="30" y="180" width="100" height="25" fill="#ffedd5" stroke="#a64b21"/><rect x="270" y="180" width="100" height="25" fill="#dbeafe" stroke="#195f99"/><g font-size="12" fill="#263746" text-anchor="middle" paint-order="stroke fill" stroke="white" stroke-width="2"><text x="80" y="197">高温熱源</text><text x="320" y="197">低温熱源</text><text x="200" y="151">再生器</text><text x="200" y="24">'+s.stage+'</text></g></svg>';
}
export function graph(p,s){
 const x=v=>85+225*(v/p.L-3)/p.b,y=v=>42+100*(1-v/p.P)/p.e;
 return '<svg viewBox="0 0 380 200" role="img" aria-label="三角形の総体積・圧力経路と現在の状態点"><path d="M50 20V162H350" stroke="#344658" fill="none"/><path d="M85 42H310V142Z" fill="#dbeafe" stroke="#195f99" stroke-width="2"/><circle data-cycle-point cx="'+x(s.V)+'" cy="'+y(s.pressure)+'" r="5" fill="#a64b21"/><g fill="#263746" font-size="12" paint-order="stroke fill" stroke="white" stroke-width="2"><text x="75" y="32">A</text><text x="317" y="35">B</text><text x="317" y="145">C</text><text x="44" y="46" text-anchor="end">'+f(p.P/1000,0)+'</text><text x="44" y="145" text-anchor="end">'+f(p.P*(1-p.e)/1000,0)+'</text><text x="85" y="179" text-anchor="middle">'+f(3*p.L*1000,1)+'</text><text x="310" y="179" text-anchor="middle">'+f((3+p.b)*p.L*1000,1)+'</text><text x="18" y="13" font-family="Times New Roman,serif" font-style="italic">p<tspan font-style="normal"> (kPa)</tspan></text><text x="350" y="194" text-anchor="end" font-family="Times New Roman,serif" font-style="italic">V<tspan font-style="normal"> (L)</tspan></text></g></svg>';
}
export function animation(a){
 const p=params(a.params),s=state(p,0);
 return '<section class="animation" data-animation-kind="thm-125" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="二つのピストンの準静的操作"><h4>二つのピストンの操作</h4><figure><div data-device>'+graphic(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">操作段階 <input data-time type="range" min="0" max="3" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(output(s))+'</output><figure><div data-graph>'+graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
