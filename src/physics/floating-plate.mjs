// Values use pF, pC, V and mm, producing pJ and V/m.
export function floatingParams(p){
 if(!['C1','C2','d1','d2','maxVC','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!['Q','VA'].every(k=>Number.isFinite(p[k])))throw new RangeError('floating plate parameters');
 return {...p};
}
export function floatingState(p,VC,mode='voltage'){
 if(!Number.isFinite(VC)||VC<0||VC>p.maxVC||!['voltage','charge'].includes(mode))throw new RangeError('floating plate state');
 const VB0=(p.Q+p.C1*p.VA)/(p.C1+p.C2);
 const VA=mode==='charge'?p.VA+VC:p.VA,VB=mode==='charge'?VB0+VC:(p.Q+p.C1*VA+p.C2*VC)/(p.C1+p.C2);
 const q1=p.C1*(VB-VA),q2=p.C2*(VB-VC),E1=1000*(VA-VB)/p.d1,E2=1000*(VB-VC)/p.d2,W=(p.C1*(VA-VB)**2+p.C2*(VB-VC)**2)/2;
 return {VA,VB,VC,q1,q2,E1,E2,W,QA:-q1,QC:-q2};
}
const f=x=>Math.abs(x)<1e-9?'0.0':x.toFixed(1);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function floatingOutput(s){return 'A '+f(s.VA)+' V ／ B '+f(s.VB)+' V ／ C '+f(s.VC)+' V ／ B左面 '+f(s.q1)+' pC ／ B右面 '+f(s.q2)+' pC ／ エネルギー '+f(s.W)+' pJ';}
export function floatingGraphic(p,s){
 const arrow=(x1,x2,y,e)=>Math.abs(e)<1e-9?'<text x="'+((x1+x2)/2)+'" y="'+(y+4)+'">電場なし</text>':e>0?'<path d="M'+x1+' '+y+'H'+x2+'l-7 -4m7 4-7 4" stroke="#195f99" fill="none" stroke-width="2"/>':'<path d="M'+x2+' '+y+'H'+x1+'l7 -4m-7 4 7 4" stroke="#195f99" fill="none" stroke-width="2"/>';
 return '<svg viewBox="0 0 400 184" role="img" aria-label="三枚の電位とBの両面電荷、すき間の電場方向"><g fill="#edf2f5" stroke="#435462" stroke-width="2"><rect x="48" y="45" width="14" height="75"/><rect x="191" y="45" width="18" height="75"/><rect x="338" y="45" width="14" height="75"/></g><g font-size="13" fill="#263746" text-anchor="middle"><text x="55" y="18">A</text><text x="200" y="18">B（孤立）</text><text x="345" y="18">C</text><text x="55" y="34">'+f(s.VA)+' V</text><text x="200" y="34">'+f(s.VB)+' V</text><text x="345" y="34">'+f(s.VC)+' V</text><text x="125" y="64">B左面</text><text x="125" y="80">'+f(s.q1)+' pC</text><text x="275" y="64">B右面</text><text x="275" y="80">'+f(s.q2)+' pC</text>'+arrow(85,165,106,s.E1)+arrow(235,315,106,s.E2)+'<text x="125" y="139">'+f(s.E1)+' V/m</text><text x="275" y="139">'+f(s.E2)+' V/m</text><text x="200" y="161">Bの全電荷 '+f(p.Q)+' pC</text><text x="200" y="178">静電エネルギー '+f(s.W)+' pJ</text></g></svg>';
}
export function floatingAnimation(a){const p=floatingParams(a.params),s=floatingState(p,0);return '<section class="animation animation-focus" data-animation-kind="floating-plate" data-animation="'+esc(JSON.stringify(p))+'"><h4>電位と孤立導体の電荷</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-floating-graphic>'+floatingGraphic(p,s)+'</div></figure><div class="controls"><label>Aの条件 <select data-floating-mode><option value="voltage">電位を固定</option><option value="charge">初期電荷を固定</option></select></label><label class="slider-label">Cの電位 (V) <input data-time type="range" min="0" max="'+p.maxVC+'" step="0.1" value="0"></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button></div><output data-state aria-live="off">'+esc(floatingOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';}
