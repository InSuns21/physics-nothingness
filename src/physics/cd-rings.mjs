// Distances in mm; wavelength and pitch in micrometres.
export function ringRadius(d,z,m,lambda){
 const s=m*lambda/d;
 if(!(d>0&&z>0&&m>=1&&lambda>0&&s<1))return Infinity;
 return z*s/Math.sqrt(1-s*s);
}
export function ringBands(p,z){
 if(!(p.d>0&&z>0&&p.a>=0&&p.R>p.a))throw new RangeError('invalid CD geometry');
 const low=p.d*p.a/Math.hypot(p.a,z),high=p.d*p.R/Math.hypot(p.R,z),bands=[];
 for(let m=1;m<=Math.floor(high/.4+1e-12);m++){
  const lo=Math.max(.4,low/m),hi=Math.min(.64,high/m);
  if(hi>=lo)bands.push({m,lo,hi,r0:Math.max(p.a,ringRadius(p.d,z,m,lo)),r1:Math.min(p.R,ringRadius(p.d,z,m,hi))});
 }
 return bands;
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const stops=[[.4,[110,60,190]],[.45,[50,100,230]],[.49,[25,175,175]],[.53,[40,178,60]],[.58,[230,196,35]],[.61,[239,118,32]],[.64,[215,38,45]]];
function color(w){
 let i=1;while(i<stops.length-1&&w>stops[i][0])i++;
 const [a,c]=stops[i-1],[b,d]=stops[i],t=Math.max(0,Math.min(1,(w-a)/(b-a)));
 return 'rgb('+c.map((v,k)=>Math.round(v+(d[k]-v)*t)).join(',')+')';
}
export function ringOutput(p,z){
 return '観察距離 '+z.toFixed(0)+' mm / '+(ringBands(p,z).map(b=>b.m+'次 '+b.r0.toFixed(1)+'–'+b.r1.toFixed(1)+' mm').join(' / ')||'色環なし');
}
export function ringGraphic(p,z){
 const scale=106/p.R,cx=135,cy=135,bands=ringBands(p,z);
 let rings='';
 for(const b of bands){
  const n=Math.max(1,Math.ceil((b.r1-b.r0)*scale));
  for(let j=0;j<n;j++){
   const lo=b.r0+(b.r1-b.r0)*j/n,hi=b.r0+(b.r1-b.r0)*(j+1)/n,r=(lo+hi)/2;
   const w=p.d*r/(b.m*Math.hypot(r,z));
   rings+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(r*scale)+'" fill="none" stroke="'+color(w)+'" stroke-width="'+Math.max(.01,(hi-lo)*scale+.12)+'"/>';
  }
 }
 const rows=bands.map((b,i)=>'<text x="267" y="'+(88+44*i)+'" font-size="13" data-ring-order="'+b.m+'">'+b.m+'次</text><text x="267" y="'+(105+44*i)+'" font-size="12">'+b.r0.toFixed(1)+'–'+b.r1.toFixed(1)+' mm</text>').join('');
 return '<svg viewBox="0 0 415 270" role="img" aria-label="CDの正面図。観察距離に応じて色環が移動する"><defs><clipPath id="cd-record-016"><path d="M135 29a106 106 0 1 0 0 212a106 106 0 1 0 0-212M135 '+(135-p.a*scale)+'a'+(p.a*scale)+' '+(p.a*scale)+' 0 1 1 0 '+(2*p.a*scale)+'a'+(p.a*scale)+' '+(p.a*scale)+' 0 1 1 0 -'+(2*p.a*scale)+'" clip-rule="evenodd"/></clipPath></defs><circle cx="135" cy="135" r="106" fill="#e2e8f0" stroke="#536575"/><g clip-path="url(#cd-record-016)">'+rings+'</g><circle cx="135" cy="135" r="'+(p.a*scale)+'" fill="#f1f5f9" stroke="#536575"/><circle cx="135" cy="135" r="'+(p.R/8*scale)+'" fill="white" stroke="#536575"/><path d="M135 132v6m-3-3h6" stroke="#536575"/><text x="142" y="131" font-size="12">O</text><text x="267" y="50" font-size="14">観察できる半径</text>'+rows+'<text x="135" y="260" text-anchor="middle" font-size="12">記録面の正面図</text></svg>';
}
export function ringAnimation(a){
 const p=a.params;return '<section class="animation" data-animation-kind="cd-rings" data-animation="'+esc(JSON.stringify(p))+'" aria-label="CDの色環"><h4>観察距離と色環</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-ring-graphic>'+ringGraphic(p,p.initialZ)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">観察距離 z (mm) <input data-time type="range" min="'+p.minZ+'" max="'+p.maxZ+'" step="1" value="'+p.initialZ+'"></label></div><output data-state aria-live="off">'+esc(ringOutput(p,p.initialZ))+'</output></section>';
}
