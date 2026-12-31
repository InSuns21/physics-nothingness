// MEC-126: static capstan limits, not a sliding dynamics simulation.
const positive=x=>Number.isFinite(x)&&x>0;
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function capstanParams(p){
 if(!p||!['muA','muB'].every(k=>Number.isFinite(p[k])&&p[k]>=0)||!positive(p.low))throw new RangeError('invalid capstan params');
 return p;
}
export function capstanState(raw,a,b,ratio){
 const p=capstanParams(raw);
 if(![a,b].every(x=>Number.isFinite(x)&&x>=0&&x<=180)||!Number.isFinite(ratio)||ratio<1)throw new RangeError('invalid contact angle or ratio');
 const A=Math.exp(p.muA*a*Math.PI/180),B=Math.exp(p.muB*b*Math.PI/180),high=p.low*ratio,limit=A*B;
 const min=Math.max(p.low/A,high/B),max=Math.min(p.low*A,high*B);
 const possible=ratio<=limit+1e-10,atLimit=Math.abs(ratio-limit)<=1e-10;
 return {a,b,ratio,A,B,high,limit,min,max,possible,atLimit};
}
export function capstanOutput(s){
 const msg=s.possible?(s.atLimit?'静止限界':'静止可能'):'静止不能';
 return '張力比 '+s.ratio.toFixed(1)+' ／ 限界 '+s.limit.toFixed(2)+' ／ '+msg+(s.possible?' ／ 中間張力 '+s.min.toFixed(3)+'–'+s.max.toFixed(3)+' N':'');
}
export function capstanGraphic(p,s){
 const R=39,cy=85,c1=113,c2=287,tail=47,angle=x=>x*Math.PI/180;
 const u=angle(s.a),v=angle(s.b);
 const P=[c1-R*Math.sin(u),cy-R*Math.cos(u)],Q=[c2+R*Math.sin(v),cy-R*Math.cos(v)];
 const L=[P[0]-tail*Math.cos(u),P[1]+tail*Math.sin(u)],H=[Q[0]+tail*Math.cos(v),Q[1]+tail*Math.sin(v)];
 const arcA=s.a?' A'+R+' '+R+' 0 0 1 '+c1+' '+(cy-R):'';
 const arcB=s.b?' A'+R+' '+R+' 0 0 1 '+Q.join(' '):'';
 const rope='M'+L.join(' ')+' L'+P.join(' ')+arcA+' H'+c2+arcB+' L'+H.join(' ');
 const ink=s.possible?'#195f99':'#a05a1b',mx=Math.max(40,s.limit,s.ratio),x=n=>35+330*n/mx;
 return '<svg viewBox="0 0 400 230" role="img" aria-label="固定円柱の接触弧、端の張力比と静止限界"><g fill="#e7edf1" stroke="#526474" stroke-width="2"><circle cx="'+c1+'" cy="'+cy+'" r="'+R+'"/><circle cx="'+c2+'" cy="'+cy+'" r="'+R+'"/></g><path d="M'+c1+' '+cy+'L'+P.join(' ')+' M'+c1+' '+cy+'V'+(cy-R)+' M'+c2+' '+cy+'L'+Q.join(' ')+' M'+c2+' '+cy+'V'+(cy-R)+'" stroke="#526474" stroke-dasharray="3 3" fill="none"/><path data-capstan-rope d="'+rope+'" stroke="'+ink+'" stroke-width="3" stroke-linejoin="round" fill="none"/><g fill="'+ink+'"><circle cx="'+L[0]+'" cy="'+L[1]+'" r="4"/><circle cx="'+H[0]+'" cy="'+H[1]+'" r="4"/></g><g fill="#263746" font-size="13" stroke="white" stroke-width="2.5" paint-order="stroke fill" text-anchor="middle"><text x="'+c1+'" y="90">A 固定</text><text x="'+c2+'" y="90">B 固定</text><text x="200" y="38">中間張力 T_M</text><text x="'+L[0]+'" y="'+(L[1]+17)+'">T_L</text><text x="'+H[0]+'" y="'+(H[1]+17)+'">T_H</text><text x="200" y="173">A '+s.a+'° ／ B '+s.b+'°</text></g><path d="M35 193H365" stroke="#526474" stroke-width="6" opacity=".3"/><path d="M'+x(1)+' 193H'+x(s.limit)+'" stroke="#195f99" stroke-width="6"/><path data-capstan-limit d="M'+x(s.limit)+' 184V202" stroke="#195f99" stroke-width="2"/><circle data-capstan-ratio cx="'+x(s.ratio)+'" cy="193" r="5" fill="'+ink+'"/><g fill="#263746" font-size="12" text-anchor="middle"><text x="35" y="218">0</text><text x="365" y="218">'+mx.toFixed(0)+'</text><text x="200" y="218">張力比（青線：静止可能域）</text></g></svg>';
}
export function capstanAnimation(a){
 const p=capstanParams(a.params),s=capstanState(p,90,90,6);
 return '<section class="animation animation-focus" data-animation-kind="capstan-pair" data-animation="'+esc(JSON.stringify(p))+'" aria-label="二円柱の張力比比較"><h4>静止限界と張力比</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-capstan-graphic>'+capstanGraphic(p,s)+'</div></figure><div class="controls"><label>A接触角 <select data-capstan-a><option value="0">0°</option><option value="45">45°</option><option value="90" selected>90°</option><option value="135">135°</option><option value="180">180°</option></select></label><label>B接触角 <select data-capstan-b><option value="0">0°</option><option value="45">45°</option><option value="90" selected>90°</option><option value="135">135°</option><option value="180">180°</option></select></label><button data-play type="button" aria-pressed="false">張力比を増やす</button><button data-reset type="button">初期値</button><label class="slider-label">端の張力比 <input data-time type="range" min="1" max="40" step="1" value="6"></label></div><output data-state aria-live="off">'+esc(capstanOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
