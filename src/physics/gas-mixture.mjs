const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function mixtureParams(p){
 const {V,T,R,n,MA,MB}=p;
 if(![V,T,R,n,MA,MB].every(x=>Number.isFinite(x)&&x>0)||MA>=MB)throw new RangeError('gas mixture parameters');
 return {...p,L:Math.cbrt(V)};
}
export function mixtureState(p,x){
 if(!Number.isFinite(x)||x<0||x>1)throw new RangeError('mole fraction A');
 const nA=p.n*x,nB=p.n-nA,uA=Math.sqrt(3*p.R*p.T/p.MA),uB=Math.sqrt(3*p.R*p.T/p.MB);
 const pressure=p.n*p.R*p.T/p.V;
 return {nA,nB,pA:pressure*x,pB:pressure*(1-x),pressure,w:nA*p.MA+nB*p.MB,U:1.5*p.n*p.R*p.T,uA,uB,energyPerMole:1.5*p.R*p.T};
}
export function mixtureComposition(p,pressure,mass){
 if(![pressure,mass].every(x=>Number.isFinite(x)&&x>0))throw new RangeError('measurements');
 const n=pressure*p.V/(p.R*p.T),nB=(mass-p.MA*n)/(p.MB-p.MA),nA=n-nB;
 return {nA,nB};
}
export function reflect(q){const v=((q%2)+2)%2;return v<=1?v:2-v;}
export function mixtureParticles(p,x,t){
 const s=mixtureState(p,x),aCount=Math.round(10*x);
 return Array.from({length:10},(_,i)=>{
  const a=i<aCount,v=(a?s.uA:s.uB)/Math.sqrt(3),d=v*t/p.L;
  return {species:a?'A':'B',x:reflect((i*0.381+0.13)%1+(i%2?1:-1)*d),y:reflect((i*0.627+0.24)%1+(i%3?1:-1)*d)};
 });
}
export function mixtureOutput(s){
 return '全圧 '+(s.pressure/1000).toFixed(2)+' kPa / 分圧 A '+(s.pA/1000).toFixed(2)+' kPa、B '+(s.pB/1000).toFixed(2)+' kPa / 全質量 '+(s.w*1000).toFixed(2)+' g / 内部エネルギー '+s.U.toFixed(2)+' J / 二乗平均平方根の速さ A '+s.uA.toFixed(0)+' m/s、B '+s.uB.toFixed(0)+' m/s / 1 molあたりの平均並進エネルギー（両種） '+(s.energyPerMole/1000).toFixed(3)+' kJ/mol';
}
export function mixtureGraphic(p,x,t){
 const s=mixtureState(p,x),particles=mixtureParticles(p,x,t).map((q,i)=>{
 const a=q.species==='A',X=40+q.x*154,Y=32+q.y*154;
 return a?'<circle data-mixture-particle="'+i+'" cx="'+X.toFixed(2)+'" cy="'+Y.toFixed(2)+'" r="4.5" fill="#195f99"/>':'<rect data-mixture-particle="'+i+'" x="'+(X-4.5).toFixed(2)+'" y="'+(Y-4.5).toFixed(2)+'" width="9" height="9" fill="#a4521c"/>';
 }).join('');
 const bar=(y,f,color)=>'<rect x="235" y="'+y+'" width="'+(130*f).toFixed(2)+'" height="14" fill="'+color+'"/><rect x="235" y="'+y+'" width="130" height="14" fill="none" stroke="#344658" stroke-width=".7"/>';
 return '<svg viewBox="0 0 395 220" role="img" aria-label="箱に入ったAとBの粒子の運動と分圧の比較"><rect x="35" y="27" width="164" height="164" fill="#edf3f6" stroke="#344658" stroke-width="2"/>'+particles+'<g font-size="13" fill="#344658"><text x="117" y="19" text-anchor="middle">箱（投影）</text><circle cx="43" cy="207" r="4.5" fill="#195f99"/><text x="54" y="211">A</text><rect x="98" y="202.5" width="9" height="9" fill="#a4521c"/><text x="113" y="211">B</text><text x="235" y="22">分圧 / 全圧</text><text x="235" y="43">A '+Math.round(x*100)+'%</text>'+bar(50,x,'#195f99')+'<text x="235" y="87">B '+Math.round((1-x)*100)+'%</text>'+bar(94,1-x,'#a4521c')+'<text x="235" y="133">速さの比（A基準）</text><text x="235" y="151">A</text>'+bar(156,1,'#195f99')+'<text x="235" y="188">B</text>'+bar(193,s.uB/s.uA,'#a4521c')+'</g></svg>';
}
export function mixtureAnimation(a){
 const p=mixtureParams(a.params),s=mixtureState(p,.5);
 return '<section class="animation" data-animation-kind="gas-mixture" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="混合気体の粒子と分圧"><h4>分子の速さと分圧</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-mixture-graphic>'+mixtureGraphic(p,.5,0)+'</div></figure><div class="controls"><label>Aの物質量割合 <select data-mixture-choice><option value="0">0%</option><option value="0.2">20%</option><option value="0.5" selected>50%</option><option value="0.8">80%</option><option value="1">100%</option></select></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時刻（ms） <input data-time type="range" min="0" max="2" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(mixtureOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
