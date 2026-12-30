import {crestSegments} from './water-wave-fronts.mjs';
const eps=1e-10;
export function interference(p,angle,delta,x,y,t){
  const th=angle*Math.PI/180,d=delta*Math.PI/180,k=2*Math.PI/p.lambda,w=2*Math.PI/p.T;
  const c=Math.cos(th),s=Math.sin(th),u=w*t-k*(x*c+y*s)+d,v=w*t-k*(x*c-y*s);
  return {eta:Math.cos(u)+Math.cos(v),amplitude:2*Math.abs(Math.cos((u-v)/2)),spacing:Math.abs(s)<eps?null:p.lambda/(2*s),shift:Math.abs(s)<eps?null:d/(2*k*s)};
}
export function nodeLines(p,angle,delta,ymin,ymax){
  const {spacing,shift}=interference(p,angle,delta,0,0,0);if(spacing===null)return [];
  const first=Math.ceil((ymin-shift)/spacing-.5-eps),last=Math.floor((ymax-shift)/spacing-.5+eps);
  return Array.from({length:Math.max(0,last-first+1)},(_,i)=>shift+(first+i+.5)*spacing);
}
const X=x=>210+580*x,Y=y=>108-580*y,lo=-.15,hi=.15;
export function crossedGraphic(p,angle,delta,t){
  const th=angle*Math.PI/180,c=Math.cos(th),s=Math.sin(th),d=delta/360;
  let svg='<svg viewBox="0 0 420 224" role="img" aria-label="交差する二つの平面波の山と合成振幅、節線"><rect x="36" y="21" width="348" height="174" fill="#f1f5f8"/>';
  for(let i=0;i<60;i++){const y=lo+(i+.5)*(hi-lo)/60,a=interference(p,angle,delta,0,y,t).amplitude;svg+='<rect x="36" y="'+Y(y+(hi-lo)/120)+'" width="348" height="'+(580*(hi-lo)/60+.1)+'" fill="#80b7be" opacity="'+(a/2*.45).toFixed(3)+'"/>';}
  for(const [ny,offset,color] of [[s,d,'#195f99'],[-s,0,'#a05a1b']]){
    for(const v of crestSegments(c,ny,p.lambda,1/p.T,t+offset*p.T,-.3,.3,lo,hi).filter(v=>v.points.length===2)){
      const [a,b]=v.points;svg+='<path d="M'+X(a[0])+' '+Y(a[1])+'L'+X(b[0])+' '+Y(b[1])+'" stroke="'+color+'" stroke-width="1.4" fill="none"/>';
    }
  }
  for(const y of nodeLines(p,angle,delta,lo,hi))svg+='<path d="M36 '+Y(y)+'H384" stroke="#344652" stroke-width="2" stroke-dasharray="6 4"/>';
  return svg+'<path d="M36 108H384M210 21V195" stroke="#657785" opacity=".5"/><g font-size="12" fill="#344652"><text x="389" y="110">x</text><text x="215" y="16">y</text><text x="39" y="212" fill="#195f99">波1の山</text><text x="130" y="212" fill="#a05a1b">波2の山</text><text x="245" y="212">破線：節線</text></g></svg>';
}
export function crossedOutput(p,angle,delta,t){const a=interference(p,angle,delta,0,0,t);return 't = '+t.toFixed(2)+' s / '+(a.spacing===null?'同方向：間隔なし':'節線間隔 '+a.spacing.toFixed(4)+' m / 位相変更による移動 '+a.shift.toFixed(4)+' m')+' / 原点の振幅 '+a.amplitude.toFixed(3)+' a';}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function crossedAnimation(a){const p=a.params;return '<section class="animation" data-animation-kind="crossed-plane-waves" data-animation="'+esc(JSON.stringify(p))+'" aria-label="交差する平面波"><h4>二つの波面と節線</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-crossed-graphic>'+crossedGraphic(p,30,0,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label>角度 <select data-crossed-angle><option value="0">0°</option><option value="30" selected>30°</option><option value="45">45°</option><option value="90">90°</option></select></label><label>原点位相差 <select data-crossed-phase><option value="0">0°</option><option value="90">90°</option></select></label><label class="slider-label">時刻 (s) <input data-time type="range" min="0" max="1" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(crossedOutput(p,30,0,0))+'</output></section>';}
