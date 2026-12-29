export function circularParams(p){for(const k of ['r','B','R','v'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);return {...p};}
export function circularState(p,mode,z){
 if(!['linear','circle'].includes(mode)||!Number.isFinite(z)||z<0||z>1)throw new RangeError('state');
 const theta=2*Math.PI*z,linear=mode==='linear',r=p.r;
 const x=linear?r*(1-2*Math.abs(2*z-1)):-r*Math.cos(theta), y=linear?0:r*Math.sin(theta);
 const u=linear?(z<.5?p.v:-p.v):p.v*Math.sin(theta);
 const h=Math.max(-1,Math.min(1,x/r)),l=2*r*Math.sqrt(Math.max(0,1-h*h));
 const area=r*r*(Math.PI/2+Math.asin(h)+h*Math.sqrt(Math.max(0,1-h*h)));
 const I=-p.B*l*u/p.R,F=p.B*I*l,P=p.R*I*I;
 return {z,x,y,u,l,area,flux:p.B*area,I,F,P};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const n=x=>x.toFixed(3);
export function circularOutput(s){return 'I = '+(Math.abs(s.I)<1e-10?0:s.I).toFixed(3)+' A / 磁束 = '+(1000*s.flux).toFixed(2)+' mWb / 仕事率 = '+(1000*s.P).toFixed(2)+' mW';}
export function circularGraphic(p,mode,z){
 const s=circularState(p,mode,z),cx=200+40*s.x/p.r,cy=100-40*s.y/p.r,dy=40*s.l/(2*p.r),I0=2*p.B*p.r*p.v/p.R,gx=q=>52+310*q,gy=I=>258-46*I/I0;
 const d=Array.from({length:121},(_,i)=>(i?'L':'M')+n(gx(i/120))+' '+n(gy(circularState(p,mode,i/120).I))).join(' ');
 return '<svg viewBox="0 0 400 330" role="img" aria-label="円形回路の位置と磁場内面積、弦、符号付き電流のグラフ"><defs><clipPath id="em005-field"><rect x="200" y="5" width="190" height="180"/></clipPath></defs><rect x="200" y="5" width="190" height="180" fill="#e8f3f8"/><path d="M200 5V185" stroke="#64748b" stroke-dasharray="4 3"/><text x="384" y="21" text-anchor="end">磁場 B ⊙</text>'
 +(mode==='circle'?'<circle cx="200" cy="100" r="40" stroke="#64748b" stroke-dasharray="4 4" fill="none"/>':'<path d="M160 100H240" stroke="#64748b" stroke-dasharray="4 4"/>')
 +'<circle cx="'+n(cx)+'" cy="'+n(cy)+'" r="40" fill="#93c5fd" fill-opacity=".55" clip-path="url(#em005-field)"/><circle data-circular-body cx="'+n(cx)+'" cy="'+n(cy)+'" r="40" fill="none" stroke="#263744" stroke-width="2.5"/><circle cx="'+n(cx)+'" cy="'+n(cy)+'" r="3" fill="#263744"/><path d="M200 '+n(cy-dy)+'V'+n(cy+dy)+'" stroke="#195f99" stroke-width="2.5"/><text x="16" y="18">青：重なり</text><text x="16" y="37">'+(Math.abs(s.I)<1e-9?'電流なし':s.I<0?'時計回り':'反時計回り')+'</text><path d="M52 204V310M52 258H370" stroke="#64748b" fill="none"/><text x="8" y="208">I (A)</text><text x="48" y="216" text-anchor="end">'+I0.toFixed(2)+'</text><text x="48" y="262" text-anchor="end">0</text><text x="48" y="308" text-anchor="end">−'+I0.toFixed(2)+'</text><path d="'+d+'" fill="none" stroke="#195f99" stroke-width="2"/><path d="M'+gx(z)+' 206V310" stroke="#64748b" stroke-dasharray="3 3"/><circle cx="'+gx(z)+'" cy="'+gy(s.I)+'" r="4" fill="#9b4d19"/><text x="52" y="325">開始</text><text x="207" y="325" text-anchor="middle">'+(mode==='circle'?'π':'退出開始')+'</text><text x="372" y="325" text-anchor="end">'+(mode==='circle'?'2π':'終了')+'</text></svg>';
}
export function circularAnimation(a){const p=circularParams(a.params);return '<section class="animation" data-animation-kind="circular-flux" data-animation="'+esc(JSON.stringify(p))+'" aria-label="円形回路の電磁誘導"><h4>直線・円軌道の電流と仕事率</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-circular-graphic>'+circularGraphic(p,'linear',0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>運動 <select data-trial><option value="linear">直線進入・退出</option><option value="circle">円軌道</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">進行割合 <input data-time type="range" min="0" max="100" step="1" value="0"></label></div><output data-state aria-live="off">'+circularOutput(circularState(p,'linear',0))+'</output></section>';}
