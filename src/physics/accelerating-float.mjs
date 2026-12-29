export function floatParams(p){
  const {rho,V,m,g,maxA}=p;
  if(![rho,V,m,g,maxA].every(x=>Number.isFinite(x)&&x>0)||rho*V<=m)throw new RangeError('float params');
  return {...p,displaced:rho*V};
}
export function floatState(p,a){
  if(!Number.isFinite(a)||Math.abs(a)>p.maxA)throw new RangeError('acceleration');
  const h=Math.hypot(a,p.g),d=p.displaced-p.m;
  return {a,theta:Math.atan2(a,p.g),tan:a/p.g,T:d*h,Fx:p.displaced*a,Fy:p.displaced*p.g,F:p.displaced*h,Tx:-d*a,Ty:-d*p.g};
}
export function floatOutput(s){return 'a = '+s.a.toFixed(2)+' m/s² / tan θ = '+s.tan.toFixed(3)+' / T = '+s.T.toFixed(2)+' N / 水圧合力 = '+s.F.toFixed(2)+' N';}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function floatGraphic(p,a){
  const s=floatState(p,a),ax=200,ay=205,L=125,rad=25,cx=ax+L*Math.sin(s.theta),cy=ay-L*Math.cos(s.theta),tx=ax+(L-rad)*Math.sin(s.theta),ty=ay-(L-rad)*Math.cos(s.theta);
  const arrow=(x,y,dx,dy,color)=>{const h=Math.hypot(dx,dy);if(h<1e-8)return '';const ex=x+dx,ey=y+dy,u=dx/h,v=dy/h;return '<path d="M'+x+' '+y+'L'+ex+' '+ey+'l'+(-8*u-4*v)+' '+(-8*v+4*u)+'M'+ex+' '+ey+'l'+(-8*u+4*v)+' '+(-8*v-4*u)+'" stroke="'+color+'" fill="none" stroke-width="2"/>';};
  const fs=2.7,fx=200,fy=303;
  return '<svg viewBox="0 0 400 430" role="img" aria-label="加速度に応じた水槽内の浮体と、その自由物体図。"><rect x="30" y="39" width="340" height="166" fill="#e4eff7" stroke="#344454" stroke-width="2"/><path d="M30 205V224M370 205V224M15 224H385" stroke="#344454" fill="none" stroke-width="2"/><path d="M200 205V60" stroke="#718396" stroke-dasharray="5 5"/><path d="M'+ax+' '+ay+'L'+tx+' '+ty+'" stroke="#344454" stroke-width="2"/><circle cx="'+cx+'" cy="'+cy+'" r="'+rad+'" fill="#fae5d0" stroke="#344454" stroke-width="2"/><circle cx="200" cy="205" r="3.5" fill="#344454"/>'+arrow(200,22,100*a/p.maxA,0,'#195f99')+'<g font-size="13" fill="#263747" style="paint-order:stroke;stroke:white;stroke-width:3px"><text x="42" y="25">'+(a===0?'等速':'加速度')+'</text><text x="'+cx+'" y="'+(cy+4)+'" text-anchor="middle">浮体</text><text x="200" y="250" text-anchor="middle">浮体に作用する力（同じ尺度）</text></g><circle cx="'+fx+'" cy="'+fy+'" r="17" fill="#fae5d0" stroke="#344454"/>'+arrow(fx,fy,fs*s.Fx,-fs*s.Fy,'#195f99')+arrow(fx,fy,fs*s.Tx,-fs*s.Ty,'#a65d28')+arrow(fx,fy,0,fs*p.m*p.g,'#344454')+'<g font-size="13" fill="#263747"><path d="M42 370H67" stroke="#195f99" stroke-width="2"/><text x="75" y="374">水圧の合力</text><path d="M42 392H67" stroke="#a65d28" stroke-width="2"/><text x="75" y="396">張力</text><path d="M42 414H67" stroke="#344454" stroke-width="2"/><text x="75" y="418">重力</text></g></svg>';
}
export function floatAnimation(a){
  const p=floatParams(a.params);return '<section class="animation" data-animation-kind="accelerating-float" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="加速する水槽"><h4>加速度と定常つり合い</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-float-graphic>'+floatGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">水平加速度 (m/s²)<input data-time type="range" min="'+(-p.maxA)+'" max="'+p.maxA+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(floatOutput(floatState(p,0)))+'</output></section>';
}
