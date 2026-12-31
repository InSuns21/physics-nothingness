// THM-124: exact quasi-static isothermal displacement, not a time evolution.
export function thm124Params(p){
 if(!['P0','a','d','h','S','S0','k','maxX','duration'].every(n=>Number.isFinite(p[n])&&p[n]>0)||p.S>=p.S0||p.maxX>=Math.min(p.h,p.d)/10)throw new RangeError('THM-124 parameters');
 const P=p.P0+p.a*(p.d+p.h),alpha=p.S/p.S0,kc=p.S*p.a*p.a*p.h/(P-p.a*p.h*(1-alpha));
 return {...p,P,alpha,kc};
}
export function thm124State(p,x,k){
 if(!Number.isFinite(x)||Math.abs(x)>p.maxX*(1+1e-9)||!Number.isFinite(k)||k<0)throw new RangeError('THM-124 state');
 const A=p.a+k/p.S,B=p.a*p.alpha+A,C=p.P+B*p.h-A*x;
 const u=2*A*x*p.h/(C+Math.sqrt(C*C+4*B*A*x*p.h));
 const y=x-u,z=p.alpha*u,pressure=p.P-A*x+B*u,F=p.S*p.a*u-k*y;
 return {x,y,z,u,pressure,F,k};
}
export function thm124Slope(p,k){
 return (p.S*p.a*p.a*p.h-k*(p.P-p.a*p.h*(1-p.alpha)))/(p.P+p.h*(p.a*(1+p.alpha)+k/p.S));
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const n=(v,d=2)=>Math.abs(v)<0.5*10**(-d)?(0).toFixed(d):v.toFixed(d);
export function thm124Output(p,x){
 const off=thm124State(p,x,0),on=thm124State(p,x,p.k);
 return '変位 '+n(x*100)+' cm ／ ばねなし '+n(off.F,3)+' N ／ ばねあり '+n(on.F,3)+' N（上向き正）';
}
export function thm124Graphic(p,x){
 const states=[thm124State(p,x,0),thm124State(p,x,p.k)],scale=22/p.maxX;
 const panel=(s,left,i)=>{
  const top=70-s.z*scale,roof=112-s.x*scale,piston=174-s.y*scale;
  const coil='M100 '+(piston+7)+Array.from({length:12},(_,j)=>'L'+(100+(j%2?6:-6))+' '+(piston+7+(252-piston-7)*(j+1)/13)).join('')+'L100 252';
  const force=s.F===0?'':'<path data-force="'+i+'" d="M175 133V'+(133-22*Math.sign(s.F))+'l-4 '+(7*Math.sign(s.F))+'m4 '+(-7*Math.sign(s.F))+' 4 '+(7*Math.sign(s.F))+'" stroke="#195f99" stroke-width="2.5" fill="none"/>';
  return '<g transform="translate('+left+' 0)"><rect x="24" y="'+top+'" width="152" height="'+(252-top)+'" fill="#dbeafe"/><path d="M24 40V252H176V40" stroke="#344658" stroke-width="2" fill="none"/><rect data-outer="'+i+'" x="24" y="'+(top-7)+'" width="152" height="7" fill="#aab8c2" stroke="#344658"/><rect x="68" y="'+roof+'" width="64" height="'+(piston-roof)+'" fill="#ffedd5"/><path d="M68 '+(roof+105)+'V'+roof+'H132V'+(roof+105)+'" stroke="#344658" stroke-width="2.5" fill="none"/><rect data-inner="'+i+'" x="68" y="'+piston+'" width="64" height="7" fill="#aab8c2" stroke="#344658"/>'+(i?'<path d="'+coil+'" stroke="#a64b21" stroke-width="2" fill="none"/>':'')+'<path d="M138 112H166" stroke="#8795a0" stroke-dasharray="3 3"/>'+force+'<g font-size="12" fill="#263746" paint-order="stroke fill" stroke="white" stroke-width="1.5"><text x="100" y="16" text-anchor="middle">'+(i?'ばねあり':'ばねなし')+'</text><text x="100" y="'+((roof+piston)/2+4)+'" text-anchor="middle">気体</text><text x="100" y="270" text-anchor="middle">'+n(s.F,3)+' N</text><text x="146" y="103">初期</text></g></g>';
 };
 return '<svg viewBox="0 0 400 280" role="img" aria-label="左右の液中二重ピストン。変位に対する力の向きをばねなしとばねありで比較。">'+panel(states[0],0,0)+panel(states[1],200,1)+'</svg>';
}
export function thm124Graph(p,x){
 const x0=210,y0=100,X=v=>x0+150*v/p.maxX;
 const fmax=Math.max(Math.abs(thm124Slope(p,0)),Math.abs(thm124Slope(p,p.k)))*p.maxX*1.1,Y=f=>y0-70*f/fmax;
 const curve=(k,color)=>{const pts=Array.from({length:41},(_,i)=>{const v=p.maxX*(i/20-1);return X(v)+' '+Y(thm124State(p,v,k).F);});return '<path d="M'+pts.join('L')+'" stroke="'+color+'" stroke-width="2.5" fill="none"/><circle cx="'+X(x)+'" cy="'+Y(thm124State(p,x,k).F)+'" r="4" fill="'+color+'"/>';};
 return '<svg viewBox="0 0 420 204" role="img" aria-label="シリンダー変位に対する合力。ばねなしは右上がり、ばねありは右下がり。"><path d="M60 100H370M210 20V180" stroke="#344658" fill="none"/>'+curve(0,'#195f99')+curve(p.k,'#a64b21')+'<g fill="#263746" font-size="12" paint-order="stroke fill" stroke="white" stroke-width="1.5"><text x="219" y="17"><tspan class="svg-math-label">F</tspan> (N)</text><text x="370" y="117"><tspan class="svg-math-label">x</tspan> (cm)</text><text x="60" y="117" text-anchor="middle">−1</text><text x="360" y="117" text-anchor="middle">1</text><text x="215" y="115">0</text><text x="70" y="26" fill="#195f99">ばねなし</text><text x="70" y="42" fill="#a64b21">ばねあり</text></g></svg>';
}
export function thm124Animation(a){
 const p=thm124Params(a.params);
 return '<section class="animation animation-focus" data-animation-kind="thm-124" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="ばねの有無と静的安定性"><h4>上下にずらして力を比べる</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-graphic>'+thm124Graphic(p,0)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">変位 (cm) <input data-time type="range" min="-1" max="1" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(thm124Output(p,0))+'</output><figure><div data-graph>'+thm124Graph(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
