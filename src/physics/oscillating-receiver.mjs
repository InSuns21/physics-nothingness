// Stationary source to the left of a receiver on a frictionless spring. SI units.
export function receiverParams(p){
 if(!['A','L','T','c','f0','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.L<=p.A||2*Math.PI*p.A/p.T>=p.c)throw RangeError('oscillating receiver parameters');
 return p;
}
export function receiverState(p,t){
 if(!Number.isFinite(t)||t<0||t>p.T)throw RangeError('time outside one period');
 const w=2*Math.PI/p.T,x=-p.A*Math.cos(w*t),v=p.A*w*Math.sin(w*t),f=p.f0*(1-v/p.c),lambda=p.c/p.f0;
 return {t,x,v,f,lambda,N:p.f0*t-(x+p.A)/lambda};
}
export function receiverCycles(p,t1,t2){
 if(!Number.isFinite(t1)||!Number.isFinite(t2)||t1<0||t2<=t1||t2>p.T)throw RangeError('time interval');
 return receiverState(p,t2).N-receiverState(p,t1).N;
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const fixed=(v,n=3)=>(Math.abs(v)<.5*10**(-n)?0:v).toFixed(n);
export function receiverOutput(s){
 return '時刻 '+fixed(s.t)+' s / x = '+fixed(s.x)+' m / v = '+fixed(s.v)+' m/s / f = '+fixed(s.f)+' Hz / N = '+fixed(s.N);
}
function spring(x,end,y){
 let d='M'+x+' '+y+'H'+(x+5);
 for(let i=1;i<=14;i++)d+='L'+(x+5+(end-x-10)*i/15).toFixed(2)+' '+(y+(i%2?-7:7));
 return d+'L'+(end-5)+' '+y+'H'+end;
}
export function receiverGraphic(p,t){
 const s=receiverState(p,t),source=32,wall=366,scale=Math.min(150/p.L, (wall-source-54)/(p.L+p.A)),eq=source+p.L*scale,rx=eq+s.x*scale;
 const phase=p.f0*t-Math.floor(p.f0*t),spacing=s.lambda*scale;
 let waves='';
 for(let j=0;j<Math.min(400,Math.ceil((wall-source)/spacing)+1);j++){
   const x=source+(j+phase)*spacing;
   if(x>source+1&&x<wall-3)waves+='<path d="M'+fixed(x,2)+' 30V67" stroke="#98b8cc" stroke-width="1.5"/>';
 }
 return '<svg viewBox="0 0 400 140" role="img" aria-label="固定音源からの波面の瞬間像と単振動する受信器。"><g fill="none" stroke="#435462" stroke-width="2"><path d="M12 110H'+wall+'V23"/><path d="M366 30l10-8m-10 23 10-8m-10 23 10-8m-10 23 10-8m-10 23 10-8"/><path d="M13 42h8l11-9v36l-11-9H13z" fill="#f2dfbc"/><path d="M24 69V110"/>'+waves+'<path d="M'+eq+' 70V122" stroke="#9aabb5" stroke-dasharray="4 3"/><rect x="'+(rx-20)+'" y="81" width="40" height="29" rx="2" fill="#e4edf4"/><path d="'+spring(rx+20,wall,95)+'"/><path d="M'+rx+' 81V51"/><circle data-receiver-point cx="'+rx+'" cy="51" r="5" fill="#195f99" stroke="white"/></g><g font-size="13" fill="#263746" text-anchor="middle"><text x="26" y="19">音源</text><text x="'+rx+'" y="20" data-receiver-label="">受信器</text><text x="'+eq+'" y="135" class="svg-math-label">x<tspan font-style="normal">=0</tspan></text><text x="335" y="78">ばね</text></g></svg>';
}
export function receiverGraph(p,t){
 const s=receiverState(p,t),X=t=>85+282*t/p.T,Y=(v,row)=>43+row*52-19*v,w=2*Math.PI/p.T;
 const rows=[{label:'x<tspan font-style="normal">/</tspan>A',fn:q=>-Math.cos(w*q),value:s.x/p.A},{label:'v<tspan font-style="normal">/(</tspan>Aω<tspan font-style="normal">)</tspan>',fn:q=>Math.sin(w*q),value:s.v/(p.A*w)},{label:'Δf<tspan font-style="normal">/</tspan>Δf<tspan baseline-shift="sub" class="svg-math-script" font-style="normal">max</tspan>',fn:q=>-Math.sin(w*q),value:(s.f-p.f0)/(p.f0*p.A*w/p.c)}];
 const curves=rows.map((row,i)=>{
 const y=Y(0,i),points=Array.from({length:81},(_,j)=>fixed(X(p.T*j/80),2)+','+fixed(Y(row.fn(p.T*j/80),i),2)).join(' ');
 return '<path d="M85 '+(y-21)+'V'+(y+21)+'H367M85 '+y+'H367" stroke="#b0bcc3" fill="none"/><polyline points="'+points+'" fill="none" stroke="#195f99" stroke-width="2"/><text x="79" y="'+(y+4)+'" text-anchor="end" class="svg-math-label">'+row.label+'</text><circle data-receiver-graph-point="'+i+'" cx="'+X(t)+'" cy="'+Y(row.value,i)+'" r="4" fill="#a05a1b" stroke="white"/>';
 }).join('');
 return '<svg viewBox="0 0 400 211" role="img" aria-label="変位、速度、受信振動数の変化を共通時間軸で示す正規化グラフ。"><g fill="#263746" font-size="12"><text x="85" y="12">縦軸：各振幅で規格化（−1〜1）</text>'+[0,.25,.5,.75,1].map((z,i)=>'<path d="M'+X(p.T*z)+' 22V168" stroke="#c5ced4" stroke-dasharray="4 3"/><text x="'+X(p.T*z)+'" y="188" text-anchor="middle" class="svg-math-label">'+['<tspan class="svg-math-upright">0</tspan>','T<tspan font-style="normal">/4</tspan>','T<tspan font-style="normal">/2</tspan>','<tspan font-style="normal">3</tspan>T<tspan font-style="normal">/4</tspan>','T'][i]+'</text>').join('')+curves+'<path d="M'+X(t)+' 22V168" stroke="#a05a1b" stroke-dasharray="3 3"/><text x="382" y="203" text-anchor="end">時刻 <tspan class="svg-math-label">t</tspan></text></g></svg>';
}
export function receiverAnimation(a){
 const p=receiverParams(a.params),s=receiverState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="oscillating-receiver" data-animation="'+esc(JSON.stringify(p))+'" aria-label="単振動する受信器"><h4>受信器の単振動と振動数</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-receiver-graphic>'+receiverGraphic(p,0)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">初期値</button><label class="slider-label">時刻 (s) <input aria-label="時刻 (s)" data-time type="range" min="0" max="'+p.T+'" step="'+p.T/20000+'" value="0"></label></div><output data-state aria-live="off">'+esc(receiverOutput(s))+'</output><figure class="animation-graph"><div data-receiver-graph>'+receiverGraph(p,0)+'</div></figure><p>'+esc(a.caption)+'</p></section>';
}
