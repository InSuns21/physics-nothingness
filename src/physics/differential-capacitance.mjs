export function differentialParams(p){
 for(const k of ['C0','d','V','amplitude','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(p.amplitude>=1)throw new RangeError('gap');
 return {...p};
}
export function differentialState(p,u,V=p.V,a=0){
 if(!Number.isFinite(u)||Math.abs(u)>=1||!Number.isFinite(V)||V<=0||!Number.isFinite(a)||Math.abs(a)>=1)throw new RangeError('state');
 const Qplus=p.C0*V*(1+a)/(1-u),Qminus=p.C0*V*(1-a)/(1+u),D=Qplus-Qminus,S=D/(Qplus+Qminus);
 return {u,V,a,x:u*p.d,Qplus,Qminus,D,S};
}
const fmt=x=>(Math.abs(x)<1e-9?0:x).toFixed(2);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function differentialOutput(s){return '変位 '+fmt(s.x)+' mm ／ 右 '+fmt(s.Qplus)+' pC ／ 左 '+fmt(s.Qminus)+' pC ／ 差 '+fmt(s.D)+' pC ／ 比 '+fmt(s.S);}
export function differentialMotion(s){
 const x=210+120*s.u,bar=(q,y,c)=>'<rect x="52" y="'+y+'" width="'+(300*q/(s.Qplus+s.Qminus))+'" height="10" fill="'+c+'"/>';
 return '<svg viewBox="0 0 420 186" role="img" aria-label="三枚の板の間隔と左右電荷の割合"><g fill="#e5edf2" stroke="#435462" stroke-width="2"><rect x="84" y="30" width="8" height="66"/><rect data-mid x="'+(x-4)+'" y="30" width="8" height="66" fill="#bdd8ee"/><rect x="328" y="30" width="8" height="66"/></g><g fill="none" stroke="#435462" stroke-width="1.5"><path d="M88 30V16H332V30M210 20V7M'+x+' 96V119m-10 0h20m-7 5h14m-4 5h8"/><path d="M210 24V101" stroke-dasharray="4 4"/></g><g fill="#263746" font-size="12"><text x="95" y="46">左</text><text x="308" y="46">右</text><text x="8" y="151">左</text><text x="8" y="173">右</text><text x="355" y="151">'+fmt(s.Qminus)+' pC</text><text x="355" y="173">'+fmt(s.Qplus)+' pC</text></g>'+bar(s.Qminus,142,'#a54f22')+bar(s.Qplus,164,'#195f99')+'</svg>';
}
export function differentialGraph(p,s){
 const X=z=>210+150*z/p.amplitude,Y=z=>105-70*z/p.amplitude;
 const points=Array.from({length:81},(_,i)=>-p.amplitude+2*p.amplitude*i/80);
 const curve=points.map((z,i)=>(i?'L':'M')+X(z)+' '+Y(differentialState(p,z,s.V,s.a).S)).join(' ');
 return '<svg viewBox="0 0 420 230" role="img" aria-label="無次元変位と正規化電荷差の対応"><path d="M42 105H378M210 12V196" stroke="#435462"/><path d="M60 175L360 35" stroke="#8b959d" stroke-dasharray="5 4" fill="none"/><path d="'+curve+'" stroke="#195f99" stroke-width="3" fill="none"/><circle cx="'+X(s.u)+'" cy="'+Y(s.S)+'" r="5" fill="#195f99"/><g font-size="12" fill="#263746"><text x="366" y="98">u</text><text x="216" y="17">S</text><text x="203" y="119" text-anchor="end">0</text><path d="M205 35h10M205 175h10" stroke="#435462"/><text x="201" y="39" text-anchor="end">'+p.amplitude+'</text><text x="201" y="179" text-anchor="end">−'+p.amplitude+'</text><text x="60" y="119" text-anchor="middle">−'+p.amplitude+'</text><text x="360" y="119" text-anchor="middle">'+p.amplitude+'</text><text x="20" y="218">破線：同電位の基準直線</text></g></svg>';
}
export function differentialAnimation(a){
 const p=differentialParams(a.params),s=differentialState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="differential-capacitance" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>左右電荷と正規化差</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+differentialMotion(s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">掃引位置 u <input data-time type="range" min="'+(-p.amplitude)+'" max="'+p.amplitude+'" step="0.01" value="0"></label><label>左の電位（同電位時は共通） <select data-voltage><option value="3">3 V</option><option value="4">4 V</option></select></label><label>電位条件 <select data-mismatch><option value="0">同電位</option><option value="0.09090909090909091">右が高い（半差/平均=1/11）</option></select></label></div><output data-state aria-live="off">'+esc(differentialOutput(s))+'</output><figure class="animation-graph"><div data-graph>'+differentialGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
