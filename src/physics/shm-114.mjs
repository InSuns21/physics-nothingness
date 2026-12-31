export function params(p){
  for(const k of ['m','M','k','g','h','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
  if(p.M!==2*p.m)throw new RangeError('animation uses M=2m');
  if(p.h/critical(p)<.5||p.h/critical(p)>2)throw new RangeError('height');
  return p;
}
export function critical(p){const S=p.m+p.M;return p.M*(p.M+2*p.m)*S*p.g/(2*p.k*p.m**2);}
export function state(p,f,ratio=p.h/critical(p),e=0){
  params(p);if(!Number.isFinite(f)||f<0||f>1||ratio<.5||ratio>2||![0,1].includes(e))throw new RangeError('state');
  const {m,M,k,g}=p,S=m+M,h=critical(p)*ratio,u=Math.sqrt(2*g*h),z0=-M*g/k;
  const w=Math.sqrt(k/(e===0?S:M));
  const vB=-(1+e)*m*u/S,vA=(e*M-m)*u/S;
  const center=-(e===0?S:M)*g/k,x0=z0-center,amp=Math.hypot(x0,vB/w),phase=Math.atan2(-vB/w,x0);
  const tMin=(Math.PI-phase)/w;
  // On ascent after the minimum, the contact solution reaches z=0 iff ratio>1.
  const separates=e===0&&ratio>1;
  const end=e===1?tMin:separates?(2*Math.PI-Math.acos(-center/amp)-phase)/w:(2*Math.PI-phase)/w;
  const t=f*end,angle=phase+w*t,zB=center+amp*Math.cos(angle),speedB=-w*amp*Math.sin(angle);
  const zA=e===1?z0+vA*t-g*t*t/2:zB;
  const speedA=e===1?vA-g*t:speedB;
  const N=e===0?Math.max(0,-m*k*zB/S):0;
  const stage=e===1?'弾性衝突後':separates&&f===1?'離脱':ratio===1&&f===1?'限界・折返し':f===1?'接触のまま折返し':'接触中';
  return {t,end,zA,zB,speedA,speedB,N,stage,h,e,ratio,separates,amp,center,loss:.5*m*M/S*u*u*(1-e*e),apex:separates?m*m/(S*S)*(h-critical(p)):0};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function output(s){return s.stage+' ／ 時刻 '+s.t.toFixed(2)+' s ／ 抗力 '+s.N.toFixed(2)+' N ／ 散逸 '+s.loss.toFixed(2)+' J'+(s.separates?' ／ 離脱後の最高点 '+(100*s.apex).toFixed(2)+' cm':'');}
export function motion(p,s){
  const zMin=-(p.m+p.M)*p.g/p.k-Math.hypot(p.m*p.g/p.k,Math.sqrt(4*p.g*critical(p))*p.m/(p.m+p.M)/Math.sqrt(p.k/(p.m+p.M)));
  const zMax=p.M*p.g/p.k+2*critical(p),scale=Math.min(100/Math.abs(zMin),120/zMax),y=z=>120-scale*z,bottom=230,xb=210,r=9,by=y(s.zB),ay=y(s.zA)-2*r;
  const coil=Array.from({length:18},(_,i)=>'L'+(xb+(i%2===0?-12:12))+' '+(bottom-4-(i+1)*(bottom-by-r-8)/19)).join(' ');
  return '<svg viewBox="0 0 420 245" role="img" aria-label="円筒内の二球と鉛直ばねの模式図"><g stroke="#526575" stroke-width="2" fill="none"><path d="M170 10V230H250V10M150 230H270"/><path d="M'+xb+' '+bottom+'v-4 '+coil+' L'+xb+' '+(by+r)+'"/><path d="M95 120H170" stroke-dasharray="4 4"/><path d="M95 220V20l-4 7m4-7 4 7"/></g><circle cx="'+xb+'" cy="'+by+'" r="'+r+'" fill="#a4521c"/><circle cx="'+xb+'" cy="'+ay+'" r="'+r+'" fill="#195f99"/><text x="225" y="'+(ay+4)+'">A</text><text x="225" y="'+(by+4)+'">B</text><text x="78" y="125">0</text><text x="78" y="20" class="svg-math-label">z</text><text x="270" y="210" font-size="12">変位・球は模式表示</text></svg>';
}
export function graph(p,s){
 const px=f=>45+340*f,scale=Math.max(.01,Math.abs(s.center)+s.amp),py=z=>82-90*z/scale;
 const path=key=>Array.from({length:121},(_,i)=>{const f=i/120;return (i?'L':'M')+px(f).toFixed(2)+' '+py(state(p,f,s.ratio,s.e)[key]).toFixed(2)}).join(' ');
 return '<svg viewBox="0 0 420 205" role="img" aria-label="二球の座標と時間のグラフ"><g fill="none" stroke="#526575"><path d="M45 15V180H390l-7-4m7 4-7 4M45 82H385" stroke-dasharray="4 4"/><path d="'+path('zB')+'" stroke="#a4521c" stroke-width="3"/><path d="'+path('zA')+'" stroke="#195f99" stroke-width="2" stroke-dasharray="'+(s.e===0?'4 3':'none')+'"/></g><circle cx="'+px(s.t/s.end)+'" cy="'+py(s.zA)+'" r="4" fill="#195f99"/><circle cx="'+px(s.t/s.end)+'" cy="'+py(s.zB)+'" r="3" fill="#a4521c"/><text x="22" y="18" class="svg-math-label">z</text><text x="26" y="86">0</text><text x="390" y="184" class="svg-math-label">t</text><text x="345" y="199">'+s.end.toFixed(2)+' s</text><text x="65" y="199" font-size="12">青：A　茶：B</text></svg>';
}
export function animation(a){const p=params(a.params),s=state(p,0);return '<section class="animation animation-focus" data-animation-kind="shm-114" data-animation="'+esc(JSON.stringify(p))+'"><h4>落下高さと離脱</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+motion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>リセット</button><label>時刻 <input type="range" data-time min="0" max="1" step="0.001" value="0"></label><label>落下高さ / 限界高さ <input type="range" data-height min="0.5" max="2" step="0.05" value="'+p.h/critical(p)+'"></label><label>反発係数 <select data-restitution><option value="0" selected>0（完全非弾性）</option><option value="1">1（弾性）</option></select></label></div><output data-state aria-live="off">'+esc(output(s))+'</output><figure class="animation-graph"><div data-graph>'+graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';}
