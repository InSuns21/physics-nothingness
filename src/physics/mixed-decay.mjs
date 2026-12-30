export function decayState(p,t){
  if(![p.a,p.b,p.c,p.T,t].every(Number.isFinite)||p.a<=0||p.b<=0||p.c<0||p.T<=0||t<0)throw Error('mixed decay parameters');
  const x=p.a*2**(-t/p.T),y=p.b*2**(-t/(2*p.T));
  return {t,x,y,c:p.c,net:x+y,total:x+y+p.c};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const fmt=n=>n.toFixed(1);
export function decayBars(p,s){
  const max=p.a+p.b+p.c;
  const bar=(name,value,i,color)=>{const y=24+i*30,w=210*value/max;return '<text x="52" y="'+(y+14)+'" text-anchor="end">'+name+'</text><rect x="62" y="'+y+'" width="'+w+'" height="18" fill="'+color+'"/><text x="'+(70+w)+'" y="'+(y+14)+'">'+fmt(value)+'</text>';};
  return '<svg viewBox="0 0 340 151" role="img" aria-label="時刻ごとの核種X、Y、背景と全計数率の棒グラフ"><text x="62" y="16">計数率（1/min）</text>'+bar('X',s.x,0,'#195f99')+bar('Y',s.y,1,'#98621c')+bar('背景',s.c,2,'#64748b')+bar('合計',s.total,3,'#314654')+'</svg>';
}
export function decayGraph(p,s){
  const max=p.a+p.b+p.c, end=8*p.T, X=t=>48+260*t/end,Y=v=>163-138*v/max;
  const path=key=>Array.from({length:81},(_,i)=>{const t=end*i/80;return (i?'L':'M')+X(t).toFixed(2)+' '+Y(decayState(p,t)[key]).toFixed(2);}).join(' ');
  const dot=(key,color)=>'<circle cx="'+X(s.t)+'" cy="'+Y(s[key])+'" r="4" fill="'+color+'" stroke="white"/>';
  return '<svg viewBox="0 0 360 220" role="img" aria-label="全計数率と背景なしの計数率の減衰曲線、同時刻の状態点"><text x="48" y="15">計数率（1/min）</text><path d="M48 22V163H320" stroke="#435462" fill="none"/><text x="40" y="29" text-anchor="end">'+max+'</text><text x="40" y="167" text-anchor="end">0</text><path d="M48 '+Y(p.c)+'H308" stroke="#64748b" stroke-dasharray="3 3"/><text x="316" y="'+(Y(p.c)-3)+'">'+p.c+'</text>'+[0,2,4,6,8].map(i=>'<text x="'+X(i*p.T)+'" y="181" text-anchor="middle">'+i*p.T+'</text>').join('')+'<text x="320" y="198" text-anchor="end">時刻（min）</text><path d="'+path('total')+'" stroke="#195f99" stroke-width="2.5" fill="none"/><path d="'+path('net')+'" stroke="#98621c" stroke-width="2.5" stroke-dasharray="5 3" fill="none"/><path d="M'+X(s.t)+' 22V163" stroke="#64748b" stroke-dasharray="3 3"/>'+dot('total','#195f99')+dot('net','#98621c')+'<path d="M50 212h18" stroke="#195f99" stroke-width="2.5"/><text x="74" y="216">全計数率</text><path d="M185 212h18" stroke="#98621c" stroke-width="2.5" stroke-dasharray="5 3"/><text x="209" y="216">背景なし</text></svg>';
}
export function decayOutput(s){return 't = '+fmt(s.t)+' min、X = '+fmt(s.x)+'、Y = '+fmt(s.y)+'、背景 = '+fmt(s.c)+'、合計 = '+fmt(s.total)+' /min';}
export function decayAnimation(a){
  const p=a.params,s=decayState(p,0);
  return '<section class="animation" data-animation-kind="mixed-decay" data-animation="'+esc(JSON.stringify(p))+'"><p>'+esc(a.learningGoal)+'</p><div data-decay-bars>'+decayBars(p,s)+'</div><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>先頭</button><label class="slider-label">時刻（min） <input data-time type="range" min="0" max="'+8*p.T+'" step="0.5" value="0"></label></div><output data-state aria-live="off">'+esc(decayOutput(s))+'</output><figure data-decay-graph>'+decayGraph(p,s)+'</figure><p class="caption">'+esc(a.caption)+'</p></section>';
}
