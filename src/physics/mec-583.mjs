// Continuous momentum-flux model of a rail-constrained wedge.
export function wedgeParams(p){
 const {v,s,K,M,duration}=p;
 if(![v,s,K,M,duration].every(Number.isFinite)||v<=0||s<=0||s>=1||K<=0||M<=0||duration<=0)throw new RangeError('wedge parameters');
 return {v,s,K,M,duration};
}
export function wedgeState(p,trial,t){
 p=wedgeParams(p);if(!['rest','fast'].includes(trial)||!Number.isFinite(t)||t<0||t>p.duration)throw new RangeError('wedge state');
 const {v,s,K,M}=p,A=v*Math.sqrt(1-s*s),limit=A/s,terminal=A/(1+s),V0=trial==='rest'?0:(terminal+limit)/2;
 const R0=(A-(1+s)*V0)/(A+(1-s)*V0),R=R0*Math.exp(-2*K*A*t/M),q=(1-s)/(1+s);
 const V=A*(1-R)/(1+s+(1-s)*R);
 const x=terminal*t-M/(K*(1-s*s))*Math.log((1+q*R0)/(1+q*R));
 const u=A-s*V,Fs=K*u*u,Fe=-K*V*V;
 return {t,V,x,V0,terminal,Fs,Fe,a:(Fs+Fe)/M};
}
export function wedgeOutput(z){return 't = '+z.t.toFixed(2)+' s / V = '+z.V.toFixed(3)+' m/s / 終端速度 = '+z.terminal.toFixed(3)+' m/s / 斜面 = +'+z.Fs.toFixed(2)+' N / 端面 = −'+(-z.Fe).toFixed(2)+' N / 加速度 = '+z.a.toFixed(2)+' m/s²';}
export function wedgeGraphic(p,z){
 const maxX=wedgeState(p,'fast',p.duration).x,dx=200*z.x/maxX;
 const A=p.v*Math.sqrt(1-p.s*p.s),limit=A/p.s,scale=45/Math.max(p.K*A*A,p.K*limit*limit);
 const arrow=(x,y,d,col)=>Math.abs(d)<.05?'': '<path d="M'+x+' '+y+'H'+(x+d)+'m'+(-Math.sign(d)*6)+' -4l'+(Math.sign(d)*6)+' 4l'+(-Math.sign(d)*6)+' 4" fill="none" stroke="'+col+'" stroke-width="2.5"/>';
 const rise=65*p.s/Math.sqrt(1-p.s*p.s);
 return '<svg viewBox="0 0 400 175" role="img" aria-label="三角柱の移動と水平力の比較。粒子は鉛直下向きに入射する。"><g stroke="#25638e" fill="#25638e">'+Array.from({length:9},(_,i)=>{const x=30+i*42;return '<circle cx="'+x+'" cy="18" r="3"/><path d="M'+x+' 25v23m-3-5 3 5 3-5" fill="none"/>'}).join('')+'</g><path d="M15 125H385M15 132H385" stroke="#475569" stroke-width="2"/><g data-wedge-body transform="translate('+dx+' 0)"><path d="M65 125H130V'+(125-rise)+'Z" fill="#dce9f1" stroke="#475569" stroke-width="2"/>'+arrow(98,142,z.Fs*scale,'#195f99')+arrow(98,160,z.Fe*scale,'#a34436')+'</g><text x="15" y="155" font-size="11" fill="#195f99">斜面</text><text x="15" y="171" font-size="11" fill="#a34436">端面</text><text x="350" y="120" font-size="12">レール</text></svg>';
}
export function wedgeGraph(p,trial,z){
 const Vmax=wedgeState(p,'fast',0).V, X=t=>45+310*t/p.duration,Y=V=>135-105*V/Vmax;
 const path=Array.from({length:101},(_,i)=>{const t=p.duration*i/100;return (i?'L':'M')+X(t).toFixed(2)+' '+Y(wedgeState(p,trial,t).V).toFixed(2)}).join(' ');
 return '<svg viewBox="0 0 390 167" role="img" aria-label="速度の時間変化と終端速度"><path d="M45 20V135H365" fill="none" stroke="#475569"/><path d="M45 '+Y(z.terminal)+'H355" stroke="#64748b" stroke-dasharray="4 4"/><path d="'+path+'" fill="none" stroke="#195f99" stroke-width="2"/><circle data-wedge-point cx="'+X(z.t)+'" cy="'+Y(z.V)+'" r="4" fill="#a34436"/><g font-size="12"><text x="3" y="17">V (m/s)</text><text x="38" y="'+(Y(z.terminal)+4)+'" text-anchor="end">'+z.terminal.toFixed(1)+'</text><text x="36" y="139">0</text><text x="355" y="154" text-anchor="end">'+p.duration+' s</text><text x="365" y="165">t</text></g></svg>';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function wedgeAnimation(a){
 const p=wedgeParams(a.params),z=wedgeState(p,'rest',0);
 return '<section class="animation" data-animation-kind="mec-583" data-animation="'+esc(JSON.stringify(p))+'" aria-label="粒子流を受ける三角柱"><h4>終端速度への接近</h4><p>'+esc(a.learningGoal)+'</p><div class="animation-focus"><figure class="animation-motion" data-wedge-graphic>'+wedgeGraphic(p,z)+'</figure><div class="controls"><label>初速 <select data-trial><option value="rest">静止</option><option value="fast">終端速度より速い</option></select></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時刻 (s)<input type="range" data-time min="0" max="'+p.duration+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(wedgeOutput(z))+'</output></div><figure data-wedge-graph>'+wedgeGraph(p,'rest',z)+'</figure><p>'+esc(a.caption)+'</p></section>';
}
