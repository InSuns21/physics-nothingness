// SI units; the threshold switches the current law, not the velocity.
export function params(p){
 for(const k of ['m','k','gSin','r','vt','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 return {...p};
}
export function state(raw,factor,t){
 const p=params(raw);
 if(!Number.isFinite(factor)||factor<=0||!Number.isFinite(t)||t<0||t>p.duration)throw new RangeError('state');
 const vt=p.vt*factor,vs=vt/p.k,ts=vs/p.gSin,tau=p.m*p.r/p.k**2,vinf=vs+p.gSin*tau;
 const s=Math.max(0,t-ts),d=-Math.expm1(-s/tau);
 const v=t<=ts?p.gSin*t:vs+(vinf-vs)*d;
 const x=t<=ts?p.gSin*t*t/2:p.gSin*ts*ts/2+vinf*s-(vinf-vs)*tau*d;
 const I=Math.max(0,(p.k*v-vt)/p.r),a=p.gSin-p.k*I/p.m,P=p.k*v*I;
 return {t,vt,vs,ts,tau,vinf,v,x,I,a,P,thresholdPower:vt*I,resistivePower:p.r*I*I};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function graphic(p,s){
 const maxX=state(p,2,p.duration).x;
 const shift=220*Math.min(1,s.x/Math.max(maxX,1));
 return '<svg viewBox="0 0 400 130" role="img" aria-label="導体棒がレール上を移動する。通電中はダイオードを強調。"><g fill="none" stroke="#536575" stroke-width="2"><path d="M42 34H370M42 98H370M42 34V56M42 76V98"/><path d="M32 56L42 76L52 56Z M32 76H52" stroke="'+(s.I>0?'#a65a2c':'#536575')+'"/></g><path d="M'+(92+shift)+' 34V98" stroke="#17678d" stroke-width="7"/><g fill="#263746" font-size="13"><text x="18" y="19">D</text><text x="155" y="19">斜面下向き →</text><text x="195" y="119" text-anchor="middle">'+(s.I>0?'通電・電磁制動':'電流なし')+'</text></g></svg>';
}
export function graph(p,f,s){
 const X=t=>45+300*t/p.duration,Y=v=>135-110*v/state(p,2,0).vinf;
 const d=Array.from({length:101},(_,i)=>{const t=i*p.duration/100;return (i?'L':'M')+X(t).toFixed(2)+' '+Y(state(p,f,t).v).toFixed(2)}).join(' ');
 return '<svg viewBox="0 0 370 175" role="img" aria-label="時刻と速度のグラフ。しきい速度と終端速度を破線で示す。"><path d="M45 14V135H345" stroke="#536575" fill="none"/><path d="M45 '+Y(s.vs)+'H345M45 '+Y(s.vinf)+'H345" stroke="#8795a0" stroke-dasharray="5 4"/><path d="'+d+'" stroke="#17678d" stroke-width="2.5" fill="none"/><circle cx="'+X(s.t)+'" cy="'+Y(s.v)+'" r="4" fill="#17678d"/><g fill="#263746" font-size="12"><text x="6" y="15">速度</text><text x="40" y="'+(Y(s.vs)-4)+'" text-anchor="end">'+s.vs.toFixed(1)+'</text><text x="40" y="'+(Y(s.vinf)-4)+'" text-anchor="end">'+s.vinf.toFixed(1)+'</text><text x="44" y="152">0</text><text x="345" y="152" text-anchor="end">'+p.duration+' s</text><text x="192" y="169" text-anchor="middle">時刻</text></g></svg>';
}
export function output(s){return '時刻 '+s.t.toFixed(2)+' s ／ 速度 '+s.v.toFixed(3)+' m/s ／ 電流 '+s.I.toFixed(3)+' A ／ 開始時刻 '+s.ts.toFixed(2)+' s ／ 終端速度 '+s.vinf.toFixed(2)+' m/s ／ 消費電力 '+s.P.toFixed(3)+' W';}
export function animation(a){
 const p=params(a.params),s=state(p,1,0);
 return '<section class="animation animation-focus" data-animation-kind="em-370-diode-slope" data-animation="'+esc(JSON.stringify(p))+'"><h4>しきい電圧と滑走</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-device>'+graphic(p,s)+'</div></figure><div class="controls"><label>しきい電圧 <select data-threshold><option value="1">基準</option><option value="2">2倍</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="'+p.duration+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(output(s))+'</output><figure class="animation-graph"><div data-graph>'+graph(p,1,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
