const directions={xp:[1,0,'x+'],xm:[-1,0,'x−'],yp:[0,1,'y+'],ym:[0,-1,'y−']};
export function windParams(p){
 if(!['L','c'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!['wx','wy'].every(k=>Number.isFinite(p[k]))||Math.hypot(p.wx,p.wy)>=p.c)throw new RangeError('subsonic uniform wind required');
 return p;
}
export function windTransit(p,dir){
 const d=directions[dir];if(!d)throw new RangeError('direction');
 const [ex,ey,label]=d,parallel=p.wx*ex+p.wy*ey,perp=-p.wx*ey+p.wy*ex,q=Math.sqrt(p.c*p.c-perp*perp),speed=q+parallel;
 return {label,parallel,perp,q,speed,time:p.L/speed};
}
export function windState(p,dir,f){
 if(!Number.isFinite(f)||f<0||f>1)throw new RangeError('progress');
 const d=windTransit(p,dir),t=f*d.time;
 return {...d,t,f,centerX:d.parallel*t,centerY:d.perp*t,r:p.c*t,ray:d.speed*t};
}
export function windRecover(p,txp,txm,typ,tym){
 const [xp,xm,yp,ym]=[txp,txm,typ,tym].map(t=>p.L/t),wx=(xp-xm)/2,wy=(yp-ym)/2,qx=(xp+xm)/2,qy=(yp+ym)/2;
 return {wx,wy,cx:Math.hypot(qx,wy),cy:Math.hypot(qy,wx)};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function windOutput(s){return '方向 '+s.label+' / 時刻 '+(1000*s.t).toFixed(3)+' ms / 地上の速さ '+s.speed.toFixed(3)+' m/s / '+(s.f===1?'到着':'伝播中');}
export function windGraphic(p,dir,f){
 const s=windState(p,dir,f),scale=310/p.L,X=x=>55+x*scale,Y=y=>90-y*scale;
 return '<svg viewBox="0 0 420 176" role="img" aria-label="送信点から広がる波面と風に運ばれる中心、受音器へ進む音。"><defs><clipPath id="wav013-window"><rect x="25" y="20" width="370" height="118"/></clipPath></defs><rect x="25" y="20" width="370" height="118" rx="3" fill="#edf4f8"/><g clip-path="url(#wav013-window)"><circle data-wind-front cx="'+X(s.centerX)+'" cy="'+Y(s.centerY)+'" r="'+(s.r*scale)+'" fill="none" stroke="#195f99" stroke-width="2"/></g><path d="M55 90H365" stroke="#718390" stroke-dasharray="4 3"/><path d="M55 90H'+X(s.ray)+'" stroke="#28744a" stroke-width="2"/><g fill="#344652"><rect x="47" y="82" width="16" height="16" rx="2"/><rect x="357" y="82" width="16" height="16" rx="2"/></g><circle data-wind-center cx="'+X(s.centerX)+'" cy="'+Y(s.centerY)+'" r="4" fill="#a05a1b" stroke="white"/><circle data-wind-ray cx="'+X(s.ray)+'" cy="90" r="4" fill="#28744a" stroke="white"/><g font-size="13" text-anchor="middle" fill="#344652"><text x="55" y="15">送信</text><text x="365" y="15">受信</text><text x="210" y="15">'+s.label+' 方向</text><text x="210" y="153">青：波面　茶：中心　緑：到達経路</text><text x="210" y="169">送受信方向を横に回転して表示</text></g></svg>';
}
export function windAnimation(a){
 const p=windParams(a.params);
 return '<section class="animation" data-animation-kind="wind-pulse-transit" data-animation="'+esc(JSON.stringify(p))+'" aria-label="風中の音の伝播"><h4>風の中の音の到達</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-wind-graphic>'+windGraphic(p,'xp',0)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">初期値</button><label>伝播方向 <select data-wind-dir><option value="xp">x+</option><option value="xm">x−</option><option value="yp">y+</option><option value="ym">y−</option></select></label><label class="slider-label">到達までの割合 <input data-time type="range" min="0" max="1" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(windOutput(windState(p,'xp',0)))+'</output><p>'+esc(a.caption)+'</p></section>';
}
