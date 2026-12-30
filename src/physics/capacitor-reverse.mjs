export function reverseParams(p,ratio=p.ratio,stage=1){
 if(![p.m,p.b,p.q0,p.R,p.duration,ratio].every(x=>Number.isFinite(x)&&x>0)||![1,2].includes(stage))throw new RangeError('capacitor reverse parameters');
 const C=ratio*p.m/(p.b*p.b),k=1/C+p.b*p.b/p.m,tau=p.R/k;
 const v1=p.b*p.q0/(p.m+C*p.b*p.b),q1=C*p.b*v1;
 const vi=stage===1?0:v1,qi=stage===1?p.q0:-q1,P=p.m*vi+p.b*qi;
 const vf=P/(p.m+C*p.b*p.b),qf=C*p.b*vf;
 return {...p,C,ratio,stage,tau,k,vi,qi,vf,qf,P};
}
export function reverseState(p,f){
 if(!Number.isFinite(f)||f<0||f>1)throw new RangeError('progress');
 const t=6*p.tau*f,e=Math.exp(-t/p.tau),q=p.qf+(p.qi-p.qf)*e,v=(p.P-p.b*q)/p.m,I=(q/p.C-p.b*v)/p.R;
 const K=p.m*v*v/2,U=q*q/(2*p.C),H=p.k*(p.qi-p.qf)**2*(1-e*e)/2;
 const x=p.vf*t+(p.vi-p.vf)*p.tau*(1-e);
 return {t,q,v,I,K,U,H,x};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const n=x=>Number(x).toFixed(3);
export function reverseOutput(p,z){return '操作'+p.stage+' ｜ t = '+n(z.t)+' s ｜ v = '+n(z.v)+' m/s ｜ q = '+n(z.q)+' C ｜ I = '+n(z.I)+' A ｜ 発熱 '+n(z.H)+' J ｜ 定常速度 '+n(p.vf)+' m/s';}
export function reverseGraphic(p,z){
 const xmax=6*p.tau*(Math.abs(p.vi)+Math.abs(p.vf)+.001),x=220+100*z.x/xmax,dir=z.I>=0?-1:1;
 return '<svg viewBox="0 0 400 166" role="img" aria-label="各操作開始位置からの棒の変位と電流方向、極板電荷"><g fill="none" stroke="#536578" stroke-width="2"><path d="M46 38H93l5 -5 8 10 8 -10 8 10 5 -5H374M46 125H374M46 38V73M46 91V125M29 73H63M29 91H63"/><path d="M220 33V135" stroke-dasharray="3 4" opacity=".5"/></g><rect data-reverse-rod x="'+n(x-5)+'" y="38" width="10" height="87" fill="#195f99"/><path d="M'+n(x+17)+' '+(82-25*dir)+'V'+(82+25*dir)+'l-5 '+(-7*dir)+'m5 '+(7*dir)+' 5 '+(-7*dir)+'" stroke="#a4521c" stroke-width="2.5" fill="none"/><g fill="#263746" font-size="12"><text x="6" y="70">'+(z.q>=0?'−':'+')+'</text><text x="6" y="102">'+(z.q>=0?'+':'−')+'</text><text x="73" y="86">C</text><text x="108" y="23">R</text><text x="100" y="65">⊙ B</text><text x="100" y="112">⊙</text><text x="220" y="150" text-anchor="middle">開始位置</text><text x="278" y="23">操作'+p.stage+'（模式図）</text></g></svg>';
}
export function reverseGraph(p,z){
 const vmax=Math.max(Math.abs(p.vi),Math.abs(p.vf),.01),X=f=>48+321*f,Y=v=>88-65*v/vmax;
 const line=Array.from({length:81},(_,i)=>(i?'L':'M')+n(X(i/80))+' '+n(Y(reverseState(p,i/80).v))).join(' ');
 return '<svg viewBox="0 0 400 180" role="img" aria-label="各接続後の速度の時間変化と定常速度"><g stroke="#536578" fill="none"><path d="M48 16V159M48 88H380l-6-3m6 3-6 3"/><path d="M48 '+n(Y(p.vf))+'H369" stroke-dasharray="4 4" opacity=".65"/></g><path d="'+line+'" stroke="#195f99" fill="none" stroke-width="3"/><circle cx="'+n(X(z.t/(6*p.tau)))+'" cy="'+n(Y(z.v))+'" r="4" fill="#a4521c"/><g font-size="12" fill="#263746"><text x="5" y="13">v (m/s)</text><text x="32" y="92">0</text><text x="4" y="27">'+n(vmax)+'</text><text x="4" y="157">'+n(-vmax)+'</text><text x="48" y="174">0</text><text x="329" y="174">6τ</text><text x="376" y="112">t</text><text x="275" y="'+(Y(p.vf)<35?Y(p.vf)+15:Y(p.vf)-7)+'">定常値</text></g></svg>';
}
export function reverseAnimation(a){
 const p=reverseParams(a.params),z=reverseState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="capacitor-reverse" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>コンデンサーの接続と反転</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-reverse-device>'+reverseGraphic(p,z)+'</div></figure><div class="controls"><label>容量比 r <select data-reverse-ratio>'+p.ratios.map(r=>'<option value="'+r+'"'+(r===p.ratio?' selected':'')+'>'+r+'</option>').join('')+'</select></label><label>接続操作 <select data-reverse-stage><option value="1">操作1：初回</option><option value="2">操作2：極性反転</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+reverseOutput(p,z)+'</output><div data-reverse-graph>'+reverseGraph(p,z)+'</div><p>'+esc(a.caption)+'</p></section>';
}
