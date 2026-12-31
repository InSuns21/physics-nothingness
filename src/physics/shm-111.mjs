// Coulomb friction hybrid system: 0 = stick, -1 = slower than belt, +1 = faster.
export function params(p){
  for(const k of ['m','g','k1','k2','V','total','duration'])if(!Number.isFinite(p[k])||p[k]<=0)throw new RangeError(k);
  if(!Number.isFinite(p.k0)||p.k0<0||!(p.muS>p.muD&&p.muD>0))throw new RangeError('friction/coupling');
  return p;
}
export function forces(p,y,k0=p.k0,k2=p.k2){
  const d=y[2]-y[0];
  return [-p.k1*y[0]+k0*d,-k2*y[2]-k0*d];
}
export function symmetric(p){
  const a=(p.muS-p.muD)*p.m*p.g/p.k1,omega=Math.sqrt(p.k1/p.m),c=p.muD*p.m*p.g/p.k1;
  const tau=(Math.PI+2*Math.atan(p.V/(a*omega)))/omega;
  return {a,c,omega,tau,plus:c+a,minus:c-a,T:2*a/p.V+tau,Q:2*p.muD*p.m*p.g*(p.V*tau+2*a)};
}
export function slowLimit(p,k0=p.k0){
  const b=p.muS*p.m*p.g/p.k1,D=2*(p.muS-p.muD)*p.m*p.g/(p.k1+k0);
  return {b,D,forceB:p.k2*b+k0*D,threshold:p.muS*p.m*p.g};
}
export function trajectory(p,{k0=p.k0,symmetricMode=false,step=.01}={}){
  params(p);
  if(!Number.isFinite(k0)||k0<0||!Number.isFinite(step)||step<=0||step>.02)throw new RangeError('integration settings');
  const k2=symmetricMode?p.k1:p.k2,Fs=p.muS*p.m*p.g,Fd=p.muD*p.m*p.g;
  let y=[0,p.V,0,p.V],mode=[0,0],time=0;
  const events=[],samples=[];
  const force=q=>forces(p,q,k0,k2);
  const deriv=(q,md)=>{
    const f=force(q);
    return [md[0]===0?p.V:q[1],md[0]===0?0:(f[0]-md[0]*Fd)/p.m,md[1]===0?p.V:q[3],md[1]===0?0:(f[1]-md[1]*Fd)/p.m];
  };
  const add=(q,d,h)=>q.map((x,i)=>x+h*d[i]);
  function advance(q,md,h){
    const a=deriv(q,md),b=deriv(add(q,a,h/2),md),c=deriv(add(q,b,h/2),md),d=deriv(add(q,c,h),md);
    const z=q.map((x,i)=>x+h*(a[i]+2*b[i]+2*c[i]+d[i])/6);
    for(let i=0;i<2;i++)if(md[i]===0)z[2*i+1]=p.V;
    return z;
  }
  function indicator(q,i,md){
    return md[i]===0?Fs-Math.abs(force(q)[i]):md[i]*(q[2*i+1]-p.V);
  }
  function save(){
    const f=force(y);
    samples.push({t:time,xA:y[0],vA:y[1],xB:y[2],vB:y[3],fA:f[0],fB:f[1],modeA:mode[0],modeB:mode[1]});
  }
  save();
  const count=Math.ceil(p.total/step);
  for(let n=1;n<=count;n++){
    const target=Math.min(n*step,p.total);
    let transitions=0;
    while(target-time>1e-10){
      if(++transitions>12)throw new Error('too many friction transitions in step');
      const h=target-time,end=advance(y,mode,h),roots=[];
      for(let i=0;i<2;i++){
        // Crossing into forbidden region. At a sliding onset the relative velocity
        // is zero but acceleration points into the permitted half-plane.
        if(indicator(end,i,mode)<-1e-10){
          let lo=0,hi=h;
          for(let j=0;j<32;j++){
            const mid=(lo+hi)/2;
            if(indicator(advance(y,mode,mid),i,mode)>=0)lo=mid;else hi=mid;
          }
          roots.push({i,h:hi});
        }
      }
      if(!roots.length){y=end;time=target;break;}
      const h0=Math.min(...roots.map(e=>e.h));
      y=advance(y,mode,h0);time+=h0;
      const f=force(y);
      for(const {i,h:root} of roots){
        if(root-h0>1e-7)continue;
        const previous=mode[i];
        y[2*i+1]=p.V;
        if(previous===0)mode[i]=Math.sign(f[i]);
        else mode[i]=Math.abs(f[i])<=Fs+1e-8?0:Math.sign(f[i]);
        if(mode[i]===previous)throw new Error('unresolved friction transition');
        events.push({t:time,box:i===0?'A':'B',from:previous,to:mode[i],xA:y[0],xB:y[2],force:f[i]});
      }
    }
    save();
  }
  return {samples,events,step,k0,k2,symmetricMode};
}
export function state(tr,f){
  if(!Number.isFinite(f)||f<0||f>1)throw new RangeError('time fraction');
  const s=tr.samples;
  return s[Math.min(s.length-1,Math.round(f*(s.length-1)))];
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const lab=(x,y,s)=>'<text x="'+x+'" y="'+y+'" font-size="12">'+s+'</text>';
const math=(x,y,s)=>'<text x="'+x+'" y="'+y+'" style="font-family:Times New Roman,Liberation Serif,Times,serif;font-style:italic;font-size:16px">'+s+'</text>';
const sub=(s,i)=>s+'<tspan baseline-shift="sub" font-size="75%" font-style="normal">'+i+'</tspan>';
const spring=(a,b,y)=>{
  const points=[[a,y],[a+4,y]];
  for(let i=1;i<14;i++)points.push([a+4+(b-a-8)*i/14,y+(i%2?-4:4)]);
  points.push([b-4,y],[b,y]);return '<polyline points="'+points.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="#526575" stroke-width="1.6"/>';
};
export function output(s,tr){
  const mode=n=>n===0?'固着':'滑走';
  const first=tr.events.find(e=>e.box==='A'&&e.from===0);
  const returnA=first&&tr.events.find(e=>e.box==='A'&&e.t>first.t+1e-8&&e.to===0);
  const eventB=first&&tr.events.find(e=>e.box==='B'&&e.from===0&&e.t>=first.t-1e-8&&(!returnA||e.t<returnA.t));
  const verdict=returnA||eventB?(eventB?'初回A滑走中にBも滑走':'初回A滑走中にBは固着'):'初回滑走の判定前';
  const show=first&&s.t>=Math.min(returnA?.t??Infinity,eventB?.t??Infinity);
  return '時刻 '+s.t.toFixed(2)+' s ／ A '+mode(s.modeA)+' '+s.xA.toFixed(3)+' m ／ B '+mode(s.modeB)+' '+s.xB.toFixed(3)+' m'+(show?' ／ '+verdict:'');
}
export function motion(p,s){
  const scale=120,ax=118+scale*s.xA,bx=295+scale*s.xB;
  let ticks='';for(let i=0;i<23;i++){const x=25+((i*18+s.t*p.V*scale)%390);ticks+='<path d="M'+x+' 98v5" stroke="#8998a6"/>';}
  const block=(x,color,mode,name)=>'<rect x="'+(x-18)+'" y="61" width="36" height="30.5" rx="2" fill="'+color+'" stroke="#526575"/>'+lab(x-4,79,name)+lab(x-16,53,mode===0?'固着':'滑走');
  return '<svg viewBox="0 0 440 146" role="img" aria-label="移動するベルト上の二箱と固定ばね・結合ばね。各箱の固着と滑走を表示"><rect x="27" y="8" width="366" height="12" fill="#aab4be"/><path d="M48 20V76H58V20M232 20V76H242V20" fill="#aab4be"/><rect x="23" y="94" width="394" height="32" rx="16" stroke="#526575" stroke-width="5" fill="none"/>'+ticks+'<circle cx="41" cy="110" r="10" fill="#c6d0d9" stroke="#526575"/><circle cx="399" cy="110" r="10" fill="#c6d0d9" stroke="#526575"/>'+spring(58,ax-18,72)+spring(242,bx-18,72)+spring(ax+18,bx-18,86)+block(ax,'#dbe7f0',s.modeA,'A')+block(bx,'#f3dfcb',s.modeB,'B')+math(70,62,sub('k',1))+math(248,62,sub('k',2))+math(198,58,sub('k',0))+'<path d="M72 113h48l-7 -4m7 4 -7 4" stroke="#526575" fill="none"/>'+math(92,140,'V')+lab(156,140,'変位を拡大表示')+'</svg>';
}
export function focusRange(tr){
  const first=tr.events.find(e=>e.box==='A'&&e.from===0),total=tr.samples.at(-1).t;
  if(!first)return [0,total];
  return [Math.max(0,first.t-.5),Math.min(total,first.t+2)];
}
export function graph(tr,s,range=[0,tr.samples.at(-1).t]){
  const [start,end]=range,a=tr.samples.filter(q=>q.t>=start-1e-8&&q.t<=end+1e-8),max=Math.max(.1,...a.map(q=>Math.max(q.xA,q.xB))),min=Math.min(0,...a.map(q=>Math.min(q.xA,q.xB)));
  const px=t=>48+355*(t-start)/(end-start),py=x=>161-130*(x-min)/(max-min);
  const path=key=>a.filter((_,i)=>i%Math.max(1,Math.floor(a.length/500))===0||i===a.length-1).map((q,i)=>(i?'L':'M')+px(q.t).toFixed(2)+' '+py(q[key]).toFixed(2)).join(' ');
  const guides=[0,.25,.5,.75,1].map(f=>{const t=start+f*(end-start);return '<path d="M'+px(t)+' 161v5" stroke="#526575"/>'+lab(px(t)-10,181,end-start<10?t.toFixed(1):String(Math.round(t)));}).join('');
  return '<svg viewBox="0 0 440 202" role="img" aria-label="二箱の変位と時間の数値計算グラフ"><path d="M48 20V161H409l-6 -4m6 4 -6 4M48 20l-4 7m4 -7 4 7" stroke="#526575" fill="none"/>'+guides+'<path d="'+path('xA')+'" stroke="#195f99" stroke-width="2" fill="none"/><path d="'+path('xB')+'" stroke="#a4521c" stroke-width="2" stroke-dasharray="4 2" fill="none"/><path d="M'+px(s.t)+' 20V161" stroke="#526575" stroke-dasharray="3 3"/><circle cx="'+px(s.t)+'" cy="'+py(s.xA)+'" r="3" fill="#195f99"/><circle cx="'+px(s.t)+'" cy="'+py(s.xB)+'" r="3" fill="#a4521c"/>'+math(5,17,'x <tspan font-style="normal">(m)</tspan>')+lab(8,32,max.toFixed(2))+lab(8,163,min.toFixed(2))+math(398,196,'t <tspan font-style="normal">(s)</tspan>')+lab(80,196,'青実線：A　茶破線：B')+'</svg>';
}
export function animation(a){
  const p=params(a.params),tr=trajectory(p),s=state(tr,0);
  return '<section class="animation animation-focus" data-animation-kind="shm-111" data-animation="'+esc(JSON.stringify(p))+'"><h4>固着・滑走を繰り返す二箱</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+motion(p,s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>リセット</button><label class="slider-label">時刻 <input type="range" data-time min="0" max="1" step="0.001" value="0"></label><label>結合ばね（N/m） <select data-coupling><option value="0">0</option><option value="20" selected>20</option><option value="100">100</option></select></label><label>固定ばね <select data-symmetry><option value="different">異なる</option><option value="equal">等しい</option></select></label><label>表示時間 <select data-window><option value="full">全体</option><option value="first">初回滑走の拡大</option></select></label></div><output data-state aria-live="off">'+esc(output(s,tr))+'</output><figure class="animation-graph"><div data-graph>'+graph(tr,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
