export function sphereParams(p){
 for(const k of ['alpha','beta','R','a','u','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 const omega=(p.alpha+p.beta)/2,Omega=(p.alpha-p.beta)/2;
 if(Omega<0||p.a>=p.R||p.u/omega>=p.R)throw new RangeError('sphere range');
 return {...p,omega,Omega};
}
export function sphereState(p,t){
 if(!Number.isFinite(t)||t<0||t>p.duration)throw new RangeError('time');
 const point=(r,theta)=>({x:r*Math.cos(theta),y:r*Math.sin(theta)});
 const launch=p.u/p.omega*Math.sin(p.omega*t);
 return {t,lab:[point(p.a,-p.alpha*t),point(p.a,p.beta*t),point(launch,-p.Omega*t)],rot:[point(p.a,-p.omega*t),point(p.a,p.omega*t),point(launch,0)]};
}
export function sphereDevice(p,s){
 const scale=66/p.R,colors=['#176b91','#a64b21','#237a52'];
 const pane=(cx,pts,label)=>'<circle cx="'+cx+'" cy="91" r="66" fill="#e5eef4" stroke="#354657"/><circle cx="'+cx+'" cy="91" r="'+p.a*scale+'" fill="none" stroke="#64778c" stroke-dasharray="3 3"/><path d="M'+(cx-66)+' 91H'+(cx+66)+'M'+cx+' 25V157" stroke="#aab7c4"/><text x="'+cx+'" y="17" text-anchor="middle">'+label+'</text>'+pts.map((pt,i)=>'<circle data-particle="'+i+'" cx="'+(cx+pt.x*scale).toFixed(4)+'" cy="'+(91-pt.y*scale).toFixed(4)+'" r="'+(i===2?3.5:5)+'" fill="'+colors[i]+'" stroke="white" stroke-width="1"/>').join('');
 return '<svg viewBox="0 0 340 176" role="img" aria-label="左は静止座標の円軌道と中心発射、右は回転座標の円軌道と中心発射。青は時計回り、茶は反時計回り、緑は中心発射。"><g fill="#243442" font-size="12">'+pane(83,s.lab,'静止座標')+pane(257,s.rot,'回転座標')+'<text x="170" y="173" text-anchor="middle">青・茶：円軌道　緑：中心発射</text></g></svg>';
}
export function sphereOutput(p,s){return '時刻 '+s.t.toFixed(2)+' s / 静止座標 '+p.alpha.toFixed(1)+'・'+p.beta.toFixed(1)+' rad/s / 回転座標 '+p.omega.toFixed(1)+'・'+p.omega.toFixed(1)+' rad/s / 中心発射の半径 '+Math.hypot(s.rot[2].x,s.rot[2].y).toFixed(3)+' m';}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function sphereAnimation(a){const p=sphereParams(a.params),s=sphereState(p,0);
 return '<section class="animation" data-animation-kind="charged-sphere-rotation" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="静止座標と回転座標の粒子運動"><h4>二つの座標から見る粒子</h4><div data-sphere-device>'+sphereDevice(p,s)+'</div><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="'+p.duration+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(sphereOutput(p,s))+'</output><p>'+esc(a.caption)+'</p><p>'+esc(a.learningGoal)+'</p></section>';
}
