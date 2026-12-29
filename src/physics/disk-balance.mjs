export function diskParams(p){
 for(const k of ['R','r','d','M0','m','g'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(p.d+p.r>=p.R)throw new RangeError('hole or fixed interval');
 const mh=p.M0*(p.r/p.R)**2,M=p.M0-mh,A=mh*p.d;
 return {...p,mh,M,A,min:p.d+p.r,max:p.R};
}
export function diskState(p,x){
 if(!Number.isFinite(x)||x<p.min||x>p.max)throw new RangeError('x');
 const moment=p.m*x-p.A,G=moment/(p.M+p.m),tau=p.g*moment/100;
 return {x,G,tau};
}
export function diskOutput(s){return '固定位置 x = '+s.x.toFixed(2)+' cm / 重心 X = '+s.G.toFixed(3)+' cm / O まわりのモーメント = '+s.tau.toFixed(4)+' N m';}
export function diskGraphic(p,x){
 const s=diskState(p,x),u=100/p.R,c=190,h=c+p.d*u,rr=p.r*u,z=c+x*u;
 const range=Math.max(Math.abs(diskState(p,p.min).G),Math.abs(diskState(p,p.max).G),.01),v=132/range;
 const f=n=>n.toFixed(3);
 return '<svg viewBox="0 0 400 340" role="img" aria-label="円板の上面図、固定おもりと拡大した重心目盛"><path d="M190 25a100 100 0 1 1 0 200a100 100 0 1 1 0 -200M'+f(h)+' '+f(125-rr)+'a'+f(rr)+' '+f(rr)+' 0 1 0 0 '+f(2*rr)+'a'+f(rr)+' '+f(rr)+' 0 1 0 0 -'+f(2*rr)+'" fill="#d8e5ee" stroke="#293941" fill-rule="evenodd"/><path d="M65 125H330" class="line thin"/><path d="M'+f(c+p.min*u)+' 125H290" stroke="#a64b21" stroke-width="5"/><circle cx="190" cy="125" r="3" fill="#293941"/><circle data-disk-mass cx="'+f(z)+'" cy="125" r="5" fill="#a64b21"/><text x="185" y="145" text-anchor="end">O</text><text x="315" y="130">x</text><text x="'+f(z)+'" y="110" text-anchor="middle">m</text><text x="190" y="245" text-anchor="middle">重心の拡大目盛（cm）</text><path d="M58 285H322M190 278V292" class="line thin"/><text x="190" y="308" text-anchor="middle">0</text><text x="58" y="308" text-anchor="middle">−'+range.toFixed(3)+'</text><text x="322" y="308" text-anchor="middle">+'+range.toFixed(3)+'</text><circle data-disk-com cx="'+f(c+s.G*v)+'" cy="285" r="5" fill="#195f99"/><text x="190" y="330" text-anchor="middle">青点：全体の重心</text></svg>';
}
export function diskAnimation(a){
 const p=diskParams(a.params),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 return '<section class="animation" data-animation-kind="disk-balance" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="円板の重心調整"><h4>固定位置と重心</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-disk-graphic>'+diskGraphic(p,p.min)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">固定位置（cm） <input data-time type="range" min="'+p.min+'" max="'+p.max+'" step="0.01" value="'+p.min+'"></label></div><output data-state aria-live="off">'+diskOutput(diskState(p,p.min))+'</output></section>';
}
