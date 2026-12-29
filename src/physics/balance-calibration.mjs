// SI units. Positive velocity upward; positive current left-to-right.
export function balanceParams(p){
 if(!['K','g','m0','m','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!Number.isFinite(p.offset)||!Array.isArray(p.speeds)||!p.speeds.length||!p.speeds.every(Number.isFinite)||!Array.isArray(p.ratios)||!p.ratios.length||!p.ratios.every(r=>Number.isFinite(r)&&r>0))throw new RangeError('params');
 return {...p};
}
export function calibrate(v,Uplus,Uminus){
 if(!Number.isFinite(v)||v<=0||![Uplus,Uminus].every(Number.isFinite))throw new RangeError('measurements');
 return {K:(Uplus-Uminus)/(2*v),offset:(Uplus+Uminus)/2};
}
export function balanceState(p,mode,v,ratio,loaded,x){
 if(!['velocity','force'].includes(mode)||!p.speeds.includes(v)||!p.ratios.includes(ratio)||typeof loaded!=='boolean'||!Number.isFinite(x)||x<0||x>1)throw new RangeError('state');
 const t=x*p.duration,Kf=p.K*ratio,deltaI=p.m*p.g/Kf,mass=p.m0+(loaded?p.m:0),I=mode==='force'?mass*p.g/Kf:0;
 return {mode,t,v:mode==='velocity'?v:0,z:mode==='velocity'?v*(t-p.duration/2):0,U:mode==='velocity'?p.K*v+p.offset:null,E:mode==='velocity'?p.K*v:null,I,deltaI,loaded,ratio,F:Kf*I,weight:mass*p.g,naive:p.K*deltaI/p.g,corrected:Kf*deltaI/p.g};
}
export function balanceOutput(s){
 return s.mode==='velocity'?'t = '+s.t.toFixed(2)+' s / v = '+s.v.toFixed(2)+' m/s / 表示電圧 = '+s.U.toFixed(3)+' V / I = 0 A（開回路）':'静止 / I = '+s.I.toFixed(3)+' A / 電磁力 = '+s.F.toFixed(3)+' N / 電流差 = '+s.deltaI.toFixed(3)+' A / 未補正質量 = '+s.naive.toFixed(3)+' kg / 補正質量 = '+s.corrected.toFixed(3)+' kg';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function balanceGraphic(p,mode,v,ratio,loaded,x){
 const s=balanceState(p,mode,v,ratio,loaded,x),maxV=Math.max(...p.speeds.map(Math.abs),.01),zscale=70/(maxV*p.duration/2),y=128-s.z*zscale,span=p.K*maxV+Math.abs(p.offset)+.02,X=v=>310+83*v/maxV,Y=u=>128-80*u/span;
 const direction=s.v>0?'↑':s.v<0?'↓':'静止',motion=mode==='velocity'?'<text x="33" y="'+y+'">'+direction+'</text>':'<path d="M111 '+(y-20)+'V'+(y-63)+'l-5 8m5-8 5 8M111 '+(y+9)+'V'+(y+52)+'l-5-8m5 8 5-8" stroke="#334155" stroke-width="2" fill="none"/><text x="125" y="'+(y-54)+'">電磁力</text><text x="125" y="'+(y+49)+'">重力</text>';
 return '<svg viewBox="0 0 430 262" role="img" aria-label="レール上の導体棒と速度対電圧のグラフ"><g font-size="13" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round"><text x="111" y="22" text-anchor="middle">'+(mode==='velocity'?'速度モード':'力モード')+'</text><path d="M58 43V214M164 43V214" stroke="#64748b" stroke-width="4"/><g fill="#64748b"><text x="78" y="53">⊗</text><text x="134" y="53">⊗</text><text x="78" y="209">⊗</text><text x="134" y="209">⊗</text></g><rect data-balance-rod x="53" y="'+(y-6)+'" width="116" height="12" rx="2" fill="#b98b43" stroke="#334155"/>'+(mode==='force'&&loaded?'<rect x="93" y="'+(y-24)+'" width="36" height="18" fill="#cbd5e1" stroke="#334155"/>':'')+motion+'<text x="111" y="239" text-anchor="middle">'+(mode==='velocity'?'開回路（I = 0）':'電流は左 → 右')+'</text><text x="310" y="22" text-anchor="middle">速度モードの校正直線</text><path d="M215 128H404M310 34V222" stroke="#334155" fill="none"/><path d="M'+X(-maxV)+' '+Y(p.offset-p.K*maxV)+'L'+X(maxV)+' '+Y(p.offset+p.K*maxV)+'" stroke="#195f99" stroke-width="2.5" fill="none"/><circle cx="310" cy="'+Y(p.offset)+'" r="3.5" fill="#a64b21"/><text x="316" y="'+(Y(p.offset)-9)+'">ずれ</text>'+(mode==='velocity'?'<circle data-balance-point cx="'+X(v)+'" cy="'+Y(s.U)+'" r="5" fill="#195f99" stroke="white"/>':'')+'<text x="224" y="145" text-anchor="middle">−'+maxV.toFixed(2)+'</text><text x="310" y="145" text-anchor="middle">0</text><text x="393" y="145" text-anchor="middle">'+maxV.toFixed(2)+'</text><text x="398" y="163" text-anchor="end">v (m/s)</text><text x="316" y="43">U (V)</text><text x="310" y="239" text-anchor="middle">'+(mode==='velocity'?'表示 U = Kv + d':'力モード係数 / 速度モード係数 = '+ratio.toFixed(2))+'</text></g></svg>';
}
export function balanceAnimation(a){
 const p=balanceParams(a.params),v=p.speeds.find(x=>x>0)??p.speeds[0],r=p.ratios[0],opts=(xs,sel)=>xs.map(x=>'<option value="'+x+'"'+(x===sel?' selected':'')+'>'+x+'</option>').join('');
 return '<section class="animation" data-animation-kind="balance-calibration" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="導体棒の二モード測定"><h4>速度モードと力モード</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-balance-graphic>'+balanceGraphic(p,'velocity',v,r,false,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>モード <select data-mode><option value="velocity">速度</option><option value="force">力</option></select></label><label>速度 (m/s) <select data-speed>'+opts(p.speeds,v)+'</select></label><label>力モードの磁場比 <select data-ratio disabled>'+opts(p.ratios,r)+'</select></label><label><input type="checkbox" data-loaded disabled>追加物体</label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時間の進み具合 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(balanceOutput(balanceState(p,'velocity',v,r,false,0)))+'</output></section>';
}
