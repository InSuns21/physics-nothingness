// Axial electrostatic equilibrium; SI units. z = x/L is a scan coordinate, not time.
export function equilibriumParams(p){
 if(!['L','QA','QB','q','m','k','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!(0<p.min&&p.min<p.initial&&p.initial<p.max&&p.max<1))throw new RangeError('equilibrium parameters');
 const z0=Math.sqrt(p.QA)/(Math.sqrt(p.QA)+Math.sqrt(p.QB)),x0=p.L*z0,d=p.L-x0;
 if(!(p.min<z0&&z0<p.max))throw new RangeError('equilibrium outside scan');
 const V0=p.k*(p.QA/x0+p.QB/d),K=2*p.k*p.q*(p.QA/x0**3+p.QB/d**3);
 return {...p,z0,x0,V0,K,T:2*Math.PI*Math.sqrt(p.m/K)};
}
export function equilibriumState(p,z){
 if(!Number.isFinite(z)||z<p.min||z>p.max)throw new RangeError('scan position');
 const x=p.L*z,FA=p.k*p.q*p.QA/x**2,FB=-p.k*p.q*p.QB/(p.L-x)**2;
 return {z,x,FA,FB,F:Math.abs(z-p.z0)<1e-14?0:FA+FB,V:p.k*(p.QA/x+p.QB/(p.L-x))};
}
export function transverseForce(p,y){
 if(!Number.isFinite(y))throw new RangeError('transverse position');
 return p.k*p.q*y*(p.QA/Math.hypot(p.x0,y)**3+p.QB/Math.hypot(p.L-p.x0,y)**3);
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function equilibriumOutput(s){const f=Math.abs(s.F*1e6)<.005?0:s.F*1e6;return 'x = '+s.x.toFixed(3)+' m / 電位 = '+s.V.toFixed(2)+' V / 合力 = '+f.toFixed(2)+' μN';}
export function equilibriumGraphic(p,z){
 const s=equilibriumState(p,z),X=t=>60+280*t,px=X(z),x0=X(p.z0),vmax=Math.max(equilibriumState(p,p.min).V,equilibriumState(p,p.max).V)*1.03,Y=v=>270-136*v/vmax;
 const curve=Array.from({length:121},(_,i)=>{const t=p.min+(p.max-p.min)*i/120;return (i?'L':'M')+X(t).toFixed(3)+' '+Y(equilibriumState(p,t).V).toFixed(3)}).join(' ');
 const arrow=s.F===0?'<circle cx="'+px+'" cy="86" r="6" fill="none" stroke="#1b6750"/>':(()=>{const d=Math.sign(s.F),end=px+24*d;return '<path d="M'+px+' 86H'+end+'m'+(-6*d)+' -4 '+(6*d)+' 4 '+(-6*d)+' 4" stroke="#1b6750" stroke-width="2.5" fill="none"/>'})();
 return '<svg viewBox="0 0 400 306" role="img" aria-label="二つの固定正電荷、試験電荷の位置と合力、電位曲線。"><g font-size="13" fill="#263746" text-anchor="middle"><path d="M34 49H367" stroke="#435462"/><circle cx="60" cy="49" r="12" fill="#f4d7d4" stroke="#435462"/><circle cx="340" cy="49" r="12" fill="#f4d7d4" stroke="#435462"/><text x="60" y="54">+</text><text x="340" y="54">+</text><text x="60" y="25">A</text><text x="340" y="25">B</text><circle data-eq-probe cx="'+px+'" cy="49" r="7" fill="#f9e4b9" stroke="#435462"/><text x="'+px+'" y="54">+</text><text x="'+px+'" y="72">P</text><path d="M'+px+' 96V270" stroke="#a6b3bc" stroke-dasharray="3 4"/><path d="M'+x0+' 112V270" stroke="#a05a1b" stroke-dasharray="5 4"/>'+arrow+'<text x="200" y="105">合力の向き（○：ゼロ）</text><path d="M60 119V270H350" stroke="#435462" fill="none"/><text x="25" y="130">V (V)</text><text x="51" y="274">0</text><path d="M60 '+Y(p.V0)+'H'+x0+'" stroke="#a05a1b" stroke-dasharray="3 3"/><text x="51" y="'+(Y(p.V0)-4)+'" text-anchor="end">'+p.V0.toFixed(0)+'</text><path d="'+curve+'" stroke="#195f99" stroke-width="2" fill="none"/><circle cx="'+px+'" cy="'+Y(s.V)+'" r="5" fill="#195f99"/><text x="60" y="288">0</text><text x="340" y="288">1</text><text x="'+x0+'" y="288">'+p.z0.toFixed(3)+'</text><text x="365" y="288">x/L</text><text x="200" y="303">電位曲線（表示範囲内）</text></g></svg>';
}
export function equilibriumAnimation(a){
 const p=equilibriumParams(a.params);
 return '<section class="animation" data-animation-kind="point-charge-equilibrium" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="点電荷の平衡位置"><h4>位置と合力、電位</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-eq-graphic>'+equilibriumGraphic(p,p.initial)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">初期値</button><button data-equilibrium type="button">平衡点</button><label class="slider-label">位置 x/L <input data-time type="range" min="'+p.min+'" max="'+p.max+'" step="any" value="'+p.initial+'"></label></div><output data-state aria-live="off">'+esc(equilibriumOutput(equilibriumState(p,p.initial)))+'</output><p>'+esc(a.caption)+'</p></section>';
}
