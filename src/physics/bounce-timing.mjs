export function bounceParams(p){
 if(!['h0','g','threshold','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!['eA','eB'].every(k=>Number.isFinite(p[k])&&p[k]>0&&p[k]<1)||p.threshold>p.h0)throw new RangeError('bounce params');
 const t1=Math.sqrt(2*p.h0/p.g),v0=p.g*t1,limit=e=>t1*(1+e)/(1-e);
 return {...p,t1,v0,limitA:limit(p.eA),limitB:limit(p.eB),end:Math.max(limit(p.eA),limit(p.eB))};
}
export function bounceImpact(p,e,n){
 if(!Number.isInteger(n)||n<1||!Number.isFinite(e)||e<=0||e>=1)throw new RangeError('impact');
 const v=p.v0*e**n,dt=2*v/p.g,h=v*v/(2*p.g),t=p.t1+2*p.t1*e*(1-e**(n-1))/(1-e);
 return {n,v,dt,h,t};
}
export function bounceState(p,e,t){
 if(!Number.isFinite(t)||t<0||!Number.isFinite(e)||e<=0||e>=1)throw new RangeError('state');
 const limit=p.t1*(1+e)/(1-e);
 if(t<p.t1)return {t,n:0,y:p.h0-p.g*t*t/2,v:-p.g*t,h:p.h0,dt:p.t1,settled:false};
 if(t>=limit-1e-12)return {t,n:null,y:0,v:0,h:0,dt:0,settled:true};
 let n=Math.max(1,Math.floor(Math.log((limit-t)/(limit-p.t1))/Math.log(e))+1),q=bounceImpact(p,e,n);
 while(n>1&&t<q.t-1e-12)q=bounceImpact(p,e,--n);
 while(t>=q.t+q.dt-1e-12&&q.dt>1e-11)q=bounceImpact(p,e,++n);
 const u=Math.max(0,t-q.t);
 return {t,n,y:Math.max(0,q.v*u-p.g*u*u/2),v:q.v-p.g*u,h:q.h,dt:q.dt,settled:false};
}
export function bounceCount(p,e){let n=0;while(bounceImpact(p,e,n+1).h>=p.threshold-1e-12)n++;return n;}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function bounceOutput(p,t){
 const row=(name,e)=>{const s=bounceState(p,e,t);return name+'：'+(s.settled?'静止':s.n===0?'初回落下': '第'+s.n+'反発')+' / 高さ '+s.y.toFixed(3)+' m / 最高点 '+s.h.toFixed(3)+' m / 検出 '+bounceCount(p,e)+' 回';};
 return 't = '+t.toFixed(2)+' s / '+row('A',p.eA)+' / '+row('B',p.eB);
}
export function bounceGraphic(p,t){
 const X=t=>124+201*t/p.end,Y=h=>140-103*h/p.h0,fmt=x=>x.toFixed(2),a=bounceState(p,p.eA,t),b=bounceState(p,p.eB,t);
 const curve=e=>Array.from({length:501},(_,i)=>{const x=p.end*i/500,s=bounceState(p,e,x);return(i?'L':'M')+fmt(X(x))+' '+fmt(Y(s.y))}).join(' ');
 const row=(s,x,c,n)=>'<path d="M'+(x-19)+' 140H'+(x+19)+'" stroke="#344658" stroke-width="3"/><circle data-bounce-ball="'+n+'" cx="'+x+'" cy="'+fmt(Y(s.y)-6)+'" r="6" fill="'+c+'" stroke="#344658"/><text x="'+x+'" y="157" text-anchor="middle">'+n+'</text>';
 return '<svg viewBox="0 0 340 184" role="img" aria-label="床Aと床Bで跳ねる小球と高さ時間グラフ"><g fill="#263746" font-size="12"><path d="M15 '+Y(p.threshold)+'H100M124 '+Y(p.threshold)+'H325" stroke="#82909a" stroke-dasharray="3 3"/>'+row(a,29,'#236b99','A')+row(b,79,'#a64b21','B')+'<path d="M124 29V140H325" stroke="#344658" fill="none"/><path d="'+curve(p.eA)+'" stroke="#236b99" stroke-width="1.8" fill="none"/><path d="'+curve(p.eB)+'" stroke="#a64b21" stroke-width="1.8" stroke-dasharray="4 2" fill="none"/><path data-bounce-cursor d="M'+fmt(X(t))+' 29V140" stroke="#344658" stroke-dasharray="3 3"/><circle cx="'+fmt(X(t))+'" cy="'+fmt(Y(a.y))+'" r="3.5" fill="#236b99"/><circle cx="'+fmt(X(t))+'" cy="'+fmt(Y(b.y))+'" r="3.5" fill="#a64b21"/><text x="124" y="20">高さ (m)</text><text x="114" y="40" text-anchor="end">'+p.h0.toFixed(2)+'</text><text x="114" y="143" text-anchor="end">0</text><text x="124" y="157">0</text><text x="325" y="157" text-anchor="end">'+p.end.toFixed(2)+' s</text><text x="124" y="178">実線 A / 破線 B / 横破線 検出高さ</text></g></svg>';
}
export function bounceAnimation(a){
 const p=bounceParams(a.params);
 return '<section class="animation" data-animation-kind="bounce-timing" data-animation="'+esc(JSON.stringify(a.params))+'" aria-label="反発時刻と高さの比較"><h4>床Aと床Bの高さ・時刻列</h4><figure><div data-bounce-graphic>'+bounceGraphic(p,0)+'</div><figcaption>'+esc(a.caption)+'</figcaption></figure><div class="controls"><button type="button" data-play aria-pressed="false">再生</button><button type="button" data-reset>初期状態</button><label class="slider-label">経過時刻 (s) <input data-time type="range" min="0" max="'+p.end+'" step="0.01" value="0"></label><button type="button" data-bounce-first>最初の衝突</button><button type="button" data-bounce-limit>Aの集積時刻</button></div><output data-state aria-live="off">'+esc(bounceOutput(p,0))+'</output><p>'+esc(a.learningGoal)+'</p></section>';
}
