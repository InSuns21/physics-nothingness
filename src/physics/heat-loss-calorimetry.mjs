// Two short measurements at the same initial temperature.
// Constant loss is a local approximation, not a model of indefinite heating.
export function inferHeatCapacity(P1,P2,s1,s2){
 if(![P1,P2,s1,s2].every(Number.isFinite)||!(P2>P1&&s2>s1&&s1>0))throw new RangeError('measurement ordering');
 const C=(P2-P1)/(s2-s1),H=P1-C*s1;
 if(H< -1e-9)throw new RangeError('negative heat loss');
 return {C,H:Math.max(0,H)};
}
export function lossParams(p){
 if(!['C','P1','P2','tMax','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!Number.isFinite(p.H)||!(p.H>=0&&p.P2>p.P1&&p.P1>p.H))throw new RangeError('heat-loss parameters');
 return {...p};
}
export function lossState(p,t){
 if(!Number.isFinite(t)||t<0||t>p.tMax)throw new RangeError('time');
 const state=P=>({P,input:P*t,loss:p.H*t,stored:(P-p.H)*t,dT:(P-p.H)*t/p.C,s:(P-p.H)/p.C});
 return {t,one:state(p.P1),two:state(p.P2)};
}
const f=(x,n=2)=>x.toFixed(n);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function lossOutput(s){
 return '時刻 '+f(s.t,1)+' s ／ 試行1 ΔT = '+f(s.one.dT,3)+' K、蓄熱 '+f(s.one.stored,1)+' J ／ 試行2 ΔT = '+f(s.two.dT,3)+' K、蓄熱 '+f(s.two.stored,1)+' J ／ 各試行の熱損失 '+f(s.one.loss,1)+' J';
}
export function lossGraphic(p,s){
 const scale=140/(p.P2*p.tMax),riseMax=(p.P2-p.H)*p.tMax/p.C;
 const panel=(x,st,n)=>{
 const w=st.stored*scale,l=st.loss*scale,therm=37*st.dT/riseMax;
 return '<g><text x="'+(x+75)+'" y="19" text-anchor="middle">試行'+n+' <tspan class="svg-math-upright">'+f(st.P,0)+' W</tspan></text><rect x="'+(x+30)+'" y="29" width="90" height="77" rx="4" fill="#e4edf4" stroke="#344454"/><rect x="'+(x+38)+'" y="62" width="74" height="36" fill="#cce7fa"/><path d="M'+(x+52)+' 90h10l5-6 5 6 5-6 5 6h10" stroke="#a64b21" stroke-width="2" fill="none"/><rect x="'+(x+98)+'" y="40" width="5" height="48" fill="#fff" stroke="#65798a"/><rect x="'+(x+99)+'" y="'+(87-therm)+'" width="3" height="'+therm+'" fill="#a64b21"/><path d="M'+(x+120)+' 68h23l-6-4m6 4l-6 4" stroke="#a64b21" fill="none"/><text x="'+(x+75)+'" y="124" text-anchor="middle"><tspan class="svg-math-label">ΔT</tspan><tspan class="svg-math-upright"> '+f(st.dT,3)+' K</tspan></text><rect x="'+(x+5)+'" y="138" width="140" height="12" fill="#f5f5f5" stroke="#65798a"/><rect data-heat-stored="'+n+'" x="'+(x+5)+'" y="138" width="'+w+'" height="12" fill="#216b99"/><rect data-heat-loss="'+n+'" x="'+(x+5+w)+'" y="138" width="'+l+'" height="12" fill="#a64b21"/><text x="'+(x+75)+'" y="169" text-anchor="middle"><tspan class="svg-math-upright">'+f(st.input,1)+' J</tspan> 入力</text></g>';
 };
 return '<svg viewBox="0 0 350 196" role="img" aria-label="二つの熱量計の温度上昇と蓄熱・熱損失の比較"><g font-size="13" fill="#263746">'+panel(12,s.one,1)+panel(185,s.two,2)+'<rect x="79" y="180" width="12" height="10" fill="#216b99"/><text x="96" y="190">蓄熱</text><rect x="181" y="180" width="12" height="10" fill="#a64b21"/><text x="198" y="190">熱損失</text></g></svg>';
}
export function lossAnimation(a){
 const p=lossParams(a.params),s=lossState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="heat-loss-calorimetry" data-animation="'+esc(JSON.stringify(p))+'" aria-label="二試行の熱収支"><h4>同じ経過時間での熱収支</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-loss-graphic>'+lossGraphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="'+p.tMax+'" step="0.1" value="0"></label></div><output data-state aria-live="off">'+esc(lossOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
