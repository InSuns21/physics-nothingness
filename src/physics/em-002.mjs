// SI units; the circuit is switched at q = C E / 2 (inferred from H1 = 3 H2).
export function chargeParams(p){
  for(const k of ['B','length','v','R','C','R2'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
  const E=p.B*p.length*p.v,tau=p.R*p.C,tau2=p.R2*p.C,T=tau*Math.log(2),q1=p.C*E/2,end=T+4*tau2;
  if(![E,tau,tau2,T,q1,end,E*q1].every(x=>Number.isFinite(x)&&x>0))throw new RangeError('derived quantities');
  return {...p,E,tau,tau2,T,q1,end};
}
export function chargeState(p,t){
  if(!Number.isFinite(t)||t<0||t>p.end)throw new RangeError('time');
  const charging=t<p.T,s=Math.max(0,t-p.T),q=charging?-p.C*p.E*Math.expm1(-t/p.tau):p.q1*Math.exp(-s/p.tau2);
  const I=charging?p.E/p.R*Math.exp(-t/p.tau):q/p.tau2;
  const U=q*q/(2*p.C),W=p.E*(charging?q:p.q1),H1=charging?W-U:p.E*p.q1-p.q1*p.q1/(2*p.C),H2=charging?0:(p.q1*p.q1-q*q)/(2*p.C);
  return {t,s,charging,q,I,U,W,H1,H2,F:charging?p.B*p.length*I:0,rodDisplacement:p.v*Math.min(t,p.T)};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function chargeOutput(s){
  return (s.charging?'充電中':'放電中')+' / t = '+s.t.toFixed(3)+' s / q = '+s.q.toFixed(4)+' C / I = '+s.I.toFixed(4)+' A / W = '+s.W.toFixed(4)+' J / U = '+s.U.toFixed(4)+' J / H₁ = '+s.H1.toFixed(4)+' J / H₂ = '+s.H2.toFixed(4)+' J';
}
export function chargeGraphic(p,t){
  const s=chargeState(p,t),x=140+185*Math.min(t/p.T,1),max=p.E*p.q1,bars=[['仕事 W',s.W,'#64748b'],['静電 U',s.U,'#195f99'],['充電熱 H₁',s.H1,'#ad632b'],['放電熱 H₂',s.H2,'#ad632b']];
  const circuit=s.charging?
    '<g fill="none" stroke="#344454" stroke-width="2"><path d="M62 44H350M62 136H350M62 44V60M62 82V101M62 109V136"/><rect x="55" y="60" width="14" height="22" fill="white"/><path d="M48 101H76M48 109H76"/><path data-em002-rod d="M'+x+' 44V136" stroke-width="6"/><path d="M'+(x+14)+' 56v60l-5-8m5 8l5-8" stroke="#195f99" opacity="'+(s.I/(p.E/p.R))+'"/></g><text x="85" y="75">R</text><text x="85" y="109">C</text><text x="110" y="31">⊙ B</text><text x="200" y="156" text-anchor="middle">棒を右へ移動中</text>':
    '<g fill="none" stroke="#344454" stroke-width="2"><path d="M100 44H280V77M280 101V136H100V94M100 86V44"/><rect x="273" y="77" width="14" height="24" fill="white"/><path d="M86 86H114M86 94H114"/><path d="M300 122V57l-5 8m5-8l5 8" stroke="#195f99" opacity="'+(s.I/(p.q1/p.tau2))+'"/></g><text x="70" y="95">C</text><text x="315" y="92">R₂</text><text x="200" y="156" text-anchor="middle">棒側は切離し</text>';
  return '<svg viewBox="0 0 400 340" role="img" aria-label="充放電の回路と仕事・静電エネルギー・ジュール熱の棒グラフ。">'+circuit
    +bars.map(([label,val,color],i)=>{const y=176+35*i;return '<text x="8" y="'+(y+14)+'" font-size="13">'+label+'</text><rect x="102" y="'+y+'" width="204" height="19" fill="#edf1f4"/><rect x="102" y="'+y+'" width="'+(204*val/max)+'" height="19" fill="'+color+'"/><text x="312" y="'+(y+14)+'" font-size="13">'+val.toFixed(3)+' J</text>';}).join('')
    +'<text x="102" y="327" font-size="12">0</text><text x="306" y="327" text-anchor="end" font-size="12">'+max.toFixed(3)+' J</text></svg>';
}
export function chargeAnimation(a){
  const p=chargeParams(a.params);
  return '<section class="animation" data-animation-kind="em-002-charge" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="導体棒の充放電"><h4>回路の切替とエネルギー</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-em002-graphic>'+chargeGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><button data-switch type="button">切替時</button><label class="slider-label">時刻 (s)<input data-time type="range" min="0" max="'+p.end+'" step="any" value="0"></label></div><output data-state aria-live="off">'+esc(chargeOutput(chargeState(p,0)))+'</output></section>';
}
