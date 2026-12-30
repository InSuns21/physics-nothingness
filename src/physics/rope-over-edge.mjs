// Ideal inextensible rope sliding over a smooth guide. SI units.
export function ropeParams(raw){
 const p={...raw};
 for(const key of ['L','lambda','x0','g','duration'])if(!Number.isFinite(p[key])||p[key]<=0)throw new RangeError(key);
 if(!Number.isFinite(p.mu)||p.mu<0||p.x0>=p.L||p.x0<=p.mu*p.L/(1+p.mu))throw new RangeError('sliding initial condition');
 return p;
}
export function ropeState(raw,u){
 const p=ropeParams(raw);
 if(!Number.isFinite(u)||u<0||u>1)throw new RangeError('playback fraction');
 const xStar=p.mu*p.L/(1+p.mu),w=Math.sqrt(p.g*(1+p.mu)/p.L);
 const end=Math.acosh((p.L-xStar)/(p.x0-xStar))/w,t=u*end;
 const x=u===1?p.L:xStar+(p.x0-xStar)*Math.cosh(w*t);
 const v=(p.x0-xStar)*w*Math.sinh(w*t),F=p.lambda*p.g*((1+p.mu)*x-p.mu*p.L);
 const lost=p.mu*p.lambda*p.g*(x-p.x0)*(p.L-(x+p.x0)/2),Wg=p.lambda*p.g*(x*x-p.x0*p.x0)/2,K=p.lambda*p.L*v*v/2;
 return {u,t,x,v,F,a:F/(p.lambda*p.L),lost,Wg,K,end};
}
const n=x=>x.toFixed(2);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function ropeOutput(s){return '垂下長 '+n(s.x)+' m ／ 速さ '+n(s.v)+' m/s ／ F '+n(s.F)+' N ／ 加速度 '+n(s.a)+' m/s² ／ 運動エネルギー '+n(s.K)+' J ／ 摩擦損失 '+n(s.lost)+' J';}
export function ropeGeometry(p,s){const cornerX=214,cornerY=43,scale=148/p.L;return {cornerX,cornerY,scale,left:cornerX-(p.L-s.x)*scale,bottom:cornerY+s.x*scale};}
export function ropeGraphic(p,s){
 const q=ropeGeometry(p,s),max=p.lambda*p.g*p.L,full=ropeState(p,1),energyScale=120/full.Wg;
 const gx=x=>247+(x-p.x0)/(p.L-p.x0)*132,gy=F=>130-85*F/max;
 const first=ropeState(p,0),last=ropeState(p,1),a=gx(first.x),b=gx(s.x);
 const area='M'+a+' 130L'+a+' '+gy(first.F)+'L'+b+' '+gy(s.F)+'L'+b+' 130Z';
 return '<svg viewBox="0 0 400 228" role="img" aria-label="机から滑るロープと進行方向の力、エネルギーの同期図"><path d="M37 45.5H211.5V195H197V61H37Z" fill="#dceaf2" stroke="#344454" stroke-width="1.5"/><path data-rope-path d="M'+q.left+' '+q.cornerY+'H'+q.cornerX+'V'+q.bottom+'" fill="none" stroke="#236b99" stroke-width="5" stroke-linejoin="round"/><circle cx="'+q.cornerX+'" cy="'+q.cornerY+'" r="4" fill="#236b99"/><path d="'+area+'" fill="#dceaf2"/><path d="M247 130H382M247 130V31" stroke="#344454" fill="none"/><path d="M'+a+' '+gy(first.F)+'L'+gx(last.x)+' '+gy(last.F)+'" fill="none" stroke="#236b99" stroke-width="2"/><circle data-rope-force-dot cx="'+b+'" cy="'+gy(s.F)+'" r="3.5" fill="#236b99"/><rect x="247" y="164" width="'+(s.K*energyScale)+'" height="11" fill="#236b99"/><rect x="'+(247+s.K*energyScale)+'" y="164" width="'+(s.lost*energyScale)+'" height="11" fill="#b46d38"/><g fill="#263746" font-size="12" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="39" y="26">机上部分</text><text x="38" y="84">粗い机</text><text x="249" y="26">F (N)</text><text x="246" y="145">'+n(p.x0)+'</text><text x="380" y="145" text-anchor="end">'+n(p.L)+' m</text><text x="249" y="157">仕事とエネルギー</text><text x="249" y="191" fill="#236b99">運動 '+n(s.K)+' J</text><text x="249" y="209" fill="#a4521c">損失 '+n(s.lost)+' J</text><text x="40" y="213">垂下長 '+n(s.x)+' m</text></g></svg>';
}
export function ropeAnimation(a){
 const p=ropeParams(a.params),s=ropeState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="rope-over-edge" data-animation="'+esc(JSON.stringify(p))+'"><h4>ロープの滑落と力の変化</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-rope-graphic>'+ropeGraphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時間の進み具合 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(ropeOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
