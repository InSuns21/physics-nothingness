// Closed quasistatic loading/unloading path. q is a path parameter, not time.
export function rubberParams(raw){
 const {k,L,duration}=raw;
 if(![k,L,duration].every(v=>Number.isFinite(v)&&v>0)||!Number.isFinite(k*L**2)||!Number.isFinite(k*L))throw new RangeError('rubber hysteresis parameters');
 return {k,L,duration};
}
export function rubberState(p,q){
 if(!Number.isFinite(q)||q<0||q>2)throw new RangeError('rubber path position');
 const {k,L}=p,loading=q<=1,x=L*(loading?q:2-q),u=x/L;
 const force=loading?k*x:u<=.5?k*x/2:1.5*k*x-.5*k*L;
 const area=u<=.5?k*x*x/4:k*L*L/16+.75*k*(x*x-L*L/4)-.5*k*L*(x-L/2);
 const input=loading?k*x*x/2:k*L*L/2;
 const recovered=loading?0:Math.max(0,3*k*L*L/8-area);
 return {q,x,u,force,input,recovered,net:input-recovered,phase:q===0?'開始':q===1?'折返し':q===2?'終了':loading?'伸長':'復帰'};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const fmt=(x,n=2)=>(Math.abs(x)<1e-10?0:x).toFixed(n);
export function rubberOutput(s){
 return s.phase+' / x = '+fmt(s.x,3)+' m / F = '+fmt(s.force)+' N / 入力 = '+fmt(s.input)+' J / 回収 = '+fmt(s.recovered)+' J / 正味 = '+fmt(s.net)+' J';
}
export function rubberDevice(s){
 const end=155+120*s.u, gauge=end+5, block=end+51;
 const dim=s.u===0?'<text x="155" y="115" text-anchor="middle">x = 0</text>':'<path d="M155 96V115M'+end+' 80V115M155 108H'+end+'" stroke="#71899b" stroke-dasharray="3 2" fill="none"/><text x="'+(155+end)/2+'" y="104" text-anchor="middle">x</text>';
 return '<svg viewBox="0 0 360 138" role="img" aria-label="固定端から力計につないだ輪ゴムと移動端、伸びの模式図"><path d="M36 36V90M27 39L36 32M27 53L36 46M27 67L36 60M27 81L36 74M27 95L36 88" stroke="#344658" stroke-width="2" fill="none"/><path d="M36 64Q43 56 52 56H'+(end-16)+'Q'+(end-5)+' 56 '+end+' 64Q'+(end-5)+' 72 '+(end-16)+' 72H52Q43 72 36 64" stroke="#a64b21" stroke-width="2.5" fill="none"/><path d="M'+end+' 64H'+gauge+'M'+(gauge+40)+' 64H'+block+'M138 92H350" stroke="#344658" stroke-width="2"/><rect data-rubber-gauge x="'+gauge+'" y="52" width="40" height="24" rx="3" fill="#e3edf5" stroke="#344658"/><rect x="'+block+'" y="50" width="20" height="42" fill="#cbd5e1" stroke="#344658"/><g font-size="14" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="80" y="43">輪ゴム</text><text x="'+(gauge+20)+'" y="42" text-anchor="middle">力計</text><text x="'+(block+10)+'" y="22" text-anchor="middle">移動端</text>'+dim+'<text x="155" y="132" text-anchor="middle">自然長の右端</text></g></svg>';
}
export function rubberGraph(s){
 const X=u=>66+252*u,Y=v=>184-148*v;
 const f=s.q<=1?s.u:s.u<=.5?s.u/2:1.5*s.u-.5;
 return '<svg viewBox="0 0 360 230" role="img" aria-label="往路・復路の力伸びグラフ、閉領域、現在位置"><path d="M66 30V184H340" stroke="#344658" stroke-width="1.5" fill="none"/><path d="M66 36H318M66 110H192M66 147H192M192 110V184M318 36V184" fill="none" stroke="#9aa7b1" stroke-dasharray="3 3"/><path d="M66 184L318 36L192 147Z" fill="#e4ecf1"/><path d="M66 184L318 36" stroke="#216b99" stroke-width="3" fill="none"/><path d="M318 36L192 147L66 184" stroke="#a64b21" stroke-width="3" fill="none"/><circle data-rubber-point cx="'+X(s.u)+'" cy="'+Y(f)+'" r="5" fill="#344658" stroke="white" stroke-width="1.5"/><g font-size="14" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="31" y="24">F</text><text x="59" y="40" text-anchor="end">kL</text><text x="59" y="114" text-anchor="end">kL/2</text><text x="59" y="151" text-anchor="end">kL/4</text><text x="59" y="199" text-anchor="end">0</text><text x="192" y="201" text-anchor="middle">L/2</text><text x="318" y="201" text-anchor="middle">L</text><text x="344" y="201">x</text><text x="116" y="222" fill="#216b99">伸長 →</text><text x="234" y="222" fill="#a64b21">← 復帰</text></g></svg>';
}
export function rubberAnimation(a){
 const p=rubberParams(a.params),s=rubberState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="rubber-hysteresis" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="輪ゴムの伸長復帰と力伸びグラフ"><h4>輪ゴムの伸長と復帰</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-rubber-device>'+rubberDevice(s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">操作の進み具合 <input data-time type="range" min="0" max="2" step="0.001" value="0"></label><button type="button" data-rubber-turn>折返し</button><button type="button" data-rubber-end>一周</button></div><output data-state aria-live="off">'+esc(rubberOutput(s))+'</output><figure class="animation-graph"><div data-rubber-graph>'+rubberGraph(s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
