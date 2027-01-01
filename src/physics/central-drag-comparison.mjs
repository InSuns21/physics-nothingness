const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function dragParams(p){
 if(!p||!Number.isFinite(p.epsilon)||p.epsilon<=0||p.epsilon>=.02||!Number.isFinite(p.qMax)||p.qMax<=0||p.qMax>.3)throw Error('central drag: invalid near-circular parameters');
 return p;
}
export function dragState(p,q){
 dragParams(p);if(!Number.isFinite(q)||q<0||q>p.qMax)throw Error('central drag: invalid loss fraction');
 const vs=Math.sqrt(1-q/2),vg=Math.sqrt(1+q),rs=vs,rg=1/(1+q),ts=2*(1-vs),tg=vg-1;
 return {q,spring:{r:rs,v:vs,tau:ts,theta:ts/p.epsilon,E:2-q,K:1-q/2},gravity:{r:rg,v:vg,tau:tg,theta:((1+q)**2-1)/(4*p.epsilon),E:-1-q,K:1+q}};
}
const f=n=>n.toFixed(3);
export function dragOutput(p,q){
 const s=dragState(p,q);
 return 'q='+f(q)+' / ばね：半径比='+f(s.spring.r)+'、速さ比='+f(s.spring.v)+' / 衛星：半径比='+f(s.gravity.r)+'、速さ比='+f(s.gravity.v);
}
export function dragDevice(p,q){
 const s=dragState(p,q);
 const panel=(cx,name,z,spring)=>{
  const cy=108,scale=72,x=cx+scale*z.r*Math.cos(z.theta),y=cy-scale*z.r*Math.sin(z.theta);
  const vx=-Math.sin(z.theta),vy=-Math.cos(z.theta),l=24*z.v,ex=x+l*vx,ey=y+l*vy;
  const a=6,b=3;
  return '<text x="'+cx+'" y="19" text-anchor="middle">'+name+'</text><circle cx="'+cx+'" cy="'+cy+'" r="'+scale+'" fill="none" stroke="#899aa6" stroke-dasharray="4 4"/><circle cx="'+cx+'" cy="'+cy+'" r="'+scale*z.r+'" fill="none" stroke="#195f99" stroke-width="1.8"/>'+(spring?'<path d="M'+cx+' '+cy+'L'+x+' '+y+'" stroke="#536575" stroke-width="1.5"/><circle cx="'+cx+'" cy="'+cy+'" r="3" fill="#344454"/>':'<circle cx="'+cx+'" cy="'+cy+'" r="16" fill="#a8b9c7" stroke="#536575"/>')+'<circle data-drag-ball="'+(spring?'spring':'gravity')+'" cx="'+x+'" cy="'+y+'" r="5" fill="#195f99"/><path d="M'+x+' '+y+'L'+ex+' '+ey+'" stroke="#a64b21" stroke-width="2"/><path d="M'+ex+' '+ey+'L'+(ex-a*vx-b*vy)+' '+(ey-a*vy+b*vx)+'L'+(ex-a*vx+b*vy)+' '+(ey-a*vy-b*vx)+'Z" fill="#a64b21"/><text x="'+cx+'" y="204" text-anchor="middle">r/r₀ = '+f(z.r)+'</text><text x="'+cx+'" y="222" text-anchor="middle">v/v₀ = '+f(z.v)+'</text>';
 };
 return '<svg viewBox="0 0 420 235" role="img" aria-label="ばねと万有引力の近円軌道を同じ散逸割合で比較"><g font-size="13" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round">'+panel(105,'ばね',s.spring,true)+panel(315,'衛星',s.gravity,false)+'</g></svg>';
}
export function dragAnimation(a){
 const p=dragParams(a.params);
 return '<section class="animation" aria-label="中心力と抵抗の比較" data-animation-kind="central-drag-comparison" data-animation="'+esc(JSON.stringify(p))+'"><h4>同じ散逸割合で軌道を比較</h4><p>'+esc(a.learningGoal)+'</p><div data-drag-device>'+dragDevice(p,0)+'</div><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">散逸割合 q <input data-time type="range" min="0" max="'+p.qMax+'" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(dragOutput(p,0))+'</output><p class="caption">'+esc(a.caption)+'</p></section>';
}
