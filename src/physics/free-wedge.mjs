// Free or fixed, nonrotating wedge; fraction q represents elapsed time / tB.
export function freeWedgeParams(p){
 for(const k of ['M','m','g','L','sin','cos','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(p.sin>=1||p.cos>=1||Math.abs(p.sin*p.sin+p.cos*p.cos-1)>1e-8)throw new RangeError('angle');
 return {...p};
}
export function freeWedgeState(raw,q,fixed=false){
 const p=freeWedgeParams(raw);
 if(!Number.isFinite(q)||q<0||q>1)throw new RangeError('progress');
 const {M,m,g,L,sin,cos}=p,D=M+m*sin*sin;
 const a=fixed?g*sin:g*sin*(M+m)/D,tB=Math.sqrt(2*L/a),t=q*tB,s=L*q*q,u=a*t;
 const X=fixed?0:-m*s*cos/(M+m),V=fixed?0:-m*u*cos/(M+m);
 const x=X+s*cos,y=(L-s)*sin,vx=V+u*cos,vy=-u*sin;
 return {q,fixed,a,t,tB,s,u,X,V,x,y,vx,vy,v:Math.hypot(vx,vy),KM:M*V*V/2,Km:m*(vx*vx+vy*vy)/2,U:m*g*y};
}
const f=x=>(Math.abs(x)<.0005?0:x).toFixed(2);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function freeWedgeGeometry(p,s){
 const scale=150/p.L,ax=117+scale*s.X,ay=154-scale*p.L*p.sin,bx=ax+scale*p.L*p.cos,by=154;
 return {scale,ax,ay,bx,by,x:117+scale*s.x,y:154-scale*s.y};
}
export function freeWedgeGraphic(p,s){
 const q=freeWedgeGeometry(p,s),E=p.m*p.g*p.L*p.sin,w=170;
 const bar=(v,c,y)=>'<rect x="239" y="'+y+'" width="'+(w*v/E)+'" height="10" fill="'+c+'"/>';
 return '<svg viewBox="0 0 430 199" role="img" aria-label="三角台と小球の位置、および三つのエネルギーの棒グラフ"><path d="M15 154H229" stroke="#435565" stroke-width="2"/><path d="M117 154V'+q.ay+'L'+(117+q.scale*p.L*p.cos)+' 154Z" fill="none" stroke="#9aa8b4" stroke-dasharray="4 3"/><path d="M'+q.ax+' 154V'+q.ay+'L'+q.bx+' 154Z" fill="#dceaf4" stroke="#435565" stroke-width="1.7"/><circle data-free-wedge-ball cx="'+q.x+'" cy="'+q.y+'" r="4.5" fill="#a34e32"/><path d="M117 154V166M'+q.ax+' 154V166" stroke="#526474"/><g font-size="13" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="12" y="20">'+(s.fixed?'固定台':'自由な台')+'</text><text x="12" y="38">破線：初期位置</text><text x="'+(q.ax+12)+'" y="146">台</text><text x="'+q.x+'" y="'+(q.y-12)+'" text-anchor="middle">小球</text><text x="15" y="185">X = '+f(s.X)+' m</text><text x="239" y="22">台の運動エネルギー</text>'+bar(s.KM,'#286c98',28)+'<text x="239" y="52">'+f(s.KM)+' J</text><text x="239" y="76">小球の運動エネルギー</text>'+bar(s.Km,'#a34e32',82)+'<text x="239" y="106">'+f(s.Km)+' J</text><text x="239" y="130">小球の位置エネルギー</text>'+bar(s.U,'#568368',136)+'<text x="239" y="160">'+f(s.U)+' J</text><text x="239" y="185">合計 '+f(s.KM+s.Km+s.U)+' J</text></g></svg>';
}
export function freeWedgeOutput(s){return 't = '+f(s.t)+' s、s = '+f(s.s)+' m、u = '+f(s.u)+' m/s、V = '+f(s.V)+' m/s、vₓ = '+f(s.vx)+' m/s、vᵧ = '+f(s.vy)+' m/s、地面基準の速さ = '+f(s.v)+' m/s';}
export function freeWedgeAnimation(a){
 const p=freeWedgeParams(a.params),s=freeWedgeState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="free-wedge" data-animation="'+esc(JSON.stringify(p))+'"><h4>台の反動とエネルギーの分配</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-free-wedge-graphic>'+freeWedgeGraphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label>台 <select data-wedge-mode><option value="free">自由</option><option value="fixed">固定</option></select></label><label class="slider-label">進行度 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(freeWedgeOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
