// MEC-159: angular scan of the candidate motion with fixed supports, not motion after slackening.
export function cubeParams(p){
 if(!p||!(p.c>0&&p.c<1)||![p.m,p.g].every(x=>Number.isFinite(x)&&x>0))throw new RangeError('cube pendulum parameters');
 return p;
}
export function cubeState(raw,fraction,ratio){
 const p=cubeParams(raw);
 if(!Number.isFinite(fraction)||Math.abs(fraction)>1||!Number.isFinite(ratio)||ratio<0)throw new RangeError('cube scan');
 const phi=fraction*Math.acos(p.c),theta=phi/2,beta=Math.PI/4+theta,alpha=Math.PI/4-theta;
 const u=Math.cos(phi),G=p.m*p.g*(3*u-2*p.c),NL=G*Math.cos(beta),NR=G*Math.cos(alpha);
 const T=p.m*p.g*ratio+G*Math.cos(beta)**2,S=p.m*p.g*ratio-G*Math.sin(phi);
 const r=30,l=80,x=200+r*Math.sin(phi),y=110+r*Math.cos(phi);
 const L=[x-l*Math.cos(alpha),y-l*Math.sin(alpha)],R=[x+l*Math.cos(beta),y-l*Math.sin(beta)],U=[L[0]+R[0]-x,L[1]+R[1]-y];
 return {phi,theta,u,G,NL,NR,T,S,possible:S>=-1e-10,x,y,L,R,U};
}
export function cubeLimit(c){
 if(!(c>0&&c<1))throw new RangeError('amplitude');
 const u=Math.max(c,(c+Math.sqrt(c*c+18))/6);
 return {u,ratio:(3*u-2*c)*Math.sqrt(1-u*u)};
}
export function cubeOutput(p,s,ratio){
 const min=cubeLimit(p.c).ratio;
 return '角度 '+(s.phi*180/Math.PI).toFixed(1)+'° ／ 中央 '+s.T.toFixed(2)+' N ／ 壁 '+s.S.toFixed(2)+' N ／ '+(s.possible?'張力条件成立':'壁の糸は張れない')+' ／ 全振幅の条件 '+(ratio>=min-1e-10?'成立':'不成立');
}
export function cubeGraphic(s){
 const point=a=>a.map(x=>x.toFixed(3)).join(','),color=s.possible?'#195f99':'#a34436';
 return '<svg viewBox="0 0 400 245" role="img" aria-label="立方体と固定支持の候補配置"><g fill="#e7edf1" stroke="#526474"><rect x="90" y="110" width="80" height="80"/><rect x="230" y="110" width="80" height="80"/><path d="M35 190H365 M365 90V190" stroke-width="2" fill="none"/><circle cx="60" cy="183" r="10"/><rect x="38" y="210" width="24" height="22"/></g><path d="M90 173H60 A10 10 0 0 0 50 183V210 M170 173H230" fill="none" stroke="#195f99" stroke-width="2"/><path data-wall-rope d="M310 173H365" stroke="'+color+'" stroke-width="2" '+(s.possible?'':'stroke-dasharray="4 4"')+'/><path d="M170 110A30 30 0 0 0 230 110" stroke="#195f99" stroke-dasharray="4 3" fill="none"/><polygon data-cube points="'+point([s.x,s.y])+' '+point(s.R)+' '+point(s.U)+' '+point(s.L)+'" fill="#dae8ef" fill-opacity=".8" stroke="#526474" stroke-width="1.7"/><circle cx="200" cy="110" r="2.5" fill="#263746"/><path d="M200 110L'+point([s.x,s.y])+'" stroke="#526474" stroke-dasharray="3 3"/><circle data-ball cx="'+s.x+'" cy="'+s.y+'" r="4" fill="#263746"/><g font-size="13" fill="#263746" paint-order="stroke fill" stroke="white" stroke-width="2"><text x="187" y="105">P</text><text x="125" y="153">左支持</text><text x="255" y="153">右支持</text><text x="42" y="225" style="font-family:Times New Roman,Liberation Serif,Times,serif;font-style:italic">M</text><text x="329" y="164" style="font-family:Times New Roman,Liberation Serif,Times,serif;font-style:italic">S</text></g></svg>';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function cubeAnimation(a){
 const p=cubeParams(a.params),s=cubeState(p,0,1);
 return '<section class="animation animation-focus" data-animation-kind="cube-pendulum" data-animation="'+esc(JSON.stringify(p))+'" aria-label="立方体の円軌道と張力"><h4>円軌道と張力</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-cube-graphic>'+cubeGraphic(s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">角度を走査</button><button data-reset type="button">初期値</button><label class="slider-label">角度（振幅に対する割合）<input data-time type="range" min="-100" max="100" step="1" value="0"></label><label class="slider-label">おもりと小球の質量比 <input data-ratio type="range" min="0" max="150" step="1" value="100"></label></div><output data-state aria-live="off">'+esc(cubeOutput(p,s,1))+'</output><p>'+esc(a.caption)+'</p></section>';
}
