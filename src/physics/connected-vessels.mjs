// Compare exact initial/final states. This is not a flow-rate model.
export function connectedParams(p){
 if(!['VA','VB','pA','pB','TA','TB','R'].every(k=>Number.isFinite(p[k])&&p[k]>0))throw new RangeError('connected vessels parameters');
 const E=p.pA*p.VA+p.pB*p.VB,D=p.pA*p.VA/p.TA+p.pB*p.VB/p.TB;
 return {...p,E,D,N:D/p.R,U0:1.5*E};
}
export function connectedState(p,trial,stage){
 if(!['I','II'].includes(trial)||![0,1].includes(stage))throw new RangeError('connected vessels state');
 let TA=p.TA,TB=p.TB,pA=p.pA,pB=p.pB;
 if(stage===1){
  if(trial==='I'){TA=TB=p.E/p.D;pA=pB=p.E/(p.VA+p.VB);}
  else pA=pB=p.D/(p.VA/p.TA+p.VB/p.TB);
 }
 const nA=pA*p.VA/(p.R*TA),nB=pB*p.VB/(p.R*TB),U=1.5*(pA*p.VA+pB*p.VB);
 return {trial,stage,TA,TB,pA,pB,nA,nB,U,Q:stage===0||trial==='I'?0:U-p.U0,transferred:p.pA*p.VA/(p.R*p.TA)-nA};
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const f=(x,d=2)=>x.toFixed(d);
export function connectedOutput(s){
 return (s.stage?'最終状態':'初期状態')+' / A: '+f(s.TA,1)+' K, '+f(s.pA/1000,1)+' kPa, '+f(s.nA,4)+' mol / B: '+f(s.TB,1)+' K, '+f(s.pB/1000,1)+' kPa, '+f(s.nB,4)+' mol / 全内部エネルギー = '+f(s.U,1)+' J / 正味熱量 = '+f(s.Q,1)+' J / A→B 正味移動量 = '+f(s.transferred,4)+' mol';
}
export function connectedGraphic(p,s){
 const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'">'+esc(t)+'</text>';
 // The number of dots represents share of fixed total amount, not absolute molecular count.
 const total=30,na=Math.round(total*s.nA/p.N),nb=total-na;
 const tank=(x,y,w,h,n,T,P,name)=>{
  const dots=Array.from({length:n},(_,i)=>{const j=(i*7)%30;return '<circle cx="'+(x+13+(j%5)*(w-26)/4)+'" cy="'+(y+28+Math.floor(j/5)*12)+'" r="3" fill="#286c94"/>';}).join('');
  return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="9" fill="#e7f2f8" stroke="#344658" stroke-width="2"/>'+dots+
    '<g text-anchor="middle" font-size="13" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round">'+label(x+w/2,y+17,name)+label(x+w/2,y+h+17,f(T,1)+' K')+label(x+w/2,y+h+34,f(P/1000,1)+' kPa')+'</g>';
 };
 return '<svg viewBox="0 0 420 232" role="img" aria-label="容器AとB、弁の状態、粒子数の模式比較、温度と圧力"><g stroke="#344658" stroke-width="3" fill="none"><path d="M105 58V35H198M222 35H310V58"/><circle cx="210" cy="35" r="12" fill="white"/><path d="'+(s.stage?'M198 35H222':'M203 28L217 42M203 42L217 28')+'" stroke="'+(s.stage?'#286c94':'#a64b21')+'"/></g>'+tank(45,58,120,116,na,s.TA,s.pA,'A')+tank(235,58,150,116,nb,s.TB,s.pB,'B')+'<g font-size="13" text-anchor="middle" fill="#263746" style="paint-order:stroke fill;stroke:white;stroke-width:2px;stroke-linejoin:round">'+label(210,17,(s.trial==='I'?'試行Ⅰ：断熱':'試行Ⅱ：温度固定')+'・'+(s.stage?'弁開・十分経過後':'弁閉'))+'</g></svg>';
}
export function connectedAnimation(a){
 const p=connectedParams(a.params),s=connectedState(p,'I',0);
 return '<section class="animation animation-focus" data-animation-kind="connected-vessels" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="連結容器の初期・最終状態比較"><h4>断熱と温度固定の比較</h4><p>'+esc(a.learningGoal)+'</p><figure class="animation-motion"><div data-connected-graphic>'+connectedGraphic(p,s)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><label>試行 <select data-connected-trial><option value="I">Ⅰ：断熱</option><option value="II">Ⅱ：温度固定</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">先頭</button><label class="slider-label">状態 <input data-time type="range" min="0" max="1" step="1" value="0" aria-label="状態（0：初期、1：最終）" style="min-width:5rem"></label></div><output data-state aria-live="off">'+esc(connectedOutput(s))+'</output></section>';
}
