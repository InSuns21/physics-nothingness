// Closed-closed ideal longitudinal standing wave; phase is measured in cycles.
export function kundtParams(p){
 if(!Number.isFinite(p.f)||p.f<=0||!Array.isArray(p.gases)||p.gases.length!==2||!Number.isFinite(p.amplitudeRatio)||p.amplitudeRatio<=0||p.amplitudeRatio>=1/Math.PI||!Number.isFinite(p.duration)||p.duration<=0)throw new RangeError('Kundt parameters');
 const gases=p.gases.map(g=>{const m=Math.round(g.L/g.d);if(!Number.isFinite(g.L)||!Number.isFinite(g.d)||g.L<=0||g.d<=0||m<1||m>20||Math.abs(g.L/g.d-m)>1e-8)throw new RangeError('closed tube resonance');return {...g,m,c:2*p.f*g.d,lambda:2*g.d,a:p.amplitudeRatio*g.d};});
 return {...p,gases};
}
export function kundtState(p,index,phase,x){
 const g=p.gases[index];if(!g||!Number.isFinite(phase)||phase<0||phase>1||!Number.isFinite(x)||x<0||x>g.L)throw new RangeError('Kundt state');
 const k=Math.PI/g.d,fac=Math.cos(2*Math.PI*phase),u=g.a*Math.sin(k*x)*fac;
 return {u,position:x+u,pressure:-Math.cos(k*x)*fac,time:phase/p.f};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function kundtOutput(p,index,phase){const g=p.gases[index];return '気体 '+['A','B'][index]+' / 音速 '+g.c.toFixed(0)+' m/s / 節間隔 '+g.d.toFixed(3)+' m / '+g.m+' 次 / 内部の山 '+(g.m-1)+' 個 / t = '+(1000*phase/p.f).toFixed(3)+' ms';}
export function kundtGraphic(p,index,phase){
 const g=p.gases[index],X=x=>30+360*x/g.L;
 const nodes=Array.from({length:g.m+1},(_,j)=>'<path d="M'+X(j*g.L/g.m)+' 23V100" stroke="#a2b0ba" stroke-dasharray="3 3"/>').join('');
 const grains=Array.from({length:g.m-1},(_,j)=>{const x=X((j+1)*g.L/g.m);return '<path d="M'+(x-4)+' 95l4-7 4 7z" fill="#a4521c"/>';}).join('');
 const dots=Array.from({length:g.m*8+1},(_,j)=>{const x=g.L*j/(g.m*8),s=kundtState(p,index,phase,x);return '<circle data-kundt-particle="'+j+'" cx="'+X(s.position)+'" cy="55" r="2.6" fill="#216b99"/>';}).join('');
 return '<svg viewBox="0 0 420 122" role="img" aria-label="管軸方向の気体粒子運動と変位の節"><rect x="30" y="25" width="360" height="70" fill="#edf5f8" stroke="#344652"/>'+nodes+dots+grains+'<path d="M30 20V100M390 20V100" stroke="#344652" stroke-width="4"/><g text-anchor="middle"><text x="210" y="17">気体粒子（軸方向のみ）</text><text x="210" y="116">粉の山・破線：変位の節</text></g></svg>';
}
export function kundtGraph(p,index,phase){
 const g=p.gases[index],X=x=>40+350*x/g.L;
 const curve=(key,y)=>Array.from({length:161},(_,i)=>{const x=g.L*i/160,s=kundtState(p,index,phase,x),z=key==='u'?s.u/g.a:s.pressure;return (i?'L':'M')+X(x).toFixed(2)+' '+(y-24*z).toFixed(2);}).join('');
 const nodes=Array.from({length:g.m+1},(_,j)=>'<path d="M'+X(j*g.L/g.m)+' 24V160" stroke="#a2b0ba" stroke-dasharray="3 3"/>').join('');
 return '<svg viewBox="0 0 420 180" role="img" aria-label="位置ごとの規格化変位と圧力変化"><g stroke="#52616b"><path d="M40 52H390M40 24V80M40 130H390M40 102V158"/></g>'+nodes+'<path data-kundt-displacement d="'+curve('u',52)+'" stroke="#216b99" stroke-width="2" fill="none"/><path data-kundt-pressure d="'+curve('pressure',130)+'" stroke="#a4521c" stroke-width="2" fill="none"/><g fill="#263746"><text x="42" y="17">変位 / 振幅</text><text x="42" y="95">圧力変化 / 振幅</text><text x="390" y="175" text-anchor="end">位置 x</text><text x="40" y="175">0</text></g></svg>';
}
export function kundtAnimation(a){
 const p=kundtParams(a.params);
 return '<section class="animation animation-focus" data-animation-kind="kundt-tube" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="管内の縦波"><h4>管内の縦波</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-kundt-graphic>'+kundtGraphic(p,0,0)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label>気体 <select data-kundt-gas><option value="0">A</option><option value="1">B</option></select></label><label class="slider-label">周期の割合 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(kundtOutput(p,0,0))+'</output><figure><div data-kundt-graph>'+kundtGraph(p,0,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
