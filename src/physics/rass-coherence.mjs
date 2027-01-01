// Local RASS model: upward-moving, equally spaced weak scattering planes.
// q is the acoustic frequency divided by the first-order resonance frequency.
// phase is the fraction of one acoustic period elapsed (not radio propagation time).
export function rassParams(p){
 if(!Number.isFinite(p.f)||p.f<=0||!Number.isFinite(p.c)||p.c<=0||!Number.isFinite(p.w)||p.w<=0||p.w>=p.c||!Number.isInteger(p.n)||p.n<2||p.n>12||!Number.isFinite(p.duration)||p.duration<=0)throw new RangeError('RASS parameters');
 return {...p,shift:2*p.f*p.w/(p.c+p.w),d0:(p.c+p.w)/(2*p.f)};
}
export function rassState(p,q,phase){
 if(!Number.isFinite(q)||q<0.85||q>1.15||!Number.isFinite(phase)||phase<0||phase>1)throw new RangeError('RASS state');
 const fs=q*p.shift,d=p.w/fs,delta=2*Math.PI*2*p.f*d/(p.c+p.w);
 let re=0,im=0;
 const points=[{re,im}];
 const planes=Array.from({length:p.n},(_,j)=>{
   // The lower plane is the phase reference; upper planes reflect earlier.
   const phi=-j*delta;
   re+=Math.cos(phi);im+=Math.sin(phi);
   points.push({re,im});
   return {z:(j+phase)*d,phi};
 });
 return {fs,d,delta,time:phase/fs,planes,points,power:(re*re+im*im)/(p.n*p.n)};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function rassGraphic(p,q,phase){
 const s=rassState(p,q,phase);
 const y=z=>221-z/p.d0*30;
 const layers=s.planes.map((a,j)=>'<path data-rass-plane="'+j+'" d="M31 '+y(a.z).toFixed(3)+'H177" stroke="#81b7d1" stroke-width="5"/>').join('');
 const scale=75/p.n,X=x=>293+x*scale,Y=x=>137-x*scale;
 const path=s.points.map((a,i)=>(i?'L':'M')+X(a.re).toFixed(3)+' '+Y(a.im).toFixed(3)).join('');
 const end=s.points.at(-1);
 const dots=s.points.map(a=>'<circle cx="'+X(a.re).toFixed(3)+'" cy="'+Y(a.im).toFixed(3)+'" r="2.4" fill="#216b99"/>').join('');
 return '<svg viewBox="0 0 410 260" role="img" aria-label="上昇する密度最大面と同時受信した反射波の位相ベクトル和"><g font-size="13" text-anchor="middle"><text x="104" y="17">密度最大面</text><text x="293" y="17">受信波の位相ベクトル和</text></g><rect x="25" y="27" width="158" height="208" fill="#edf5f8" stroke="#b2bec6"/>'+layers+'<path d="M105 221V49l-5 8m5-8 5 8" fill="none" stroke="#216b99" stroke-width="2"/><g stroke="#a2b0ba" fill="none"><circle cx="293" cy="137" r="75" stroke-dasharray="3 3"/><path d="M211 137H375M293 55V219"/></g><path data-rass-phasor d="'+path+'" fill="none" stroke="#216b99" stroke-width="2.5"/>'+dots+'<path d="M293 137L'+X(end.re).toFixed(3)+' '+Y(end.im).toFixed(3)+'" fill="none" stroke="#a4521c" stroke-width="2.5" stroke-dasharray="4 3"/><g font-size="12" text-anchor="middle"><text x="104" y="251">局所的な上昇（模式図）</text><text x="293" y="251">実線：各波　破線：合成</text></g></svg>';
}
export function rassOutput(p,q,phase){
 const s=rassState(p,q,phase);
 return '音波 '+s.fs.toFixed(2)+' Hz / 面間隔 '+s.d.toFixed(3)+' m / 位相差 '+(s.delta/(2*Math.PI)).toFixed(3)+' 周期 / 規格化強度 '+s.power.toFixed(4)+' / 経過 '+(1000*s.time).toFixed(2)+' ms';
}
export function rassAnimation(a){
 const p=rassParams(a.params);
 return '<section class="animation animation-focus" data-animation-kind="rass-coherence" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="移動する反射面の干渉"><h4>移動する反射面の干渉</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-rass-graphic>'+rassGraphic(p,1,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">音波振動数の比 <input data-rass-frequency type="range" min="0.85" max="1.15" step="0.01" value="1"></label><label class="slider-label">周期の割合 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(rassOutput(p,1,0))+'</output></section>';
}
