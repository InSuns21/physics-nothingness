// RMS quantities in SI units. k is the sending voltage ratio and inverse receiving ratio.
export function transmissionParams(p){
 if(!['R','E','Istar','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!Number.isFinite(p.r)||p.r<0||!Number.isFinite(p.maxK)||p.maxK<=1)throw new RangeError('transmission parameters');
 return {...p};
}
export function transmissionState(p,k,mode='voltage'){
 if(!Number.isFinite(k)||k<1||k>p.maxK||!['voltage','load'].includes(mode))throw new RangeError('transmission state');
 const z=p.R+p.r/k**2,E=mode==='voltage'?p.E:p.Istar*z,I=E/z,J=I/k,U=p.R*I,send=k*E,receive=k*U,load=p.R*I**2,loss=p.r*J**2,input=E*I;
 return {k,E,I,J,U,send,receive,load,loss,input,eta:load/input};
}
const f=x=>x.toFixed(2);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function transmissionOutput(s){return '巻数比 '+f(s.k)+' ／ 電源 '+f(s.E)+' V ／ 線路 '+f(s.J)+' A ／ 負荷 '+f(s.I)+' A ／ 負荷電力 '+f(s.load)+' W ／ 線路損失 '+f(s.loss)+' W ／ 効率 '+(100*s.eta).toFixed(1)+'%';}
export function transmissionGraphic(p,s){
 const max=Math.max(p.Istar**2*(p.R+p.r),p.E**2/p.R),w=250/max,a=w*s.load,b=w*s.loss;
 return '<svg viewBox="0 0 400 178" role="img" aria-label="送受電の電圧と平均電力の内訳"><g font-size="13" fill="#263746" text-anchor="middle"><rect x="12" y="25" width="92" height="49" rx="4" fill="#edf2f5" stroke="#435462"/><rect x="154" y="25" width="92" height="49" rx="4" fill="#edf2f5" stroke="#435462"/><rect x="296" y="25" width="92" height="49" rx="4" fill="#edf2f5" stroke="#435462"/><text x="58" y="44">送電端</text><text x="58" y="63">'+f(s.send)+' V</text><text x="200" y="44">線路電流</text><text x="200" y="63">'+f(s.J)+' A</text><text x="342" y="44">受電端</text><text x="342" y="63">'+f(s.receive)+' V</text><path d="M104 49H154M246 49H296" stroke="#435462" stroke-width="2"/><text x="12" y="102" text-anchor="start">平均電力の内訳（W）</text><rect x="12" y="113" width="'+a+'" height="20" fill="#195f99"/><rect x="'+(12+a)+'" y="113" width="'+b+'" height="20" fill="#a65e23"/><text x="12" y="151" text-anchor="start" fill="#195f99">負荷 '+f(s.load)+'</text><text x="205" y="151" text-anchor="start" fill="#a65e23">線路 '+f(s.loss)+'</text><text x="12" y="170" text-anchor="start">合計 '+f(s.input)+'</text></g></svg>';
}
export function transmissionAnimation(a){
 const p=transmissionParams(a.params),s=transmissionState(p,1);
 return '<section class="animation animation-focus" data-animation-kind="transformer-transmission" data-animation="'+esc(JSON.stringify(p))+'"><h4>巻数比と電力の内訳</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-transmission-graphic>'+transmissionGraphic(p,s)+'</div></figure><div class="controls"><label>比較条件 <select data-transmission-mode><option value="voltage">電源電圧一定</option><option value="load">負荷電流一定</option></select></label><label class="slider-label">巻数比の増分 (k−1) <input data-time type="range" min="0" max="'+(p.maxK-1)+'" step="0.01" value="0"></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button></div><output data-state aria-live="off">'+esc(transmissionOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';
}
