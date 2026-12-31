// C in microfarads, q in microcoulombs, energy in microjoules.
export function params(p){
 if(!['C0','V','xRatio','yRatio','playSeconds'].every(k=>Number.isFinite(p[k])&&p[k]>0)||p.xRatio>=1||!Array.isArray(p.q)||p.q.length!==3||!p.q.every(Number.isFinite))throw new RangeError('capacitor parameters');
 return {...p,q:[...p.q]};
}
export function state(p,stage){
 if(!Number.isInteger(stage)||stage<0||stage>7)throw new RangeError('stage');
 const {C0,V,xRatio:x,yRatio:y,q}=p,Q=C0*V,C1=C0/(1-x),C3=C0/(1+y),m=q.reduce((a,b)=>a+b,0)/3,U=(charges,C)=>charges.reduce((a,b)=>a+b*b,0)/(2*C);
 const W1=-Q*Q*x/(2*C0),H1=C1*(V*x)**2/2,H2=C1*V*V/2,W3=U(q,C3)-U(q,C0),H4=3*m*m/(2*C3),H3=U(q,C3)-H4;
 const names=['単体：充電後','単体：圧縮後','単体：再充電後','単体：放電後','三組：移動前','三組：引き上げ後','三組：再分配後','三組：完全放電後'];
 const triple=stage>=4,gap=stage===0||stage===4?1:triple?1+y:1-x,C=triple?(stage===4?C0:C3):(stage===0?C0:C1);
 const charges=triple?(stage===7?[0,0,0]:stage===6?[m,m,m]:[...q]):[stage===3?0:stage===2?C1*V:Q];
 const heat=triple?(stage>=6?H3+(stage===7?H4:0):0):(stage>=2?H1+(stage===3?H2:0):0);
 return {stage,mode:names[stage],triple,gap,C,charges,energy:U(charges,C),heat,work:triple?(stage>=5?W3:0):(stage>=1?W1:0),W1,H1,H2,W3,H3,H4};
}
const fmt=x=>Number(x.toFixed(3)).toString();
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function output(s){return s.mode+' ／ 間隔 '+fmt(s.gap)+' d ／ 電荷 '+s.charges.map(fmt).join(', ')+' μC ／ 静電エネルギー '+fmt(s.energy)+' μJ ／ 操作後の累積熱 '+fmt(s.heat)+' μJ ／ 手の仕事 '+fmt(s.work)+' μJ';}
export function motion(s){
 const xs=s.triple?[75,205,335]:[205],bottom=125,top=bottom-45*s.gap,clamped=Math.max(10,top),rect=(x,y)=>'<rect x="'+(x-45)+'" y="'+y+'" width="90" height="12" rx="1" fill="#dce9f0"/>';
 const wire=(a,b,y)=>'<path d="M'+a+' '+y+'H'+(a+45)+'M'+(b-45)+' '+y+'H'+b+'" stroke="#435462" fill="none"/><rect x="'+(a+45)+'" y="'+(y-7)+'" width="'+(b-a-90)+'" height="14" fill="#f2e8df" stroke="#435462"/>';
 let g='<svg viewBox="0 0 410 202" role="img" aria-label="操作段階ごとの極板間隔、符号付き電荷、接続される抵抗網"><g font-size="11" fill="#263746" text-anchor="middle">';
 if(s.triple)g+='<rect x="30" y="'+(clamped-12)+'" width="350" height="12" fill="#dce9f0" stroke="#879aa8"/><rect x="30" y="'+bottom+'" width="350" height="12" fill="#dce9f0" stroke="#879aa8"/>';
 xs.forEach((x,i)=>{let q=s.charges[i],color=q>0?'#a54f22':q<0?'#1965a3':'#64748b';g+=rect(x,clamped-12)+rect(x,bottom)+ '<path data-plate="'+i+'" d="M'+(x-45)+' '+clamped+'H'+(x+45)+'M'+(x-45)+' '+bottom+'H'+(x+45)+'" stroke="#435462" stroke-width="3"/><text x="'+x+'" y="'+(clamped+11)+'" fill="'+color+'" class="svg-math-upright">'+fmt(q)+' μC</text><text x="'+x+'" y="'+(bottom-3)+'" class="svg-math-upright">'+fmt(-q)+' μC</text>';});
 if(s.triple){g+='<path d="M75 137V166M205 137V166M335 137V166" stroke="#435462"/>'+wire(75,205,166)+wire(205,335,166);if(s.stage>=6)g+='<path d="M75 '+(clamped-12)+'V18M205 '+(clamped-12)+'V18M335 '+(clamped-12)+'V18" stroke="#435462"/>'+wire(75,205,18)+wire(205,335,18);if(s.stage===7){const mid=(clamped+bottom)/2;g+='<path data-final-branch d="M250 '+clamped+'H267V'+(mid-12)+'M267 '+(mid+12)+'V'+bottom+'H250" stroke="#435462" fill="none"/><rect x="260" y="'+(mid-12)+'" width="14" height="24" fill="#f2e8df" stroke="#435462"/>';}g+='<text x="205" y="192">下側抵抗網</text>';}else if(s.stage===0||s.stage===2||s.stage===3){g+='<path d="M205 '+(clamped-12)+'V18H330V48M330 72V'+(s.stage===3?152:93)+'M330 '+(s.stage===3?152:99)+'V152H205V137" stroke="#435462" fill="none"/><rect x="323" y="48" width="14" height="24" fill="#f2e8df" stroke="#435462"/>';if(s.stage!==3)g+='<path d="M318 93H342M323 99H337" stroke="#435462"/>';g+='<text x="355" y="62" class="svg-math-label">R</text><text x="330" y="182">'+(s.stage===3?'放電枝':'電池枝')+'</text>';}
 g+='</g></svg>';return g;
}
export function animation(a){const p=params(a.params),s=state(p,0);return '<section class="animation animation-focus" data-animation-kind="capacitor-heat-209" data-animation="'+esc(JSON.stringify(p))+'"><h4>極板とエネルギーの変化</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-motion>'+motion(s)+'</div></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">操作段階 <input data-time type="range" min="0" max="7" step="1" value="0"></label></div><output data-state aria-live="off">'+esc(output(s))+'</output><p>'+esc(a.caption)+'</p></section>';}
