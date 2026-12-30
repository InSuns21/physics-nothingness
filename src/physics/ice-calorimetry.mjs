// SI quantities; equilibrium, not a transient heat-transfer model.
export function iceParams(p){
 if(!['M','c','K','L','theta0','maxMass','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0))throw new RangeError('ice calorimetry parameters');
 const A=p.M*p.c+p.K,Q=A*p.theta0,limit=Q/p.L;
 if(p.maxMass<=limit)throw new RangeError('mass range must include melting boundary');
 return {...p,A,Q,limit};
}
export function iceState(p,m){
 if(!Number.isFinite(m)||m<0||m>p.maxMass)throw new RangeError('ice mass');
 const melted=Math.min(m,p.limit),remaining=Math.max(0,m-p.limit),theta=m<=p.limit?Math.max(0,(p.Q-m*p.L)/(p.A+m*p.c)):0;
 const latent=melted*p.L,sensible=melted*p.c*theta,released=p.A*(p.theta0-theta);
 return {m,melted,remaining,theta,kelvin:273.15+theta,latent,sensible,released,water:p.M+melted};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const fmt=(v,d=2)=>v.toFixed(d);
export function iceOutput(s){return '投入氷 = '+fmt(s.m*1000,1)+' g / 平衡温度 = '+fmt(s.theta,2)+' ℃ / 残氷 = '+fmt(s.remaining*1000,1)+' g / 融解した氷 = '+fmt(s.melted*1000,1)+' g / 放出熱 = '+fmt(s.released/1000)+' kJ / 融解熱 = '+fmt(s.latent/1000)+' kJ / 融解水の温度上昇 = '+fmt(s.sensible/1000)+' kJ';}
export function iceGraphic(p,s){
 const label='font-size="14" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round"';
 const y=145-54*s.water/(p.M+p.maxMass),w=152*s.remaining/p.maxMass;
 const Y=67-36*s.theta/p.theta0,blue=320*s.latent/p.Q,orange=320*s.sensible/p.Q;
 return '<svg viewBox="0 0 400 200" role="img" aria-label="断熱容器の水、残氷、温度計、熱の分配"><rect x="25" y="32" width="200" height="119" rx="8" fill="#e2e8ef" stroke="#344658" stroke-width="2"/><path d="M36 32V140H214V32" fill="white" stroke="#344658" stroke-width="2"/><rect x="38" y="'+y.toFixed(2)+'" width="174" height="'+(138-y).toFixed(2)+'" fill="#d1ebfc"/><path d="M38 '+y.toFixed(2)+'H212" stroke="#2681a6" stroke-width="2"/>'+ (w>0?'<rect x="44" y="'+(y-13).toFixed(2)+'" width="'+w.toFixed(2)+'" height="16" fill="#f0fbff" stroke="#4086a0" stroke-width="1.5"/>':'')+'<path d="M253 27V105" stroke="#718096" stroke-width="10" stroke-linecap="round"/><path d="M253 '+Y.toFixed(2)+'V105" stroke="#a64b21" stroke-width="6" stroke-linecap="round"/><circle cx="253" cy="111" r="10" fill="#a64b21"/><g '+label+'><text x="125" y="22" text-anchor="middle">断熱容器</text><text x="125" y="128" text-anchor="middle">水 '+fmt(s.water*1000,0)+' g</text><text x="275" y="42">平衡温度</text><text x="275" y="64">'+fmt(s.theta,2)+' ℃</text><text x="275" y="100">残氷</text><text x="275" y="121">'+fmt(s.remaining*1000,1)+' g</text><text x="40" y="168">初期の放出可能熱に対する割合</text><rect x="40" y="176" width="'+blue.toFixed(3)+'" height="10" fill="#216b99"/><rect x="'+(40+blue).toFixed(3)+'" y="176" width="'+orange.toFixed(3)+'" height="10" fill="#a64b21"/><rect x="40" y="176" width="320" height="10" fill="none" stroke="#344658"/><text x="40" y="198" fill="#216b99">融解</text><text x="115" y="198" fill="#a64b21">融解水の温度上昇</text></g></svg>';
}
export function iceAnimation(a){
 const p=iceParams(a.params),s=iceState(p,0);
 return '<section class="animation" data-animation-kind="ice-calorimetry" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="氷と水の平衡状態"><h4>氷の投入量と平衡温度</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-ice-graphic>'+iceGraphic(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">投入質量 (g) <input data-time type="range" min="0" max="'+p.maxMass*1000+'" step="any" value="0"></label><button data-ice-limit type="button">融解限界</button></div><output data-state aria-live="off">'+esc(iceOutput(s))+'</output></section>';
}
