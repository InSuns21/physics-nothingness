export function calorimetryParams(p){
 if(!['R','E','C','tMax','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!Number.isFinite(p.r)||p.r<0)throw RangeError('circuit calorimetry parameters');
 return {...p};
}
export function calorimetryState(p,t,mode='series'){
 if(!Number.isFinite(t)||t<0||t>p.tMax||!['series','parallel'].includes(mode))throw RangeError('state');
 const load=mode==='series'?2*p.R:p.R/2,I=p.E/(p.r+load),branch=mode==='series'?I:I/2,Q=I*I*load*t,internal=I*I*p.r*t,source=p.E*I*t;
 return {t,mode,load,I,branch,Q,internal,source,dT:Q/p.C};
}
export function calorimetryInverse(R,E,t,ds,dp){
 if(![R,E,t,ds,dp].every(x=>Number.isFinite(x)&&x>0))throw RangeError('measurement');
 const k=Math.sqrt(ds/dp);
 if(k<.5||k>=2)throw RangeError('nonphysical measurement ratio');
 const r=R*(2*k-1)/(2-k),C=2*R*E*E*t/((r+2*R)**2*ds);
 return {r,C,k};
}
const f=(x,n=2)=>x.toFixed(n);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function calorimetryOutput(s){return '時刻 '+f(s.t,1)+' s ／ 電源電流 '+f(s.I)+' A ／ 各抵抗 '+f(s.branch)+' A ／ 温度上昇 '+f(s.dT)+' K ／ 熱量計 '+f(s.Q,1)+' J ／ 電源内部 '+f(s.internal,1)+' J ／ 供給 '+f(s.source,1)+' J';}
export function circuitDiagram(parallel){
 const a='<rect x="178" y="28" width="190" height="106" rx="5" fill="#dff1fa" stroke="#52616b" stroke-width="1.5"/><text x="273" y="22" text-anchor="middle">熱量計 <tspan class="svg-math-label">C</tspan></text><g fill="none" stroke="#364958" stroke-width="2" stroke-linejoin="round"><path d="M40 55H85M125 55H195M330 55H350V148H87M70 148H40V55"/><path d="M70 137V159M87 141V155"/><rect x="85" y="47" width="40" height="16" fill="#fff"/>';
 const b=parallel?'<path d="M195 55H235M275 55H330M195 55V105H235M275 105H330V55"/><rect x="235" y="47" width="40" height="16" fill="#fff"/><rect x="235" y="97" width="40" height="16" fill="#fff"/><circle cx="195" cy="55" r="3" fill="#364958"/><circle cx="330" cy="55" r="3" fill="#364958"/>':'<path d="M195 55H205M245 55H280M320 55H330"/><rect x="205" y="47" width="40" height="16" fill="#fff"/><rect x="280" y="47" width="40" height="16" fill="#fff"/>';
 const labels=parallel?'<text x="255" y="82" class="svg-math-label">R</text><text x="255" y="129" class="svg-math-label">R</text>':'<text x="225" y="82" class="svg-math-label">R</text><text x="300" y="82" class="svg-math-label">R</text>';
 return a+b+'</g><g fill="#263746" font-size="14" text-anchor="middle"><text x="105" y="42" class="svg-math-label">r</text><text x="78" y="173" class="svg-math-label">E</text>'+labels+'</g>';
}
export function calorimetryGraphic(p,s){
 const a=s.mode==='parallel',cap=p.E*p.E/(p.r+p.R/2)*p.tMax,scale=290/cap,inner=s.internal*scale,outer=s.Q*scale;
 return '<svg viewBox="0 0 400 233" role="img" aria-label="接続回路、熱量計と電源内部のエネルギー分配"><g font-size="14" fill="#263746">'+circuitDiagram(a)+'<text x="14" y="22">'+(a?'P 並列':'S 直列')+'</text><text x="272" y="173" text-anchor="middle" data-calorimetry-temperature class="svg-math-label">ΔT<tspan font-style="normal"> = </tspan><tspan font-style="normal">'+f(s.dT)+' K</tspan></text><rect x="55" y="190" width="290" height="15" fill="#f4f5f6" stroke="#52616b"/><rect x="55" y="190" width="'+outer+'" height="15" fill="#216b99" data-calorimetry-outer/><rect x="'+(55+outer)+'" y="190" width="'+inner+'" height="15" fill="#a65e23" data-calorimetry-inner/><text x="55" y="222" fill="#216b99">熱量計</text><text x="345" y="222" text-anchor="end" fill="#a65e23">電源内部</text></g></svg>';
}
export function calorimetryAnimation(a){
 const p=calorimetryParams(a.params),s=calorimetryState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="circuit-calorimetry" data-animation="'+esc(JSON.stringify(p))+'"><h4>接続とエネルギー収支</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-calorimetry-graphic>'+calorimetryGraphic(p,s)+'</div></figure><div class="controls"><label>試行 <select data-calorimetry-mode><option value="series">S 直列</option><option value="parallel">P 並列</option></select></label><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="'+p.tMax+'" step="0.1" value="0"></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button></div><output data-state aria-live="off">'+esc(calorimetryOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
