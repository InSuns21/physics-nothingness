// Fixed point source, listener on y=b. SI units; x=0 is closest approach.
export function passParams(p){
 if(!['b','c','f0','u','xMax','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.u>=p.c)throw new RangeError('pass parameters');
 return p;
}
export function passState(p,x){
 if(!Number.isFinite(x))throw new RangeError('position');
 const r=Math.hypot(x,p.b),ur=p.u*x/r;
 return {x,t:x/p.u,r,ur,f:p.f0*(1-ur/p.c)};
}
export function phaseAverage(p,t1,t2){
 if(!Number.isFinite(t1)||!Number.isFinite(t2)||t2<=t1)throw new RangeError('time window');
 return p.f0*(1-(Math.hypot(p.u*t2,p.b)-Math.hypot(p.u*t1,p.b))/(p.c*(t2-t1)));
}
export function echoRange(c,dt){
 if(!Number.isFinite(c)||c<=0||!Number.isFinite(dt)||dt<0)throw new RangeError('echo');
 return c*dt/2;
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function passOutput(s){return 'x = '+s.x.toFixed(2)+' m / t = '+s.t.toFixed(3)+' s / 距離 = '+s.r.toFixed(2)+' m / 外向き速度 = '+s.ur.toFixed(2)+' m/s / f = '+s.f.toFixed(1)+' Hz';}
export function passGraphic(p,x){
 const s=passState(p,x),scale=Math.min(132/p.xMax,94/p.b),X=z=>200+scale*z,Y=118-scale*p.b;
 const gx=z=>200+146*z/p.xMax,df=p.f0*p.u/p.c,gy=f=>220-44*(f-p.f0)/df;
 const path=Array.from({length:101},(_,i)=>{const z=p.xMax*(i/50-1);return gx(z).toFixed(2)+','+gy(passState(p,z).f).toFixed(2)}).join(' ');
 const px=X(x);
 return '<svg viewBox="0 0 400 300" role="img" aria-label="固定音源と移動受音器の模式図、同じ位置に対応する振動数グラフ。"><g font-size="13" fill="#263746"><path d="M30 '+Y+'H370M200 '+Y+'V118" fill="none" stroke="#435462" stroke-dasharray="4 3"/>'+[.4,.7,1].map(k=>'<path d="M'+(200-94*k)+' 118a'+94*k+' '+94*k+' 0 0 1 '+188*k+' 0" fill="none" stroke="#b9c4cb"/>').join('')+'<path d="M200 118L'+px+' '+Y+'" stroke="#a05a1b" stroke-width="2"/><circle cx="200" cy="118" r="4" fill="#a05a1b"/><circle data-pass-listener cx="'+px+'" cy="'+Y+'" r="6" fill="#195f99" stroke="white"/><path d="M'+px+' '+(Y-12)+'h30m0 0-7-4m7 4-7 4" stroke="#195f99" fill="none"/><text x="'+px+'" y="'+(Y-20)+'" text-anchor="middle">P</text><text x="200" y="135" text-anchor="middle">O</text><text x="188" y="'+(Y+12)+'">H</text><text x="25" y="12">波面の形（模式）</text><text x="370" y="'+(Y+15)+'" text-anchor="end">x</text><path d="M54 168V270H352M54 176H346M54 220H346M54 264H346M200 168V270" stroke="#b9c4cb" stroke-dasharray="4 3" fill="none"/><path d="M54 168V270H352" fill="none" stroke="#435462"/><polyline points="'+path+'" fill="none" stroke="#195f99" stroke-width="2"/><path d="M'+gx(x)+' 270V'+gy(s.f)+'" stroke="#a05a1b" stroke-dasharray="4 3"/><circle data-pass-point cx="'+gx(x)+'" cy="'+gy(s.f)+'" r="5" fill="#a05a1b" stroke="white"/><text x="54" y="160">f (Hz)</text>'+[p.f0+df,p.f0,p.f0-df].map((f,i)=>'<text x="49" y="'+(180+i*44)+'" text-anchor="end">'+f.toFixed(0)+'</text>').join('')+'<text x="54" y="287" text-anchor="middle">−'+p.xMax+'</text><text x="200" y="287" text-anchor="middle">0</text><text x="346" y="287" text-anchor="middle">'+p.xMax+'</text><text x="385" y="287" text-anchor="end">x (m)</text></g></svg>';
}
export function passAnimation(a){
 const p=passParams(a.params);
 return '<section class="animation" data-animation-kind="doppler-pass" data-animation="'+esc(JSON.stringify(p))+'" aria-label="移動受音器と振動数"><h4>受音器の通過</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-pass-graphic>'+passGraphic(p,0)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">初期値</button><label class="slider-label">受音器の位置 (m) <input data-time type="range" min="'+(-p.xMax)+'" max="'+p.xMax+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(passOutput(passState(p,0)))+'</output><p>'+esc(a.caption)+'</p></section>';
}
