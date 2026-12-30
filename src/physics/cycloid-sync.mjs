export function syncParams(p,mode=p.mode,s2=p.s2){
 if(!['sync','same'].includes(mode)||![p.g,p.R1,p.R2,p.s1,s2,p.duration].every(x=>Number.isFinite(x)&&x>0)||!(p.R1<p.R2&&p.s1<4*p.R1&&s2<4*p.R2))throw new RangeError('cycloid parameters');
 const tau1=Math.PI*Math.sqrt(p.R1/p.g),tau2=Math.PI*Math.sqrt(p.R2/p.g),release1=mode==='sync'?tau2-tau1:0;
 return {...p,mode,s2,tau1,tau2,release1,arrival1:release1+tau1,arrival2:tau2};
}
export function cycloidPoint(R,s){
 if(!(R>0)||!Number.isFinite(s)||Math.abs(s)>=4*R)throw new RangeError('cycloid arc length');
 const theta=2*Math.asin(s/(4*R));
 return {x:R*(theta+Math.sin(theta)),h:R*(1-Math.cos(theta))};
}
function bead(g,R,A,release,t){
 const w=Math.sqrt(g/(4*R)),tau=Math.PI/(2*w),u=t-release;
 if(u<0)return {s:A,speed:0,phase:'保持中'};
 if(u>=tau-1e-12)return {s:0,speed:A*w,phase:'到着'};
 return {s:A*Math.cos(w*u),speed:A*w*Math.sin(w*u),phase:'滑走中'};
}
export function syncState(p,f){
 if(!Number.isFinite(f)||f<0||f>1)throw new RangeError('progress');
 const t=f*p.tau2;
 return {t,one:bead(p.g,p.R1,p.s1,p.release1,t),two:bead(p.g,p.R2,p.s2,0,t)};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const n=x=>Number(x).toFixed(3),f=x=>Number(x).toFixed(2);
function point(R,s,cx){const a=cycloidPoint(R,s);return [cx+29*a.x/R,102-29*a.h/R];}
function track(cx){return Array.from({length:81},(_,i)=>{const [x,y]=point(1,-3.99+7.98*i/80,cx);return (i?'L':'M')+n(x)+' '+n(y);}).join(' ');}
export function syncGraphic(p,z){
 const [x1,y1]=point(p.R1,z.one.s,103),[x2,y2]=point(p.R2,z.two.s,297);
 return '<svg viewBox="0 0 400 154" role="img" aria-label="二本のレールを滑る小球。到着後は最低点の記録"><path d="'+track(103)+'" stroke="#344454" stroke-width="3" fill="none"/><path d="'+track(297)+'" stroke="#344454" stroke-width="3" fill="none"/><path d="M12 102H388" stroke="#64748b" stroke-dasharray="3 4"/><circle data-cycloid-one cx="'+n(x1)+'" cy="'+n(y1)+'" r="6" fill="#195f99" stroke="#fff" stroke-width="1.5"/><circle data-cycloid-two cx="'+n(x2)+'" cy="'+n(y2)+'" r="6" fill="#a4521c" stroke="#fff" stroke-width="1.5"/><g font-size="12" fill="#263746" text-anchor="middle"><text x="103" y="15">レール1</text><text x="297" y="15">レール2</text><text x="103" y="122">'+z.one.phase+'</text><text x="297" y="122">'+z.two.phase+'</text><text x="200" y="145">各レールの縮尺は異なる</text></g></svg>';
}
export function syncGraph(p,z){
 const max=Math.max(p.s1,p.s2),X=t=>47+321*t/p.tau2,Y=s=>158-121*s/max;
 const line=(key,end)=>Array.from({length:101},(_,i)=>{const t=end*i/100,s=syncState(p,Math.min(1,t/p.tau2))[key].s;return (i?'L':'M')+n(X(t))+' '+n(Y(s));}).join(' ');
 const marker=(key,c)=>{const time=key==='one'?Math.min(z.t,p.arrival1):z.t;return '<circle cx="'+n(X(time))+'" cy="'+n(Y(z[key].s))+'" r="4" fill="'+c+'" stroke="#fff"/>';};
 return '<svg viewBox="0 0 400 208" role="img" aria-label="共通時刻に対する二つの弧長のグラフ。各線は最初の到着まで"><path d="M47 158H380l-6-3m6 3-6 3M47 158V24l-3 6m3-6 3 6" stroke="#64748b" fill="none"/><path d="'+line('one',p.arrival1)+'" stroke="#195f99" stroke-width="2.5" fill="none"/><path d="'+line('two',p.arrival2)+'" stroke="#a4521c" stroke-width="2.5" fill="none"/><path d="M'+n(X(z.t))+' 24V158" stroke="#64748b" stroke-dasharray="4 4"/>'+marker('one','#195f99')+marker('two','#a4521c')+'<g font-size="12" fill="#263746"><text x="7" y="17">s (m)</text><text x="8" y="41">'+f(max)+'</text><text x="33" y="175">0</text><text x="367" y="175" text-anchor="end">'+n(p.tau2)+'</text><text x="351" y="191">t (s)</text><text x="57" y="202" fill="#195f99">小球1</text><text x="123" y="202" fill="#a4521c">小球2</text><text x="195" y="202">到着時刻を比較</text></g></svg>';
}
export function syncOutput(p,z){return 't = '+n(z.t)+' s ｜ 小球1 '+z.one.phase+'（s = '+f(z.one.s)+' m）｜ 小球2 '+z.two.phase+'（s = '+f(z.two.s)+' m）｜ 到着予定 '+n(p.arrival1)+' s / '+n(p.arrival2)+' s';}
export function syncAnimation(a){
 const p=syncParams(a.params),z=syncState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="cycloid-sync" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>二つのレールの到着時刻</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-cycloid-device>'+syncGraphic(p,z)+'</div></figure><div class="controls"><label>放出操作 <select data-cycloid-mode><option value="sync"'+(p.mode==='sync'?' selected':'')+'>時間差で離す</option><option value="same"'+(p.mode==='same'?' selected':'')+'>同時に離す</option></select></label><label>小球2の初期弧長 <select data-cycloid-amplitude>'+p.s2Choices.map(s=>'<option value="'+s+'"'+(s===p.s2?' selected':'')+'>'+f(s)+' m</option>').join('')+'</select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+syncOutput(p,z)+'</output><div data-cycloid-graph>'+syncGraph(p,z)+'</div><p>'+esc(a.caption)+'</p></section>';
}
