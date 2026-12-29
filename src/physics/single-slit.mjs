// Far-field single-slit model; SI lengths except slider width and screen coordinate in mm.
export function slitDark(p,width,m=1){
 const a=width*1e-3;
 if(![a,p.lambda,p.L,m].every(Number.isFinite)||a<=0||p.lambda<=0||p.L<=0||!Number.isInteger(m)||m<1||m*p.lambda>=a)throw new RangeError('invalid slit parameters');
 return 1000*p.L*m*p.lambda/Math.sqrt(a*a-(m*p.lambda)**2);
}
export function slitIntensity(p,width,y){
 const a=width*1e-3,x=y*1e-3;
 if(![a,p.lambda,p.L,x].every(Number.isFinite)||a<=0||p.lambda<=0||p.L<=0)throw new RangeError('invalid slit parameters');
 const beta=Math.PI*a*x/(p.lambda*Math.hypot(p.L,x));
 return beta===0?1:(Math.sin(beta)/beta)**2;
}
export function slitOutput(p,w){return 'a = '+w.toFixed(2)+' mm / 第1暗線 ±'+slitDark(p,w).toFixed(2)+' mm / 中央明部幅 '+(2*slitDark(p,w)).toFixed(2)+' mm';}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
export function slitGraphic(p,w){
 const X=y=>220+12*y,Y=i=>170-100*i;
 let curve='',band='';
 for(let k=0;k<=300;k++){const y=-15+k*.1,i=slitIntensity(p,w,y);curve+=(k?'L':'M')+X(y).toFixed(2)+' '+Y(i).toFixed(2);if(k<300){const gray=Math.round(255*i);band+='<rect x="'+X(y).toFixed(2)+'" y="25" width="1.21" height="20" fill="rgb('+gray+','+gray+','+gray+')"/>';}}
 const d=slitDark(p,w), marks=[-d,d].map(y=>'<path d="M'+X(y)+' 46V170" stroke="#a4521c" stroke-dasharray="3 3" data-slit-dark="'+y+'"/>').join('');
 const ticks=[-15,-10,-5,0,5,10,15].map(y=>'<path d="M'+X(y)+' 170v4" stroke="#52616b"/><text x="'+X(y)+'" y="188" text-anchor="middle">'+y+'</text>').join('');
 return '<svg viewBox="0 0 440 210" role="img" aria-label="単スリット回折の規格化強度と第1暗線"><text x="40" y="17">受光面（規格化強度）</text>'+band+'<rect x="40" y="25" width="360" height="20" fill="none" stroke="#52616b"/><path d="M40 65V170H400" stroke="#52616b" fill="none"/><text x="32" y="74" text-anchor="end">1</text><text x="32" y="173" text-anchor="end">0</text><text x="8" y="59">I/I₀</text>'+marks+'<path d="'+curve+'" stroke="#195f99" stroke-width="2" fill="none"/>'+ticks+'<text x="400" y="205" text-anchor="end">y (mm)</text><text x="220" y="59" text-anchor="middle">橙の破線：第1暗線</text></svg>';
}
export function slitAnimation(a){const p=a.params;return '<section class="animation" data-animation-kind="single-slit" data-animation="'+esc(JSON.stringify(p))+'" aria-label="単スリット回折の解説アニメーション"><h4>スリット幅と回折強度</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-slit-graphic>'+slitGraphic(p,p.initialWidth)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">開口幅 a (mm) <input data-time type="range" min="0.15" max="0.45" step="0.01" value="'+p.initialWidth+'"></label></div><output data-state aria-live="off">'+esc(slitOutput(p,p.initialWidth))+'</output></section>';}
