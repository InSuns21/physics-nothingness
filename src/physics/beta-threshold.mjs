export function betaThresholdState(p,delta,excitation){
  if(![p.electronRest,delta,excitation].every(Number.isFinite)||p.electronRest<=0||excitation<0)throw Error('beta threshold parameters');
  const clean=x=>Math.abs(x)<1e-10?0:x,qEC=clean(delta-excitation),qPlus=clean(qEC-2*p.electronRest);
  const status=x=>x>0?'可能':x===0?'しきい値（不可）':'不可';
  return {delta,excitation,qEC,qPlus,thresholdEC:excitation,thresholdPlus:excitation+2*p.electronRest,ec:status(qEC),plus:status(qPlus)};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const fmt=x=>x.toFixed(3);
export function betaThresholdGraphic(p,s){
  const x=d=>50+(d+.2)*165,y=q=>92-q*38;
  const line=(offset,color)=>'<path d="M'+x(-.2)+' '+y(-.2-offset)+' L'+x(1.8)+' '+y(1.8-offset)+'" fill="none" stroke="'+color+'" stroke-width="2.2"/>';
  const ticks=[-.2,0,.5,1,1.5,1.8].map(d=>'<path d="M'+x(d)+' 160v4" stroke="#64748b"/><text x="'+x(d)+'" y="178" text-anchor="middle">'+d+'</text>').join('');
  const yt=[-1,0,1].map(q=>'<path d="M46 '+y(q)+'H380" stroke="#cbd5e1" '+(q===0?'stroke-width="1.5"':'stroke-dasharray="3 3"')+'/><text x="40" y="'+(y(q)+4)+'" text-anchor="end">'+q+'</text>').join('');
  return '<svg viewBox="0 0 420 226" role="img" aria-label="質量差と電子捕獲・陽電子放出のQ値を表す二本の直線"><text x="18" y="16">Q (MeV)</text>'+yt+'<path d="M50 23V160H380" stroke="#475569" fill="none"/>'+ticks+line(s.excitation,'#24678b')+line(s.excitation+2*p.electronRest,'#b45309')+'<path d="M'+x(s.delta)+' 23V160" stroke="#64748b" stroke-dasharray="3 3"/><circle cx="'+x(s.delta)+'" cy="'+y(s.qEC)+'" r="4.5" fill="#24678b" stroke="white"/><circle cx="'+x(s.delta)+'" cy="'+y(s.qPlus)+'" r="4.5" fill="#b45309" stroke="white"/><text x="215" y="199" text-anchor="middle">質量差 d (MeV)</text><path d="M72 216h18" stroke="#24678b" stroke-width="3"/><text x="96" y="220">電子捕獲</text><path d="M233 216h18" stroke="#b45309" stroke-width="3"/><text x="257" y="220">陽電子放出</text></svg>';
}
export function betaThresholdOutput(s){return 'd = '+fmt(s.delta)+' MeV、励起エネルギー = '+fmt(s.excitation)+' MeV、電子捕獲 Q = '+fmt(s.qEC)+' MeV（'+s.ec+'）、陽電子放出 Q = '+fmt(s.qPlus)+' MeV（'+s.plus+'）';}
export function betaThresholdAnimation(a){const p=a.params,s=betaThresholdState(p,p.delta,p.excitation);return '<section class="animation" data-animation-kind="beta-threshold" data-animation="'+esc(JSON.stringify(p))+'"><p>'+esc(a.learningGoal)+'</p><figure data-beta-graphic>'+betaThresholdGraphic(p,s)+'</figure><div class="controls"><label>娘核の励起エネルギー <select data-beta-excitation><option value="0">0 MeV（基底状態）</option><option value="0.45">0.450 MeV（励起状態）</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">初期値</button><label class="slider-label">質量差 d (MeV) <input data-time type="range" min="-0.2" max="1.8" step="0.002" value="'+p.delta+'"></label></div><output data-state aria-live="off">'+esc(betaThresholdOutput(s))+'</output><p class="caption">'+esc(a.caption)+'</p></section>';}
