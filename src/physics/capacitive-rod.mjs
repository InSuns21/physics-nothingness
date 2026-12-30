const positive=x=>Number.isFinite(x)&&x>0;
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function rodParams(p){
 if(!p||!['m','B','ell','k','A'].every(k=>positive(p[k]))||!Array.isArray(p.capacities)||p.capacities.length!==2||!p.capacities.every(positive)||p.capacities[0]>=p.capacities[1])throw Error('invalid capacitive rod parameters');
 return p;
}
export function rodState(p,C,t){
 p=rodParams(p);
 if(!Number.isFinite(C)||C<0||!Number.isFinite(t)||t<0)throw Error('invalid state');
 const {m,B,ell,k,A}=p,added=C*(B*ell)**2,M=m+added,omega=Math.sqrt(k/M),T=2*Math.PI/omega;
 const x=A*Math.cos(omega*t),v=-A*omega*Math.sin(omega*t),a=-omega**2*x;
 const q=C*B*ell*v,I=C*B*ell*a,F=-B*ell*I,K=m*v*v/2,Uc=added*v*v/2,Us=k*x*x/2,E=k*A*A/2;
 return {C,t,M,omega,T,x,v,a,q,I,F,K,Uc,Us,E};
}
const st='fill="#263746" font-size="14" stroke="white" stroke-width="2.5" paint-order="stroke fill" stroke-linejoin="round"';
export function rodGraphic(p,h){
 const x=200+65*h.x/p.A;
 const spring=Array.from({length:9},(_,i)=>[x+(345-x)*(i+1)/10,82+(i%2===0?-6:6)].join(',')).join(' ');
 const charge=Math.abs(h.q)<1e-9?'0':h.q>0?'+':'−',op=charge==='0'?'0':charge==='+'?'−':'+';
 return '<svg viewBox="0 0 400 156" role="img" aria-label="導体棒の位置とコンデンサーの電荷の符号"><g fill="none" stroke="#526474" stroke-width="2"><path d="M42 36H358M42 128H358M42 36V74M42 90V128M25 74H59M25 90H59M200 26V138" stroke-dasharray="0"/><path d="M200 22V142" stroke="white" stroke-width="3"/><path d="M200 22V142" stroke-dasharray="3 4"/><path d="M345 60V104M345 82H358" stroke="#835321"/><polyline points="'+x+',82 '+spring+' 345,82" stroke="#835321"/></g><rect data-rod-bar x="'+(x-5)+'" y="36" width="10" height="92" rx="2" fill="#195f99"/><g '+st+'><text x="12" y="67">'+op+'</text><text x="12" y="107">'+charge+'</text><text x="67" y="86">C</text><text x="93" y="25">⊙ B</text><text x="190" y="154">O</text><text x="288" y="24">ばね</text></g></svg>';
}
export function rodGraph(p,h){
 const gx=49,gy=80,w=320,amp=49,span=4;
 const curve=C=>Array.from({length:161},(_,i)=>{const t=span*i/160;return (gx+w*i/160).toFixed(2)+','+(gy-amp*rodState(p,C,t).x/p.A).toFixed(2)}).join(' ');
 const colors=['#195f99','#a05a1b'];
 const bars=[h.K,h.Uc,h.Us];let left=49;
 const parts=bars.map((v,i)=>{const wid=320*v/h.E;const r='<rect x="'+left+'" y="204" width="'+wid+'" height="22" fill="'+['#195f99','#a05a1b','#78926c'][i]+'"/>';left+=wid;return r;}).join('');
 return '<svg viewBox="0 0 400 244" role="img" aria-label="容量別の変位時間グラフと運動、静電、弾性エネルギーの内訳"><g fill="none" stroke="#526474"><path d="M49 22V137H374M49 80H369" stroke-dasharray="3 3"/><path d="M49 31H369M49 129H369" stroke-dasharray="3 5" opacity=".5"/></g>'+p.capacities.map((C,i)=>'<polyline fill="none" stroke="'+colors[i]+'" stroke-width="'+(C===h.C?2.6:1.5)+'" stroke-dasharray="'+(i?'6 3':'none')+'" points="'+curve(C)+'"/>').join('')+'<path d="M'+(gx+w*h.t/span)+' 22V137" stroke="#526474" stroke-dasharray="4 3"/><circle data-rod-marker cx="'+(gx+w*h.t/span)+'" cy="'+(gy-amp*h.x/p.A)+'" r="4" fill="#263746"/><g '+st+'><text x="5" y="18">x (m)</text><text x="5" y="35">'+p.A.toFixed(2)+'</text><text x="2" y="133">−'+p.A.toFixed(2)+'</text><text x="34" y="83">0</text><text x="44" y="153">0</text><text x="202" y="153">2</text><text x="356" y="153">4</text><text x="358" y="170">t (s)</text><text x="48" y="174" fill="#195f99">実線 '+p.capacities[0]+' F</text><text x="171" y="174" fill="#a05a1b">破線 '+p.capacities[1]+' F</text><text x="49" y="198">青：運動　橙：静電　緑：弾性</text><text x="49" y="241">0</text><text x="321" y="241">'+h.E.toFixed(3)+' J</text></g>'+parts+'<rect x="49" y="204" width="320" height="22" fill="none" stroke="#526474"/></svg>';
}
export function rodOutput(h){
 return 't = '+h.t.toFixed(3)+' s、T = '+h.T.toFixed(3)+' s、x = '+h.x.toFixed(3)+' m、v = '+h.v.toFixed(3)+' m/s、q = '+h.q.toFixed(3)+' C、K = '+h.K.toFixed(3)+' J、静電 = '+h.Uc.toFixed(3)+' J、弾性 = '+h.Us.toFixed(3)+' J';
}
export function rodAnimation(a){
 const p=rodParams(a.params),h=rodState(p,p.capacities[0],0);
 return '<section class="animation" data-animation-kind="capacitive-rod" data-animation="'+esc(JSON.stringify(p))+'" aria-label="容量を変えた導体棒の振動"><h4>容量と振動周期</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-rod-graphic>'+rodGraphic(p,h)+'</div></figure><div class="controls"><label>容量 <select data-rod-capacity>'+p.capacities.map(C=>'<option value="'+C+'">'+C+' F</option>').join('')+'</select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="4" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(rodOutput(h))+'</output><figure><div data-rod-graph>'+rodGraph(p,h)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
