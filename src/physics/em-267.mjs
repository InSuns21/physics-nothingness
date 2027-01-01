// EM-267: linearized motion about the equilibrium, with SI units.
export function swingParams(p){
 const keys=['M','l','g','K','R','E0','U','duration'];
 if(!keys.every(k=>Number.isFinite(p[k])&&p[k]>0))throw new RangeError('swing parameters');
 const omega0=Math.sqrt(p.g/p.l);
 if(p.K*p.K/(2*p.M*p.R)>=omega0||p.U/(p.K*omega0*p.l)>0.15)throw new RangeError('weakly damped small swing required');
 return {...p,omega0};
}
export function swingState(p,mode,multiple,t){
 if(!['off','dc','ac'].includes(mode)||![1,2].includes(multiple)||!Number.isFinite(t)||t<0||t>p.duration)throw new RangeError('swing state');
 const R=p.R*multiple,phi=mode==='dc'?Math.atan(p.K*p.E0/(p.M*p.g*R)):0;
 const w0=Math.sqrt(p.g/(p.l*Math.cos(phi))),gamma=p.K*p.K*Math.cos(phi)**2/(2*p.M*R),wd=Math.sqrt(w0*w0-gamma*gamma);
 const exp=Math.exp(-gamma*t),s=Math.sin(wd*t),c=Math.cos(wd*t);
 let theta,thetaDot,E;
 if(mode==='ac'){
  const a=p.U/(p.K*p.omega0*p.l),w=p.omega0;
  theta=a*Math.sin(w*t)-a*w/wd*exp*s;
  thetaDot=a*w*Math.cos(w*t)-a*w/wd*exp*(wd*c-gamma*s);
  E=p.U*Math.cos(w*t);
 }else{
  const initial=.1;
  theta=phi+initial*exp*(c+gamma/wd*s);
  thetaDot=-initial*w0*w0/wd*exp*s;
  E=mode==='dc'?p.E0:0;
 }
 const u=p.l*Math.cos(phi)*thetaDot,I=(E-p.K*u)/R;
 return {t,theta,thetaDot,phi,I,E,u,R,gamma,wd,w0};
}
export function swingGraphic(s){
 const px=180,py=28,len=100,x=px+len*Math.sin(s.theta),y=py+len*Math.cos(s.theta);
 const ex=px+len*Math.sin(s.phi),ey=py+len*Math.cos(s.phi);
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 162" role="img" aria-label="電磁ブランコの側面。実線は導線と導体棒、破線は平衡位置、矢印は鉛直磁場。"><g fill="none" stroke="#647887" stroke-width="1.5"><path d="M126 28H234M180 28V142" stroke-dasharray="3 4"/><path d="M180 28L'+ex+' '+ey+'" stroke-dasharray="6 3" stroke="#ad7c45"/><path d="M180 28L'+x+' '+y+'" stroke="#34495e" stroke-width="3"/></g><circle cx="180" cy="28" r="5" fill="#34495e"/><circle cx="'+x+'" cy="'+y+'" r="8" fill="#8194a3" stroke="#34495e"/><g fill="none" stroke="#226d9b" stroke-width="2"><path d="M41 118V70L36 78M41 70L46 78M319 118V70L314 78M319 70L324 78"/></g><g fill="#263746" font-size="13"><text x="180" y="17" text-anchor="middle">側面</text><text x="41" y="59" text-anchor="middle" class="svg-math-label">B</text><text x="319" y="59" text-anchor="middle" class="svg-math-label">B</text><text x="180" y="155" text-anchor="middle">破線：鉛直・平衡位置</text></g></svg>';
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function swingGraph(p,mode,multiple,t){
 const samples=Array.from({length:241},(_,j)=>swingState(p,mode,multiple,p.duration*j/240));
 const now=swingState(p,mode,multiple,t), X=v=>60+280*v/p.duration;
 const pane=(key,top,bottom,base,name,unit,color)=>{
  const range=Math.max(.01,...samples.map(s=>Math.abs(s[key]-base)),Math.abs(now[key]-base))*1.12;
  const Y=v=>(top+bottom)/2-(bottom-top)/2*(v-base)/range;
  const d=samples.map((s,j)=>(j?'L':'M')+X(s.t).toFixed(2)+' '+Y(s[key]).toFixed(2)).join(' ');
  const fmt=v=>v.toFixed(2);
  return '<g fill="none" stroke="#647887"><path d="M60 '+top+'V'+bottom+'H340"/><path d="M60 '+Y(base)+'H340" stroke-dasharray="4 4"/><path d="'+d+'" stroke="'+color+'" stroke-width="1.8"/><path d="M'+X(t)+' '+top+'V'+bottom+'" stroke="#8a969f" stroke-dasharray="3 3"/><circle cx="'+X(t)+'" cy="'+Y(now[key])+'" r="3.5" fill="'+color+'" stroke="white"/></g><g fill="#263746" font-size="11"><text x="60" y="'+(top-8)+'">'+name+' ('+unit+')</text><text x="53" y="'+(top+4)+'" text-anchor="end">'+fmt(base+range)+'</text><text x="53" y="'+(Y(base)+4)+'" text-anchor="end">'+fmt(base)+'</text><text x="53" y="'+(bottom+4)+'" text-anchor="end">'+fmt(base-range)+'</text></g>';
 };
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 254" role="img" aria-label="上段は振れ角、下段は電流の時間波形。縦破線は現在時刻。">'+pane('theta',24,110,now.phi,'振れ角','rad','#226d9b')+pane('I',146,232,mode==='dc'?p.E0/now.R:0,'電流','A','#b24c3e')+'<g font-size="11" fill="#263746"><text x="60" y="245">0</text><text x="340" y="245" text-anchor="end">'+p.duration+' s</text><text x="200" y="249" text-anchor="middle">時間</text></g></svg>';
}
export function swingOutput(s){
 return '時刻 '+s.t.toFixed(2)+' s / 振れ角 '+s.theta.toFixed(3)+' rad / 平衡角 '+s.phi.toFixed(3)+' rad / 電流 '+s.I.toFixed(3)+' A / 電源電圧 '+s.E.toFixed(3)+' V';
}
export function swingAnimation(a){
 const p=swingParams(a.params),s=swingState(p,'off',1,0);
 return '<section class="animation" data-animation-kind="em-267-swing" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="電磁ブランコの振動"><h4>電源と振動</h4><p>'+esc(a.learningGoal)+'</p><div data-swing>'+swingGraphic(s)+'</div><div class="controls"><label>電源 <select data-mode><option value="off">電源なし</option><option value="dc">直流</option><option value="ac">交流（自然周期）</option></select></label><label>抵抗 <select data-resistance><option value="1">R</option><option value="2">2R</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">時間 (s) <input data-time type="range" min="0" max="'+p.duration+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(swingOutput(s))+'</output><figure><div data-graph>'+swingGraph(p,'off',1,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
