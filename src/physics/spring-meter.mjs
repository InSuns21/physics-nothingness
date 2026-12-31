export function springMeterParams(p){
  for(const k of ['s','A','E','maxX','maxR','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError('spring meter '+k);
  if(p.s*p.E/p.A>p.maxX||p.maxR<p.A*3)throw new RangeError('spring meter range');
  return {...p};
}
export function springMeterState(p,R){
  if(!Number.isFinite(R)||R<0||R>p.maxR)throw new RangeError('resistance');
  const I=p.E/(p.A+R),x=p.s*I;
  return {R,I,x};
}
export function springMeterOutput(s){return '抵抗 '+s.R.toFixed(0)+' Ω / 電流 '+(s.I*1000).toFixed(1)+' mA / 変位 '+(s.x*100).toFixed(2)+' cm';}
export function springMeterDevice(p,s){
  const zero=78,scale=118/p.maxX,y=zero+s.x*scale,full=zero+p.maxX*scale,step=p.maxX/p.s/3, guideEnd=y+150;
  const path=['M180 17V28'];for(let i=0;i<12;i++)path.push('L'+(i%2?189:171)+' '+(28+(y-32)*(i+1)/13).toFixed(2));path.push('L180 '+y.toFixed(2));
  const tickI=Array.from({length:4},(_,i)=>{const t=zero+scale*p.s*step*i;return '<path d="M47 '+t+'H61" stroke="#354657"/><text x="42" y="'+(t+4)+'" text-anchor="end">'+(step*i*1000).toFixed(0)+'</text>';}).join('');
  const tickR=[0,p.A,3*p.A].map(r=>{const t=zero+scale*p.s*p.E/(p.A+r);return '<path d="M298 '+t+'H310" stroke="#354657"/><text x="314" y="'+(t+4)+'">'+r.toFixed(0)+'</text>';}).join('');
  return '<svg viewBox="0 0 360 330" role="img" aria-label="ばねで吊った金属棒が左右の固定端子を滑る。左は等間隔の電流目盛、右は不等間隔の抵抗目盛。"><g stroke="#354657" stroke-width="2" fill="none"><path d="M130 17H230M138 17l8-9m7 9 8-9m7 9 8-9m7 9 8-9m7 9 8-9m7 9 8-9"/><path d="'+path.join(' ')+'"/><path d="M85 '+y+'H275" stroke-width="5" data-spring-rod=""/><path d="M85 '+y+'V'+guideEnd+'M275 '+y+'V'+guideEnd+'" stroke-width="4" data-guide=""/><rect x="65" y="223" width="230" height="12" fill="#e2e8ee"/><rect x="77" y="202" width="16" height="21" rx="3" fill="#aebbc7"/><rect x="267" y="202" width="16" height="21" rx="3" fill="#aebbc7"/><path d="M77 212H52V244H28M283 212H308V244H332"/><path d="M61 '+zero+'V'+full+'M298 '+zero+'V'+full+'"/><path d="M61 '+y+'H85M275 '+y+'H298" stroke="#176b91" stroke-dasharray="3 2"/><circle cx="233" cy="47" r="7"/><circle cx="233" cy="47" r="2" fill="#354657"/></g><g fill="#243442" font-size="12"><text x="245" y="51" class="svg-math-label">B</text><text x="13" y="63">mA</text><text x="314" y="63">Ω</text><path d="M298 '+zero+'H310" stroke="#354657"/><text x="314" y="'+(zero+4)+'">∞</text>'+tickI+tickR+'<text x="180" y="252" text-anchor="middle">固定台</text></g></svg>';
}
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function springMeterAnimation(a){
 const p=springMeterParams(a.params),s=springMeterState(p,0);
 return '<section class="animation" data-animation-kind="spring-meter" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="ばね式計器の静止位置"><h4>抵抗を取り替えたときの静止位置</h4><div data-meter-device>'+springMeterDevice(p,s)+'</div><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">抵抗 (Ω) <input data-time type="range" min="0" max="'+p.maxR+'" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(springMeterOutput(s))+'</output><p>'+esc(a.caption)+'</p><p>'+esc(a.learningGoal)+'</p></section>';
}
