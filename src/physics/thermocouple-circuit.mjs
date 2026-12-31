// Inputs: S in μV/K, temperature differences in K, resistance in Ω.
// Outputs: V and E in mV, current in mA, power in μW.
export function thermoParams(p){
 for(const k of ['S','T1','r1','r2','R','maxT','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(!Number.isFinite(p.initialT)||p.initialT<0||p.initialT>p.maxT)throw new RangeError('initialT');
 return {...p};
}
export function thermoState(p,T2,R=p.R){
 if(!Number.isFinite(T2)||T2<0||T2>p.maxT||!(R===Infinity||Number.isFinite(R)&&R>0))throw new RangeError('state');
 const E1=p.S*p.T1/1000,E2=p.S*T2/1000,G=1/p.r1+1/p.r2+(R===Infinity?0:1/R);
 const V=(E1/p.r1-E2/p.r2)/G,I1=(E1-V)/p.r1,I2=(-E2-V)/p.r2,I=R===Infinity?0:V/R;
 const internal=p.r1*I1**2+p.r2*I2**2,load=V*I,supply=E1*I1-E2*I2;
 return {T2,R,E1,E2,V,I1,I2,I,internal,load,supply};
}
const fmt=(v,n=2)=>(Math.abs(v)<0.5*10**(-n)?0:v).toFixed(n);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function thermoOutput(s){return '端子 '+fmt(s.V)+' mV ／ I₁ '+fmt(s.I1)+' mA ／ I₂ '+fmt(s.I2)+' mA ／ 負荷 '+fmt(s.I)+' mA ／ 内部発熱 '+fmt(s.internal,3)+' μW ／ 負荷発熱 '+fmt(s.load,3)+' μW';}
function arrow(x,I,up,name){
 if(Math.abs(I)<1e-10)return '<g data-current="'+name+'" data-direction="zero"><circle cx="'+x+'" cy="100" r="4" fill="#435462"/><text x="'+(x-7)+'" y="86" font-size="11" fill="#263746" class="svg-math-upright">0</text></g>';
 const sign=(I>0)===up?-1:1,y1=100-sign*23,y2=100+sign*23;
 return '<g data-current="'+name+'" data-direction="'+(sign===-1?'up':'down')+'" stroke="#195f99" stroke-width="2.5" fill="none"><path d="M'+x+' '+y1+'V'+y2+'l-5 '+(-sign*8)+'m5 '+(sign*8)+' 5 '+(-sign*8)+'"/></g>';
}
export function thermoMotion(p,s){
 const open=s.R===Infinity;
 return '<svg viewBox="0 0 420 202" role="img" aria-label="二熱電対の温度差、内部循環電流と負荷電流"><g fill="none" stroke="#435462" stroke-width="2"><path d="M65 30H355M65 152H355M65 30V50M65 76V102M65 116V152M205 30V50M205 76V102M205 116V152"/><rect x="54" y="50" width="22" height="26" fill="#fff"/><rect x="194" y="50" width="22" height="26" fill="#fff"/><path d="M49 102H81M55 116H75M195 102H215M189 116H221" stroke-width="3"/>'+ (open?'<path d="M355 30V76l-20 26M355 116V152"/><circle cx="355" cy="76" r="3" fill="white"/><circle cx="355" cy="116" r="3" fill="white"/>':'<path d="M355 30V75M355 105V152"/><rect x="344" y="75" width="22" height="30" fill="#fff"/>')+'</g><g fill="#263746" font-size="13" style="paint-order:stroke;stroke:white;stroke-width:2px"><text x="208" y="18" text-anchor="middle"><tspan class="svg-math-label">A</tspan>　<tspan class="svg-math-upright">'+fmt(s.V)+' mV</tspan></text><text x="208" y="167" text-anchor="middle"><tspan class="svg-math-label">B</tspan>　<tspan class="svg-math-upright">0 V</tspan></text><text x="85" y="66" class="svg-math-label">r<tspan baseline-shift="sub" class="svg-math-script" font-style="normal">1</tspan></text><text x="225" y="66" class="svg-math-label">r<tspan baseline-shift="sub" class="svg-math-script" font-style="normal">2</tspan></text><text x="87" y="106" class="svg-math-upright">＋</text><text x="225" y="119" class="svg-math-upright">＋</text><text x="85" y="137" class="svg-math-upright">'+fmt(s.E1)+' mV</text><text x="225" y="137" class="svg-math-upright">'+fmt(s.E2)+' mV</text><text x="65" y="187" text-anchor="middle"><tspan class="svg-math-label">ΔT<tspan baseline-shift="sub" class="svg-math-script" font-style="normal">1</tspan></tspan><tspan class="svg-math-upright"> '+p.T1+' K</tspan></text><text x="205" y="187" text-anchor="middle"><tspan class="svg-math-label">ΔT<tspan baseline-shift="sub" class="svg-math-script" font-style="normal">2</tspan></tspan><tspan class="svg-math-upright"> '+fmt(s.T2,1)+' K</tspan></text><text x="355" y="187" text-anchor="middle">'+(open?'開放':'<tspan class="svg-math-label">R</tspan><tspan class="svg-math-upright"> '+s.R+' Ω</tspan>')+'</text><text x="30" y="66" text-anchor="middle" class="svg-math-label">I<tspan baseline-shift="sub" class="svg-math-script" font-style="normal">1</tspan></text><text x="170" y="66" text-anchor="middle" class="svg-math-label">I<tspan baseline-shift="sub" class="svg-math-script" font-style="normal">2</tspan></text><text x="320" y="66" text-anchor="middle" class="svg-math-label">I</text></g>'+arrow(30,s.I1,true,'I1')+arrow(170,s.I2,true,'I2')+arrow(320,s.I,false,'load')+'</svg>';
}
export function thermoGraph(p,s){
 const a=thermoState(p,0,Infinity).V,b=thermoState(p,p.maxT,Infinity).V,scale=Math.max(Math.abs(a),Math.abs(b),1e-6);
 const X=t=>56+310*t/p.maxT,Y=v=>104-76*v/scale,curve=R=>'M'+X(0)+' '+Y(thermoState(p,0,R).V)+'L'+X(p.maxT)+' '+Y(thermoState(p,p.maxT,R).V);
 return '<svg viewBox="0 0 420 222" role="img" aria-label="温度差と端子電圧のグラフ。開放と現在の負荷を比較。"><path d="M56 16V192M56 104H380" stroke="#435462" fill="none"/><path d="'+curve(Infinity)+'" stroke="#a54f22" stroke-dasharray="6 4" stroke-width="3" fill="none"/><path d="'+curve(s.R)+'" stroke="#195f99" stroke-width="2" fill="none"/><circle data-state-point cx="'+X(s.T2)+'" cy="'+Y(s.V)+'" r="5" fill="#195f99"/><g font-size="12" fill="#263746"><text x="8" y="13" class="svg-math-label">V<tspan font-style="normal"> [mV]</tspan></text><text x="49" y="32" text-anchor="end" class="svg-math-upright">'+fmt(scale)+'</text><text x="49" y="108" text-anchor="end" class="svg-math-upright">0</text><text x="49" y="184" text-anchor="end" class="svg-math-upright">'+fmt(-scale)+'</text><text x="366" y="119" text-anchor="middle" class="svg-math-upright">'+p.maxT+'</text><text x="301" y="96" class="svg-math-label">ΔT<tspan baseline-shift="sub" class="svg-math-script" font-style="normal">2</tspan><tspan font-style="normal"> [K]</tspan></text><text x="60" y="209" fill="#195f99">実線 現在の条件</text><text x="239" y="209" fill="#a54f22">破線 開放</text></g></svg>';
}
export function thermoAnimation(a){
 const p=thermoParams(a.params),s=thermoState(p,p.initialT),opts=[1,2,4].map(x=>'<option value="'+x+'"'+(x===p.R?' selected':'')+'>'+x+' Ω</option>').join('');
 return '<section class="animation animation-focus" data-animation-kind="thermocouple-circuit" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>温度差と循環電流</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+thermoMotion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">温度差 ΔT₂ [K] <input data-time type="range" min="0" max="'+p.maxT+'" step="0.1" value="'+p.initialT+'"></label><label>負荷抵抗 <select data-load>'+opts+'<option value="open">開放</option></select></label></div><output data-state aria-live="off">'+esc(thermoOutput(s))+'</output><figure class="animation-graph"><div data-graph>'+thermoGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
