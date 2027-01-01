// SI units. The clock starts immediately after opening the switch.
export function neonParams(p){
 for(const key of ['E','r','R','L','V0','Ic','a','b'])if(!Number.isFinite(p[key])||p[key]<=0)throw new RangeError(key);
 const I0=p.E/(p.r+p.R),dc=p.V0+(p.a+p.R)*p.Ic,dh=p.V0+(p.a-p.b)*p.Ic+(p.b+p.R)*I0;
 if(!(p.E<p.V0&&p.b>p.a&&I0>p.Ic))throw new RangeError('model conditions');
 const k1=p.b+p.R,k2=p.a+p.R,T1=p.L/k1*Math.log(dh/dc),T2=p.L/k2*Math.log(dc/p.V0),end=T1+T2;
 return {...p,I0,dc,dh,k1,k2,T1,T2,end};
}
export function neonState(p,t){
 if(!Number.isFinite(t)||t<0||t>p.end)throw new RangeError('time');
 const i=t===p.end?0:t<p.T1?(p.dh*Math.exp(-p.k1*t/p.L)-p.V0-(p.a-p.b)*p.Ic)/p.k1:(p.dc*Math.exp(-p.k2*(t-p.T1)/p.L)-p.V0)/p.k2;
 const I=Math.max(0,i),U=I===0?0:p.V0+p.a*Math.min(I,p.Ic)+p.b*Math.max(0,I-p.Ic);
 return {I,U,terminal:-U,energy:p.L*I*I/2,brightness:I/p.I0};
}
export function neonOutput(p,t){const s=neonState(p,t);return 't = '+(1000*t).toFixed(3)+' ms / I = '+s.I.toFixed(3)+' A / V(A−B) = '+s.terminal.toFixed(1)+' V / U = '+(1000*s.energy).toFixed(2)+' mJ / '+(s.I>0?'点灯':'消灯');}
export function neonGraphic(p,t){
 const s=neonState(p,t),points=Array.from({length:101},(_,i)=>{const time=p.end*i/100;return (50+310*i/100)+','+(237-77*neonState(p,time).brightness);}).join(' '),x=50+310*t/p.end,y=237-77*s.brightness;
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 265" role="img" aria-label="開いたスイッチ、ランプの明るさ、コイル電流の時間変化"><g stroke="#344454" stroke-width="2" fill="none"><path d="M40 48H88M122 48H180H300V73M300 113V133H40V99M40 83V48M40 99V109M25 83H55M31 99H49"/><circle cx="88" cy="48" r="2"/><circle cx="122" cy="48" r="2"/><path d="M88 48L117 31M180 48V58M180 80V88M180 88q-10 5 0 10q-10 5 0 10q-10 5 0 10V133"/><rect x="173" y="58" width="14" height="22" fill="white"/><ellipse data-neon-bulb cx="300" cy="93" rx="20" ry="20" fill="#f59e0b" fill-opacity="'+s.brightness+'"/><path d="M300 73V87H293V92M300 113V99H307V94"/><circle cx="180" cy="48" r="3" fill="#344454"/><circle cx="180" cy="133" r="3" fill="#344454"/></g><g fill="currentColor" font-size="13"><text x="106" y="20" text-anchor="middle">開</text><text x="204" y="73" class="svg-math-label">R</text><text x="204" y="109" class="svg-math-label">L</text><text x="300" y="28" text-anchor="middle">ランプ</text><text x="180" y="40" text-anchor="middle">A</text><text x="180" y="149" text-anchor="middle">B</text><text x="50" y="153" text-anchor="middle">電流 (A)</text><text x="42" y="165" text-anchor="end">'+p.I0.toFixed(2)+'</text><text x="42" y="240" text-anchor="end">0</text><text x="360" y="256" text-anchor="end">時刻 (ms)</text><text x="50" y="256" text-anchor="middle">0</text></g><path d="M50 155V237H360" stroke="currentColor" fill="none"/><polyline points="'+points+'" fill="none" stroke="#195f99" stroke-width="2"/><circle cx="'+x+'" cy="'+y+'" r="4" fill="#e68a20"/></svg>';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
export function neonAnimation(a){const p=neonParams(a.params);return '<section class="animation" data-animation-kind="em-161-neon" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="ネオンランプの放電"><h4>スイッチを開いた後</h4><figure><div data-neon-graphic>'+neonGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><button data-half type="button">境界時刻</button><button data-end type="button">消灯時</button><label class="slider-label">時間 (ms)<input data-time type="range" min="0" max="'+p.end*1000+'" step="any" value="0"></label></div><output data-state aria-live="off">'+neonOutput(p,0)+'</output></section>';}
