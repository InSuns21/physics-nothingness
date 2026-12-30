const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function rotatingParams(raw){
 const {mass,k,L,A,omegas,duration}=raw;
 if(![mass,k,L,A,duration].every(x=>Number.isFinite(x)&&x>0)||A>=L||!Array.isArray(omegas)||omegas.length!==2||omegas.some(o=>!Number.isFinite(o)||o<0||o*o>=k/mass)||omegas[0]>=omegas[1])throw new RangeError('rotating spring parameters');
 return {...raw,trials:omegas.map(O=>{const w=Math.sqrt(k/mass-O*O),r0=k*L/(mass*w*w);return {O,w,r0,T:2*Math.PI/w};})};
}
export function rotatingState(p,u){
 if(!Number.isFinite(u)||u<0||u>1)throw new RangeError('time');
 const t=u*p.duration;
 return {t,trials:p.trials.map(z=>{const x=p.A*Math.cos(z.w*t),v=-p.A*z.w*Math.sin(z.w*t);return {...z,r:z.r0+x,x,v,a:-z.w*z.w*x,theta:z.O*t};})};
}
const fmt=x=>(Math.abs(x)<.0005?0:x).toFixed(3);
const colors=['#236b99','#a4521c'];
export function rotatingOutput(p,u){const s=rotatingState(p,u);return 't = '+fmt(s.t)+' s / '+s.trials.map((z,i)=>'試行'+(i+1)+' r = '+fmt(z.r)+' m, T = '+fmt(z.T)+' s').join(' / ');}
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
 return '<section class="animation" data-animation-kind="rotating-spring" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="回転ばねの振動比較"><h4>回転速度と半径の振動</h4><figure><div data-rotating-motion>'+rotatingGraphic(p,0)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻（0〜'+p.duration+' s） <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(rotatingOutput(p,0))+'</output><figure><div data-rotating-graph>'+rotatingGraph(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><p>'+esc(a.learningGoal)+'</p></section>';
}
