// A fixed wedge on a force scale. SI units; u is a playback fraction, not time.
export function inclineScaleParams(p){
 for(const k of ['M','m','g','theta','distance','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(p.theta>=90)throw new RangeError('angle');
 return {...p};
}
export function inclineScaleState(raw,u,theta=raw.theta){
 const p=inclineScaleParams(raw);
 if(!Number.isFinite(theta)||theta<=0||theta>=90||!Number.isFinite(u)||u<0||u>1)throw new RangeError('state');
 const rad=theta*Math.PI/180,sin=Math.sin(rad),cos=Math.cos(rad),held=u===0,a=held?0:p.g*sin,ay=held?0:-a*sin,N=p.m*p.g*cos,H=held?0:N*sin;
 const S=(p.M+p.m)*p.g+p.m*ay,t=u*Math.sqrt(2*p.distance/(p.g*sin)),s=p.distance*u*u,v=a*t;
 return {u,theta,rad,sin,cos,held,a,ay,N,H,S,t,s,v};
}
const f=x=>x.toFixed(2);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function inclineScaleOutput(s){return (s.held?'糸で静止':'滑走中')+' ／ 角度 '+s.theta+'° ／ 経過 '+f(s.t)+' s ／ 速さ '+f(s.v)+' m/s ／ 指示値 '+f(s.S)+' N ／ 鉛直加速度 '+f(s.ay)+' m/s²';}
export function inclineScaleGeometry(s){
 const ax=68,by=162,L=128,bx=ax+L*s.cos,ay=by-L*s.sin,along=0.18+0.64*s.u*s.u;
 return {ax,ay,bx,by,x:ax+along*L*s.cos,y:ay+along*L*s.sin};
}
export function inclineScaleGraphic(p,s){
 const q=inclineScaleGeometry(s),bar=114*s.S/((p.M+p.m)*p.g),base=114;
 const rope=s.held?'<path d="M-14 -8H-22V0" stroke="#344454" stroke-width="1.5"/>':'';
 return '<svg viewBox="0 0 400 226" role="img" aria-label="固定斜面の小物体と指示荷重の比較"><path d="M18 194H216" stroke="#344454" stroke-width="2"/><rect x="30" y="162" width="176" height="32" rx="3" fill="#edf2f5" stroke="#344454"/><path d="M'+q.ax+' '+q.by+'V'+q.ay+'L'+q.bx+' '+q.by+'Z" fill="#dceaf2" stroke="#344454" stroke-width="2"/><path d="M18 '+(q.by-(q.by-q.ay)*.35)+'H68" stroke="#344454" stroke-width="4"/><g data-scale-block transform="translate('+q.x+' '+q.y+') rotate('+s.theta+')"><rect x="-14" y="-17" width="28" height="17" fill="#f3d9c5" stroke="#344454" stroke-width="1.5"/>'+rope+'</g><g fill="#263746" font-size="13" style="paint-order:stroke fill;stroke:white;stroke-width:2px"><text x="118" y="183" text-anchor="middle">'+f(s.S)+' N</text><text x="226" y="27">静止時の指示値</text><rect x="226" y="35" width="'+base+'" height="13" fill="#8795a0"/><text x="346" y="47">'+f((p.M+p.m)*p.g)+'</text><text x="226" y="76">現在の指示値</text><rect x="226" y="84" width="'+bar+'" height="13" fill="#236b99"/><text data-scale-force x="346" y="96">'+f(s.S)+'</text><text x="226" y="127">速さ '+f(s.v)+' m/s</text><text x="226" y="151">aᵧ '+f(s.ay)+' m/s²</text><text x="226" y="175">角度 '+s.theta+'°</text><text x="12" y="216">斜面台は固定・水平拘束</text></g></svg>';
}
export function inclineScaleAnimation(a){
 const p=inclineScaleParams(a.params),s=inclineScaleState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="incline-scale" data-animation="'+esc(JSON.stringify(p))+'"><h4>はかりの読みと斜面上の運動</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-scale-graphic>'+inclineScaleGraphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">静止状態へ</button><label class="slider-label">進行度 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label><label class="slider-label">斜面角（度） <input data-angle type="range" min="5" max="85" step="1" value="'+p.theta+'"></label></div><output data-state aria-live="off">'+esc(inclineScaleOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
