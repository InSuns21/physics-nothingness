// All distances in micrometres; phase referenced to the initial bright state.
export function mirrorParams(p){
  const {lambdaA,lambdaB,t,n,max,duration}=p;
  if(![lambdaA,lambdaB,t,n,max,duration].every(Number.isFinite)||Math.min(lambdaA,lambdaB,t,max,duration)<=0||n<=1)throw Error('invalid mirror parameters');
  return {...p};
}
export function mirrorState(p,x,color='A',plate=false){
  if(!Number.isFinite(x)||x<0||x>p.max||!['A','B'].includes(color)||typeof plate!=='boolean')throw Error('invalid mirror state');
  const lambda=color==='A'?p.lambdaA:p.lambdaB,D=plate?2*(p.n-1)*p.t:0,path=2*x+D,cycles=path/lambda;
  const intensity=(1+Math.cos(2*Math.PI*cycles))/2;
  return {x,color,plate,lambda,D,path,cycles,intensity};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
export function mirrorGraphic(p,s){
  const m=302+42*s.x/p.max,X=x=>48+310*x/p.max,Y=i=>271-84*i,gray=Math.round(255*s.intensity);
  const line=Array.from({length:241},(_,i)=>{const x=p.max*i/240;return(i?'L':'M')+X(x).toFixed(2)+' '+Y(mirrorState(p,x,s.color,s.plate).intensity).toFixed(2)}).join('');
  return '<svg viewBox="0 0 400 323" role="img" aria-label="二つの往復光路と観測点の明るさ、鏡の移動量に対する明るさのグラフ。">'+
    '<path d="M50 87H170H'+m+'M'+m+' 94H177V145" stroke="#195f99" stroke-width="2.5" fill="none"/>'+
    '<path d="M170 87V22M177 22V87M170 94V145" stroke="#9b4d19" stroke-width="2.5" stroke-dasharray="5 3" fill="none"/>'+
    '<path d="M145 22H202M'+m+' 65V117" stroke="#435462" stroke-width="5"/><path d="M149 110L199 60" stroke="#64748b" stroke-width="4"/>'+
    '<text x="50" y="75">光源</text><text x="211" y="20">固定鏡</text><text x="'+m+'" y="57" text-anchor="middle">可動鏡</text>'+
    (s.plate?'<rect x="253" y="73" width="10" height="35" fill="#9dcfe1" stroke="#195f99"/><text x="258" y="128" text-anchor="middle">板</text>':'')+
    '<circle data-mirror-detector="" cx="174" cy="145" r="12" stroke="#435462" fill="rgb('+gray+','+gray+','+gray+')"/><text x="195" y="150">観測点 P</text>'+
    '<text x="48" y="178">明るさ / 最大値</text><path d="M48 184V271H364" fill="none" stroke="#435462"/>'+
    '<path d="'+line+'" fill="none" stroke="#195f99" stroke-width="2"/><circle data-mirror-point="" cx="'+X(s.x)+'" cy="'+Y(s.intensity)+'" r="4" fill="#9b4d19" stroke="white"/>'+
    '<g text-anchor="end"><text x="41" y="276">0</text><text x="41" y="192">1</text></g><g text-anchor="middle"><text x="48" y="292">0</text><text x="203" y="292">'+p.max/2+'</text><text x="358" y="292">'+p.max+'</text></g><text x="358" y="316" text-anchor="end">鏡の移動 s (μm)</text></svg>';
}
export function mirrorOutput(s){return 's = '+s.x.toFixed(3)+' μm、波長 = '+s.lambda.toFixed(3)+' μm、板による経路差 = '+s.D.toFixed(2)+' μm、経路差の変化 = '+s.path.toFixed(3)+' μm、位相の周期数 = '+s.cycles.toFixed(2)+'、明るさ / 最大値 = '+s.intensity.toFixed(3);}
export function mirrorAnimation(a){
  const p=mirrorParams(a.params),s=mirrorState(p,0);
  return '<section class="animation" data-animation-kind="mirror-fringes" data-animation="'+esc(JSON.stringify(p))+'" aria-label="鏡と透明板の光路差の解説アニメーション"><h4>光路差と明暗</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-mirror-graphic>'+mirrorGraphic(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>光 <select data-mirror-color><option value="A">α</option><option value="B">β</option></select></label><label><input type="checkbox" data-mirror-plate> 透明板あり</label><label class="slider-label">鏡の移動 (μm)<input data-time type="range" min="0" max="'+p.max+'" step="0.005" value="0"></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button></div><output data-state aria-live="off">'+esc(mirrorOutput(s))+'</output></section>';
}
