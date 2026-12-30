export function gasSpringParams(raw){
 const {p0,V0,A,M,gamma,b}=raw;
 if(![p0,V0,A,M,gamma,b].every(x=>Number.isFinite(x)&&x>0)||gamma<=1||A*b/V0>.05)throw new RangeError('small amplitude gas spring parameters');
 return {p0,V0,A,M,gamma,b};
}
export function gasSpringState(raw,t,mode='ad'){
 const p=gasSpringParams(raw),{p0,V0,A,M,b}=p;
 if(!['ad','iso'].includes(mode)||!Number.isFinite(t)||t<0)throw new RangeError('gas spring state');
 const exponent=mode==='ad'?p.gamma:1,K=2*exponent*p0*A*A/V0,omega=Math.sqrt(K/M),period=2*Math.PI/omega,x=b*Math.cos(omega*t),s=A*x/V0;
 const left=p0*(1+s)**(-exponent),right=p0*(1-s)**(-exponent),force=A*(left-right),linear=-K*x;
 return {mode,K,omega,period,x,left,right,force,linear};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function gasSpringGraphic(raw,t){
 const p=gasSpringParams(raw);
 const rows=['ad','iso'].map((mode,i)=>{
  const s=gasSpringState(p,t,mode),y=35+i*112,x=200+38*s.x/p.b;
  return '<text x="14" y="'+(y-9)+'" font-weight="bold">'+(mode==='ad'?'断熱':'等温')+'　周期 '+s.period.toFixed(4)+' s</text><rect x="40" y="'+y+'" width="'+(x-45)+'" height="50" fill="#e8f2f9"/><rect x="'+(x+5)+'" y="'+y+'" width="'+(355-x)+'" height="50" fill="#f9e8dc"/><rect x="40" y="'+y+'" width="320" height="50" stroke="#344658" stroke-width="2" fill="none"/><path d="M200 '+(y-3)+'V'+(y+55)+'" stroke="#344658" stroke-dasharray="3 3"/><rect x="'+(x-5)+'" y="'+y+'" width="10" height="50" fill="#778995" stroke="#344658"/><text x="115" y="'+(y+30)+'" text-anchor="middle">'+(s.left/1000).toFixed(2)+' kPa</text><text x="285" y="'+(y+30)+'" text-anchor="middle">'+(s.right/1000).toFixed(2)+' kPa</text><text x="200" y="'+(y+70)+'" text-anchor="middle">x = '+(s.x*1000).toFixed(3)+' mm　F = '+s.force.toFixed(2)+' N</text>';
 }).join('');
 return '<svg viewBox="0 0 400 252" role="img" aria-label="断熱と等温の板の位置、左右の圧力と復元力"><g font-size="13" fill="#344658">'+rows+'</g></svg>';
}
export function gasSpringOutput(p,t){
 const a=gasSpringState(p,t),i=gasSpringState(p,t,'iso');
 return '時刻 '+t.toFixed(4)+' s / '+[a,i].map(s=>(s.mode==='ad'?'断熱':'等温')+'：x='+ (s.x*1000).toFixed(3)+' mm、厳密F='+s.force.toFixed(4)+' N、一次F='+s.linear.toFixed(4)+' N').join(' / ');
}
export function gasSpringAnimation(a){
 const p=gasSpringParams(a.params);
 return '<section class="animation" data-animation-kind="gas-spring" data-animation="'+esc(JSON.stringify(p))+'" aria-label="気体ばねの周期比較"><h4>同時刻の断熱・等温振動</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-gas-spring-graphic>'+gasSpringGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="0.18" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(gasSpringOutput(p,0))+'</output></section>';
}
