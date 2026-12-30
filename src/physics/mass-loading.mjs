export function loadingParams(p){
 if(!p||!['M','m','k','A','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!Number.isFinite(p.ratio)||p.ratio<0||p.ratio>1)throw new RangeError('loading params');
 const {M,m,k,A,ratio}=p,r=M/(M+m),a=A*ratio,w=Math.sqrt(k/M),wp=Math.sqrt(k/(M+m)),v=-w*Math.sqrt(Math.max(0,A*A-a*a)),vp=r*v,B=Math.hypot(a,vp/wp),D=k*(A*A-B*B)/2,T=2*Math.PI/w,Tp=2*Math.PI/wp,start=-T/4,end=Tp;
 return {...p,r,a,w,wp,v,vp,B,D,T,Tp,start,end,event:-start/(end-start)};
}
export function loadingState(p,t,side='after'){
 if(!Number.isFinite(t)||t<p.start-1e-10||t>p.end+1e-10)throw new RangeError('loading time');
 const loaded=t>=0&&!(t===0&&side==='before'),w=loaded?p.wp:p.w,v0=loaded?p.vp:p.v,theta=w*t,x=p.a*Math.cos(theta)+v0/w*Math.sin(theta),v=-p.a*w*Math.sin(theta)+v0*Math.cos(theta),mass=loaded?p.M+p.m:p.M;
 return {t,x,v,loaded,E:(mass*v*v+p.k*x*x)/2};
}
const f=n=>Math.abs(n)<0.00005?'0.00':n.toFixed(2),at=(p,q)=>q===p.event?0:p.start+q*(p.end-p.start),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function loadingOutput(p,q){const s=loadingState(p,at(p,q));return 't = '+f(s.t)+' s / '+(s.loaded?'載せた後':'載せる前')+' / x = '+f(s.x)+' m / v = '+f(s.v)+' m/s / E = '+f(s.E)+' J / B = '+f(p.B)+' m / T′ = '+f(p.Tp)+' s / D = '+f(p.D)+' J';}
export function loadingDevice(p,q){
 const s=loadingState(p,at(p,q)),c=205+100*s.x/p.A,left=c-30,dx=(left-30)/12,spring='M20 91H30'+Array.from({length:11},(_,i)=>'L'+f(30+(i+1)*dx)+' '+(i%2?101:81)).join('')+'L'+f(left)+' 91';
 return '<svg viewBox="0 0 390 165" role="img" aria-label="質量追加の前後の台車とばね"><path d="M20 32V125H375" stroke="#344454" stroke-width="2" fill="none"/><path d="'+spring+'" fill="none" stroke="#195f99" stroke-width="2"/><rect data-loading-cart x="'+f(left)+'" y="73" width="60" height="39" rx="3" fill="#d6e7ef" stroke="#344454"/><circle cx="'+f(c-19)+'" cy="118" r="7" fill="#64748b"/><circle cx="'+f(c+19)+'" cy="118" r="7" fill="#64748b"/><rect x="'+f(c-16)+'" y="'+(s.loaded?51:17)+'" width="32" height="22" fill="#f6e2c8" stroke="#a4521c"/>'+(!s.loaded?'<path d="M'+f(c)+' 42V66l-5-7m5 7 5-7" stroke="#a4521c" fill="none"/>':'')+'<path d="M205 130V142M105 130V142M305 130V142M85 136H342l-7-5m7 5-7 5" stroke="#64748b" fill="none"/><g font-size="12" fill="#263746" text-anchor="middle"><text x="'+f(c)+'" y="97">M</text><text x="'+f(c)+'" y="'+(s.loaded?66:32)+'">m</text><text x="105" y="155">−A</text><text x="205" y="155">O</text><text x="305" y="155">A</text></g></svg>';
}
export function loadingGraph(p,q){
 const X=t=>48+308*(t-p.start)/(p.end-p.start),Y=v=>83-54*v,curve=(a,b,key,side)=>Array.from({length:65},(_,i)=>{const t=a+(b-a)*i/64,s=loadingState(p,t,side);return(i?'L':'M')+f(X(t))+' '+f(Y(key==='x'?s.x/p.A:s.v/(p.A*p.w)));}).join(' '),t=at(p,q);
 return '<svg viewBox="0 0 390 174" role="img" aria-label="載せる前後の無次元変位と速度"><path d="M48 20V141H368M48 83H368" stroke="#64748b" fill="none"/><path d="M'+f(X(0))+' 20V141" stroke="#a4521c" stroke-dasharray="4 4"/><path d="'+curve(p.start,0,'x','before')+curve(0,p.end,'x','after')+'" stroke="#195f99" stroke-width="2" fill="none"/><path d="'+curve(p.start,0,'v','before')+curve(0,p.end,'v','after')+'" stroke="#a4521c" stroke-width="2" stroke-dasharray="4 2" fill="none"/><path d="M'+f(X(t))+' 20V141" stroke="#344454" stroke-width="1.5"/><g fill="#263746" font-size="11"><text x="43" y="32" text-anchor="end">1</text><text x="43" y="87" text-anchor="end">0</text><text x="43" y="140" text-anchor="end">−1</text><text x="48" y="157" text-anchor="middle">−T/4</text><text x="'+f(X(0))+'" y="157" text-anchor="middle">0</text><text x="356" y="157" text-anchor="end">T′</text><text x="48" y="12">青 x/A　茶 v/(Aω)　縦破線：載せる時刻</text><text x="369" y="140">t</text></g></svg>';
}
export function loadingAnimation(a){
 const p=loadingParams(a.params);
 return '<section class="animation" aria-label="振動中の質量追加" data-animation-kind="mass-loading" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>載せる位置を変える</h4><p>'+esc(a.learningGoal)+'</p><div data-loading-device>'+loadingDevice(p,0)+'</div><div class="controls"><label>載せる位置 a/A <select data-loading-ratio><option value="0">0（平衡点）</option><option value="0.6" selected>0.6</option><option value="1">1（端点）</option></select></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><button type="button" data-loading-event>載せた直後</button><label class="slider-label">経過時間の割合 <input data-time type="range" min="0" max="1" step="any" value="0"></label></div><output data-state aria-live="off">'+esc(loadingOutput(p,0))+'</output><div data-loading-graph>'+loadingGraph(p,0)+'</div><p class="caption">'+esc(a.caption)+'</p></section>';
}
