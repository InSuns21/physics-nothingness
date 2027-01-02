const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const n=v=>Number(v.toFixed(3));
export function flightParams({R,g,c}){
 if(!(Number.isFinite(R)&&R>0&&Number.isFinite(g)&&g>0&&Number.isFinite(c)&&c>=.5&&c<1))throw RangeError('invalid rotating arc parameters');
 const rho=R*Math.sqrt(1-c*c),H=R*(1-c),omega=Math.sqrt(g/(R*c)),tau=Math.sqrt(2*H/g);
 return {R,g,c,rho,H,omega,tau};
}
export function flightState(p,fraction){
 if(!Number.isFinite(fraction)||fraction<0||fraction>1)throw RangeError('fraction outside flight');
 const t=p.tau*fraction,beta=p.omega*t,x=p.rho,y=p.rho*beta,z=p.H*(1-fraction*fraction),phi=Math.atan2(y,x);
 const xr=x*Math.cos(beta)+y*Math.sin(beta),yr=-x*Math.sin(beta)+y*Math.cos(beta);
 return {t,beta,x,y,z,phi,lag:beta-phi,xr,yr};
}
const text=(x,y,t)=>'<text x="'+x+'" y="'+y+'" font-size="13" fill="#263746" paint-order="stroke fill" stroke="white" stroke-width="2">'+t+'</text>';
export function flightDevice(p,fraction){
 const s=flightState(p,fraction),ox=120,oy=133,ax=ox+65,by=oy-65*s.beta,dx=65*Math.cos(s.beta),dy=-65*Math.sin(s.beta),sx=318,sy=180,hs=80/p.H;
 const z=sy-hs*s.z;
 return '<svg viewBox="0 0 400 214" role="img" aria-label="上面図と鉛直方向の高さ。青いレールが回転し、赤い物体は接線方向へ進みながら落下する。">'+
 '<path d="M22 133H213M120 204V22" stroke="#526474" stroke-dasharray="4 4" fill="none"/>'+
 '<path d="M185 133V'+n(oy-65*p.omega*p.tau)+'" stroke="#a34436" stroke-dasharray="4 4" fill="none"/>'+
 '<path d="M'+n(ox-dx)+' '+n(oy-dy)+'L'+n(ox+dx)+' '+n(oy+dy)+'" stroke="#195f99" stroke-width="4" stroke-linecap="round"/>'+
 '<path d="M120 133L185 '+n(by)+'" fill="none" stroke="#526474" stroke-dasharray="3 4"/>'+
 '<circle cx="120" cy="133" r="3" fill="#263746"/><circle cx="185" cy="'+n(by)+'" r="5" fill="#a34436"/>'+
 '<path d="M242 180H382M318 180V100" stroke="#526474" fill="none"/><path d="M302 100H334" stroke="#526474" stroke-dasharray="4 4"/>'+
 '<path d="M318 100V'+n(z)+'" stroke="#a34436" stroke-dasharray="4 4"/><circle cx="318" cy="'+n(z)+'" r="5" fill="#a34436"/>'+
 text(15,18,'上から見た運動')+text(245,18,'床からの高さ')+text(99,149,'B')+text(215,129,'x')+text(128,30,'y')+text(341,104,'離脱高')+text(342,196,'床')+
 '</svg>';
}
export function flightOutput(p,fraction){const s=flightState(p,fraction);return (fraction===1?'着地':'飛行')+'　時刻 '+s.t.toFixed(3)+' s / 高さ '+s.z.toFixed(3)+' m / レールとの角度差 '+(s.lag*180/Math.PI).toFixed(2)+'°';}
export function flightAnimation(a){
 const p=flightParams(a.params);
 return '<section class="animation" aria-label="回転レールからの離脱" data-animation-kind="rotating-arc-flight" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>回転レールからの離脱</h4><p>'+esc(a.learningGoal)+'</p><div data-flight-device>'+flightDevice(p,0)+'</div><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>離脱時</button><button type="button" data-end>着地時</button><label class="slider-label">飛行時間<input type="range" data-time min="0" max="1" step="any" value="0"></label></div><p data-state aria-live="off">'+esc(flightOutput(p,0))+'</p><p>'+esc(a.caption)+'</p></section>';
}
