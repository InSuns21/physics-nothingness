// SI units. Each wall modifies just its normal component.
export function wallParams(p){
 for(const k of ['m','a','u','v','end','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 for(const k of ['ex','ey'])if(!Number.isFinite(p[k])||p[k]<=0||p[k]>1)throw new RangeError(k);
 if(!Array.isArray(p.bs)||p.bs.length!==2||p.bs.some(b=>!Number.isFinite(b)||b<=0||Math.abs(p.a/p.u-b/p.v)<1e-10||Math.max(p.a/p.u,b/p.v)>=p.end))throw new RangeError('walls');
 return p;
}
export function wallState(p,t,b=p.bs[0]){
 wallParams(p);if(!p.bs.includes(b)||!Number.isFinite(t)||t<0||t>p.end)throw new RangeError('time or wall');
 const tx=p.a/p.u,ty=b/p.v;
 const vx=t<tx?p.u:-p.ex*p.u,vy=t<ty?p.v:-p.ey*p.v;
 const x=t<tx?p.u*t:p.a-p.ex*p.u*(t-tx),y=t<ty?p.v*t:b-p.ey*p.v*(t-ty);
 const loss=p.m*(p.u*p.u+p.v*p.v-vx*vx-vy*vy)/2;
 return {t,b,tx,ty,x,y,vx,vy,loss,order:tx<ty?'X → Y':'Y → X',count:Number(t>=tx)+Number(t>=ty)};
}
const f=x=>Math.abs(x)<1e-9?'0.00':x.toFixed(2);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function wallOutput(s){return '時刻 '+f(s.t)+' s ／ 衝突順序 '+s.order+' ／ 衝突 '+s.count+' 回 ／ 位置 ('+f(s.x)+', '+f(s.y)+') m ／ 速度 ('+f(s.vx)+', '+f(s.vy)+') m/s ／ 減少エネルギー '+f(s.loss)+' J';}
export function wallGraphic(p,s){
 const end=wallState(p,p.end,s.b),xmin=Math.min(0,end.x)-0.5,ymin=Math.min(0,end.y)-0.5,xmax=p.a+0.6,ymax=s.b+0.6,scale=Math.min(200/(xmax-xmin),186/(ymax-ymin)),X=x=>118+(x-(xmin+xmax)/2)*scale,Y=y=>220-(y-ymin)*scale;
 const pts=[0,Math.min(s.tx,s.ty),Math.max(s.tx,s.ty),p.end].map(t=>wallState(p,t,s.b)),path=pts.map(o=>X(o.x)+','+Y(o.y)).join(' ');
 const arrowX=X(s.x)+s.vx*8,arrowY=Y(s.y)-s.vy*8;
 const grid='<path d="M'+X(xmin)+' '+Y(0)+'H'+X(xmax)+'M'+X(0)+' '+Y(ymin)+'V'+Y(ymax)+'" stroke="#aab3b9" fill="none"/>';
 return '<svg viewBox="0 0 380 250" role="img" aria-label="上面図と小球の軌道、現在の速度と二回の衝突。"><defs><marker id="wall-velocity" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="#195f99"/></marker></defs>'+grid+'<path d="M'+X(xmin)+' '+Y(s.b)+'H'+X(p.a)+'V'+Y(ymin)+'" stroke="#344454" stroke-width="4" fill="none"/><polyline points="'+path+'" stroke="#84939f" stroke-dasharray="5 4" fill="none"/><g fill="#a65d28">'+pts.slice(1,3).map(o=>'<circle cx="'+X(o.x)+'" cy="'+Y(o.y)+'" r="4"/>').join('')+'</g><path d="M'+X(s.x)+' '+Y(s.y)+'L'+arrowX+' '+arrowY+'" stroke="#195f99" stroke-width="2" marker-end="url(#wall-velocity)"/><circle cx="'+X(s.x)+'" cy="'+Y(s.y)+'" r="5" fill="#195f99"/><g font-size="14" fill="#263746" style="paint-order:stroke;stroke:white;stroke-width:2px"><text x="'+X(p.a)+'" y="'+(Y(s.b)-9)+'" text-anchor="end">壁 Y</text><text x="'+(X(p.a)+7)+'" y="'+(Y(ymin)-3)+'">壁 X</text><text x="'+(X(0)-12)+'" y="'+(Y(0)+15)+'">O</text><text x="239" y="43">順序 '+s.order+'</text><text x="239" y="75">vₓ '+f(s.vx)+' m/s</text><text x="239" y="99">vᵧ '+f(s.vy)+' m/s</text><text x="239" y="136">X '+f(s.tx)+' s</text><text x="239" y="160">Y '+f(s.ty)+' s</text><text x="239" y="196">減少 '+f(s.loss)+' J</text><text x="239" y="224">橙点：衝突位置</text></g></svg>';
}
export function wallAnimation(a){const p=wallParams(a.params),s=wallState(p,0);return '<section class="animation animation-focus" data-animation-kind="orthogonal-wall" data-animation="'+esc(JSON.stringify(p))+'"><h4>二枚の壁との衝突</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-wall-graphic>'+wallGraphic(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label>壁 Y の位置 <select data-wall-b>'+p.bs.map(b=>'<option value="'+b+'">'+b+' m</option>').join('')+'</select></label><label class="slider-label">時刻 <input data-time type="range" min="0" max="'+p.end+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(wallOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';}
