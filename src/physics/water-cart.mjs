// Discrete horizontal momentum exchange; ejected water does not act again.
export function waterCartParams(p){
  const {M0,water,u,duration}=p;
  if(![M0,water,u,duration].every(x=>Number.isFinite(x)&&x>0)||water>=M0||duration<1.5||duration>5)throw new RangeError('water cart parameters');
  return {M0,water,u,duration};
}
export function eject(M,V,d,u){
  if(![M,V,d,u].every(Number.isFinite)||!(M>d&&d>0&&u>0))throw new RangeError('ejection');
  const v=V+d*u/M;
  return {mass:M-d,v,waterVelocity:v-u,deltaK:d*(1-d/M)*u*u/2};
}
export function waterCartState(p,trial,t){
  p=waterCartParams(p);if(!['single','double'].includes(trial)||!Number.isFinite(t)||t<0||t>p.duration)throw new RangeError('state');
  const events=trial==='single'?[[.5,p.water]]:[[.5,p.water/2],[1.5,p.water/2]];
  let mass=p.M0,v=0,x=0,last=0,energyGain=0;const packets=[];
  for(const [time,d] of events){
    if(t<time)break;
    x+=v*(time-last);
    const next=eject(mass,v,d,p.u);
    packets.push({mass:d,v:next.waterVelocity,x:x+next.waterVelocity*(t-time),time});
    mass=next.mass;v=next.v;energyGain+=next.deltaK;last=time;
  }
  x+=v*(t-last);
  const momentum=mass*v+packets.reduce((sum,w)=>sum+w.mass*w.v,0),energy=(mass*v*v+packets.reduce((sum,w)=>sum+w.mass*w.v*w.v,0))/2;
  return {t,mass,v,x,water:mass-(p.M0-p.water),packets,momentum,energy,energyGain};
}
const fmt=x=>Number(x.toFixed(3));
export function waterCartGraphic(p,s){
  // Fixed display scale for all trial states. Body dimensions are schematic.
  const scale=Math.min(18,120/(p.u*p.duration)),at=x=>210+scale*x,cx=at(s.x),w=Math.max(0,s.water/p.water*38);
  const packet=s.packets.map((q,i)=>'<circle data-water-packet="'+(i+1)+'" cx="'+fmt(at(q.x))+'" cy="45" r="5" fill="#195f99"/><text x="'+fmt(at(q.x))+'" y="33" text-anchor="middle">水'+(i+1)+'</text>').join('');
  return '<svg viewBox="0 0 420 166" role="img" aria-label="台車は水平レールに接する。上段に噴出水の水平位置を示す。"><text x="210" y="15" text-anchor="middle">噴出水の水平位置（上段に分離）</text><path d="M28 45H392" stroke="#8595a0" stroke-dasharray="4 4"/>'+packet+'<path d="M22 124H398" stroke="#293941" stroke-width="2"/><path d="M210 63V124" stroke="#8595a0" stroke-dasharray="3 3"/><g data-cart transform="translate('+fmt(cx)+' 0)"><rect x="-35" y="76" width="70" height="31" rx="3" fill="#e4edf3" stroke="#293941" stroke-width="2"/><rect x="-29" y="83" width="38" height="17" fill="none" stroke="#195f99"/><rect x="-29" y="83" width="'+fmt(w)+'" height="17" fill="#93c5fd"/><path d="M-35 90H-43" stroke="#195f99" stroke-width="3"/><circle cx="-21" cy="115" r="9" fill="white" stroke="#293941" stroke-width="2"/><circle cx="21" cy="115" r="9" fill="white" stroke="#293941" stroke-width="2"/><text x="0" y="70" text-anchor="middle">台車</text></g><text x="210" y="144" text-anchor="middle">初期位置</text><path d="M316 153H380l-6-4m6 4-6 4" fill="none" stroke="#293941"/><text x="311" y="157" text-anchor="end">正</text></svg>';
}
export function waterCartOutput(s){return 't = '+s.t.toFixed(2)+' s / 台車速度 = '+s.v.toFixed(2)+' m/s / 水の残量 = '+s.water.toFixed(2)+' kg / 全運動量 = '+s.momentum.toFixed(2)+' kg·m/s / 全運動エネルギー = '+s.energy.toFixed(2)+' J'+s.packets.map((w,i)=>' / 水'+(i+1)+'：'+w.v.toFixed(2)+' m/s').join('');}
export function waterCartAnimation(a){
  const p=waterCartParams(a.params),s=waterCartState(p,'single',0),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  return '<section class="animation" data-animation-kind="water-cart" data-animation="'+esc(JSON.stringify(p))+'" aria-label="台車の噴射と運動量保存"><h4>一回噴射と二回噴射</h4><p>'+esc(a.learningGoal)+'</p><div class="animation-focus"><figure class="animation-motion" data-water-graphic>'+waterCartGraphic(p,s)+'</figure><div class="controls"><label>噴射 <select data-water-trial><option value="single">一回</option><option value="double">二回</option></select></label><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="'+p.duration+'" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(waterCartOutput(s))+'</output></div><p>'+esc(a.caption)+'</p></section>';
}
