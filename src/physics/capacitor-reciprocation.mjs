// Units: mm, nF mm, V, s, nC, nA. Ideal displacement-controlled plates.
export function reciprocationParams(p){
 if(!p||!['D','h','kappa','a','V','T','G','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.h>=p.D||p.kappa<=1)throw new RangeError('reciprocation parameters');
 return {...p};
}
export function reciprocationState(p,f){
 if(!Number.isFinite(f)||f<0||f>1)throw new RangeError('phase');
 const L=p.D-p.h+p.h/p.kappa,u=2*p.a/p.T,K=p.G*p.V,up=f<.5||f===1,y=f<=.5?2*p.a*f:2*p.a*(1-f),sign=up?-1:1;
 return {f,L,y,x:p.D+y,q:K/(L+y),I:sign*K*u/(L+y)**2,approx:sign*K*u/L**2};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function reciprocationOutput(s){return '間隔 '+s.x.toFixed(2)+' mm ／ 電荷 '+s.q.toFixed(3)+' nC ／ 電流 '+s.I.toFixed(3)+' nA ／ 近似 '+s.approx.toFixed(3)+' nA';}
export function reciprocationMotion(p,s){
 const base=138,top=base-90*s.x/(p.D+p.a),h=90*p.h/(p.D+p.a);
 return '<svg viewBox="0 0 340 172" role="img" aria-label="上板の往復運動、下板に接する誘電体と電池、電流計"><g fill="none" stroke="#435462" stroke-width="2"><rect x="56" y="'+(base-h)+'" width="150" height="'+h+'" fill="#e7cfa8"/><rect x="56" y="'+(top-6)+'" width="150" height="6" fill="#d9e8f0" data-reciprocation-plate=""/><rect x="56" y="'+base+'" width="150" height="6" fill="#d9e8f0"/><path d="M130 '+(top-6)+'V22H268V44M268 68v34m0 12v40H130v-10M254 102h28m-23 12h18"/><circle cx="268" cy="56" r="12" fill="white"/><path d="M42 '+top+'V138m-4-7 4 7 4-7m-4-88-4 7m4-7 4 7" stroke-width="1"/></g><g fill="#263746" font-size="13" stroke="white" stroke-width="2" paint-order="stroke fill"><text x="268" y="60" text-anchor="middle">A</text><text x="287" y="114" class="svg-math-label">V</text><text x="20" y="99" class="svg-math-label">x</text><text x="130" y="'+(base-h/2+4)+'" text-anchor="middle">誘電体</text><text x="56" y="164">固定下板</text></g></svg>';
}
export function reciprocationGraph(p,s){
 const X=f=>42+276*f,Y=i=>92-58*i/Math.abs(reciprocationState(p,0).I);
 const path=(start,end,sign)=>Array.from({length:41},(_,i)=>{const f=start+(end-start)*i/40,y=f<=.5?2*p.a*f:2*p.a*(1-f),L=s.L,I=sign*p.G*p.V*(2*p.a/p.T)/(L+y)**2;return (i?'L':'M')+X(f).toFixed(2)+' '+Y(I).toFixed(2);}).join(' ');
 return '<svg viewBox="0 0 340 193" role="img" aria-label="電流の厳密波形は上昇中負で絶対値減少、下降中正で絶対値増加。破線は矩形波近似。"><g fill="none" stroke="#435462" stroke-width="1.2"><path d="M42 21V156M42 92H325"/><path d="M180 21V156" stroke-dasharray="3 4" opacity=".5"/><path d="M42 150H180V34H318" stroke="#9b4d19" stroke-width="2" stroke-dasharray="5 4"/><path d="'+path(0,.5,-1)+' '+path(.5,1,1)+'" stroke="#195f99" stroke-width="2.8"/><path d="M'+X(s.f)+' 21V156" stroke="#657788" stroke-dasharray="2 4"/></g><circle cx="'+X(s.f)+'" cy="'+Y(s.I)+'" r="4" fill="#195f99"/><g font-size="12" fill="#263746" stroke="white" stroke-width="2" paint-order="stroke fill"><text x="5" y="15"><tspan class="svg-math-label">I</tspan> (nA)</text><text x="35" y="38" text-anchor="end">'+Math.abs(reciprocationState(p,0).I).toFixed(2)+'</text><text x="35" y="96" text-anchor="end">0</text><text x="35" y="154" text-anchor="end">−'+Math.abs(reciprocationState(p,0).I).toFixed(2)+'</text><text x="42" y="170" text-anchor="middle">0</text><text x="180" y="170" text-anchor="middle" class="svg-math-label">T/2</text><text x="318" y="170" text-anchor="middle" class="svg-math-label">T</text><text x="325" y="87" class="svg-math-label">t</text><text x="60" y="187">実線：厳密値</text><text x="190" y="187">破線：矩形波近似</text></g></svg>';
}
export function reciprocationAnimation(a){
 const p=reciprocationParams(a.params),s=reciprocationState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="capacitor-reciprocation" data-animation="'+esc(JSON.stringify(p))+'"><h4>極板と電流の往復</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+reciprocationMotion(p,s)+'</div></figure><div class="controls"><label class="slider-label">周期内の位置 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button></div><output data-state aria-live="off">'+esc(reciprocationOutput(s))+'</output><figure><div data-graph>'+reciprocationGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
