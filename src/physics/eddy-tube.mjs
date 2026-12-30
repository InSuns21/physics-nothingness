// Steady portions of the fall in two different conducting tubes. SI units.
// u is a common distance fraction, NOT a common physical time.
export function eddyTubeParams(raw){
 const p={...raw};for(const k of ['m','g','kA','kB','L','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
 return p;
}
export function eddyTubeState(raw,u){
 const p=eddyTubeParams(raw);if(!Number.isFinite(u)||u<0||u>1)throw new RangeError('distance fraction');
 const x=p.L*u,F=p.m*p.g;
 function one(k){const v=F/k,t=x/v,P=F*v,Q=F*x;return {k,v,t,P,Q,F};}
 return {u,x,A:one(p.kA),B:one(p.kB)};
}
const f=(v,n=2)=>v.toFixed(n);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function eddyTubeOutput(s){return '通過距離 '+f(s.x)+' m ／ A: '+f(s.A.t,1)+' s, '+f(s.A.P,3)+' W, '+f(s.A.Q,3)+' J ／ B: '+f(s.B.t,1)+' s, '+f(s.B.P,3)+' W, '+f(s.B.Q,3)+' J ／ 指示値の増分（両筒） '+f(s.A.F)+' N';}
function device(s,key,cx,color){
 const q=s[key],y=64+100*s.u;
 return '<g transform="translate('+cx+' 0)"><text x="0" y="20" text-anchor="middle" font-size="16" font-weight="bold">筒'+key+'</text><g stroke="#344454" stroke-width="1.8"><rect x="-61" y="207" width="122" height="27" rx="3" fill="#edf2f5"/><path d="M-43 207V36h12v160h8v11ZM43 207V36H31v160h-8v11Z" fill="#d9b69c"/><path d="M-69 234H69" fill="none"/><path d="M-17 64H17M-17 164H17" stroke="#9aa7af" stroke-dasharray="4 3"/><path d="M54 64v100m-4-100h8m-8 100h8" fill="none" stroke="#9aa7af"/><g data-eddy-magnet="'+key+'" transform="translate(0 '+y+')"><rect x="-18" y="-12" width="36" height="24" rx="2" fill="'+color+'"/><path d="M-18 0H18" fill="none"/><path d="M0 16v17m-4-6 4 6 4-6" fill="none" stroke="#195f99"/></g></g><g fill="#263746" text-anchor="middle" font-size="12"><text x="0" y="224">ΔS = '+f(q.F)+' N</text><text x="69" y="115" text-anchor="start">L</text><text x="0" y="252">v = '+f(q.v)+' m/s</text><text x="0" y="272">t = '+f(q.t,1)+' s</text><text x="0" y="292">Q = '+f(q.Q,3)+' J</text></g></g>';
}
export function eddyTubeGraphic(p,s){
 return '<svg viewBox="0 0 390 304" role="img" aria-label="二本の固定導体管の定常区間を磁石が同じ距離だけ進む比較。実際の通過時間は異なる。"><g fill="#263746">'+device(s,'A',94,'#a9c9dc')+device(s,'B',281,'#e1b393')+'</g></svg>';
}
export function eddyTubeAnimation(a){
 const p=eddyTubeParams(a.params),s=eddyTubeState(p,0);
 return '<section class="animation animation-focus" data-animation-kind="eddy-tube" data-animation="'+esc(JSON.stringify(p))+'"><h4>同じ落下距離での比較</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-eddy-graphic>'+eddyTubeGraphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">区間の進み具合 <input data-time type="range" min="0" max="1" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(eddyTubeOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
