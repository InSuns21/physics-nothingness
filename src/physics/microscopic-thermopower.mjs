// Quasistatic ideal molecular-flow and classical thermopower comparison.
export function microscopicParams(p){
 for(const k of ['T','p0','k','e','maxDelta','duration','observedCoefficient'])
  if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(p.maxDelta/p.T>0.1||!Number.isFinite(p.initialDelta)||p.initialDelta<0||p.initialDelta>p.maxDelta)throw new RangeError('temperature range');
 return {...p};
}
export function microscopicState(p,d){
 if(!Number.isFinite(d)||d<0||d>p.maxDelta)throw new RangeError('temperature difference');
 const r=Math.sqrt(1+d/p.T),pC=p.p0*(1+r*r)/(r*(1+r)),pH=r*pC;
 const classical=p.k/(2*p.e)*d*1e6,observed=p.observedCoefficient*d;
 return {d,r,pC,pH,dp:pH-pC,approx:p.p0*d/(2*p.T),classical,observed,ratio:p.k/(2*p.e)*1e6/p.observedCoefficient};
}
const fmt=(x,n)=>x.toFixed(n);
export function microscopicOutput(s){
 return '温度差 '+fmt(s.d,1)+' K ／ 初期流量比 '+fmt(s.r,4)+' ／ 定常圧力差 '+fmt(s.dp,5)+' Pa ／ 古典電圧 '+fmt(s.classical,1)+' μV ／ 観測値の線形換算 '+fmt(s.observed,2)+' μV';
}
export function microscopicMotion(p,s){
 const scale=1+25*(s.r-1),z=s.d===0;
 return '<svg viewBox="0 0 460 230" role="img" aria-label="気体容器の初期流量と定常圧力、開放金属棒の電位差"><g stroke="#435462" stroke-width="2" fill="none"><rect x="18" y="28" width="124" height="82" rx="9" fill="#e8f3fa"/><rect x="318" y="28" width="124" height="82" rx="9" fill="#fcece1"/><path d="M142 51H318M142 87H318"/><rect x="44" y="159" width="372" height="38" rx="3" fill="#ebedef"/><path d="M44 199V211H416V199"/></g><g fill="none" stroke-linejoin="round"><path d="M150 61H309l-8 -5m8 5 -8 5" stroke="#195f99" stroke-width="'+(2*scale)+'"/><path d="M309 77H150l8 -5m-8 5 8 5" stroke="#a54f22" stroke-width="2"/>'+ (z?'':'<path d="M296 171H164l8 -5m-8 5 8 5" stroke="#a54f22" stroke-width="2"/><path d="M164 185H296l-8 -5m8 5 -8 5" stroke="#195f99" stroke-width="2"/>')+'</g><g font-size="13" fill="#263746" text-anchor="middle"><text x="230" y="18">弁を開けた直後の分子流</text><text x="80" y="48">低温 <tspan class="svg-math-upright">'+p.T+' K</tspan></text><text x="380" y="48">高温 <tspan class="svg-math-upright">'+fmt(p.T+s.d,1)+' K</tspan></text><text x="80" y="98" class="svg-math-upright">'+fmt(s.pC,4)+' Pa</text><text x="380" y="98" class="svg-math-upright">'+fmt(s.pH,4)+' Pa</text><text x="230" y="126">容器内の表示値は定常圧力</text><text x="230" y="149">開放金属棒：正味の電流 <tspan class="svg-math-upright">0</tspan></text><text x="60" y="182" class="svg-math-upright">'+(z?'0':'−')+'</text><text x="400" y="182" class="svg-math-upright">'+(z?'0':'＋')+'</text><text x="230" y="225"><tspan class="svg-math-upright">'+fmt(s.classical,1)+' μV</tspan>（古典）</text></g></svg>';
}
export function microscopicGraph(p,s){
 const ymax=microscopicState(p,p.maxDelta).classical,X=d=>64+332*d/p.maxDelta,Y=u=>160-122*u/ymax;
 return '<svg viewBox="0 0 460 220" role="img" aria-label="温度差と古典予測電圧・仮定した測定係数による電圧の比較"><g stroke="#435462" fill="none"><path d="M64 18V160H410"/><path d="M59 38H69M59 160H69M396 155V165"/></g><path d="M64 160L396 38" stroke="#195f99" stroke-width="3" fill="none"/><path d="M64 160L396 '+Y(microscopicState(p,p.maxDelta).observed)+'" stroke="#a54f22" stroke-width="3" stroke-dasharray="6 4" fill="none"/><circle data-classical-point cx="'+X(s.d)+'" cy="'+Y(s.classical)+'" r="5" fill="#195f99"/><circle data-observed-point cx="'+X(s.d)+'" cy="'+Y(s.observed)+'" r="4" fill="#a54f22"/><g fill="#263746" font-size="12"><text x="9" y="13" class="svg-math-label">U<tspan font-style="normal"> [μV]</tspan></text><text x="56" y="42" text-anchor="end" class="svg-math-upright">'+fmt(ymax,0)+'</text><text x="56" y="164" text-anchor="end" class="svg-math-upright">0</text><text x="396" y="176" text-anchor="middle" class="svg-math-upright">'+p.maxDelta+'</text><text x="320" y="151" class="svg-math-label">ΔT<tspan font-style="normal"> [K]</tspan></text><text x="65" y="199" fill="#195f99">実線 古典モデル</text><text x="230" y="199" fill="#a54f22">破線 観測値の線形換算</text></g></svg>';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function microscopicAnimation(a){
 const p=microscopicParams(a.params),s=microscopicState(p,p.initialDelta);
 return '<section class="animation animation-focus" data-animation-kind="microscopic-thermopower" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>温度差と二つの定常状態</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+microscopicMotion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">温度差 ΔT [K] <input data-time type="range" min="0" max="'+p.maxDelta+'" step="0.1" value="'+p.initialDelta+'"></label></div><output data-state aria-live="off">'+esc(microscopicOutput(s))+'</output><figure class="animation-graph"><div data-graph>'+microscopicGraph(p,s)+'</div><figcaption>'+esc(a.caption)+' 破線は問(6)の仮定値を温度差に比例させた比較であり、実測曲線ではない。</figcaption></figure></section>';
}
