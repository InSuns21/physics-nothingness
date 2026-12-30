// Ideal plate model: pF, μm, V, pC, μN. The sweep is displacement control, not time integration.
export function stabilityParams(p){
 if(!p||!['C0','d0','k','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0))throw new RangeError('capacitor stability parameters');
 return {...p};
}
export function stabilityLimits(p){
 const Vc=Math.sqrt(8*p.k*p.d0**2/(27*p.C0)),uc=1/3,Qc=1.5*p.C0*Vc;
 return {Vc,uc,Qc,xc:p.d0/3,Fc:p.k*p.d0/3};
}
export function stabilityState(p,u,mode='low'){
 if(!Number.isFinite(u)||u<0||u>0.65||!['low','critical','charge'].includes(mode))throw new RangeError('capacitor stability state');
 const {Vc,Qc}=stabilityLimits(p),C=p.C0/(1-u),V=mode==='charge'?Qc/C:Vc*(mode==='low'?.9:1),Q=mode==='charge'?Qc:C*V;
 const Fe=Q**2/(2*p.C0*p.d0),Fs=p.k*p.d0*u,net=Fe-Fs;
 return {u,x:p.d0*u,gap:p.d0*(1-u),mode,C,V,Q,Fe,Fs,net};
}
const fmt=x=>(Math.abs(x)<1e-8?0:x).toFixed(2);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function stabilityOutput(s){return '変位 '+fmt(s.x)+' μm ／ 残り '+fmt(s.gap)+' μm ／ 電圧 '+fmt(s.V)+' V ／ 電荷 '+fmt(s.Q)+' pC ／ 静電力 '+fmt(s.Fe)+' μN ／ ばね力 '+fmt(s.Fs)+' μN ／ 合力 '+fmt(s.net)+' μN（右正）';}
export function stabilityGraphic(p,s){
 const X=u=>54+292*u/.65, Y=F=>273-118*F/(1.3*p.k*p.d0);
 const path=mode=>Array.from({length:66},(_,i)=>{const u=i/100;const a=stabilityState(p,u,s.mode);return (i?'L':'M')+X(u).toFixed(2)+' '+Y(mode==='spring'?a.Fs:a.Fe).toFixed(2);}).join(' ');
 const xm=170+116*s.u,far=298,net=Math.abs(s.net)<1e-8?'つり合い':s.net>0?'合力：右向き':'合力：左向き';
 return '<svg viewBox="0 0 400 318" role="img" aria-label="可動板の位置、静電力とばね力の変位グラフ、現在の合力"><g fill="none" stroke="#435462" stroke-width="2"><path d="M28 32V98M28 65H42l7-8 10 16 10-16 10 16 10-16 10 16 7-8H'+xm+'"/><path d="M170 28V103" stroke-dasharray="4 3"/><path d="M166 103H310"/><path d="M'+(xm+6)+' 112H'+far+'M'+(xm+6)+' 108v8M'+far+' 108v8"/></g><rect data-stability-plate x="'+xm+'" y="35" width="10" height="65" fill="#cce4f1" stroke="#195f99"/><rect x="'+far+'" y="35" width="10" height="65" fill="#e1e8ec" stroke="#435462"/><g font-size="13" fill="#263746"><text x="28" y="20">ばね</text><text x="162" y="20">原位置</text><text x="298" y="20">固定板</text><text x="'+((xm+6+far)/2)+'" y="128" text-anchor="middle">すき間</text><text x="28" y="144">'+net+'</text><text x="54" y="154">力 (μN)</text></g><path d="M54 160V273H358" fill="none" stroke="#435462"/><path d="M'+X(1/3)+' 160V273" stroke="#8395a2" stroke-dasharray="4 3"/><path d="'+path('spring')+'" stroke="#435462" stroke-width="2.5" fill="none"/><path d="'+path('electric')+'" stroke="#195f99" stroke-width="2.5" stroke-dasharray="6 3" fill="none"/><path d="M'+X(s.u)+' 160V273" stroke="#9b4d19" stroke-dasharray="3 3"/><circle cx="'+X(s.u)+'" cy="'+Y(s.Fe)+'" r="4" fill="#195f99"/><circle cx="'+X(s.u)+'" cy="'+Y(s.Fs)+'" r="4" fill="#435462"/><g font-size="12" fill="#263746"><text x="47" y="277" text-anchor="end">0</text><text x="47" y="'+(Y(p.k*p.d0)+4)+'" text-anchor="end">'+fmt(p.k*p.d0)+'</text><text x="'+X(1/3)+'" y="291" text-anchor="middle">1/3</text><text x="346" y="291" text-anchor="middle">0.65</text><text x="358" y="305" text-anchor="end">u</text><path d="M62 305h18" stroke="#435462" stroke-width="2.5"/><text x="85" y="309">ばね力</text><path d="M165 305h18" stroke="#195f99" stroke-width="2.5" stroke-dasharray="6 3"/><text x="189" y="309">静電力</text></g></svg>';
}
export function stabilityAnimation(a){
 const p=stabilityParams(a.params),s=stabilityState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="capacitor-stability" data-animation="'+esc(JSON.stringify(p))+'"><h4>すき間とつり合いの比較</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-stability-graphic>'+stabilityGraphic(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>条件 <select data-stability-mode><option value="low">限界未満（電圧一定）</option><option value="critical">限界電圧一定</option><option value="charge">限界位置で切断（電荷一定）</option></select></label><label class="slider-label">変位割合 u <input data-time type="range" min="0" max="0.65" step="0.001" value="0"></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button></div><output data-state aria-live="off">'+esc(stabilityOutput(s))+'</output></section>';
}
