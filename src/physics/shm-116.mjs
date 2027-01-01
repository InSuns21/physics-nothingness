export function params(p){
 for(const key of ['L','F','m','V','N','muS','muK','duration']) if(!Number.isFinite(p[key])||p[key]<=0)throw new RangeError(key);
 if(p.muK>=p.muS)throw new RangeError('static friction');
 return p;
}
export function model(p,N=p.N){
 params({...p,N});
 const k=4*p.F/p.L,omega=Math.sqrt(k/p.m),b=p.muS*N/k,d=p.muK*N/k,u=b-d,c=d-u,A=Math.hypot(u,p.V/omega),alpha=Math.atan(omega*u/p.V),tau=(2*Math.PI-2*alpha)/omega,stick=2*u/p.V,T=tau+stick,Q=p.muK*N*p.V*T;
 return {k,omega,b,c,d,u,A,alpha,tau,stick,T,Q,N,V:p.V};
}
export function state(q,t){
 if(!Number.isFinite(t)||t<0)throw new RangeError('time');
 let z=t%q.T;if(q.T-z<1e-12)z=0;
 if(z<q.tau){const phi=q.alpha+q.omega*z;return {t,x:q.d+q.A*Math.sin(phi),v:q.omega*q.A*Math.cos(phi),phase:'滑走',f:q.k*q.d};}
 const x=q.c+q.V*(z-q.tau);return {t,x,v:q.V,phase:'固着',f:q.k*x};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const fmt=x=>x.toFixed(3);
const lab=(x,y,s)=>'<text x="'+x+'" y="'+y+'" font-size="13">'+s+'</text>';
const math=(x,y,s)=>'<text x="'+x+'" y="'+y+'" style="font-family:Times New Roman,Liberation Serif,Times,serif;font-style:italic;font-size:15px">'+s+'</text>';
export function output(q,s){return '時刻 '+fmt(s.t)+' s ／ '+s.phase+' ／ x = '+fmt(s.x)+' m ／ v = '+fmt(s.v)+' m/s ／ 周期 '+fmt(q.T)+' s ／ 発熱 '+(1000*q.Q).toFixed(2)+' mJ';}
export function motion(q,s){
 const scale=1150,x=220+s.x*scale,y=66-s.x*scale;
 let ticks='';for(let i=0;i<19;i++){let xx=35+((i*21+s.t*q.V*scale)%370);ticks+='<path d="M'+xx+' 184v5" stroke="#64748b"/>';}
 return '<svg viewBox="0 0 440 242" role="img" aria-label="糸の中央の箱と上部ベルト。固着と滑走で箱が往復する。"><path d="M34 66H406" stroke="#64748b" stroke-dasharray="4 4"/><path d="M34 66L220 '+y+' 406 66" stroke="#195f99" stroke-width="3" fill="none"/><path d="M34 30V100M406 30V100" stroke="#526575" stroke-width="3"/><rect x="205" y="'+(y-13)+'" width="30" height="26" fill="#dce7f1" stroke="#344454"/><path d="M245 66V23l-4 8m4 -8 4 8" stroke="#526575" fill="none"/>'+math(253,32,'x')+lab(10,17,'上面')+'<rect x="28" y="138" width="384" height="52" rx="26" fill="none" stroke="#526575" stroke-width="4"/><circle cx="54" cy="164" r="19" fill="none" stroke="#526575"/><circle cx="386" cy="164" r="19" fill="none" stroke="#526575"/>'+ticks+'<path d="M82 177h55l-8 -4m8 4 -8 4" stroke="#526575" fill="none"/>'+math(106,172,'V')+'<rect x="'+(x-15)+'" y="192" width="30" height="28" fill="#dce7f1" stroke="#344454"/><path d="M20 220H420" stroke="#526575" stroke-width="3"/>'+lab(10,128,'側面')+lab(160,238,'変位を拡大表示')+'</svg>';
}
export function graph(q,s){
 const total=2*q.T,max=Math.max(q.V,q.omega*q.A),px=t=>53+352*t/total,py=v=>87-59*v/max;
 const samples=Array.from({length:321},(_,i)=>{const t=total*i/320;return px(t).toFixed(2)+','+py(state(q,t).v).toFixed(2);}).join(' ');
 const lines=[q.tau,q.T,q.T+q.tau].map(t=>'<path d="M'+px(t)+' 15V151" stroke="#64748b" stroke-dasharray="4 4"/>').join('');
 return '<svg viewBox="0 0 440 180" role="img" aria-label="箱の速度の2周期分のグラフ。固着中はベルト速度と一致する。"><path d="M53 14V151H417M53 87H417" stroke="#526575" fill="none"/><path d="M53 '+py(q.V)+'H405" stroke="#64748b" stroke-dasharray="3 3"/>'+lines+'<polyline points="'+samples+'" fill="none" stroke="#195f99" stroke-width="2.5"/><path d="M'+px(s.t)+' 15V151" stroke="#a4521c"/><circle cx="'+px(s.t)+'" cy="'+py(s.v)+'" r="4" fill="#a4521c"/>'+math(5,13,'v <tspan font-style="normal">(m/s)</tspan>')+lab(8,py(q.V)+4,q.V.toFixed(2))+lab(31,91,'0')+lab(44,165,'0')+lab(px(q.T)-14,165,fmt(q.T))+lab(374,165,fmt(total))+math(405,177,'t <tspan font-style="normal">(s)</tspan>')+'</svg>';
}
export function animation(a){
 const p=params(a.params),q=model(p),s=state(q,0);
 return '<section class="animation animation-focus" data-animation-kind="shm-116" data-animation="'+esc(JSON.stringify(p))+'"><h4>糸と箱の固着・滑走</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+motion(q,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>リセット</button><label class="slider-label">時刻 <input type="range" data-time min="0" max="1" step="0.001" value="0"></label><label>押付力 (N) <select data-normal><option value="0.5">0.5</option><option value="1" selected>1.0</option><option value="2">2.0</option></select></label></div><output data-state aria-live="off">'+esc(output(q,s))+'</output><figure class="animation-graph"><div data-graph>'+graph(q,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
