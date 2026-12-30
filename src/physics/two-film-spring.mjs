// Two independent films with constant surface tension, one spring.
export function filmParams(p){
 if(!['ell','k','m','halfWidth','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!['gammaL','gammaR'].every(k=>Number.isFinite(p[k])&&p[k]>=0))throw new RangeError('film parameters');
 const eq=2*p.ell*(p.gammaR-p.gammaL)/p.k;
 if(2*Math.abs(eq)>=p.halfWidth)throw new RangeError('film width');
 return {...p,eq,omega:Math.sqrt(p.k/p.m),period:2*Math.PI*Math.sqrt(p.m/p.k)};
}
export function inferFilm(ell,k,xR,xB){
 if(![ell,k,xR,xB].every(Number.isFinite)||ell<=0||k<=0||xR<0||xB>xR)throw new RangeError('film measurement');
 return {gammaR:k*xR/(2*ell),gammaL:k*(xR-xB)/(2*ell)};
}
export function filmState(p,t){
 if(!Number.isFinite(t)||t<0||t>p.period+1e-9)throw new RangeError('film time');
 const x=p.eq*(1-Math.cos(p.omega*t)),v=p.eq*p.omega*Math.sin(p.omega*t);
 return {t,x,v,left:p.halfWidth+x,right:p.halfWidth-x,force:p.k*(p.eq-x),kinetic:p.m*v*v/2,spring:p.k*x*x/2,surface:-p.k*p.eq*x};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const fmt=(x,n=2)=> (Math.abs(x)<.5*10**(-n)?0:x).toFixed(n);
export function filmOutput(p,s){return '時刻 '+fmt(s.t,3)+' s ／ 変位 '+fmt(s.x*100)+' cm ／ 速度 '+fmt(s.v,3)+' m/s ／ 合力 '+fmt(s.force*1000)+' mN ／ つり合い '+fmt(p.eq*100)+' cm';}
export function filmGraphic(p,s){
 const x=180+120*s.x/p.halfWidth,eq=180+120*p.eq/p.halfWidth;
 const spring=Array.from({length:11},(_,i)=> (50+(x-65)*i/10)+','+(i===0||i===10?24:i%2?16:32)).join(' ');
 const F=s.force,dx=F===0?0:Math.sign(F)*Math.min(45,Math.abs(F)*5000);
 return '<svg viewBox="0 0 360 193" role="img" aria-label="液膜の左右の幅とばね、合力、つり合い位置"><g stroke="#435565" stroke-width="1.8"><rect x="60" y="55" width="'+(x-60)+'" height="80" fill="#dceaf4"/><rect x="'+x+'" y="55" width="'+(300-x)+'" height="80" fill="#f5e7d1"/><path d="M60 55H300M60 135H300M60 55V135M300 55V135" fill="none"/><path d="M'+x+' 44V145" stroke-width="5"/><path d="M50 10V40" fill="none"/><polyline points="'+spring+'" fill="none"/><path d="M'+(x-15)+' 24H'+x+'V44" fill="none"/><path d="M180 145V161M'+eq+' 145V171" stroke-dasharray="3 3"/><path d="M'+x+' 151h'+dx+(Math.abs(dx)>2?'l'+(-Math.sign(dx)*6)+' -4m'+(Math.sign(dx)*6)+' 4 '+(-Math.sign(dx)*6)+' 4':'')+'" stroke="#8b3867" stroke-width="2.5" fill="none"/></g><g font-size="13" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="'+((60+x)/2)+'" y="95" text-anchor="middle">左膜</text><text x="'+((300+x)/2)+'" y="95" text-anchor="middle">右膜</text><text x="95" y="15">ばね</text><text x="175" y="175" text-anchor="end">原点</text><text x="'+(eq+5)+'" y="189">つり合い</text><text x="350" y="158" text-anchor="end" fill="#8b3867">合力</text></g></svg>';
}
export function filmAnimation(a){
 const p=filmParams(a.params),s=filmState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="two-film-spring" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="液膜とばねの運動"><h4>二枚の膜と棒の往復運動</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-film-graphic>'+filmGraphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時間 (s) <input data-time type="range" min="0" max="'+p.period+'" step="any" value="0"></label></div><output data-state aria-live="off">'+esc(filmOutput(p,s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
