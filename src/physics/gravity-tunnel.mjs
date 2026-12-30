const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function tunnelParams(q){
 if(!['R','g','duration'].every(k=>Number.isFinite(q[k])&&q[k]>0)||!Array.isArray(q.ratios)||q.ratios.length!==3||!q.ratios.every(d=>Number.isFinite(d)&&d>=0&&d<1))throw RangeError('tunnel params');
 const omega=Math.sqrt(q.g/q.R),end=Math.PI/omega;return {...q,omega,end};
}
export function tunnelState(p,d,s){
 if(!Number.isFinite(d)||d<0||d>=1||!Number.isFinite(s)||s<0||s>1)throw RangeError('tunnel state');
 const L=p.R*Math.sqrt(1-d*d),theta=Math.PI*s,t=s*p.end,x=L*Math.cos(theta),v=-L*p.omega*Math.sin(theta);
 return {L,t,x,v,ax:-p.g*x/p.R,normalPerMass:p.g*d,r:Math.hypot(x,p.R*d)};
}
export function tunnelOutput(p,s){return 't = '+Math.round(s*p.end)+' s / '+p.ratios.map(d=>{const q=tunnelState(p,d,s);return 'd/R='+d.toFixed(2)+'：|v|='+Math.round(Math.abs(q.v))+' m/s';}).join(' / ');}
export function tunnelGraphic(p,s){
 const f=x=>x.toFixed(2),cx=110,cy=108,r=84,colors=['#24678b','#a64b21','#397a60'];
 let lines='',legend='';
 p.ratios.forEach((d,i)=>{const q=tunnelState(p,d,s),y=cy+r*d,left=cx-r*q.L/p.R,right=cx+r*q.L/p.R,x=cx+r*q.x/p.R,c=colors[i];lines+='<path d="M'+f(left)+' '+f(y)+'H'+f(right)+'" stroke="'+c+'" stroke-width="2" fill="none"/><circle data-tunnel-ball="'+i+'" cx="'+f(x)+'" cy="'+f(y)+'" r="4.5" fill="'+c+'" stroke="white"/>';legend+='<text x="210" y="'+(50+i*34)+'" fill="'+c+'">d/R = '+d.toFixed(2)+'</text><text x="210" y="'+(63+i*34)+'" fill="#263746">x/L = '+(q.x/q.L).toFixed(2)+'</text>';});
 return '<svg viewBox="0 0 340 210" role="img" aria-label="球断面の三本の平行トンネルと同じ位相で移動する小球"><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="#e5edf0" stroke="#344658"/><path d="M110 25V192" stroke="#94a3b8" stroke-dasharray="4 3"/>'+lines+'<g font-size="12">'+legend+'<text x="210" y="171" fill="#263746">A → H → B</text><text x="210" y="188" fill="#263746">全経路 同じ時刻</text></g></svg>';
}
export function tunnelAnimation(a){const p=tunnelParams(a.params);return '<section class="animation" data-animation-kind="gravity-tunnel" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="重力トンネルの同時比較"><h4>三本のトンネルでの運動</h4><figure><div data-tunnel-graphic>'+tunnelGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>初期状態</button><label class="slider-label">進行 <input data-time type="range" min="0" max="1" step="0.005" value="0"></label><button type="button" data-tunnel-mid>中点</button><button type="button" data-tunnel-end>反対端</button></div><output data-state aria-live="off">'+esc(tunnelOutput(p,0))+'</output><p>'+esc(a.learningGoal)+'</p></section>';}
