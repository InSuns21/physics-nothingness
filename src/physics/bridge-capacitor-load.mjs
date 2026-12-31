// R in ohms, E in V, C in microfarads, energy in microjoules.
export function bridgeParams(p){
 for(const k of ['E','R1','R2','R3','R4','C','initialLoad','playSeconds'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(p.initialLoad<12||p.initialLoad>96||p.R2/(p.R1+p.R2)<=p.R4/(p.R3+p.R4))throw new RangeError('load/polarity');
 return {...p};
}
export function bridgeElectrical(p,L){
 if(!Number.isFinite(L)||L<0)throw new RangeError('load');
 const A0=p.E*p.R2/(p.R1+p.R2),B0=p.E*p.R4/(p.R3+p.R4),U0=A0-B0,rA=p.R1*p.R2/(p.R1+p.R2),rB=p.R3*p.R4/(p.R3+p.R4),r=rA+rB,I=U0/(L+r);
 return {A0,B0,U0,r,I,A:A0-rA*I,B:B0+rB*I,U:L*I};
}
export function bridgeState(p,L,stage){
 if(!Number.isInteger(stage)||stage<0||stage>5||L<12||L>96)throw new RangeError('stage/load');
 const e=bridgeElectrical(p,L),loaded=stage>=3,connected=stage===0||stage===3,discharged=stage===2||stage===5,Ustar=loaded?e.U:e.U0,V=discharged?0:Ustar;
 return {...e,L,stage,loaded,connected,discharged,V,Q:p.C*V,heat:discharged?p.C*Ustar**2/2:0,stored:p.C*V**2/2,mode:['A 充電終了','A 切離し','A 完全放電','B 負荷付き静定','B 切離し','B 完全放電'][stage]};
}
const f=x=>x.toFixed(3).replace(/\.?0+$/,'');
export function bridgeOutput(s){return s.mode+' ／ 負荷 '+s.L+' Ω ／ 容量電圧 '+f(s.V)+' V ／ 電荷 '+f(s.Q)+' μC ／ 静電エネルギー '+f(s.stored)+' μJ ／ 孤立放電熱 '+f(s.heat)+' μJ';}
export function bridgeMotion(p,s){
 const conn=s.connected,load=(s.loaded&&conn)||s.discharged;
 return '<svg viewBox="0 0 460 245" role="img" aria-label="分圧回路の中点、容量の接続・切離しと負荷の開閉"><g stroke="#435462" stroke-width="2" fill="none"><path d="M35 20H365V37M365 77V169M365 209V229H35V135M35 117V20M23 117H47M28 135H42"/><path d="M105 20V37M105 77V169M105 209V229"/><rect x="95" y="37" width="20" height="40" fill="#e8edf0"/><rect x="95" y="169" width="20" height="40" fill="#e8edf0"/><rect x="355" y="37" width="20" height="40" fill="#e8edf0"/><rect x="355" y="169" width="20" height="40" fill="#e8edf0"/><path d="M105 112H128M156 112H227M235 112H315M343 112H365M227 99V125M235 99V125M178 112V158H210M238 158H250M284 158H295V112"/><path data-bridge-switch d="'+(conn?'M128 112H156M315 112H343':'M128 112L154 99M315 112L341 99')+'" stroke="#1965a3" stroke-width="3"/><path data-load-switch d="'+(load?'M210 158H238':'M210 158L237 145')+'" stroke="#a54f22" stroke-width="3"/><rect x="250" y="148" width="34" height="20" fill="#f2e8df"/></g><g fill="#263746" font-size="13"><text x="48" y="137" class="svg-math-upright">'+p.E+' V</text><text x="105" y="99" text-anchor="middle" class="svg-math-label">A</text><text x="365" y="99" text-anchor="middle" class="svg-math-label">B</text><text x="231" y="93" text-anchor="middle" class="svg-math-label">C</text><text x="231" y="139" text-anchor="middle" class="svg-math-upright">'+f(s.V)+' V</text><text x="268" y="184" text-anchor="middle" class="svg-math-upright">'+s.L+' Ω</text><text x="122" y="60" class="svg-math-upright">'+p.R1+' Ω</text><text x="122" y="193" class="svg-math-upright">'+p.R2+' Ω</text><text x="382" y="60" class="svg-math-upright">'+p.R3+' Ω</text><text x="382" y="193" class="svg-math-upright">'+p.R4+' Ω</text><text x="230" y="218" text-anchor="middle">'+s.mode+'</text></g></svg>';
}
export function bridgeGraph(p,s){
 const X=L=>50+345*L/96,Y=u=>170-132*u/s.U0,curve=Array.from({length:97},(_,L)=>(L?'L':'M')+X(L)+' '+Y(bridgeElectrical(p,L).U)).join(' ');
 return '<svg viewBox="0 0 460 220" role="img" aria-label="負荷抵抗に応じた差電圧の変化と開放値"><g stroke="#435462" fill="none"><path d="M50 18V170H420"/><path d="M50 38H395" stroke-dasharray="5 4"/><path d="'+curve+'" stroke="#1965a3" stroke-width="3"/></g><circle data-load-point cx="'+X(s.L)+'" cy="'+Y(s.U)+'" r="5" fill="#a54f22"/><g fill="#263746" font-size="13"><text x="5" y="15" class="svg-math-label">U<tspan font-style="normal"> [V]</tspan></text><text x="42" y="42" text-anchor="end" class="svg-math-upright">'+f(s.U0)+'</text><text x="42" y="174" text-anchor="end" class="svg-math-upright">0</text><text x="395" y="188" text-anchor="middle" class="svg-math-upright">96</text><text x="420" y="208" text-anchor="end" class="svg-math-label">L<tspan font-style="normal"> [Ω]</tspan></text><text x="270" y="30">開放差電圧</text></g></svg>';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function bridgeAnimation(a){
 const p=bridgeParams(a.params),s=bridgeState(p,p.initialLoad,0);
 return '<section class="animation animation-focus" data-animation-kind="bridge-capacitor-load" data-animation="'+esc(JSON.stringify(p))+'"><h4>二通りの充放電実験</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+bridgeMotion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">負荷 [Ω] <input data-load type="range" min="12" max="96" step="1" value="'+p.initialLoad+'"></label><label class="slider-label">操作段階 <input data-time type="range" min="0" max="5" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(bridgeOutput(s))+'</output><figure class="animation-graph"><div data-graph>'+bridgeGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
