// Two independent trials of a spring on a fixed frictionless incline.
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function inclineParams(raw){
 const {mass,g,k,x0,sin1,sin2,duration}=raw;
 if(![mass,g,k,x0,duration].every(x=>Number.isFinite(x)&&x>0)||!Number.isFinite(sin1)||!Number.isFinite(sin2)||!(0<sin1&&sin1<sin2&&sin2<1))throw new RangeError('incline parameters');
 const omega=Math.sqrt(k/mass),T=2*Math.PI/omega,e1=mass*g*sin1/k,e2=mass*g*sin2/k;
 if(!(e1<x0&&x0<e2))throw new RangeError('initial directions must differ');
 return {mass,g,k,x0,sin1,sin2,duration,omega,T,e1,e2};
}
export function inclineState(p,u){
 if(!Number.isFinite(u)||u<0||u>1)throw new RangeError('incline time');
 const q=2*Math.PI*u;
 const trial=(e,sin)=>{const y=(p.x0-e)*Math.cos(q),x=e+y,v=-(p.x0-e)*p.omega*Math.sin(q),a=-(p.omega**2)*y;return {x,y,v,a,e,sin,energy:p.mass*v*v/2+p.k*x*x/2-p.mass*p.g*sin*x};};
 return {u,t:u*p.T,one:trial(p.e1,p.sin1),two:trial(p.e2,p.sin2)};
}
const fmt=x=>Math.abs(x)<.0005?'0.000':x.toFixed(3);
export function inclineOutput(p,u,relative=false){
 const s=inclineState(p,u),key=relative?'y':'x';
 return 't = '+fmt(s.t)+' s / '+key+'1 = '+fmt(s.one[key])+' m / '+key+'2 = '+fmt(s.two[key])+' m / T = '+fmt(p.T)+' s';
}
export function inclineGraphic(p,u){
 const s=inclineState(p,u),scale=100/Math.max(p.e2,2*p.e2-p.x0,Math.abs(2*p.e1-p.x0),p.x0);
 const panel=(z,ay,label,color)=>{
 const ax=43,theta=Math.asin(z.sin)*180/Math.PI,base=103+scale*z.x,rail=265;
 const path=Array.from({length:15},(_,i)=>{const x=7+(base-25)*i/14,y=i===0||i===14?-11:(i%2?-18:-4);return (i?'L':'M')+x.toFixed(2)+' '+y;}).join('');
 return '<g transform="translate('+ax+' '+ay+') rotate('+theta+')"><path d="M0 0H'+rail+'M0 -25V0" fill="none" stroke="#52616b" stroke-width="2"/><path d="'+path+'L'+(base-10)+' -11" stroke="'+color+'" stroke-width="1.7" fill="none"/><rect data-incline-block="'+label+'" x="'+(base-10)+'" y="-23" width="20" height="23" rx="2" fill="'+color+'" stroke="#344658"/><path d="M103 0V14M'+(103+scale*z.e)+' 0V14" stroke="#718096" stroke-dasharray="2 2"/></g><text x="14" y="'+(ay-13)+'" font-size="14" fill="'+color+'">試行'+label+'（sinθ = '+z.sin.toFixed(2)+'）</text>';
 };
 return '<svg viewBox="0 0 350 352" role="img" aria-label="二つの固定斜面を別々の試行として表示。ばねにつないだ物体が斜面に沿って運動する。">'+panel(s.one,38,1,'#216b99')+panel(s.two,139,2,'#a4521c')+'<text x="12" y="342" font-size="12" fill="#263746">破線目盛：自然長位置・各つり合い位置</text></svg>';
}
export function inclineGraph(p,u,relative=false){
 const key=relative?'y':'x',s=inclineState(p,u),vals=[0,p.x0,p.e1,p.e2,2*p.e1-p.x0,2*p.e2-p.x0],amp=Math.max(Math.abs(p.x0-p.e1),Math.abs(p.x0-p.e2));
 const lo=relative?-amp*1.25:Math.min(...vals)-Math.max(.01,p.e2*.1),hi=relative?amp*1.25:Math.max(...vals)+Math.max(.01,p.e2*.1);
 const X=t=>53+280*t,Y=x=>191-151*(x-lo)/(hi-lo);
 const path=n=>Array.from({length:121},(_,i)=>{const f=i/120;return (i?'L':'M')+X(f).toFixed(2)+' '+Y(inclineState(p,f)[n][key]).toFixed(2);}).join('');
 const ticks=[0,.25,.5,.75,1].map((t,i)=>'<path d="M'+X(t)+' 191v5" stroke="#52616b"/><text x="'+X(t)+'" y="211" text-anchor="middle">'+['0','1/4','1/2','3/4','1'][i]+'</text>').join('');
 const levels=[...new Set(relative?[-amp,0,amp]:[0,p.e1,p.x0,p.e2,2*p.e1-p.x0,2*p.e2-p.x0].map(x=>Math.round(x*1e8)/1e8))].sort((a,b)=>a-b);
 const grid=levels.map(x=>'<path d="M53 '+Y(x)+'H333" stroke="#aebbc3" stroke-dasharray="3 4"/><text x="47" y="'+(Y(x)+4)+'" text-anchor="end">'+x.toFixed(2)+'</text>').join('');
 return '<svg viewBox="0 0 350 232" role="img" aria-label="'+(relative?'つり合いからの変位':'自然長からの位置')+'を時間に対して描いた二つの曲線。"><path d="M53 32V191H333" stroke="#52616b" fill="none"/><g font-size="12" fill="#263746">'+grid+ticks+'<text x="8" y="19">'+key+' (m)</text><text x="333" y="227" text-anchor="end">t/T</text><text x="98" y="19" fill="#216b99">試行1 実線</text><text x="210" y="19" fill="#a4521c">試行2 破線</text></g><path d="'+path('one')+'" fill="none" stroke="#216b99" stroke-width="2"/><path d="'+path('two')+'" fill="none" stroke="#a4521c" stroke-width="2" stroke-dasharray="6 4"/><path d="M'+X(u)+' 32V191" stroke="#718096" stroke-dasharray="2 3"/><circle cx="'+X(u)+'" cy="'+Y(s.one[key])+'" r="4" fill="#216b99"/><rect x="'+(X(u)-3)+'" y="'+(Y(s.two[key])-3)+'" width="6" height="6" fill="#a4521c"/></svg>';
}
export function inclineAnimation(a){
 const p=inclineParams(a.params);
 return '<section class="animation" data-animation-kind="incline-spring" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="斜面ばねの二試行の比較"><h4>斜面の角度と振動</h4><figure><div data-incline-motion>'+inclineGraphic(p,0)+'</div><div data-incline-graph>'+inclineGraph(p,0)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 t/T <input data-time type="range" min="0" max="1" step="0.001" value="0"></label><label>位置の基準 <select data-incline-origin><option value="natural">自然長</option><option value="equilibrium">つり合い</option></select></label></div><output data-state aria-live="off">'+esc(inclineOutput(p,0))+'</output><p>'+esc(a.caption)+'</p><p>'+esc(a.learningGoal)+'</p></section>';
}
