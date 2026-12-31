// THM-023: quasi-static progress, not physical time.
export function thm023Params(p){
 if(!['P0','A','g','m','V0','k','b','duration'].every(n=>Number.isFinite(p[n])&&p[n]>0))throw new RangeError('THM-023 parameters');
 const pc=p.P0-p.m*p.g/p.A,c=p.k*p.V0/(p.A*p.A),r=p.P0/pc;
 if(!(pc>0&&p.b>r))throw new RangeError('THM-023 target');
 // c*s²+(pc-c)*s-P0=0; use the positive root.
 const s=(-(pc-c)+Math.hypot(pc-c,2*Math.sqrt(c*p.P0)))/(2*c);
 if(!(s>1&&s<r))throw new RangeError('THM-023 spring equilibrium');
 return {...p,pc,c,r,s};
}
export function thm023State(p,t){
 if(!Number.isFinite(t)||t<0||t>1)throw new RangeError('THM-023 progress');
 const path=(start,spring)=>{
  const u=start+(p.b-start)*t,V=u*p.V0,x=(V-p.V0)/p.A,pressure=p.pc+(spring?p.c*(u-1):0),initial=p.P0/start;
  const W=(initial+pressure)/2*(V-start*p.V0),dU=1.5*(pressure*V-p.P0*p.V0);
  return {u,V,x,pressure,ratio:pressure*u/p.P0,W,Q:W+dU};
 };
 return {plain:path(p.r,false),spring:path(p.s,true)};
}
const n=(v,d=1)=>v.toFixed(d);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function thm023Output(s){return ['plain','spring'].map((k,i)=>{const a=s[k];return (i?'ばねあり':'ばねなし')+'：'+n(a.V*1000,2)+' L ／ '+n(a.pressure/1000)+' kPa ／ 温度比 '+n(a.ratio,2)+' ／ 熱 '+n(a.Q)+' J';}).join('　｜　');}
export function thm023Graphic(p,s){
 const scale=75/(p.b-1),row=(a,y,spring)=>{
  const x=125+(a.u-1)*scale,drop=83+(a.u-1)*scale*.35;
  let springPath='M66 54';if(spring){for(let j=1;j<=12;j++)springPath+='L'+(66+(x-66)*j/13)+' '+(j%2?46:62);springPath+='L'+x+' 54';}
  return '<g transform="translate(0 '+y+')"><rect x="10" y="31" width="56" height="46" rx="5" fill="#fee7cb" stroke="#344658"/><rect x="66" y="32" width="'+(x-66)+'" height="44" fill="#dbeafe"/><path d="M66 29H266M66 79H266M66 29V79" stroke="#344658" stroke-width="2" fill="none"/><rect data-piston="'+(spring?'spring':'plain')+'" x="'+x+'" y="30" width="8" height="48" fill="#aab8c2" stroke="#344658"/>'+(spring?'<path d="'+springPath+'" fill="none" stroke="#a64b21" stroke-width="2"/>':'')+'<path d="M'+(x+8)+' 54H292A10 10 0 0 1 302 64V'+drop+'" fill="none" stroke="#344658" stroke-width="1.6"/><circle cx="292" cy="64" r="10" fill="none" stroke="#344658"/><rect data-load="'+(spring?'spring':'plain')+'" x="286" y="'+drop+'" width="32" height="22" fill="#dce4ea" stroke="#344658"/><g fill="#263746" font-size="12" paint-order="stroke fill" stroke="white" stroke-width="2"><text x="12" y="18">'+(spring?'ばねあり':'ばねなし')+'</text><text x="38" y="58" text-anchor="middle">熱源</text><text x="215" y="20">ピストン</text></g></g>';
 };
 return '<svg viewBox="0 0 340 286" role="img" aria-label="ばねなし・ばねありの水平ピストンの比較。荷重はピストンの膨張につれて降下する。">'+row(s.plain,0,false)+row(s.spring,142,true)+'</svg>';
}
export function thm023Graph(p,s){
 const maxP=p.pc+p.c*(p.b-1),X=u=>48+290*u/p.b,Y=q=>190-155*q/maxP;
 const line=(u,v,q,r,color)=>'<path d="M'+X(u)+' '+Y(q)+'L'+X(v)+' '+Y(r)+'" fill="none" stroke="'+color+'" stroke-width="2.5"/>';
 const point=(a,color)=>'<circle cx="'+X(a.u)+'" cy="'+Y(a.pressure)+'" r="4" fill="'+color+'"/>';
 return '<svg viewBox="0 0 380 230" role="img" aria-label="圧力体積グラフ。水平経路と右上がりのばね経路。"><path d="M48 24V190H350" fill="none" stroke="#344658"/>'+line(p.r,p.b,p.pc,p.pc,'#195f99')+line(p.s,p.b,p.P0/p.s,maxP,'#a64b21')+point(s.plain,'#195f99')+point(s.spring,'#a64b21')+'<g font-size="12" fill="#263746" paint-order="stroke fill" stroke="white" stroke-width="2"><text x="7" y="15"><tspan class="svg-math-label">p</tspan> (kPa)</text><text x="42" y="'+(Y(p.pc)+4)+'" text-anchor="end">'+n(p.pc/1000,0)+'</text><text x="42" y="'+(Y(maxP)+4)+'" text-anchor="end">'+n(maxP/1000,0)+'</text><text x="'+X(p.b)+'" y="206" text-anchor="middle">'+n(p.b*p.V0*1000,2)+'</text><text x="344" y="223"><tspan class="svg-math-label">V</tspan> (L)</text><text x="125" y="15" fill="#195f99">ばねなし</text><text x="235" y="15" fill="#a64b21">ばねあり</text></g></svg>';
}
export function thm023Animation(a){
 const p=thm023Params(a.params),s=thm023State(p,0);
 return '<section class="animation animation-focus" data-animation-kind="thm-023" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="ばね増設前後の加熱比較"><h4>同じ体積まで加熱する</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-graphic>'+thm023Graphic(p,s)+'</div></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">進行割合 <input data-time type="range" min="0" max="1" step="0.01" value="0"></label></div><output data-state aria-live="off">'+esc(thm023Output(s))+'</output><figure><div data-graph>'+thm023Graph(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure></section>';
}
