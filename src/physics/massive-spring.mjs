export function massiveParams(p,M=p.M){
 if(![p.k,p.me,p.A,M,p.duration].every(x=>Number.isFinite(x)&&x>0))throw new RangeError('params');
 const T=2*Math.PI*Math.sqrt((M+p.me)/p.k),T0=2*Math.PI*Math.sqrt(M/p.k);
 return {...p,M,T,T0,error:1-T0/T};
}
export function massiveState(p,q){
 if(!Number.isFinite(q)||q<0||q>1)throw new RangeError('progress');
 const t=q*p.T,x=p.A*Math.cos(2*Math.PI*t/p.T),x0=p.A*Math.cos(2*Math.PI*t/p.T0);
 return {t,x,x0};
}
const f=x=>(Math.abs(x)<.0005?0:x).toFixed(2),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function massiveGraphic(p,s){
 const Y=x=>92+31*x/p.A,coil=(cx,y,color)=>'<path d="M'+cx+' 29V38'+Array.from({length:9},(_,i)=>'L'+(cx+(i%2?12:-12))+' '+(38+(y-46)*(i+1)/10)).join(' ')+'L'+cx+' '+(y-8)+'V'+y+'" fill="none" stroke="'+color+'" stroke-width="2"/><rect x="'+(cx-20)+'" y="'+y+'" width="40" height="22" rx="3" fill="#d6e7ef" stroke="#344454"/>';
 const X=m=>53+314*m/.9,Z=y=>158-124*y/1;
 return '<svg viewBox="0 0 400 184" role="img" aria-label="同じ時刻における有効質量ありとなしのばね振り子"><path d="M30 29H370M30 92H370" stroke="#64748b" stroke-dasharray="4 4"/>'+coil(102,Y(s.x),'#195f99')+coil(298,Y(s.x0),'#a4521c')+'<g font-size="13" fill="#263746" text-anchor="middle"><text x="102" y="19">有効質量あり</text><text x="298" y="19">質量無視</text><text x="200" y="87">つり合い</text><text x="102" y="173">T = '+f(p.T)+' s</text><text x="298" y="173">T₀ = '+f(p.T0)+' s</text></g></svg>';
}
export function massiveGraph(p){
 const X=m=>48+320*m/.9,Y=y=>166-132*y/1.1,a=4*Math.PI**2/p.k,b=a*p.me;
 return '<svg viewBox="0 0 400 204" role="img" aria-label="周期二乗と負荷質量。二直線の切片の違いと選択した質量"><path d="M48 166H380l-7-4m7 4-7 4M48 166V16l-4 7m4-7 4 7" stroke="#64748b" fill="none"/><path d="M48 '+Y(b)+'L368 '+Y(a*.9+b)+'" stroke="#195f99" stroke-width="2"/><path d="M48 166L368 '+Y(a*.9)+'" stroke="#a4521c" stroke-dasharray="5 4" stroke-width="2"/><path d="M'+X(p.M)+' '+Y(a*p.M+b)+'V166" stroke="#a9b5bd" stroke-dasharray="3 3"/><circle data-massive-marker cx="'+X(p.M)+'" cy="'+Y(a*p.M+b)+'" r="4" fill="#195f99"/><circle cx="'+X(p.M)+'" cy="'+Y(a*p.M)+'" r="4" fill="#a4521c"/><g fill="#263746" font-size="12"><text x="5" y="18">T² (s²)</text><text x="21" y="169">0</text><text x="6" y="'+Y(b)+'">'+f(b)+'</text><text x="48" y="184">0</text><text x="'+X(p.M)+'" y="184" text-anchor="middle">'+f(p.M)+'</text><text x="334" y="199">M (kg)</text></g></svg>';
}
export function massiveOutput(p,s){return 't = '+f(s.t)+' s、T = '+f(p.T)+' s、T₀ = '+f(p.T0)+' s、過小評価 = '+(100*p.error).toFixed(1)+'%';}
export function massiveAnimation(a){
 const p=massiveParams(a.params),s=massiveState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="massive-spring" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>負荷とばねの慣性</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-massive-device>'+massiveGraphic(p,s)+'</div></figure><div class="controls"><label>負荷 <select data-massive-mass>'+p.masses.map(m=>'<option value="'+m+'"'+(m===p.M?' selected':'')+'>'+f(m)+' kg</option>').join('')+'</select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">進行度 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+massiveOutput(p,s)+'</output><div data-massive-graph>'+massiveGraph(p)+'</div><p>'+esc(a.caption)+'</p></section>';
}
