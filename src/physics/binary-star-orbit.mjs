// Two mutually attracting bodies in a circular orbit around their common barycenter.
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function binaryParams(p){
 if(!['u','v','T','G','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0))throw new RangeError('binary parameters');
 const omega=2*Math.PI/p.T,rA=p.u/omega,rB=p.v/omega,d=rA+rB,M=omega*omega*d**3/p.G,mA=M*rB/d,mB=M*rA/d;
 return {...p,omega,rA,rB,d,M,mA,mB,aA:p.u*omega,aB:p.v*omega};
}
export function binaryState(p,s){
 if(!Number.isFinite(s)||s<0||s>1)throw new RangeError('binary phase');
 const theta=2*Math.PI*s,c=Math.cos(theta),n=Math.sin(theta);
 return {t:s*p.T,A:{x:-p.rA*c,y:-p.rA*n,vx:p.u*n,vy:-p.u*c},B:{x:p.rB*c,y:p.rB*n,vx:-p.v*n,vy:p.v*c}};
}
const f=x=>x.toExponential(2).replace('e+','e');
export function binaryOutput(p,s){return '時刻 '+f(s*p.T)+' s / 星間距離 '+f(p.d)+' m / Aの速さ '+f(p.u)+' m/s / Bの速さ '+f(p.v)+' m/s / 質量比 A:B = '+(p.mA/p.mB).toFixed(2)+':1';}
export function binaryGraphic(p,s){
 const a=binaryState(p,s),R=114/Math.max(p.rA,p.rB),X=x=>210+x*R,Y=y=>145-y*R;
 const ax=X(a.A.x),ay=Y(a.A.y),bx=X(a.B.x),by=Y(a.B.y);
 const arrow=(x,y,dx,dy,color)=>{const len=Math.hypot(dx,dy),nx=dx/len,ny=dy/len,k=32,ex=x+k*nx,ey=y+k*ny;return '<path d="M'+x+' '+y+'L'+ex+' '+ey+'m'+(-7*nx+4*ny)+' '+(-7*ny-4*nx)+'l'+(7*nx-4*ny)+' '+(7*ny+4*nx)+'l'+(-7*nx-4*ny)+' '+(-7*ny+4*nx)+'" stroke="'+color+'" stroke-width="2" fill="none"/>';};
 const stars='<circle data-binary-star="A" cx="'+ax+'" cy="'+ay+'" r="7" fill="#216b99"/><circle data-binary-star="B" cx="'+bx+'" cy="'+by+'" r="7" fill="#a4521c"/>';
 const label=(x,y,name)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="#263746">'+name+'</text>';
 return '<svg viewBox="0 0 420 310" role="img" aria-label="共通重心を中心とした二星の円軌道と接線速度の向き。"><g stroke="#718096" stroke-dasharray="4 4" fill="none"><circle cx="210" cy="145" r="'+p.rA*R+'"/><circle cx="210" cy="145" r="'+p.rB*R+'"/></g><path d="M'+ax+' '+ay+'L'+bx+' '+by+'" stroke="#718096" stroke-width="1.3"/><circle cx="210" cy="145" r="3" fill="#263746"/>'+stars+arrow(ax,ay,a.A.vx,-a.A.vy,'#216b99')+arrow(bx,by,a.B.vx,-a.B.vy,'#a4521c')+'<g font-size="14" style="paint-order:stroke fill;stroke:white;stroke-width:2px">'+label(ax,ay-13,'A')+label(bx,by-13,'B')+label(210,163,'O')+label(120,294,'青：Aの速度')+label(300,294,'茶：Bの速度')+'</g></svg>';
}
export function binaryAnimation(a){
 const p=binaryParams(a.params);
 return '<section class="animation animation-focus" data-animation-kind="binary-star-orbit" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="連星の軌道"><h4>共通重心の周りの運動</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-binary-graphic>'+binaryGraphic(p,0)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時刻 (t/T) <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(binaryOutput(p,0))+'</output><p class="meta">矢印は速度の向きのみ。万有引力は二星を結ぶ直線に沿って互いに向き合う。</p><p class="meta">'+esc(a.caption)+'</p></section>';
}
