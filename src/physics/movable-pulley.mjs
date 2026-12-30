// Ideal single rope: 2 x + y = 0; both coordinates positive down.
export const pulleyRatio=r=> (r-2)/(r+4);
export function pulleyParams(p){
 if(!p||!Number.isFinite(p.m)||p.m<=0||!Number.isFinite(p.g)||p.g<=0||!Array.isArray(p.ratios)||p.ratios.length<2||p.ratios.some(r=>!Number.isFinite(r)||r<=0||r>6)||!p.ratios.includes(p.initialRatio)||!Number.isFinite(p.end)||p.end<=0||p.end>.4||p.g>10)throw new RangeError('movable pulley parameters');
 return p;
}
export function pulleyState(p,r,t){
 if(!p.ratios.includes(r)||!Number.isFinite(t)||t<0||t>p.end+1e-9)throw new RangeError('movable pulley state');
 const M=p.m*r,a=p.g*pulleyRatio(r),x=a*t*t/2,y=-2*x,T=p.m*(p.g+2*a);
 return {M,m:p.m,r,t,a,am:-2*a,x,y,T,v:a*t,vm:-2*a*t};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function pulleyGraphic(p,r,t){
 const s=pulleyState(p,r,t),Y=105+60*s.x,Z=145+60*s.y;
 return '<svg viewBox="0 0 340 224" role="img" aria-label="天井固定端から動滑車の下側、固定滑車の上側、自由端のおもりへ至る一本の糸。二物体の上下運動。"><path d="M35 15H290" stroke="#435462" stroke-width="3"/><path d="M170 15V40" stroke="#435462" stroke-width="3"/><circle cx="170" cy="40" r="20" fill="#e1eaf1" stroke="#435462" stroke-width="2"/><circle cx="130" cy="'+Y+'" r="20" fill="#e1eaf1" stroke="#435462" stroke-width="2"/><path data-rope d="M110 15V'+Y+'a20 20 0 0 0 40 0V40a20 20 0 0 1 40 0V'+Z+'" fill="none" stroke="#195f99" stroke-width="2.5"/><circle cx="130" cy="'+Y+'" r="3" fill="#435462"/><circle cx="170" cy="40" r="3" fill="#435462"/><path d="M130 '+(Y+3)+'V'+(Y+29)+'" stroke="#435462" stroke-width="2"/><rect data-load-M x="111" y="'+(Y+29)+'" width="38" height="24" rx="3" fill="#ecd5b5" stroke="#435462"/><rect data-load-m x="175" y="'+Z+'" width="30" height="23" rx="3" fill="#c9e2ef" stroke="#435462"/><g font-size="13" fill="#344652"><text x="64" y="10">固定端</text><text x="199" y="36">固定滑車</text><text x="56" y="'+(Y+3)+'">動滑車</text><text x="130" y="'+(Y+46)+'" text-anchor="middle">M</text><text x="190" y="'+(Z+16)+'" text-anchor="middle">m</text><text x="255" y="82">下向き正</text></g><path d="M250 91V135l-5-7m5 7 5-7" fill="none" stroke="#435462" stroke-width="1.5"/><text x="170" y="218" font-size="12" text-anchor="middle" fill="#344652">青：一本の糸　滑車・おもりは模式図</text></svg>';
}
export function pulleyOutput(s){return 'M/m = '+s.r+' / a = '+s.a.toFixed(2)+' m/s² / aₘ = '+s.am.toFixed(2)+' m/s² / x = '+s.x.toFixed(3)+' m / y = '+s.y.toFixed(3)+' m / T = '+s.T.toFixed(2)+' N';}
export function pulleyAnimation(a){
 const p=pulleyParams(a.params),opts=p.ratios.map(r=>'<option value="'+r+'"'+(r===p.initialRatio?' selected':'')+'>'+r+'</option>').join('');
 return '<section class="animation" data-animation-kind="movable-pulley" data-animation="'+esc(JSON.stringify(p))+'" aria-label="動滑車の運動"><h4>糸の長さと二物体の運動</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-pulley-graphic>'+pulleyGraphic(p,p.initialRatio,0)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">初期値</button><label>質量比 M/m <select data-pulley-ratio>'+opts+'</select></label><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="'+p.end+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(pulleyOutput(pulleyState(p,p.initialRatio,0)))+'</output><p>'+esc(a.caption)+'</p></section>';
}
