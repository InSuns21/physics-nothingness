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
export function tunnelAnimation(a){const p=tunnelParams(a.params);return '<section class="animation" data-animation-kind="gravity-tunnel" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="重力トンネルの同時比較"><h4>三本のトンネルでの運動</h4><figure><div data-tunnel-graphic>'+tunnelGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>初期状態</button><label class="slider-label">進行 <input data-time type="range" min="0" max="1" step="0.005" value="0"></label><button type="button" data-tunnel-mid>中点</button><button type="button" data-tunnel-end>反対端</button></div><output data-state aria-live="off">'+esc(tunnelOutput(p,0))+'</output><p>'+esc(a.learningGoal)+'</p>'+(p.experiment?experimentPanel():'')+'</section>';}

/** h: elapsed time in half periods. Positions are expressed in units of L,
 * velocities in units of omega L. Example e=1/2, mu_k d/L=1/6. */
export function tunnelExperiment(h){
 if(!Number.isFinite(h)||h<0||h>3)throw RangeError('experiment time');
 let P,Q,vP,vQ,n=0;
 if(h<.5){P=Math.cos(Math.PI*h);Q=0;vP=-Math.sin(Math.PI*h);vQ=0;}
 else{n=Math.floor(h-.5)+1;const z=Math.PI*(h-(n-.5)),V=(-1)**n/2,D=.5**n/2;
  P=(V+D)*Math.sin(z);Q=(V-D)*Math.sin(z);vP=(V+D)*Math.cos(z);vQ=(V-D)*Math.cos(z);}
 let rough,vRough;
 if(h<1){rough=1/6+5/6*Math.cos(Math.PI*h);vRough=-5/6*Math.sin(Math.PI*h);}
 else if(h<2){rough=-1/6-1/2*Math.cos(Math.PI*(h-1));vRough=1/2*Math.sin(Math.PI*(h-1));}
 else{rough=1/3;vRough=0;}
 return {P,Q,vP,vQ,n,rough,vRough,energy:P*P+Q*Q+vP*vP+vQ*vQ};
}
export function tunnelExperimentOutput(h){const q=tunnelExperiment(h);return 't/T = '+(h/2).toFixed(2)+' / 衝突 '+q.n+' 回 / E/E₀ = '+q.energy.toFixed(4)+' / 摩擦あり x/L = '+q.rough.toFixed(3)+(h>=2?'（静止）':'');}
export function tunnelExperimentGraphic(h){
 const q=tunnelExperiment(h),x=v=>170+110*v;
 const lanes=[['P',q.P,45,'#24678b'],['Q',q.Q,82,'#a64b21'],['摩擦あり',q.rough,129,'#397a60']];
 return '<svg viewBox="0 0 340 180" role="img" aria-label="同じトンネルの座標を三段に分け、二球の位置と摩擦実験の位置を表示"><path d="M170 23V147" stroke="#94a3b8" stroke-dasharray="4 3"/>'+lanes.map(([name,v,y,color])=>'<path d="M60 '+y+'H280" stroke="#344658"/><circle data-experiment-ball="'+name+'" cx="'+x(v).toFixed(3)+'" cy="'+y+'" r="5" fill="'+color+'"/><text x="60" y="'+(y-11)+'" font-size="12" fill="#263746">'+name+'</text>').join('')+'<g font-size="12" fill="#263746"><text x="49" y="165">−L</text><text x="165" y="165">0</text><text x="278" y="165">L</text></g></svg>';
}
function experimentPanel(){
 return '<section data-tunnel-experiment aria-label="衝突と摩擦の比較"><h4>反復衝突と摩擦による停止</h4><figure><div data-experiment-graphic>'+tunnelExperimentGraphic(0)+'</div><figcaption>同じトンネルの座標を上下に分けて表示する。反発係数は問(6)の値、摩擦は問(8)の条件で静止摩擦係数を範囲内に設定した場合。</figcaption></figure><div class="controls"><button type="button" data-experiment-play aria-pressed="false">再生</button><button type="button" data-experiment-reset>初期状態</button><label class="slider-label">進行 <input data-experiment-time type="range" min="0" max="3" step="0.005" value="0"></label><button type="button" data-experiment-second>第2回衝突</button><button type="button" data-experiment-stop>摩擦で停止</button></div><output data-experiment-state aria-live="off">'+tunnelExperimentOutput(0)+'</output></section>';
}
