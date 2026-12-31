// SI units. Oblique plate is chosen normal to incoming velocity at Q.
export function returnParams(p){
 for(const k of ['g','U','W','D','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 const T=p.D/p.U,K=p.W+p.g*T,H=p.W*T+p.g*T*T/2,limit=p.g*K*T/(2*(p.U*p.U+K*K));
 if(!Array.isArray(p.es)||p.es.length!==2||p.es[0]!==1||p.es.some(e=>!(e>0&&e<=1&&e*e>limit)))throw new RangeError('restitution / recontact');
 return {...p,T,K,H,limit};
}
export function returnState(params,e,t){
 const p=returnParams(params),end=p.T+p.T/e;
 if(!p.es.includes(e)||!Number.isFinite(t)||t<0||t>end+1e-9)throw new RangeError('time / restitution');
 if(t<p.T)return {x:p.U*t,y:p.H-p.W*t-p.g*t*t/2,vx:p.U,vy:-p.W-p.g*t,t,phase:'往路',end};
 const z=t-p.T;return {x:p.D-e*p.U*z,y:e*p.K*z-p.g*z*z/2,vx:-e*p.U,vy:e*p.K-p.g*z,t,phase:'復路',end};
}
const f=x=>Math.abs(x)<1e-9?'0.00':x.toFixed(2);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function returnOutput(s){return s.phase+' ／ 時刻 '+f(s.t)+' s ／ 位置 ('+f(s.x)+', '+f(s.y)+') m ／ 速度 ('+f(s.vx)+', '+f(s.vy)+') m/s';}
export function returnGraphic(params,e,t){
 const p=returnParams(params),s=returnState(p,e,t),X=x=>76+145*x,Y=y=>185-85*y;
 const path=(a,b)=>Array.from({length:41},(_,i)=>{const q=returnState(p,e,a+(b-a)*i/40);return (i?'L':'M')+X(q.x)+' '+Y(q.y);}).join(' ');
 const line=x=>p.U/p.K*(x-p.D);
 return '<svg viewBox="0 0 380 230" role="img" aria-label="空中での小球の往路、復路、反射板と現在位置。"><g fill="none"><path d="M45 185H350M76 220V16" stroke="#84939f"/><path d="M'+X(0.4)+' '+Y(line(0.4))+'L'+X(1.8)+' '+Y(line(1.8))+'" stroke="#344454" stroke-width="4"/><path d="'+path(0,p.T)+'" stroke="#195f99" stroke-width="2.5"/>'+(e===1?'':'<path d="'+path(p.T,s.end)+'" stroke="#a65d28" stroke-width="2.5" stroke-dasharray="5 3"/>')+'</g><circle cx="'+X(s.x)+'" cy="'+Y(s.y)+'" r="5" fill="#195f99" data-ball/><g fill="#263746" font-size="13" style="paint-order:stroke;stroke:white;stroke-width:2px"><text x="58" y="36">P</text><text x="'+(X(p.D)+8)+'" y="179">Q</text><text x="321" y="178">x</text><text x="84" y="19">y</text><text x="276" y="155">反射板</text><text x="100" y="216">O</text></g></svg>';
}
export function returnAnimation(a){const p=returnParams(a.params),s=returnState(p,1,0);return '<section class="animation animation-focus" data-animation-kind="projectile-return" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>反射後の帰還</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-return-graphic>'+returnGraphic(p,1,0)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label>反発係数 <select data-e>'+p.es.map(e=>'<option value="'+e+'">'+e.toFixed(2)+'</option>').join('')+'</select></label><label class="slider-label">時刻 <input data-time type="range" min="0" max="'+Number(s.end.toFixed(10))+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(returnOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';}
