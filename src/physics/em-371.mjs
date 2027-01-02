export function params(p){if(!Number.isFinite(p.duration)||p.duration<=0)throw new RangeError('duration');return p;}
export function state(t){if(!Number.isFinite(t)||t<0||t>6)throw new RangeError('t/t0');
  const starts=[0,1,3],positions=[0,1,5,14],i=t===6?3:t>=3?2:t>=1?1:0;
  const v=i===3?0:t-starts[i],x=positions[i]+v*v;
  return {t,i,x,v,heat:positions[i]/14,kinetic:v*v/14,work:x/14};
}
export function flight(d,V,m,e,mode){if([d,V,m,e].some(x=>!Number.isFinite(x)||x<=0)||!['A','B'].includes(mode))throw new RangeError('flight');
  const gaps=[d,4*d,9*d],voltages=mode==='A'?gaps.map(l=>V*l/(14*d)):[V/3,V/3,V/3],speeds=voltages.map(v=>Math.sqrt(2*e*v/m)),times=gaps.map((l,i)=>2*l/speeds[i]),T=times.reduce((a,b)=>a+b,0);
  return {gaps,voltages,speeds,times,T,I:e/T,P:e*V/T};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const text=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" style="font-size:14px;stroke-width:1.5px">'+t+'</text>';
export function output(s){return '時刻 '+s.t.toFixed(2)+' t₀ ／ 速さ '+s.v.toFixed(2)+' at₀ ／ 累積発熱 '+(100*s.heat).toFixed(1)+' %';}
export function motion(s){const xs=[42,70,182,434],x=42+28*s.x;return '<svg viewBox="0 0 480 135" role="img" aria-label="4枚の電極間の電子の位置と捕獲位置"><g stroke="#526575" fill="#e3edf5" stroke-width="2">'+xs.map(x=>'<rect x="'+(x-3)+'" y="35" width="6" height="65"/>').join('')+'</g><path d="M18 68H458" stroke="#526575" stroke-dasharray="4 4"/><g fill="#263746">'+xs.map((x,i)=>text(x,24,'ABCD'[i])).join('')+text(240,122,s.i===3?'Dで捕獲：1回完了':'区間 '+('ABC'[s.i])+' → '+('BCD'[s.i]))+'</g><circle cx="'+x+'" cy="68" r="6" fill="#195f99" stroke="white" stroke-width="1.5"/></svg>';}
export function bars(s){return '<svg viewBox="0 0 480 145" role="img" aria-label="電気力の仕事、運動エネルギー、累積発熱を一回分の全仕事に対する割合で表示"><g fill="#263746">'+[['仕事',s.work,'#526575'],['運動エネルギー',s.kinetic,'#195f99'],['累積発熱',s.heat,'#a4521c']].map(([l,v,c],i)=>{const y=12+43*i;return text(75,y+16,l)+'<rect x="154" y="'+y+'" width="226" height="21" fill="#edf0f3"/><rect x="154" y="'+y+'" width="'+(226*v)+'" height="21" fill="'+c+'"/>'+text(425,y+16,(100*v).toFixed(1)+' %');}).join('')+'</g></svg>';}
export function animation(a){const p=params(a.params),s=state(0);return '<section class="animation animation-focus" data-animation-kind="em-371" data-animation="'+esc(JSON.stringify(p))+'"><h4>電子の受け渡しと熱</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+motion(s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>リセット</button><label class="slider-label">時刻 <input type="range" data-time min="0" max="6" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(output(s))+'</output><figure class="animation-graph"><div data-graph>'+bars(s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';}
