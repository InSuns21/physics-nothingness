// Air-side direction parameter u = n sin(i), including total internal reflection.
export function depthRay({h,n},u){
  if(![h,n,u].every(Number.isFinite)||h<=0||n<=1||u<0||u>=n)throw new RangeError('apparent depth parameters');
  const i=Math.asin(u/n),x=h*u/Math.sqrt(n*n-u*u);
  if(u>1)return {kind:'tir',i,x,D:null,j:null};
  if(u===1)return {kind:'critical',i,x,D:null,j:Math.PI/2};
  return {kind:'transmit',i,x,D:h*Math.sqrt((1-u*u)/(n*n-u*u)),j:Math.asin(u)};
}
export function depthParams(p){depthRay(p,0);if(p.n<=1.08)throw new RangeError('animation must include TIR sample');return p;}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function depthOutput(p,index){
  const u=index/100,r=depthRay(p,u),i=(r.i*180/Math.PI).toFixed(1);
  if(r.kind==='tir')return 'i = '+i+'° / 全反射 / D は定義しない';
  if(r.kind==='critical')return 'i = '+i+'° / 臨界方向 / D → 0';
  return 'i = '+i+'° / j = '+(r.j*180/Math.PI).toFixed(1)+'° / D = '+r.D.toFixed(2)+' cm'+(u===0?'（近軸極限）':'');
}
export function depthGraphic(p,index){
  const u=index/100,r=depthRay(p,u),ox=90,y=75,scale=Math.min(106/p.h,125/Math.max(r.x,1)),px=ox+r.x*scale,py=y+p.h*scale;
  const ray=(x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,tx=(x1+x2)/2,ty=(y1+y2)/2;return '<path d="M'+x1+' '+y1+'L'+x2+' '+y2+' M'+(tx-7*ux-3*uy)+' '+(ty-7*uy+3*ux)+'L'+tx+' '+ty+'L'+(tx-7*ux+3*uy)+' '+(ty-7*uy-3*ux)+'" stroke="#195f99" stroke-width="2" fill="none"/>';};
  const transmit=r.kind!=='tir',endX=transmit?px+58*Math.sin(r.j):px+58*Math.sin(r.i),endY=transmit?y-58*Math.cos(r.j):y+58*Math.cos(r.i);
  const qy=r.D===null?null:y+r.D*scale;
  const dashed=(r.kind==='transmit'&&u>0)?'<path data-depth-extension d="M'+px+' '+y+'L'+ox+' '+qy+'" stroke="#a4521c" stroke-width="2" stroke-dasharray="5 4" fill="none"/>':'';
  const q=(qy!==null)?'<circle cx="'+ox+'" cy="'+qy+'" r="4" fill="#a4521c"/><text x="'+(ox+10)+'" y="'+(qy-7)+'">'+(u===0?'Q（極限）':'Q')+'</text>':'';
  return '<svg viewBox="0 0 440 220" role="img" aria-label="'+esc(depthOutput(p,index))+'。水面と印、屈折または反射の光路。"><rect x="20" y="75" width="400" height="130" fill="#dcebf7"/><path d="M20 75H420" stroke="#344652" stroke-width="1.5"/><path d="M90 75V'+py+' M'+px+' 14V195" stroke="#74818a" stroke-dasharray="4 4" fill="none"/>'+ray(ox,py,px,y)+ray(px,y,endX,endY)+dashed+q+'<circle cx="90" cy="'+py+'" r="4" fill="#195f99"/><g font-size="14"><text x="75" y="'+(py+16)+'">P</text><text x="310" y="54">空気</text><text x="310" y="151">水</text><text x="23" y="68">水面</text><text x="260" y="195">'+(r.kind==='tir'?'全反射':r.kind==='critical'?'臨界方向':'青：実光線')+'</text></g></svg>';
}
export function depthAnimation(a){
  const p=depthParams(a.params),index=60;
  return '<section class="animation" data-animation-kind="apparent-depth" data-animation="'+esc(JSON.stringify(p))+'" aria-label="見かけの深さの解説"><h4>光線の方向と逆延長の交点</h4><p>'+esc(a.learningGoal)+'</p><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">入射条件 n sin i <input data-time type="range" min="0" max="108" step="1" value="'+index+'"></label></div><figure><div data-depth-graphic>'+depthGraphic(p,index)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><output data-state aria-live="off">'+esc(depthOutput(p,index))+'</output><p>再生は角度を変える操作であり、光の伝播時間ではありません。</p></section>';
}
