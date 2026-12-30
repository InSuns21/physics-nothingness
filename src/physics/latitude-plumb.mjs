export function latitudeParams(p){
 const {g0,k,R}=p;
 if(![g0,k,R].every(Number.isFinite)||g0<=0||k<0||k>=g0||R<=0)throw new RangeError('latitude params');
 return {g0,k,R,omega:Math.sqrt(k/R)};
}
export function latitudeState(p,deg){
 if(!Number.isFinite(deg)||deg<0||deg>90)throw new RangeError('latitude');
 const phi=deg*Math.PI/180,c=deg===90?0:Math.cos(phi),s=deg===0?0:Math.sin(phi);
 const r=p.R*c,cf=p.k*c,gr=p.g0-p.k*c*c,gt=p.k*c*s,tan=gt/gr,beta=Math.atan(tan),g=Math.hypot(gr,gt);
 return {deg,c,s,r,cf,gr,gt,tan,beta,g};
}
export function latitudeGeometry(s){
 const O=[100,112],R=77,P=[O[0]+R*s.c,O[1]-R*s.s],L=105,anchor=[315,45],displayAngle=Math.atan(15*s.tan);
 return {O,R,P,anchor,L,displayAngle,bob:[anchor[0]+L*Math.sin(displayAngle),anchor[1]+L*Math.cos(displayAngle)]};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const n=x=>x.toFixed(3);
function arrow(x,y,dx,dy,color,attrs=''){
 const h=Math.hypot(dx,dy);if(h<1e-7)return '';
 const ex=x+dx,ey=y+dy,u=dx/h,v=dy/h,l=Math.min(7,h*.45),w=Math.min(4,h*.25);
 return '<path '+attrs+' d="M'+n(x)+' '+n(y)+'L'+n(ex)+' '+n(ey)+'M'+n(ex-l*u-w*v)+' '+n(ey-l*v+w*u)+'L'+n(ex)+' '+n(ey)+'L'+n(ex-l*u+w*v)+' '+n(ey-l*v-w*u)+'" stroke="'+color+'" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
}
export function latitudeGraphic(p,deg){
 const s=latitudeState(p,deg),q=latitudeGeometry(s),[ox,oy]=q.O,[px,py]=q.P,[ax,ay]=q.anchor,[bx,by]=q.bob;
 const cfLength=43*s.cf/p.g0*50; // Separate direction illustration, capped below.
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 215" role="img" aria-label="緯度'+deg+'度の測定点、自転軸、万有引力と遠心力の向き、拡大した下げ振りの傾き"><g stroke="#354758" fill="none"><circle cx="'+ox+'" cy="'+oy+'" r="'+q.R+'" fill="#e5eff6" stroke-width="1.6"/><path d="M100 18V202M12 112H190" stroke-dasharray="4 4"/><path d="M'+ox+' '+oy+'L'+n(px)+' '+n(py)+'M'+ox+' '+n(py)+'H'+n(px)+'" stroke="#748595"/></g><circle data-latitude-point cx="'+n(px)+'" cy="'+n(py)+'" r="4" fill="#354758"/>'+arrow(px,py,-49*s.c,49*s.s,'#216995','data-latitude-gravity=""')+arrow(px,py,Math.min(44,cfLength),0,'#a65b26','data-latitude-centrifugal=""')+'<path d="M228 185H410M245 185V31H315" fill="none" stroke="#354758" stroke-width="2.5"/><rect x="303" y="31" width="24" height="14" rx="2" fill="#d4e4ef" stroke="#354758"/><path d="M315 45V175" stroke="#748595" stroke-dasharray="4 4"/><path data-latitude-string d="M'+ax+' '+ay+'L'+n(bx)+' '+n(by)+'" stroke="#287b63" stroke-width="2.5"/><circle data-latitude-bob cx="'+n(bx)+'" cy="'+n(by)+'" r="10" fill="#f2d5ab" stroke="#354758"/><g font-size="12" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="110" y="30">北極</text><text x="142" y="128">赤道</text><text x="14" y="206" fill="#216995">青：万有引力</text><text x="110" y="206" fill="#a65b26">橙：遠心力</text><text x="268" y="18">糸の向き（拡大）</text><text x="256" y="175">地心向き</text><text x="335" y="206">赤道側 →</text></g></svg>';
}
export function latitudeOutput(s){return '緯度 '+s.deg.toFixed(0)+'° / 遠心加速度 '+s.cf.toFixed(3)+' m/s² / 地心向き '+s.gr.toFixed(2)+' m/s² / 赤道向き '+s.gt.toFixed(2)+' m/s² / 傾き '+(s.beta*180/Math.PI).toFixed(2)+'° / 張力÷質量 '+s.g.toFixed(3)+' m/s²';}
export function latitudeAnimation(a){
 const p=latitudeParams(a.params),deg=0;
 return '<section class="animation" data-animation-kind="latitude-plumb" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="緯度と下げ振り"><h4>緯度と糸の向き</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-latitude-graphic>'+latitudeGraphic(p,deg)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">緯度（度） <input data-time type="range" min="0" max="90" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(latitudeOutput(latitudeState(p,deg)))+'</output><p>'+esc(a.caption)+'</p></section>';
}
