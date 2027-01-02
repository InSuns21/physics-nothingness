const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function blockParams(raw){
 const {mass,L,g,muK,sinTheta,muW,muF}=raw;
 if(![mass,L,g,muK,sinTheta,muW,muF].every(x=>Number.isFinite(x)&&x>0)||sinTheta>=1)throw new RangeError('block parameters');
 const omega=Math.sqrt(muK*g/(6*L)),d=6*L*sinTheta/muK,ts=Math.PI/omega,lambda=muK*mass*g/(3*L);
 if(!(d<3*L))throw new RangeError('partial rough surface only');
 return {mass,L,g,muK,sinTheta,muW,muF,omega,d,ts,lambda};
}
export function blockState(p,u){
 if(!Number.isFinite(u)||u<0||u>1)throw new RangeError('time fraction');
 const x=p.d*(1-Math.cos(Math.PI*u))/2,v=u===0||u===1?0:p.d*p.omega*Math.sin(Math.PI*u)/2;
 return {t:u*p.ts,x,v,a:p.d*p.omega**2*Math.cos(Math.PI*u)/2,friction:p.lambda*x,heat:p.lambda*x*x/2};
}
export function blockLimits(p,floor){
 if(!Number.isFinite(floor)||floor<0)throw new RangeError('floor friction');
 const W=p.mass*p.g,global=9*floor*W,c=(3*floor+2*p.muW)*W,pair=(3*floor+p.muW)*W;
 const mode=(value,local)=>Math.abs(value-global)<1e-9?'同時限界':value<global?local:'全体';
 return {global,c,pair,fc:Math.min(global,c),fp:Math.min(global,pair),mc:mode(c,'Aのみ'),mp:mode(pair,'AとB')};
}
const fmt=n=>n.toFixed(3);
export function blockMotion(p,u){
 const s=blockState(p,u),len=76,scale=len/(3*p.L),dx=s.x*scale,boundary=116,pulley=238,angle=Math.asin(p.sinTheta)*180/Math.PI,r=5;
 // A's lower edge and the slope block's lower edge lie exactly on their respective support lines.
 const a=boundary-len+dx,base=34+dx;
 const angleRad=Math.asin(p.sinTheta),cx=pulley+(12-r)*Math.tan(angleRad/2),cy=65-12+r,px=cx+r*Math.sin(angleRad),py=cy-r*Math.cos(angleRad),leftX=pulley+base*Math.cos(angleRad)+12*Math.sin(angleRad),leftY=65+base*Math.sin(angleRad)-12*Math.cos(angleRad);
 const hatch=Array.from({length:12},(_,i)=>'<path d="M'+(boundary+i*10)+' 66l-5 6" stroke="#81909a"/>').join('');
 return '<svg viewBox="0 0 425 172" role="img" aria-label="水平の積み木は粗面へ進み、斜面の積み木は同じ距離だけ下る。"><path d="M18 65H'+pulley+'l174 '+(174*Math.tan(angleRad))+'" stroke="#526474" stroke-width="2" fill="none"/>'+hatch+'<rect data-slide-block x="'+a+'" y="41" width="'+len+'" height="24" fill="#e2eaf0" stroke="#526474"/><path d="M'+(a+len)+' 53H'+cx+' A'+r+' '+r+' 0 0 1 '+px+' '+py+' L'+leftX+' '+leftY+'" stroke="#195f99" fill="none"/><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="white" stroke="#526474"/><g transform="translate('+pulley+' 65) rotate('+angle+')"><rect data-slope-block x="'+base+'" y="-24" width="'+len+'" height="24" fill="#e2eaf0" stroke="#526474"/></g><path d="M'+boundary+' 65v35M'+(boundary+dx)+' 65v35" stroke="#81909a" stroke-dasharray="3 3"/><path d="M'+boundary+' 100H'+(boundary+dx)+'" stroke="#195f99" stroke-width="2"/><text x="17" y="21">積み木1</text><text x="280" y="23">積み木2</text><text x="147" y="85">粗面</text><text x="20" y="124">初回停止まで</text><text x="20" y="147">x = '+fmt(s.x)+' m</text><text x="213" y="147">v = '+fmt(s.v)+' m/s</text></svg>';
}
export function blockGraph(p,u){
 const X=t=>45+283*t,Y=x=>158-124*x/p.d,pts=Array.from({length:81},(_,i)=>{const t=i/80;return (i?'L':'M')+X(t).toFixed(2)+' '+Y(blockState(p,t).x).toFixed(2)}).join('');
 return '<svg viewBox="0 0 360 198" role="img" aria-label="初回停止までの変位の半余弦曲線。"><path d="M45 19V158H328" stroke="#526474" fill="none"/><path d="M45 34H328M45 96H328" stroke="#aebbc3" stroke-dasharray="3 3"/><text x="14" y="21">x (m)</text><text x="38" y="38" text-anchor="end">'+fmt(p.d)+'</text><text x="38" y="100" text-anchor="end">'+fmt(p.d/2)+'</text><text x="35" y="162">0</text><path d="'+pts+'" stroke="#195f99" stroke-width="2" fill="none"/><path d="M'+X(u)+' 19V158" stroke="#81909a" stroke-dasharray="3 3"/><circle cx="'+X(u)+'" cy="'+Y(blockState(p,u).x)+'" r="4" fill="#195f99"/><text x="45" y="176">0</text><text x="186" y="176" text-anchor="middle">'+fmt(p.ts/2)+'</text><text x="328" y="176" text-anchor="end">'+fmt(p.ts)+'</text><text x="327" y="192" text-anchor="end">t (s)</text></svg>';
}
export function blockOutput(p,u){const s=blockState(p,u);return 't = '+fmt(s.t)+' s / x = '+fmt(s.x)+' m / v = '+fmt(s.v)+' m/s / Q = '+(s.heat===0?'0.000':s.heat.toPrecision(3))+' J';}
export function limitOutput(p,floor){const s=blockLimits(p,floor);return '交互：'+s.mc+' '+s.fc.toFixed(2)+' N / 平行：'+s.mp+' '+s.fp.toFixed(2)+' N / 全体 '+s.global.toFixed(2)+' N';}
export function limitGraphic(p,floor){
 const s=blockLimits(p,floor),max=Math.max(s.c,s.pair,s.global,1),bar=v=>230*v/max;
 return '<svg viewBox="0 0 360 177" role="img" aria-label="交互配置、平行配置、全体滑りの限界候補を比較する棒グラフ。"><text x="12" y="27">限界力候補（N）</text><text x="12" y="61">Aのみ</text><text x="12" y="98">AとB</text><text x="12" y="135">全体</text><rect x="93" y="42" width="'+bar(s.c)+'" height="24" fill="#195f99"/><rect x="93" y="79" width="'+bar(s.pair)+'" height="24" fill="#a4521c"/><rect x="93" y="116" width="'+bar(s.global)+'" height="24" fill="#81909a"/><text x="93" y="160">0</text><text x="323" y="160" text-anchor="end">'+max.toFixed(1)+'</text></svg>';
}
export function blockAnimation(a){
 const p=blockParams(a.params);
 return '<section class="animation" data-animation-kind="block-friction" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="部分粗面の滑走と積層摩擦の比較"><h4>部分粗面への滑走</h4><div data-block-motion>'+blockMotion(p,0)+'</div><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(blockOutput(p,0))+'</output><figure><div data-block-graph>'+blockGraph(p,0)+'</div></figure><h4>積み方と滑りの限界</h4><label class="slider-label">床の静止摩擦係数 <input data-floor type="range" min="0" max="1" step="0.001" value="'+p.muF+'"></label><output data-limit-state aria-live="off">'+esc(limitOutput(p,p.muF))+'</output><figure><div data-block-limits>'+limitGraphic(p,p.muF)+'</div></figure><p>'+esc(a.caption)+'</p><p>'+esc(a.learningGoal)+'</p></section>';
}
