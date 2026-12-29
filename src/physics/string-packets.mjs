export function scatter(u,v){
 if(![u,v].every(x=>Number.isFinite(x)&&x>0))throw new RangeError('invalid speed');
 return {r:(v-u)/(u+v),s:2*v/(u+v)};
}
export function packetState(p){
 const a=scatter(p.v1,p.v2),b=scatter(p.v2,p.v3),c=scatter(p.v2,p.v1),tau=p.L/p.v2,g=b.r*c.r;
 return {a,b,c,tau,g,leftFirst:a.s*b.r*c.s,rightFirst:a.s*b.s};
}
export function packetWave(p,x,t,region=x<0?1:x<p.L?2:3){
 const {a,b,c,tau,g,leftFirst,rightFirst}=packetState(p);
 const shape=z=>Math.abs(z)<=p.pulseHalf?(1+Math.cos(Math.PI*z/p.pulseHalf))/2:0;
 let y=region===1?shape(t-x/p.v1)+a.r*shape(t+x/p.v1):0;
 // Complete waveforms, including simultaneous incident and reflected components near junctions.
 for(let n=0;n<=Math.max(0,Math.ceil((t+p.pulseHalf)/(2*tau))+1);n++){
  const h=g**n;
  if(region===1)y+=leftFirst*h*shape(t-2*(n+1)*tau+x/p.v1);
  if(region===2)y+=a.s*h*(shape(t-2*n*tau-x/p.v2)+b.r*shape(t-(2*n+1)*tau+(x-p.L)/p.v2));
  if(region===3)y+=rightFirst*h*shape(t-(2*n+1)*tau-(x-p.L)/p.v3);
 }
 return y;
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
export function packetGraphic(p,t){
 const X=x=>40+(x+2)*60,Y=y=>85-42*y;
 const segments=[[-2,0,'#195f99',1],[0,p.L,'#a4521c',2],[p.L,4,'#52616b',3]];
 const paths=segments.map(([lo,hi,color,region])=>{let d='';for(let j=0;j<=220;j++){const x=lo+(hi-lo)*j/220;d+=(j?'L':'M')+X(x).toFixed(2)+' '+Y(packetWave(p,x,t,region)).toFixed(2);}return '<path d="'+d+'" stroke="'+color+'" stroke-width="2" fill="none"/>';}).join('');
 return '<svg viewBox="0 0 440 170" role="img" aria-label="三本の弦の波束の変位"><path d="M40 85H400" stroke="#9aa7ae" stroke-dasharray="3 3"/><path d="M'+X(0)+' 25V135M'+X(p.L)+' 25V135" stroke="#52616b" stroke-dasharray="4 3"/>'+paths+'<text x="'+X(0)+'" y="17" text-anchor="middle">P</text><text x="'+X(p.L)+'" y="17" text-anchor="middle">Q</text><text x="90" y="151" text-anchor="middle">弦 I</text><text x="'+X(p.L/2)+'" y="151" text-anchor="middle">弦 II</text><text x="330" y="151" text-anchor="middle">弦 III</text><text x="40" y="165" text-anchor="start">−2 m</text><text x="400" y="165" text-anchor="end">4 m</text><text x="15" y="85">0</text></svg>';
}
export function packetOutput(p,t){const s=packetState(p);return 't = '+t.toFixed(2)+' s / 片道 '+s.tau.toFixed(2)+' s / 往復 '+(2*s.tau).toFixed(2)+' s / 公比 '+s.g.toFixed(2);}
export function packetAnimation(a){const p=a.params;return '<section class="animation" data-animation-kind="string-packets" data-animation="'+esc(JSON.stringify(p))+'" aria-label="三本の弦の波束アニメーション"><h4>波束の反射と透過</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-packet-graphic>'+packetGraphic(p,p.initialTime)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 t (s) <input data-time type="range" min="-0.25" max="3" step="0.01" value="'+p.initialTime+'"></label></div><output data-state aria-live="off">'+esc(packetOutput(p,p.initialTime))+'</output></section>';}
