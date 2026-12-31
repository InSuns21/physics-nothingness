export function meterParams(q){
 for(const k of ['r','i','IL','IH','E','initialX','maxX','duration'])if(!Number.isFinite(q[k])||q[k]<=0)throw new RangeError('meter '+k);
 if(q.IL<2*q.i||q.IH<=q.IL||q.maxX<=q.initialX)throw new RangeError('meter ranges');
 const S=q.r*q.i/(q.IL-q.i),b=(q.r+S)*q.i/q.IH,a=S-b,RL=q.r*S/(q.r+S),RH=b*(q.r+a)/(q.r+S);
 if(1000*q.E/(q.initialX+RL)>q.IL||1000*q.E/(q.initialX+RH)>q.IH)throw new RangeError('overrange');
 return {...q,S,a,b,RL,RH};
}
export function meterState(p,X){
 if(!Number.isFinite(X)||X<p.initialX||X>p.maxX)throw new RangeError('load');
 const low=1000*p.E/(X+p.RL),high=1000*p.E/(X+p.RH),none=1000*p.E/X;
 return {X,low,high,none,coilL:low*p.i/p.IL,coilH:high*p.i/p.IH};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function meterOutput(s){return 'X = '+s.X.toFixed(1)+' Ω / 低 '+s.low.toFixed(2)+' mA / 高 '+s.high.toFixed(2)+' mA / 計器なし '+s.none.toFixed(2)+' mA';}
export function meterDevice(p,s){
 const scale=190/(1000*p.E/p.initialX),rows=[['低レンジ',s.low,'#25658f'],['高レンジ',s.high,'#986025'],['計器なし',s.none,'#4c6472']];
 return '<svg viewBox="0 0 360 152" role="img" aria-label="同じ電源・負荷に電流計を入れた場合と入れない場合の全電流比較"><g fill="none" stroke="#344658" stroke-width="1.6"><path d="M32 28H124M160 28H236M278 28H328V52H32V35"/><path d="M20 28H44M25 35H39"/><rect x="124" y="19" width="36" height="18" fill="white"/><rect x="236" y="19" width="42" height="18" fill="#e5edf2"/></g><g fill="#263746" font-size="12" text-anchor="middle"><text x="32" y="15">E</text><text x="142" y="15">X</text><text x="257" y="15">計器</text></g>'+rows.map(([label,v,color],i)=>{const y=68+27*i;return '<g font-size="12" fill="#263746"><text x="8" y="'+(y+12)+'">'+label+'</text><rect x="87" y="'+y+'" width="190" height="16" fill="#eef2f5"/><rect x="87" y="'+y+'" width="'+(v*scale).toFixed(2)+'" height="16" fill="'+color+'"/><text x="351" y="'+(y+12)+'" text-anchor="end">'+v.toFixed(2)+' mA</text></g>'}).join('')+'</svg>';
}
export function meterAnimation(a){
 const p=meterParams(a.params),s=meterState(p,p.initialX);
 return '<section class="animation" data-animation-kind="meter-burden" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="電流計の負荷効果"><h4>計器を挿入したときの電流比較</h4><div data-meter-device>'+meterDevice(p,s)+'</div><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">負荷 X (Ω) <input data-time type="range" min="'+p.initialX+'" max="'+p.maxX+'" step="0.1" value="'+p.initialX+'"></label></div><output data-state aria-live="off">'+esc(meterOutput(s))+'</output><p>'+esc(a.caption)+'</p><p>'+esc(a.learningGoal)+'</p></section>';
}
