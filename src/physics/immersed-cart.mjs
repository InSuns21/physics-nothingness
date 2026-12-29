// Analytic, constant-acceleration model; valid only while the cart moves uphill.
export function cartParams(p){
 for(const k of ['M','m','V','g','sin','cos','v0','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(!Number.isFinite(p.F)||p.F<0||Math.abs(p.sin*p.sin+p.cos*p.cos-1)>1e-9||Math.abs(p.sin-.6)>1e-9||Math.abs(p.cos-.8)>1e-9)throw new RangeError('brake or illustrated slope');
 if(!Array.isArray(p.densities)||!p.densities.length||p.densities.some(r=>!Number.isFinite(r)||r<0))throw new RangeError('density');
 for(const rho of p.densities){const a=cartAcceleration(p,rho),t=a<0?Math.min(p.duration,-p.v0/a):p.duration,s=cartState(p,rho,t);if(s.T<=0||s.x<0||s.x>1.21)throw new RangeError('model exceeds drawable range');}
 return {...p,densities:[...p.densities]};
}
export function cartAcceleration(p,rho,F=p.F){return (p.m*p.g-rho*p.V*p.g-p.M*p.g*p.sin-F)/(p.M+p.m);}
export function cartEnd(p,rho){const a=cartAcceleration(p,rho);return a<0?Math.min(p.duration,-p.v0/a):p.duration;}
export function cartState(p,rho,t){
 const a=cartAcceleration(p,rho);
 if(!Number.isFinite(t)||t<0||t>cartEnd(p,rho)+1e-9)throw new RangeError('time outside uphill motion');
 const x=p.v0*t+.5*a*t*t,v=Math.max(0,p.v0+a*t),T=p.M*a+p.M*p.g*p.sin+p.F;
 return {rho,t,a,x,v,T,B:rho*p.V*p.g};
}
// The cart's wheel contact points are constructed on the inclined rail.
const O=[35,220],u=[.8,-.6],n=[-.6,-.8],scale=70,initial=90,R=16,along=245;
const point=(s,h=0)=>[O[0]+s*u[0]+h*n[0],O[1]+s*u[1]+h*n[1]];
const xy=a=>a.map(x=>Number(x.toFixed(4))).join(' ');
export function cartGeometry(x){
 const s=initial+scale*x;
 const center=point(s),attach=point(s+20,21),tangent=point(along,21),pulley=point(along,21-R),exit=[pulley[0]+R,pulley[1]],weightTop=145+scale*x;
 return {s,center,attach,tangent,pulley,exit,weightTop,contacts:[point(s-12),point(s+12)],railEnd:point(219)};
}
export function cartGraphic(p,x=0){
 const z=cartGeometry(x),[cx,cy]=z.center,[px,py]=z.pulley,[ex,ey]=z.exit,wt=z.weightTop,[lx,ly]=point(z.s,45);
 return '<svg viewBox="0 0 400 310" role="img" aria-label="斜面上に接する車輪と滑車、液体に完全に沈んだおもりを結ぶ糸">'+
 '<path d="M20 290H390M35 220V290M201.4 95.2V290M201.4 95.2L'+xy(z.pulley)+'" class="line"/>'+
 '<path data-incline-rail d="M'+xy(O)+'L'+xy(z.railEnd)+'" class="line"/>'+
 '<rect x="218" y="110" width="54" height="180" fill="#e4f2fa"/><path d="M218 100V290H272V100" class="line"/><path d="M218 110H272" stroke="#568ab1" fill="none"/>'+
 '<circle cx="'+px+'" cy="'+py+'" r="'+R+'" fill="#eee" stroke="#293941" stroke-width="2"/><circle cx="'+px+'" cy="'+py+'" r="2.5" fill="#293941"/>'+
 '<path data-incline-rope d="M'+xy(z.attach)+'L'+xy(z.tangent)+'A'+R+' '+R+' 0 0 1 '+xy(z.exit)+'V'+wt+'" class="line"/>'+
 '<g data-incline-cart transform="translate('+xy(z.center)+') rotate(-36.86989765)"><rect x="-20" y="-30" width="40" height="18" rx="2" class="cart"/><circle cx="-12" cy="-6" r="6" class="wheel"/><circle cx="12" cy="-6" r="6" class="wheel"/></g>'+
 '<rect data-incline-weight x="'+(ex-11)+'" y="'+wt+'" width="22" height="26" class="cart"/>'+
 '<text x="'+lx+'" y="'+(ly-6)+'" text-anchor="middle">台車</text><text x="280" y="55">滑車</text><path d="M'+(px+9)+' '+(py-11)+'L274 51" class="line thin"/>'+
 '<text x="282" y="121">液体</text><text x="282" y="'+(wt+19)+'">おもり</text><path d="M'+(ex+11)+' '+(wt+13)+'H277" class="line thin"/>'+
 '<path d="M35 220H82M73 220A38 38 0 0 0 65.4 197.2" class="gate"/><text x="83" y="211">θ</text></svg>';
}
export function cartOutput(s){return 't = '+s.t.toFixed(2)+' s / x = '+s.x.toFixed(2)+' m / v = '+s.v.toFixed(2)+' m/s / a = '+s.a.toFixed(2)+' m/s² / 張力 = '+s.T.toFixed(1)+' N / 浮力 = '+s.B.toFixed(1)+' N';}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
export function cartAnimation(a){
 const p=cartParams(a.params),rho=p.densities[0];
 return '<section class="animation" data-animation-kind="immersed-cart" data-animation="'+esc(JSON.stringify(p))+'" aria-label="液体の密度と台車の運動"><h4>密度を替えたときの台車の運動</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-incline-graphic>'+cartGraphic(p)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>液体の密度（kg/m³） <select data-density>'+p.densities.map(r=>'<option value="'+r+'">'+r+'</option>').join('')+'</select></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時刻（s） <input data-time type="range" min="0" max="'+cartEnd(p,rho)+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+cartOutput(cartState(p,rho,0))+'</output></section>';
}
