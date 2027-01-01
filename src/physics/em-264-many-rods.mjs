export function manyRodsParams(p){
 for(const k of ['m','R','B','L','g','gap','duration','cos','sin'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 if(!Number.isInteger(p.N)||p.N<3||p.N>12||!Array.isArray(p.u)||p.u.length!==p.N||p.u.some((v,i)=>!Number.isFinite(v)||v<=0||(i&&v>=p.u[i-1])))throw new RangeError('ordered initial velocities');
 if(Math.abs(p.sin*p.sin+p.cos*p.cos-1)>1e-8)throw new RangeError('slope');
 return {...p,u:[...p.u]};
}
export function manyRodsState(p,t){
 if(!Number.isFinite(t)||t<0)throw new RangeError('time');
 const b=p.B*p.L*p.cos,tau=p.m*p.R/(b*b),G=p.g*p.sin,U=p.u.reduce((a,b)=>a+b,0)/p.N,mean=U+G*t,shift=U*t+G*t*t/2,e=Math.exp(-t/tau);
 const delta=p.u.map(u=>u-U),v=delta.map(d=>mean+d*e),I=delta.map(d=>b*d*e/p.R),relative=delta.map((d,i)=>(p.N-1-i)*p.gap+d*tau*(1-e)),H=p.m/2*delta.reduce((s,d)=>s+d*d,0)*(1-e*e);
 return {t,b,tau,G,U,mean,shift,v,I,relative,H,V:b*mean};
}
export function manyRodsDevice(p,s){
 const end=manyRodsState(p,p.duration),span=(p.N-1)*p.gap+(p.u[0]-p.u.at(-1))*end.tau,offset=(p.u.at(-1)-end.U)*end.tau;
 const xx=x=>28+320*(x-offset)/span;
 const bars=s.relative.map((x,i)=>'<g><path d="M'+xx(x)+' 37V89" stroke="#28719b" stroke-width="4"/><text x="'+xx(x)+'" y="30" text-anchor="middle">'+(i+1)+'</text><text x="'+xx(x)+'" y="107" text-anchor="middle">'+(s.I[i]>=0?'+':'')+s.I[i].toFixed(1)+'</text></g>').join('');
 const vmax=Math.max(p.u[0],end.v[0])*1.12;
 const xp=t=>34+316*t/p.duration,yp=v=>239-108*v/vmax;
 const curve=(get)=>Array.from({length:81},(_,i)=>{const t=p.duration*i/80,z=manyRodsState(p,t);return (i?'L':'M')+xp(t).toFixed(2)+' '+yp(get(z)).toFixed(2)}).join(' ');
 const cursor=xp(s.t);
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 273" role="img" aria-label="重心とともに動く棒の配置と電流、実験室での速度グラフ"><g fill="currentColor" font-size="11"><text x="14" y="15">重心とともに動く配置（下りは右）</text><text x="14" y="121">電流 A（正はQからP）</text>'+bars+'<text x="4" y="40">Q</text><text x="4" y="91">P</text><text x="14" y="133">速度 m/s</text><text x="34" y="254">0</text><text x="321" y="254">'+p.duration.toFixed(1)+' s</text><text x="46" y="269">実線：棒1・棒N　破線：平均</text></g><g stroke="#475569" fill="none"><path d="M15 37H366M15 89H366M34 137V239H356"/><path d="M'+cursor+' 137V239" stroke-dasharray="3 3"/></g><path d="'+curve(z=>z.mean)+'" stroke="#64748b" stroke-dasharray="4 4" fill="none"/><path d="'+curve(z=>z.v[0])+'" stroke="#28719b" stroke-width="2" fill="none"/><path d="'+curve(z=>z.v.at(-1))+'" stroke="#a34d30" stroke-width="2" fill="none"/><circle cx="'+cursor+'" cy="'+yp(s.v[0])+'" r="3" fill="#28719b"/><circle cx="'+cursor+'" cy="'+yp(s.v.at(-1))+'" r="3" fill="#a34d30"/></svg>';
}
export const manyRodsOutput=s=>'時刻 '+s.t.toFixed(2)+' s / 平均 '+s.mean.toFixed(2)+' m/s / 共通移動 '+s.shift.toFixed(2)+' m / 発熱 '+s.H.toFixed(2)+' J';
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function manyRodsAnimation(a){
 const p=manyRodsParams(a.params),s=manyRodsState(p,0);
 return '<section class="animation" data-animation-kind="em-264-many-rods" data-animation="'+esc(JSON.stringify(p))+'" aria-label="導体棒の集団運動"><h4>集団運動と電流</h4><div data-many-device>'+manyRodsDevice(p,s)+'</div><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時間 <input type="range" data-time min="0" max="400" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(manyRodsOutput(s))+'</output><p>'+esc(a.caption)+'</p><p>'+esc(a.learningGoal)+'</p></section>';
}
