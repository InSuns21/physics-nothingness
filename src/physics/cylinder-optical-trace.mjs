// Periodic calibration groove, additive vibration, ideal inverted image.
export function traceParams(p){
 for(const k of ['R','cycles','a','b','A','B','fb','detectorHalf','initialRate','duration','playSeconds'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(!Number.isInteger(p.cycles)||p.initialRate<1||p.initialRate>6)throw new RangeError('cycle/rate');
 return {...p};
}
export function traceState(p,n,t){
 if(!Number.isFinite(n)||n<1||n>6||!Number.isFinite(t)||t<0||t>p.duration)throw new RangeError('state');
 const theta=2*Math.PI*n*t,fg=p.cycles*n,z=p.A*Math.cos(p.cycles*theta),noise=p.B*Math.cos(2*Math.PI*p.fb*t),u=z+noise,M=p.b/p.a,y=-M*u;
 return {n,t,theta,fg,z,noise,u,M,y,within:Math.abs(y)<=p.detectorHalf};
}
const mm=x=>(x*1000).toFixed(3);
export function traceOutput(s,p){return '回転数 '+s.n.toFixed(1)+' /s ／ 時刻 '+s.t.toFixed(3)+' s ／ 溝 '+s.fg.toFixed(1)+' Hz ／ 外乱 '+p.fb+' Hz ／ 光点 '+mm(s.y)+' mm ／ '+(s.within?'検出範囲内':'検出範囲外');}
export function traceMotion(p,s){
 const cx=82,cy=88,rr=45,px=cx+rr*Math.cos(s.theta),py=cy+rr*Math.sin(s.theta),scale=44000,base=105,uy=base-scale*s.u,iy=base-scale*s.y,lim=scale*p.detectorHalf;
 return '<svg viewBox="0 0 460 210" role="img" aria-label="円筒の回転と発光端・倒立像の位置。光点と検出範囲を示す"><g stroke="#435462" fill="none" stroke-width="2"><circle cx="82" cy="88" r="45" fill="#e8edf0"/><path d="M82 88L'+px+' '+py+'" stroke="#1965a3" stroke-width="3"/><path d="M82 88H135" stroke-dasharray="4 3"/><path d="M145 105H437" stroke-dasharray="4 3"/><path d="M293 48Q281 105 293 162Q305 105 293 48Z" fill="#dceefa"/><path d="M413 47V163" stroke-width="2"/><path d="M413 '+(base-lim)+'V'+(base+lim)+'" stroke="#1965a3" stroke-width="6"/><path d="M397 '+(base-lim)+'H431M397 '+(base+lim)+'H431" stroke="#1965a3" stroke-dasharray="4 3"/><path d="M233 '+uy+'L293 105L413 '+iy+'" stroke="#a54f22"/></g><circle cx="'+px+'" cy="'+py+'" r="5" fill="#1965a3"/><circle cx="233" cy="'+uy+'" r="4" fill="#1965a3"/><circle data-spot cx="413" cy="'+iy+'" r="5" fill="#a54f22"/><g font-size="13" fill="#263746" text-anchor="middle"><text x="82" y="25">端面の回転</text><text x="82" y="150">溝が通過</text><text x="233" y="35">発光端</text><text x="293" y="35">レンズ</text><text x="413" y="35">検出面</text><text x="233" y="180" class="svg-math-upright">'+mm(s.u)+' mm</text><text x="413" y="180" class="svg-math-upright">'+mm(s.y)+' mm</text><text x="230" y="204">青太線：有効範囲　赤点：光点（変位拡大）</text></g></svg>';
}
export function traceGraph(p,s){
 const X=n=>52+n*58,Y=f=>164-f*4.25;
 return '<svg viewBox="0 0 460 220" role="img" aria-label="回転数に比例する溝の振動数と一定外乱の振動数"><g stroke="#435462" fill="none"><path d="M52 18V164H420"/><path d="M52 164L400 '+Y(6*p.cycles)+'" stroke="#1965a3" stroke-width="3"/><path d="M52 '+Y(p.fb)+'H400" stroke="#a54f22" stroke-width="3" stroke-dasharray="6 4"/></g><circle data-groove-point cx="'+X(s.n)+'" cy="'+Y(s.fg)+'" r="5" fill="#1965a3"/><circle data-noise-point cx="'+X(s.n)+'" cy="'+Y(p.fb)+'" r="4" fill="#a54f22"/><g font-size="13" fill="#263746"><text x="7" y="15" class="svg-math-label">f<tspan font-style="normal"> [Hz]</tspan></text><text x="44" y="168" text-anchor="end" class="svg-math-upright">0</text><text x="44" y="'+(Y(p.fb)+4)+'" text-anchor="end" class="svg-math-upright">'+p.fb+'</text><text x="44" y="'+(Y(6*p.cycles)+4)+'" text-anchor="end" class="svg-math-upright">'+6*p.cycles+'</text><text x="400" y="180" text-anchor="middle" class="svg-math-upright">6</text><text x="419" y="197" text-anchor="end" class="svg-math-label">n<tspan font-style="normal"> [1/s]</tspan></text><text x="76" y="210" fill="#1965a3">実線 溝</text><text x="226" y="210" fill="#a54f22">破線 外乱</text></g></svg>';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function traceAnimation(a){
 const p=traceParams(a.params),s=traceState(p,p.initialRate,0);
 return '<section class="animation animation-focus" data-animation-kind="cylinder-optical-trace" data-animation="'+esc(JSON.stringify(p))+'"><h4>円筒の回転と光点の位置</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+traceMotion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">回転数 [1/s] <input data-rate type="range" min="1" max="6" step="0.1" value="'+p.initialRate+'"></label><label class="slider-label">実時間 [s] <input data-time type="range" min="0" max="'+p.duration+'" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(traceOutput(s,p))+'</output><figure class="animation-graph"><div data-graph>'+traceGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
