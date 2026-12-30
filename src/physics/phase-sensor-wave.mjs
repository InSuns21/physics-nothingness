// Time is SI seconds; the slider is in 0.1 ms ticks.
export function phaseParams(p){
 for(const k of ['f','A','d1','d2','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(!Number.isInteger(p.maxTick)||p.maxTick<1||!Array.isArray(p.speeds)||p.speeds.length!==2||p.speeds.some(v=>!Number.isFinite(v)||v<=0))throw new RangeError('phase parameters');
 return p;
}
export function phaseResidue(f,d,v){const q=f*d/v;const m=q-Math.floor(q);return Math.min(m,1-m)<1e-10?0:2*m;}
export function waveY(p,x,t,v){return p.A*Math.sin(2*Math.PI*p.f*(t-x/v));}
export function phaseState(p,tick,v){phaseParams(p);if(!Number.isInteger(tick)||tick<0||tick>p.maxTick||!p.speeds.includes(v))throw new RangeError('state');const t=tick/10000;return {t,v,lambda:v/p.f,phase1:phaseResidue(p.f,p.d1,v),phase2:phaseResidue(p.f,p.d2,v),ys:[0,p.d1,p.d2].map(x=>waveY(p,x,t,v)/p.A)};}
export function phaseOutput(s){return '時刻 '+(s.t*1000).toFixed(1)+' ms / 波速 '+s.v+' m/s / Pの遅れ '+s.phase1.toFixed(3)+'π / Qの遅れ '+s.phase2.toFixed(3)+'π';}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function phaseGraphic(p,s){
 const x0=52,x1=380,w=x1-x0,maxX=Math.max(p.d1,p.d2)*2,maxT=p.maxTick/10000;
 const path=(fn)=>Array.from({length:241},(_,i)=>{const q=i/240;return (i?'L':'M')+(x0+w*q).toFixed(2)+' '+fn(q).toFixed(2)}).join('');
 const colors=['#334155','#195f99','#a33c27'],names=['O','P','Q'],xs=[0,p.d1,p.d2];
 const rows=xs.map((x,i)=>{const y=162+55*i,c=colors[i],cx=x0+w*s.t/maxT;return '<path d="M'+x0+' '+y+'H'+x1+'" stroke="#a1a1aa" stroke-dasharray="3 3"/><path d="'+path(q=>y-16*waveY(p,x,q*maxT,s.v)/p.A)+'" fill="none" stroke="'+c+'" stroke-width="1.6"/><circle cx="'+cx+'" cy="'+(y-16*s.ys[i])+'" r="3.5" fill="'+c+'"/><text x="12" y="'+(y+5)+'" fill="'+c+'">'+names[i]+'</text>';}).join('');
 const markers=xs.map((x,i)=>{const cx=x0+w*x/maxX;return '<path d="M'+cx+' 35V110" stroke="'+colors[i]+'" stroke-dasharray="3 3"/><circle cx="'+cx+'" cy="'+(76-27*s.ys[i])+'" r="4" fill="'+colors[i]+'"/><text x="'+cx+'" y="31" text-anchor="middle" fill="'+colors[i]+'">'+names[i]+'</text>';}).join('');
 return '<svg viewBox="0 0 400 314" role="img" aria-label="弦の瞬間波形とO、P、Qの時間波形。"><g font-size="13" fill="#263746"><text x="12" y="15">瞬間波形（進行方向 →）</text><path d="M52 76H380" stroke="#a1a1aa"/><path d="'+path(q=>76-27*waveY(p,q*maxX,s.t,s.v)/p.A)+'" fill="none" stroke="#334155" stroke-width="2"/>'+markers+'<text x="52" y="123" text-anchor="middle">0</text><text x="380" y="123" text-anchor="end">'+maxX.toFixed(2)+' m</text><text x="12" y="138">各地点の時間波形</text>'+rows+'<path d="M'+(x0+w*s.t/maxT)+' 146V292" stroke="#555" stroke-dasharray="4 3"/><text x="52" y="308" text-anchor="middle">0</text><text x="380" y="308" text-anchor="end">'+(maxT*1000)+' ms</text></g></svg>';
}
export function phaseAnimation(a){const p=phaseParams(a.params),s=phaseState(p,0,p.speeds[0]);return '<section class="animation" data-animation-kind="phase-sensor-wave" data-animation="'+esc(JSON.stringify(p))+'"><h4>進行波とセンサーの位相</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-phase-graphic>'+phaseGraphic(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>初期値</button><label>波速 <select data-phase-speed>'+p.speeds.map(v=>'<option value="'+v+'">'+v+' m/s</option>').join('')+'</select></label><label class="slider-label">時刻 <input type="range" data-time min="0" max="'+p.maxTick+'" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(phaseOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';}
