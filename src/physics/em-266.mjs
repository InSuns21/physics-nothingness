// Steady-state ideal eight-pole bicycle alternator. SI units, mechanical phase in turns.
export function dynamoParams(p){
 if(!['R','b','a','N','flux','L','r','vMax','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.b>p.R||!Number.isInteger(p.N))throw new RangeError('dynamo params');
 return {...p,vHalf:p.a*p.R*p.r/(8*p.L*p.b),pInf:p.r*(p.N*p.flux/p.L)**2/2};
}
export function dynamoState(p,v,x){
 if(!Number.isFinite(v)||v<0||!Number.isFinite(x)||x<0||x>1)throw new RangeError('dynamo state');
 const w=p.b*v/(p.a*p.R),q=4*w,phi=Math.atan2(2*q*p.L,p.r),eRms=Math.SQRT2*p.N*p.flux*q,iRms=eRms/Math.hypot(p.r,2*q*p.L),P=p.r*iRms**2,angle=v===0?0:2*Math.PI*x;
 return {w,q,f:q/(2*Math.PI),phi,eRms,iRms,P,angle,ratio:P/p.pInf,e:Math.SQRT2*eRms*Math.sin(4*angle),i:Math.SQRT2*iRms*Math.sin(4*angle-phi)};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function rotorGraphic(angle){
 const cx=180,cy=75,R=44;
 const pt=(r,t)=>[cx+r*Math.cos(t),cy+r*Math.sin(t)];
 const sectors=Array.from({length:8},(_,j)=>{
  const t=j*Math.PI/4-Math.PI/8, a=pt(R,t),b=pt(R,t+Math.PI/4),label=pt(30,t+Math.PI/8);
  return '<path d="M180 75L'+a.join(' ')+' A44 44 0 0 1 '+b.join(' ')+'Z" fill="'+(j%2?'#dce8f2':'#eec7b9')+'" stroke="#536575"/><text x="'+label[0]+'" y="'+(label[1]+4)+'" text-anchor="middle" font-size="12" fill="#263746">'+(j%2?'S':'N')+'</text>';
 }).join('');
 const coil=(x)=>'<path d="M'+x+' 75'+Array.from({length:5},()=> 'q-5 -23 4 -23q9 0 4 23').join('')+'" stroke="#a65a2c" fill="none" stroke-width="2.5"/>';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 150" role="img" aria-label="対向する固定コイルと交互の8磁極。車輪に連動して磁石が回る。"><g transform="rotate('+(angle*180/Math.PI)+' 180 75)">'+sectors+'<circle cx="180" cy="75" r="6" fill="#536575"/></g>'+coil(65)+coil(255)+'<g fill="#263746" font-size="12" text-anchor="middle"><text x="85" y="103">固定コイル A</text><text x="275" y="103">固定コイル B</text><text x="180" y="139">8極回転磁石（軸方向から見る）</text></g></svg>';
}
export function dynamoGraph(p,v){
 const s=dynamoState(p,v,0),X=u=>43+288*u/p.vMax,Y=y=>133-106*y;
 const d=Array.from({length:121},(_,j)=>{const u=p.vMax*j/120;return (j?'L':'M')+X(u).toFixed(2)+' '+Y(dynamoState(p,u,0).ratio).toFixed(2)}).join('');
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 170" role="img" aria-label="速度と上限で規格化した平均電力。高速で1に漸近する。"><g fill="none" stroke="#536575"><path d="M43 17V133H331"/><path d="M43 27H331M43 80H331" stroke-dasharray="4 4"/><path d="'+d+'" stroke="#17678d" stroke-width="2.5"/><circle cx="'+X(v)+'" cy="'+Y(s.ratio)+'" r="5" fill="#17678d" stroke="white"/></g><g fill="#263746" font-size="12"><text x="13" y="31">1</text><text x="8" y="84">0.5</text><text x="24" y="137">0</text><text x="44" y="13">電力比</text><text x="43" y="148">0</text><text x="331" y="148" text-anchor="end">'+p.vMax+'</text><text x="185" y="164" text-anchor="middle">走行時に相当する速度 (m/s)</text></g></svg>';
}
export function dynamoOutput(s){
 return '周波数 = '+s.f.toFixed(1)+' Hz / 開放電圧 = '+s.eRms.toFixed(2)+' V（実効値） / 電流 = '+s.iRms.toFixed(3)+' A（実効値） / 平均電力 = '+s.P.toFixed(2)+' W / 上限の '+(100*s.ratio).toFixed(1)+'%';
}
export function dynamoAnimation(a){
 const p=dynamoParams(a.params),v=0,s=dynamoState(p,v,0);
 return '<section class="animation" data-animation-kind="em-266-dynamo" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="回転磁石と電力の変化"><h4>回転磁石と電力</h4><p>'+esc(a.learningGoal)+'</p><div data-rotor>'+rotorGraphic(s.angle)+'</div><div class="controls"><label class="slider-label">速度 (m/s) <input data-speed type="range" min="0" max="'+p.vMax+'" step="0.1" value="0"></label><output data-speed-label>0.0 m/s</output><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">磁石1回転内の位置 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(dynamoOutput(s))+'</output><figure><div data-graph>'+dynamoGraph(p,v)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
