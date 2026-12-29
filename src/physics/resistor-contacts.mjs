// Each displayed position is a DC steady state, not an RC transient.
export function contactParams(p){
 for(const k of ['E','LA','LB','RA','RB','R','C'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 return {...p};
}
export function contactState(p,x,y){
 if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>p.LA||y<0||y>p.LB)throw new RangeError('contact position');
 const IA=p.E/p.RA,IB=p.E/(p.RB+p.R),VP=p.E*x/p.LA,VS=IB*p.RB*y/p.LB;
 const dV=VP-VS,Q=p.C*dV,U=.5*p.C*dV*dV;
 return {x,y,IA,IB,VP,VS,dV,Q,U};
}
const clean=n=>Math.abs(n)<1e-9?0:n;
const n=(x,k=2)=>clean(x).toFixed(k);
export function contactGraphic(p,x=.3,y=.6,showState=false){
 const a=contactState(p,x,y),py=280-180*x/p.LA,sy=280-180*y/p.LB;
 const sign=q=>Math.abs(q)<1e-9?'0':q>0?'+':'−';
 return '<svg viewBox="0 0 440 340" role="img" aria-label="共通電源につながる二本の抵抗線、右枝の直列抵抗と可動接点P、S、接点間のコンデンサー">'+
 '<path d="M48 25H350V45M48 25V140M48 156V310H350V280M150 25V100M150 280V310M350 75V100" class="line"/>'+
 '<path d="M34 140H62M40 156H56" class="line"/><text x="10" y="133">+</text><text x="10" y="170">−</text><text x="4" y="205">E</text>'+
 '<rect x="139" y="100" width="22" height="180" fill="#d8e2eb" stroke="#334155" stroke-width="2"/><rect x="339" y="100" width="22" height="180" fill="#d8e2eb" stroke="#334155" stroke-width="2"/>'+
 '<rect x="339" y="45" width="22" height="30" fill="#eee" stroke="#334155" stroke-width="2"/><text x="371" y="65">R</text>'+
 '<path data-contact-p-lead d="M161 '+py+'H203V190H240" class="line"/><path data-contact-s-lead d="M339 '+sy+'H297V190H260" class="line"/>'+
 '<path d="M240 174V206M260 174V206" class="line"/><text x="250" y="164" text-anchor="middle">C</text>'+
 '<circle data-contact-p cx="161" cy="'+py+'" r="4" fill="#1766a3"/><circle data-contact-s cx="339" cy="'+sy+'" r="4" fill="#1766a3"/>'+
 '<text x="173" y="'+(py<115?py+19:py-9)+'">P</text><text x="317" y="'+(sy<115?sy+19:sy-9)+'">S</text>'+
 '<text x="113" y="118" text-anchor="middle">A</text><text x="389" y="118" text-anchor="middle">B</text><text x="115" y="300" text-anchor="end">0 V</text><text x="385" y="300">0 V</text>'+
 '<path d="M119 280V'+py+'M115 280H123M115 '+py+'H123M380 280V'+sy+'M376 280H384M376 '+sy+'H384" class="gate"/>'+
 '<text x="104" y="'+((280+py)/2+5)+'" text-anchor="end">x</text><text x="393" y="'+((280+sy)/2+5)+'">y</text>'+
 (showState?'<text x="230" y="226" text-anchor="middle" data-contact-p-sign>'+sign(a.Q)+'</text><text x="270" y="226" text-anchor="middle" data-contact-s-sign>'+sign(-a.Q)+'</text>':'')+'</svg>';
}
export function contactOutput(s){return 'P = '+n(s.VP)+' V / S = '+n(s.VS)+' V / 電位差 = '+n(s.dV)+' V / Q = '+n(s.Q,1)+' µC / U = '+n(s.U,1)+' µJ';}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
export function contactAnimation(a){
 const p=contactParams(a.params),x=.1,y=.6;
 return '<section class="animation" data-animation-kind="resistor-contacts" data-animation="'+esc(JSON.stringify(p))+'" aria-label="抵抗線の可動接点"><h4>接点の電位と極板の電荷</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-contact-graphic>'+contactGraphic(p,x,y,true)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>接点P x (m) <input data-contact-x type="range" min="0" max="'+p.LA+'" step="0.01" value="'+x+'"></label><label>接点S y (m) <input data-contact-y type="range" min="0" max="'+p.LB+'" step="0.01" value="'+y+'"></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button></div><output data-state aria-live="off">'+contactOutput(contactState(p,x,y))+'</output></section>';
}
