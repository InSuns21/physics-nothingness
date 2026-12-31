const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function rotatingParams(raw){
 const {mass,k,L,A,omegas,duration}=raw;
 if(![mass,k,L,A,duration].every(x=>Number.isFinite(x)&&x>0)||A>=L||!Array.isArray(omegas)||omegas.length!==2||omegas.some(o=>!Number.isFinite(o)||o<0||o*o>=k/mass)||omegas[0]>=omegas[1])throw new RangeError('rotating spring parameters');
 if(raw.rough)roughParams(raw.rough);
 return {...raw,trials:omegas.map(O=>{const w=Math.sqrt(k/mass-O*O),r0=k*L/(mass*w*w);return {O,w,r0,T:2*Math.PI/w};})};
}
export function rotatingState(p,u){
 if(!Number.isFinite(u)||u<0||u>1)throw new RangeError('time');
 const t=u*p.duration;
 return {t,trials:p.trials.map(z=>{const x=p.A*Math.cos(z.w*t),v=-p.A*z.w*Math.sin(z.w*t);return {...z,r:z.r0+x,x,v,a:-z.w*z.w*x,theta:z.O*t};})};
}
const fmt=x=>(Math.abs(x)<.0005?0:x).toFixed(3);
const colors=['#236b99','#a4521c'];
export function rotatingOutput(p,u){const s=rotatingState(p,u);return 't = '+fmt(s.t)+' s / '+s.trials.map((z,i)=>'試行'+(i+1)+' r = '+fmt(z.r)+' m, T = '+fmt(z.T)+' s').join(' / ')+(p.rough?' / '+roughOutput(p.rough,s.t):'');}
export function rotatingGraphic(p,u){
 const s=rotatingState(p,u),scale=55/Math.max(...p.trials.map(z=>z.r0+p.A));
 const panels=s.trials.map((z,i)=>{const cx=90+180*i,cy=90,d=z.r*scale;
 const spring=Array.from({length:15},(_,j)=>(j?'L':'M')+(3+(d-10)*j/14).toFixed(2)+' '+(j===0||j===14?0:j%2?-4:4)).join('');
 return '<circle cx="'+cx+'" cy="'+cy+'" r="68" fill="#f2f5f7" stroke="#52616b"/><g transform="translate('+cx+' '+cy+') rotate('+(-z.theta*180/Math.PI)+')"><path d="M0 -7H65M0 7H65" stroke="#718096" fill="none"/><path d="'+spring+'" stroke="'+colors[i]+'" fill="none" stroke-width="1.8"/><rect data-rotating-block="'+i+'" x="'+(d-7)+'" y="-7" width="14" height="14" fill="'+colors[i]+'" stroke="#344658"/><circle r="3" fill="#344658"/></g><text x="'+cx+'" y="15" text-anchor="middle" fill="'+colors[i]+'" font-size="13">Ω = '+z.O+' rad/s</text><text x="'+cx+'" y="176" text-anchor="middle" font-size="12">r₀ = '+fmt(z.r0)+' m</text>';}).join('');
 return '<svg viewBox="0 0 360 184" role="img" aria-label="二つの独立した回転台の半径方向ばね振動。">'+panels+'</svg>';
}
export function rotatingGraph(p,u){
 const lo=Math.min(...p.trials.map(z=>z.r0-p.A))-.025,hi=Math.max(...p.trials.map(z=>z.r0+p.A))+.025;
 const X=f=>48+280*f,Y=r=>180-144*(r-lo)/(hi-lo),s=rotatingState(p,u);
 const curves=p.trials.map((z,i)=>{const d=Array.from({length:121},(_,j)=>{const f=j/120;return (j?'L':'M')+X(f).toFixed(2)+' '+Y(z.r0+p.A*Math.cos(z.w*p.duration*f)).toFixed(2);}).join('');return '<path d="'+d+'" fill="none" stroke="'+colors[i]+'" stroke-width="2" '+(i?'stroke-dasharray="6 3"':'')+'/><circle cx="'+X(u)+'" cy="'+Y(s.trials[i].r)+'" r="4" fill="'+colors[i]+'"/>';}).join('');
 const grid=Array.from({length:5},(_,i)=>{const r=lo+(hi-lo)*i/4,y=Y(r);return '<path d="M48 '+y+'H328" stroke="#b5c0c7" stroke-dasharray="3 4"/><text x="42" y="'+(y+4)+'" text-anchor="end">'+r.toFixed(2)+'</text>';}).join('');
 const ticks=Array.from({length:5},(_,i)=>'<text x="'+X(i/4)+'" y="198" text-anchor="middle">'+(i*p.duration/4).toFixed(1)+'</text>').join('');
 return '<svg viewBox="0 0 360 222" role="img" aria-label="同じ時刻における二つの半径の変化。"><g font-size="12" fill="#263746">'+grid+ticks+'<text x="8" y="19">r (m)</text><text x="328" y="215" text-anchor="end">t (s)</text><text x="105" y="20" fill="#236b99">Ω='+p.omegas[0]+' 実線</text><text x="218" y="20" fill="#a4521c">Ω='+p.omegas[1]+' 破線</text></g><path d="M48 30V180H328" fill="none" stroke="#52616b"/>'+curves+'<path d="M'+X(u)+' 30V180" stroke="#718096" stroke-dasharray="2 3"/></svg>';
}
export function rotatingAnimation(a){
 const p=rotatingParams(a.params);
 return '<section class="animation" data-animation-kind="rotating-spring" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="回転ばねの振動比較"><h4>回転速度と半径の振動</h4><figure><div data-rotating-motion>'+rotatingGraphic(p,0)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻（0〜'+p.duration+' s） <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(rotatingOutput(p,0))+'</output>'+(p.rough?'<figure><div data-rough-motion>'+roughGraphic(p.rough,0)+'</div></figure>':'')+'<figure><div data-rotating-graph>'+rotatingGraph(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><p>'+esc(a.learningGoal)+'</p></section>';
}

export function roughParams(raw){
 const {mass:m,k,L,ri,g,mus,muk,omega2}=raw,K=k-m*omega2,D=m*omega2*ri-k*(ri-L);
 if(![m,k,L,ri,g,mus,muk,omega2].every(x=>Number.isFinite(x)&&x>0)||ri<=L||mus<=muk||K<=0||D<=mus*m*g)throw new RangeError('rough outward trial');
 const re=(k*L-muk*m*g)/K,rt=2*re-ri,w=Math.sqrt(K/m),tt=Math.PI/w,stick=Math.abs(k*L-K*rt)<=mus*m*g;
 if(!stick)throw new RangeError('rough trial requires reattachment');
 return {...raw,K,D,re,rt,w,tt,stick};
}
export function roughState(p,t){
 if(!Number.isFinite(t)||t<0)throw new RangeError('rough time');
 const stuck=t>=p.tt,r=stuck?p.rt:p.re+(p.ri-p.re)*Math.cos(p.w*t),v=stuck?0:(p.re-p.ri)*p.w*Math.sin(p.w*t);
 return {r,v,stuck};
}
export function roughOutput(raw,t){const p=roughParams(raw),s=roughState(p,t);return '粗い溝: r = '+fmt(s.r)+' m, '+(s.stuck?'再固着':'外向き滑走');}
export function roughGraphic(raw,t){
 const p=roughParams(raw),s=roughState(p,t),scale=230/p.rt,x=40+s.r*scale,ri=40+p.ri*scale,rt=40+p.rt*scale;
 const spring=Array.from({length:15},(_,j)=>(j?'L':'M')+(40+(x-51)*j/14).toFixed(2)+' '+(j===0||j===14?69:j%2?64:74)).join('');
 return '<svg viewBox="0 0 360 155" role="img" aria-label="粗い溝の半径方向の滑走と再固着"><path d="M40 51H325M40 87H325" stroke="#64748b" fill="none"/><path d="'+spring+'" stroke="#236b99" stroke-width="2" fill="none"/><rect data-rough-block x="'+(x-11)+'" y="58" width="22" height="22" fill="#8cb9d0" stroke="#344658"/><circle cx="40" cy="69" r="3" fill="#344658"/><g stroke="#64748b" stroke-dasharray="3 3"><path d="M'+ri+' 89V109M'+rt+' 89V109"/></g><g font-size="13" fill="#263746"><text x="40" y="36">O</text><text x="180" y="20" text-anchor="middle">'+(s.stuck?'再固着（半径一定）':'外向き滑走')+'</text><text x="'+ri+'" y="123" text-anchor="middle" font-family="Times New Roman,serif" font-style="italic">r<tspan baseline-shift="sub" font-size="72%">i</tspan></text><text x="'+rt+'" y="123" text-anchor="middle" font-family="Times New Roman,serif" font-style="italic">r<tspan baseline-shift="sub" font-size="72%">t</tspan></text><text x="180" y="145" text-anchor="middle">回転台に固定した座標での模式図</text></g></svg>';
}
