export function loopParams(p){
 for(const k of ['L','m','R','k','g','tMax'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 return {...p,aMin:p.L/8,aMax:3*p.L/8};
}
export function loopState(p,a,t){
 if(!Number.isFinite(a)||a<p.aMin-1e-12||a>p.aMax+1e-12||!Number.isFinite(t)||t<0||t>p.tMax+1e-12)throw new RangeError('state');
 const b=p.L/2-a,A=a*b,c=(p.k*A)**2/p.R,tau=p.m/c,terminal=p.g*tau;
 const v=terminal*(-Math.expm1(-t/tau)),h=terminal*(t+tau*Math.expm1(-t/tau)),I=p.k*A*v/p.R;
 return {a,b,A,c,tau,terminal,t,v,h,I,F:p.k*A*I,P:I*I*p.R,acc:p.g-v/tau};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const f=x=>x.toFixed(3);
export function loopOutput(s){return '面積 '+f(s.A)+' m² ／ 終端速度 '+f(s.terminal)+' m/s ／ 速さ '+f(s.v)+' m/s ／ 電流 '+f(s.I)+' A ／ 発熱率 '+f(s.P)+' W';}
export function loopMotion(p,s){
 const q=loopState(p,p.L/4,s.t),H=loopState(p,p.aMin,p.tMax).h*1.08,scale=115/(p.L/2),Y=h=>27+110*h/H;
 const shape=(x,y,state,color)=>{const w=state.a*scale,d=state.b*scale*.42;return '<path d="M'+(x-w/2)+' '+y+'l'+w+' 0 '+(-d/2)+' '+d+' '+(-w)+' 0 Z" fill="none" stroke="'+color+'" stroke-width="3"/>';};
 return '<svg viewBox="0 0 420 176" role="img" aria-label="静止から落下する選択形状と正方形の比較"><rect x="26" y="22" width="368" height="126" rx="4" fill="#edf5fa"/><path d="M210 23V148" stroke="#8c9ca5" stroke-dasharray="4 4"/><path d="M26 27H394" stroke="#83939e" stroke-dasharray="3 3"/>'+shape(123,Y(s.h),s,'#195f99')+shape(308,Y(q.h),q,'#a54f22')+'<g font-size="13" fill="#263746" text-anchor="middle"><text x="123" y="16">選んだ長方形</text><text x="308" y="16">正方形</text><text x="123" y="166">'+f(s.h)+' m 落下</text><text x="308" y="166">'+f(q.h)+' m 落下</text></g></svg>';
}
export function loopGraph(p,s){
 const max=loopState(p,p.aMin,p.tMax).terminal*1.1,X=t=>48+332*t/p.tMax,Y=v=>182-146*v/max;
 const curve=a=>Array.from({length:81},(_,j)=>{const t=p.tMax*j/80;return (j?'L':'M')+X(t).toFixed(2)+' '+Y(loopState(p,a,t).v).toFixed(2)}).join('');
 const q=loopState(p,p.L/4,s.t);
 return '<svg viewBox="0 0 420 230" role="img" aria-label="時間と落下速度のグラフ、選んだ形と正方形"><path d="M48 28V182H380" stroke="#435462" fill="none"/><path d="M'+X(s.t)+' 28V182" stroke="#8c9ca5" stroke-dasharray="3 3"/><path d="'+curve(s.a)+'" stroke="#195f99" fill="none" stroke-width="2.6"/><path d="'+curve(p.L/4)+'" stroke="#a54f22" stroke-dasharray="6 4" fill="none" stroke-width="2.6"/><circle cx="'+X(s.t)+'" cy="'+Y(s.v)+'" r="4" fill="#195f99"/><circle cx="'+X(s.t)+'" cy="'+Y(q.v)+'" r="3" fill="#a54f22"/><g font-size="13" fill="#263746"><text x="48" y="18">速さ [m/s]</text><text x="41" y="40" text-anchor="end">'+max.toFixed(2)+'</text><text x="41" y="186" text-anchor="end">0</text><text x="380" y="199" text-anchor="end">'+p.tMax.toFixed(1)+' s</text><text x="48" y="222" fill="#195f99">実線：選択形状</text><text x="220" y="222" fill="#a54f22">破線：正方形</text></g></svg>';
}
export function loopAnimation(a){
 const p=loopParams(a.params),s=loopState(p,p.aMin,0);
 return '<section class="animation animation-focus" data-animation-kind="em-045" data-animation="'+esc(JSON.stringify(a.params))+'"><h4>枠の形と落下速度</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+loopMotion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時間 [s] <input type="range" data-time min="0" max="'+p.tMax+'" step="0.005" value="0"></label><label class="slider-label">辺の長さ [m] <input type="range" data-a min="'+p.aMin+'" max="'+p.aMax+'" step="0.005" value="'+p.aMin+'"></label></div><output data-state aria-live="off">'+esc(loopOutput(s))+'</output><figure class="animation-graph"><div data-graph>'+loopGraph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
