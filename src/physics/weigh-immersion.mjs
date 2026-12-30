// SI units. u is a dimensionless quasi-static comparison parameter, not time.
export function weighParams(p){
  for(const k of ['rho','g','m','A','H','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
  if(!(p.m<p.rho*p.A*p.H))throw new RangeError('body must float');
  return p;
}
export function weighState(p,u){
  weighParams(p);if(!Number.isFinite(u)||u<0||u>2)throw new RangeError('immersion parameter');
  const x0=p.m/(p.rho*p.A),x=u<=1?u*x0:x0+(u-1)*(p.H-x0);
  const B=p.rho*p.g*p.A*x,W=p.m*p.g;
  const top=Math.max(W-B,0),bottom=Math.max(B-W,0),delta=B-bottom;
  return {x,x0,B,W,top,bottom,delta,mode:u<1?'A 外部支持':u>1?'B 底の糸':'C 自由浮上'};
}
const f=x=>x.toFixed(2);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function weighOutput(s){return s.mode+' ／ 浸水深さ '+(s.x*100).toFixed(2)+' cm ／ 浮力 '+f(s.B)+' N ／ 上の糸 '+f(s.top)+' N ／ 底の糸 '+f(s.bottom)+' N ／ 秤の増分 '+f(s.delta)+' N';}
export function weighGraphic(p,s){
 const h=62,y=88-h+h*s.x/p.H,b=y+h,ys=88;
 const rope=s.mode.startsWith('A')?'<path d="M132 12V'+y+'" stroke="#344454" stroke-width="2"/>':s.mode.startsWith('B')?'<path d="M132 '+b+'V179" stroke="#344454" stroke-width="2"/>':'';
 const bar=(label,v,i,c)=>{const yy=44+i*34,w=112*v/(p.rho*p.g*p.A*p.H);return '<text x="226" y="'+yy+'">'+label+'</text><rect x="226" y="'+(yy+5)+'" width="112" height="9" fill="#e5e7eb"/><rect x="226" y="'+(yy+5)+'" width="'+w+'" height="9" fill="'+c+'"/><text x="345" y="'+(yy+13)+'">'+f(v)+'</text>';};
 return '<svg viewBox="0 0 400 218" role="img" aria-label="物体の位置と糸の支持、浮力・重力・張力・秤の増分を比較する。"><path d="M24 212H210M36 212V12H132" fill="none" stroke="#344454" stroke-width="2"/><path d="M65 57V179H199V57" fill="none" stroke="#344454" stroke-width="2"/><path d="M66 '+ys+'H198V178H66Z" fill="#e0eff8"/><path d="M66 '+ys+'H198" stroke="#397eaa" stroke-width="2"/><rect x="58" y="179" width="148" height="33" rx="3" fill="#edf2f5" stroke="#344454"/>'+rope+'<rect x="109" y="'+y+'" width="46" height="'+h+'" fill="#fae5d0" stroke="#344454" stroke-width="2"/><g font-size="13" fill="#263746" style="paint-order:stroke;stroke:white;stroke-width:2px"><text x="132" y="'+(y+20)+'" text-anchor="middle">物体</text><text x="132" y="199" text-anchor="middle">増分 '+f(s.delta)+' N</text><text x="226" y="17">'+s.mode+'（N）</text>'+bar('浮力',s.B,0,'#195f99')+bar('重力',s.W,1,'#344454')+bar('上の糸',s.top,2,'#a65d28')+bar('底の糸',s.bottom,3,'#a65d28')+bar('秤の増分',s.delta,4,'#15704f')+'</g></svg>';
}
export function weighAnimation(a){const p=weighParams(a.params),s=weighState(p,0);return '<section class="animation animation-focus" data-animation-kind="weigh-immersion" data-animation="'+esc(JSON.stringify(p))+'"><h4>支持方法と秤の増分</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-weigh-graphic>'+weighGraphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><button data-weigh-float type="button">自由浮上</button><label class="slider-label">沈める段階 <input data-time type="range" min="0" max="2" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(weighOutput(s))+'</output><p>'+esc(a.caption)+'</p></section>';}
