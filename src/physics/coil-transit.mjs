export function transitTime(p,x){return 2*x/(p.v0+Math.sqrt(p.v0*p.v0+2*p.a*x));}
export function transitState(p,t){
 if(!Number.isFinite(t)||t<0||t>p.duration)throw new RangeError('time');
 const x=p.v0*t+p.a*t*t/2,v=p.v0+p.a*t;
 const channels=p.starts.map((start,i)=>{
  const r=x-start,k=p.k[i],eps=1e-12;
  if(r< -eps||r>=2*p.h-eps)return {flux:0,emf:0};
  if(r<p.h-eps)return {flux:k*Math.max(0,r),emf:-k*v};
  return {flux:k*(2*p.h-r),emf:k*v};
 });return {x,v,channels};
}
const colors=['#195f99','#a4521c','#52734d'],names=['A','B','C'];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function transitStage(p,t){
 const s=transitState(p,t),X=x=>32+x*360/(p.v0*p.duration+p.a*p.duration*p.duration/2),x=X(s.x);
 return '<svg viewBox="0 0 440 102" role="img" aria-label="磁石付き台車と三つの検出区間"><rect x="10" y="34" width="420" height="44" rx="3" fill="#edf1f4" stroke="#75838e"/>'+p.starts.map((a,i)=>'<rect x="'+X(a)+'" y="34" width="'+(X(a+2*p.h)-X(a))+'" height="44" fill="'+colors[i]+'" opacity=".19"/><text x="'+X(a+p.h)+'" y="26" text-anchor="middle" fill="'+colors[i]+'">'+names[i]+'</text>').join('')+'<rect x="'+(x-17)+'" y="43" width="34" height="26" fill="#fff" stroke="#344652" rx="3"/><rect x="'+(x-9)+'" y="47" width="18" height="18" fill="#a4521c"/><path d="M'+x+' 71V87" stroke="#344652"/><text x="'+x+'" y="99" text-anchor="middle" font-size="11">磁石</text></svg>';
}
export function transitGraph(p,t){
 const X=t=>45+375*t/p.duration,fluxMax=Math.max(...p.k.map(k=>Math.abs(k)))*p.h,emfMax=Math.max(...p.k.map(k=>Math.abs(k)))*(p.v0+p.a*p.duration);
 const Yf=f=>92-53*f/fluxMax,Ye=e=>188-48*e/emfMax;
 let paths='';
 for(let i=0;i<p.starts.length;i++){
  const start=p.starts[i],k=p.k[i],h=p.h,tt=[start,start+h,start+2*h].map(x=>transitTime(p,x));
  const fp=[ [0,0],[tt[0],0] ];
  for(let j=0;j<2;j++)for(let n=1;n<=16;n++){const time=tt[j]+(tt[j+1]-tt[j])*n/16,r=p.v0*time+p.a*time*time/2-start;fp.push([time,k*(j===0?r:2*h-r)]);}
  fp.push([p.duration,0]);
  const v=t=>p.v0+p.a*t,ep=[[0,0],[tt[0],0],[tt[0],-k*v(tt[0])],[tt[1],-k*v(tt[1])],[tt[1],k*v(tt[1])],[tt[2],k*v(tt[2])],[tt[2],0],[p.duration,0]];
  for(const [pts,Y] of [[fp,Yf],[ep,Ye]])paths+='<path d="'+pts.map(([u,w],j)=>(j?'L':'M')+X(u)+' '+Y(w)).join(' ')+'" stroke="'+colors[i]+'" stroke-width="2" fill="none"/>';
  paths+='<text x="'+X(tt[1])+'" y="31" fill="'+colors[i]+'" text-anchor="middle" font-size="13">'+names[i]+'</text>';
 }
 const ticks=[0,.1,.2,.3,.4].filter(x=>x<=p.duration).map(x=>'<text x="'+X(x)+'" y="261" text-anchor="middle" font-size="11">'+x.toFixed(1)+'</text>').join('');
 return '<svg viewBox="0 0 440 278" role="img" aria-label="三つのコイルの磁束鎖交数と誘導起電力の時間グラフ"><g stroke="#75838e" fill="none"><path d="M45 37V92H420M45 136V236M45 188H420"/></g><g font-size="12"><text x="5" y="16">Λ (mWb)</text><text x="15" y="43">'+(fluxMax*1000).toFixed(1)+'</text><text x="28" y="96">0</text><text x="5" y="126">電圧 (mV)</text><text x="5" y="144">+'+(emfMax*1000).toFixed(0)+'</text><text x="28" y="192">0</text><text x="5" y="240">−'+(emfMax*1000).toFixed(0)+'</text><text x="399" y="275">t (s)</text></g>'+paths+'<path d="M'+X(t)+' 33V237" stroke="#344652" stroke-dasharray="4 3"/>'+ticks+'</svg>';
}
export function transitOutput(p,t){const s=transitState(p,t);return 't = '+t.toFixed(3)+' s、x = '+s.x.toFixed(3)+' m、v = '+s.v.toFixed(2)+' m/s / '+s.channels.map((c,i)=>names[i]+': '+(c.flux*1000).toFixed(2)+' mWb, '+(c.emf*1000).toFixed(1)+' mV').join(' / ');}
export function coilTransitAnimation(a){const p=a.params;return '<section class="animation" data-animation-kind="coil-transit" data-animation="'+esc(JSON.stringify(p))+'" aria-label="コイル通過記録"><h4>磁石の通過と記録波形</h4><p>'+esc(a.learningGoal)+'</p><div data-coil-stage>'+transitStage(p,0)+'</div><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="'+p.duration+'" step="0.001" value="0"></label></div><output data-state aria-live="off">'+esc(transitOutput(p,0))+'</output><figure><div data-coil-graph>'+transitGraph(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';}
