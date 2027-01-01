export function springParams(p){
 if(!['L','V','a','b','r'].every(k=>Number.isFinite(p[k])&&p[k]>0))throw new RangeError('parameters');
 const v=Math.hypot(1,p.a),theta=Math.atan(p.a);return {...p,v,theta,s:Math.sin(theta),c:Math.cos(theta)};
}
export function springTrack(p,k){
 if(!Number.isFinite(k)||k===0)throw new RangeError('field');
 const rho=p.r/k,omega=p.v/rho,xc=1+rho*p.s,yc=p.a-rho*p.c,maxX=xc+Math.abs(rho),right=maxX>3+1e-12;
 const phi=right?Math.asin(Math.max(-1,Math.min(1,p.s-2/rho))):k>0?-Math.PI-p.theta:Math.PI-p.theta;
 const tExit=1+(p.theta-phi)/omega,xExit=right?3:1,yExit=yc+rho*Math.cos(phi),vx=p.v*Math.cos(phi),vy=p.v*Math.sin(phi),tWall=tExit+1/Math.abs(vx),wallX=right?4:0,wallY=yExit+vy*(tWall-tExit);
 return {rho,omega,xc,yc,maxX,right,phi,tExit,xExit,yExit,vx,vy,tWall,wallX,wallY};
}
export function springState(p,k,t){
 const a=springTrack(p,k),u=Math.max(0,Math.min(t,a.tWall)),w=Math.max(0,Math.min(t,4));let x,y;
 if(u<=1){x=u;y=p.a*u;}else if(u<=a.tExit){const phi=p.theta-a.omega*(u-1);x=a.xc-a.rho*Math.sin(phi);y=a.yc+a.rho*Math.cos(phi);}else{x=a.xExit+a.vx*(u-a.tExit);y=a.yExit+a.vy*(u-a.tExit);}
 return {alpha:{x,y,hit:t>=a.tWall},beta:{x:w,y:-p.b*w,hit:t>=4},track:a};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function springOutput(p,k,t){
 const s=springState(p,k,t);return '経過時間 '+(t*p.L/p.V).toFixed(3)+' s / α：'+(s.alpha.hit?(s.track.right?'右壁':'左壁')+'、高さ '+(s.track.wallY*p.L).toFixed(3)+' m':'飛行中')+' / β：'+(s.beta.hit?'右壁':'飛行中');
}
export function springGraphic(p,k,t){
 const s=springState(p,k,t),scale=46,X=x=>70+scale*x,Y=y=>296-scale*y,full=s.track.tWall;
 const path=u=>Array.from({length:151},(_,i)=>{const a=springState(p,k,u*i/150).alpha;return (i?'L':'M')+X(a.x).toFixed(2)+' '+Y(a.y).toFixed(2)}).join(' ');
 return '<svg viewBox="0 0 330 386" role="img" aria-label="有限幅磁場、二粒子の分離後の軌道と壁への到達点"><rect x="116" y="19" width="92" height="345" fill="#e3edf5"/><g fill="#527c99" font-size="15"><text x="142" y="63">'+(k>0?'⊗':'⊙')+'</text><text x="188" y="163">'+(k>0?'⊗':'⊙')+'</text><text x="142" y="263">'+(k>0?'⊗':'⊙')+'</text></g><g stroke="#64748b" fill="none"><path d="M70 19V364M254 19V364" stroke-width="3"/><path d="M70 296H280l-6-4m6 4l-6 4M70 364V10l-4 6m4-6l4 6"/><path d="M116 19V364M208 19V364" stroke-dasharray="3 4"/></g><g stroke-width="2" fill="none"><path d="'+path(full)+'" stroke="#94a3b8" stroke-dasharray="4 4"/><path d="'+path(Math.min(t,full))+'" stroke="#195f99"/><path d="M70 296L'+X(s.beta.x)+' '+Y(s.beta.y)+'" stroke="#9b4d19"/></g><circle data-spring-alpha cx="'+X(s.alpha.x)+'" cy="'+Y(s.alpha.y)+'" r="4.8" fill="#195f99" stroke="white"/><circle data-spring-beta cx="'+X(s.beta.x)+'" cy="'+Y(s.beta.y)+'" r="4.5" fill="#9b4d19" stroke="white"/><g font-size="13" fill="#263746" paint-order="stroke fill" stroke="white" stroke-width="2"><text x="56" y="310">O</text><text x="116" y="380" text-anchor="middle">L</text><text x="208" y="380" text-anchor="middle">3L</text><text x="254" y="380" text-anchor="middle">4L</text><text x="290" y="296">x</text><text x="78" y="15">y</text><text x="161" y="34" text-anchor="middle">'+(k===-1?'反転B':k===1?'B':k+'B')+'</text><text x="269" y="56" fill="#195f99">α</text><text x="269" y="76" fill="#9b4d19">β</text></g></svg>';
}
export function springAnimation(a){
 const p=springParams(a.params);
 return '<section class="animation" data-animation-kind="spring-particle-analysis" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="ばね分離粒子の軌道"><h4>磁場と到達壁</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-spring-graphic>'+springGraphic(p,1,0)+'</div></figure><div class="controls"><label>磁場 <select data-spring-field><option value="1">B</option><option value="2">2B</option><option value="3">3B</option><option value="-1">反転B</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">初期値</button><label class="slider-label">経過時間 <input data-time type="range" min="0" max="12" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(springOutput(p,1,0))+'</output><p>'+esc(a.caption)+'</p></section>';
}
