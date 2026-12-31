// Exact equilateral relative equilibrium; not a numerical integration or perturbation test.
export function triangleParams(p){
 if(!Number.isFinite(p.ratio)||p.ratio<=0||!Number.isFinite(p.duration)||p.duration<=0)throw new RangeError('triangle parameters');
 const h=Math.sqrt(3)/2,b=2*h/(p.ratio+2),c=h-b;
 return {...p,h,b,c,r:Math.hypot(.5,c)};
}
export function triangleState(p,s){
 if(!Number.isFinite(s)||s<0||s>1)throw new RangeError('triangle phase');
 const a=2*Math.PI*s,co=Math.cos(a),si=Math.sin(a),rot=(x,y)=>({x:x*co-y*si,y:x*si+y*co});
 return [rot(0,p.b),rot(.5,-p.c),rot(-.5,-p.c)];
}
export function triangleOutput(p,s){
 return '回転角 '+(360*s).toFixed(1)+'° / 辺長 AB:BC:CA = 1:1:1 / 軌道半径 A/B = '+(p.b/p.r).toFixed(3)+' / 質量比 '+p.ratio+':1:1';
}
export function triangleGraphic(p,s){
 const scale=105/Math.max(p.b,p.r),X=x=>200+x*scale,Y=y=>125-y*scale;
 const q=triangleState(p,s),pts=q.map(v=>[X(v.x),Y(v.y)]);
 const path=pts.map(z=>z.join(' ')).join('L');
 const stars=pts.map((z,i)=>'<circle data-triangle-star="'+i+'" cx="'+z[0]+'" cy="'+z[1]+'" r="'+(i===0?6:5)+'" fill="'+(i===0?'#a4521c':'#216b99')+'"/>').join('');
 const labels=pts.map((z,i)=>'<text x="'+(z[0]+(z[0]>=200?10:-10))+'" y="'+(z[1]-10)+'" text-anchor="'+(z[0]>=200?'start':'end')+'">'+['A','B','C'][i]+'</text>').join('');
 return '<svg viewBox="0 0 400 250" role="img" aria-label="重心の周りを正三角形のまま回る三天体。"><g fill="none" stroke="#718096" stroke-dasharray="4 4"><circle cx="200" cy="125" r="'+p.b*scale+'"/><circle cx="200" cy="125" r="'+p.r*scale+'"/></g><path d="M'+path+'Z" stroke="#526474" stroke-width="1.6" fill="none"/><circle cx="200" cy="125" r="3" fill="#263746"/>'+stars+'<g fill="#263746" font-size="15" paint-order="stroke fill" stroke="white" stroke-width="2">'+labels+'<text x="207" y="140">O</text></g></svg>';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function triangleAnimation(a){
 const p=triangleParams(a.params);
 return '<section class="animation animation-focus" data-animation-kind="three-star-triangle" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="三天体の正三角形回転"><h4>共通重心の周りの回転</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-triangle-graphic>'+triangleGraphic(p,0)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時刻 (t/T) <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(triangleOutput(p,0))+'</output><p class="meta">'+esc(a.caption)+'</p></section>';
}
