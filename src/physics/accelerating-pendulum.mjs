const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function accelPendParams(raw){
 const {g,l,theta0,ratio,duration}=raw;
 if(![g,l,theta0,ratio,duration].every(x=>Number.isFinite(x)&&x>0)||theta0>.25||ratio>=1)throw new RangeError('accelerating pendulum parameters');
 const T0=2*Math.PI*Math.sqrt(l/g);
 return {g,l,theta0,ratio,duration,T0,total:2*T0};
}
export function accelPendState(p,t){
 if(!Number.isFinite(t)||t<0||t>p.total+1e-8)throw new RangeError('pendulum time');
 const states=[-p.ratio,0,p.ratio,-1].map(r=>{const a=r*p.g,h=p.g+a,omega=Math.sqrt(h/p.l),theta=p.theta0*Math.cos(omega*t),velocity=-p.theta0*omega*Math.sin(omega*t);return {a,h,omega,theta,velocity,T:h===0?Infinity:2*Math.PI/omega,restoring:-h*theta};});
 return {t,states};
}
const fmt=x=>Math.abs(x)<.0005?'0.000':x.toFixed(3);
export function accelPendOutput(p,t){const s=accelPendState(p,t).states;return 't = '+fmt(t)+' s / 下向き '+fmt(s[0].theta)+' rad / 静止 '+fmt(s[1].theta)+' rad / 上向き '+fmt(s[2].theta)+' rad / 自由落下 '+fmt(s[3].theta)+' rad';}
export function accelPendGraphic(p,t){
 const s=accelPendState(p,t),names=['下向き','静止','上向き','自由落下'],colors=['#216b99','#52616b','#a4521c','#718096'];
 const blocks=s.states.map((z,i)=>{const x=93+(i%2)*170,y=52+Math.floor(i/2)*175,bx=x+86*Math.sin(z.theta),by=y+86*Math.cos(z.theta),label=z.T===Infinity?'周期なし':'T = '+z.T.toFixed(2)+' s';
 return '<rect x="'+(x-72)+'" y="'+(y-30)+'" width="144" height="145" rx="3" stroke="#52616b" fill="#edf2f5"/><path d="M'+x+' '+y+'v94" stroke="#aebbc3" stroke-dasharray="3 4"/><path d="M'+x+' '+y+'L'+bx+' '+by+'" stroke="'+colors[i]+'" stroke-width="2" '+(i===3?'stroke-dasharray="4 3"':'')+'/><circle cx="'+x+'" cy="'+y+'" r="3" fill="#344658"/><circle data-accel-pend-bob="'+i+'" cx="'+bx+'" cy="'+by+'" r="6" fill="'+colors[i]+'"/><g font-size="12" fill="#263746" text-anchor="middle" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="'+x+'" y="'+(y-9)+'">'+names[i]+' a = '+z.a.toFixed(1)+'</text><text x="'+x+'" y="'+(y+108)+'">'+label+'</text></g>';}).join('');
 return '<svg viewBox="0 0 360 362" role="img" aria-label="下向き、静止、上向き、自由落下の四条件。箱に対する角度を同一時刻で比較。自由落下の糸は張力ゼロを破線で表示。">'+blocks+'<text x="180" y="355" font-size="12" text-anchor="middle">a の単位：m/s²。箱から見た位置</text></svg>';
}
export function accelPendAnimation(a){const p=accelPendParams(a.params);return '<section class="animation" data-animation-kind="accelerating-pendulum" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="箱の加速度と振り子"><h4>箱の加速度と周期</h4><figure><div data-accel-pend-graphic>'+accelPendGraphic(p,0)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 t（s） <input data-time type="range" min="0" max="'+p.total+'" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(accelPendOutput(p,0))+'</output><p>'+esc(a.caption)+'</p><p>'+esc(a.learningGoal)+'</p></section>';}
