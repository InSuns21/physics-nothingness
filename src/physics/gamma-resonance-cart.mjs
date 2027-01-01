// SI units. Two separate observations, same cart motion. Phase in radians.
export function gammaParams(p){
 if(![p.A,p.omega,p.halfWidth].every(x=>Number.isFinite(x)&&x>0)||!Array.isArray(p.centers)||p.centers.length!==2||!p.centers.every(x=>Number.isFinite(x)&&x>p.halfWidth))throw RangeError('gamma resonance cart');
 return p;
}
export function gammaState(p,theta,scale=1){
 if(!Number.isFinite(theta)||theta<0||theta>2*Math.PI||![1,.5].includes(scale))throw RangeError('gamma phase or amplitude');
 const x=scale*p.A*Math.cos(theta),u=scale*p.A*p.omega*Math.sin(theta);
 return {theta,x,u,intensities:p.centers.map(c=>Math.abs(u-c)<=p.halfWidth+1e-12?.5:1)};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function gammaGraphic(p,theta,scale){
 const s=gammaState(p,theta,scale),x=260+48*s.x/p.A;
 const spring='M125 85H132'+Array.from({length:15},(_,i)=>'L'+(132+(x-30-132)*(i+1)/16).toFixed(2)+' '+(i%2?92:78)).join('')+'L'+(x-30)+' 85H'+(x-24);
 return '<svg viewBox="0 0 440 143" role="img" aria-label="ガンマ線を受ける単振動台車の模式図"><g stroke="#334155" stroke-width="1.5" fill="none"><path d="M12 110H424M125 110V80"/><rect x="22" y="37" width="26" height="39" fill="#e8d3ab"/><path d="M35 76V110"/><path d="M56 56H'+(x-17)+'M'+(x-24)+' 51l7 5-7 5" stroke="#b45309"/><path d="'+spring+'"/><rect x="'+(x-17)+'" y="35" width="34" height="45" fill="#b9d9d2"/><rect x="'+(x-25)+'" y="80" width="50" height="10" fill="#cbd5e1"/><circle cx="'+(x-15)+'" cy="100" r="10" fill="#f8fafc"/><circle cx="'+(x+15)+'" cy="100" r="10" fill="#f8fafc"/><rect x="405" y="37" width="20" height="39" fill="#cbd5e1"/><path d="M415 76V110M260 113V129" stroke="#64748b" stroke-dasharray="4 3"/><path d="M'+(x+17)+' 56H400" stroke="#b45309" stroke-dasharray="6 4"/></g><g fill="#1e293b" text-anchor="middle" font-size="13"><text x="35" y="23">γ線源</text><text x="'+x+'" y="23">吸収体</text><text x="415" y="23">検出器</text><text x="260" y="139" class="svg-math-label">O</text></g></svg>';
}
export function gammaGraph(p,theta,scale){
 const s=gammaState(p,theta,scale),X=q=>65+325*q/(2*Math.PI),Y=u=>90-460*u;
 const pts=Array.from({length:121},(_,i)=>{const q=i*2*Math.PI/120;return X(q).toFixed(2)+','+Y(gammaState(p,q,scale).u).toFixed(2)}).join(' ');
 const bands=p.centers.map((v,i)=>'<rect x="65" y="'+Y(v+p.halfWidth)+'" width="325" height="'+(920*p.halfWidth)+'" fill="'+(i?'#57958d':'#d97706')+'" opacity=".20"/><text x="395" y="'+(Y(v)+4)+'" fill="#263746">線源'+(i+1)+'</text>').join('');
 return '<svg viewBox="0 0 455 180" role="img" aria-label="接近速度と二つの吸収速度範囲"><g font-size="12" fill="#263746">'+bands+'<path d="M65 15V150H390M65 90H390" stroke="#64748b" fill="none"/><text x="9" y="12">接近速度 (m/s)</text><text x="56" y="94" text-anchor="end">0</text><text x="56" y="38" text-anchor="end">0.12</text><text x="56" y="149" text-anchor="end">−0.12</text><polyline points="'+pts+'" stroke="#1965a3" stroke-width="2" fill="none"/><path d="M'+X(theta)+' 15V150" stroke="#64748b" stroke-dasharray="4 3"/><circle data-gamma-point cx="'+X(theta)+'" cy="'+Y(s.u)+'" r="4" fill="#1965a3" stroke="white"/>'+[0,.25,.5,.75,1].map((z,i)=>'<text x="'+(65+325*z)+'" y="167" text-anchor="middle">'+['0','π/2','π','3π/2','2π'][i]+'</text>').join('')+'<text x="425" y="167" class="svg-math-label">θ</text></g></svg>';
}
export function gammaOutput(s){return '接近速度 '+s.u.toFixed(3)+' m/s / 線源1：'+s.intensities[0]+' / 線源2：'+s.intensities[1]+'（透過強度 / 基準強度）';}
export function gammaAnimation(a){
 const p=gammaParams(a.params);
 return '<section class="animation animation-focus" data-animation-kind="gamma-resonance-cart" data-animation="'+esc(JSON.stringify(p))+'" aria-label="台車と吸収条件"><h4>台車の運動と吸収</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-gamma-graphic>'+gammaGraphic(p,0,1)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">初期値</button><label class="slider-label">位相 (rad) <input data-time aria-label="位相 (rad)" type="range" min="0" max="'+(2*Math.PI)+'" step="any" value="0"></label><label>振幅 <select aria-label="振幅" data-gamma-scale><option value="1">変更前</option><option value="0.5">半分</option></select></label></div><output data-state aria-live="off">'+esc(gammaOutput(gammaState(p,0)))+'</output><figure class="animation-graph"><div data-gamma-graph>'+gammaGraph(p,0,1)+'</div></figure><p>'+esc(a.caption)+'</p></section>';
}
