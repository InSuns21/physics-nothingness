// Signed y field along x axis; positive current is out of page.
export function wireParams(p){
 if(!['d','IA','IB','k','i','l','duration'].every(k=>Number.isFinite(p[k])&&p[k]>0)||!Number.isFinite(p.min)||!Number.isFinite(p.max)||p.min>=0||p.max<=1)throw new RangeError('wire parameters');
 return p;
}
export function wireState(p,z,sign){
 if(!Number.isFinite(z)||z<p.min||z>p.max||![1,-1].includes(sign))throw new RangeError('wire position');
 if(z===0||z===1)return {z,x:z*p.d,sign,singular:true};
 const x=z*p.d,A=p.k*p.IA/x,B=p.k*sign*p.IB/(x-p.d),sum=A+B;
 const total=Math.abs(sum)<1e-16?0:sum;
 return {z,x,sign,A,B,total,Fx:-p.i*p.l*total,singular:false};
}
export function wireZero(p,sign){
 if(![1,-1].includes(sign))throw new RangeError('wire direction');
 const den=p.IA+sign*p.IB;return den===0?null:p.IA/den;
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const fixed=n=>(Math.abs(n)<.0005?0:n).toFixed(2);
export function wireOutput(s){return 'x = '+s.x.toFixed(3)+' m / '+(s.singular?'導線上（適用外）':'A = '+fixed(s.A*1e6)+' μT / B = '+fixed(s.B*1e6)+' μT / 合成磁場 = '+fixed(s.total*1e6)+' μT / 磁気力 x 成分 = '+fixed(s.Fx*1e6)+' μN');}
export function wireGraphic(p,z,sign){
 const s=wireState(p,z,sign),X=q=>112+238*(q-p.min)/(p.max-p.min),px=X(z),ax=X(0),bx=X(1);
 const arrows=(x,y,val,color)=>val===0?'<circle cx="'+x+'" cy="'+y+'" r="5" fill="none" stroke="'+color+'"/>':(()=>{let end=y-(val>0?16:-16),dir=val>0?1:-1;return '<path d="M'+x+' '+y+'V'+end+'m-4 '+(dir*6)+' 4 '+(-dir*6)+' 4 '+(dir*6)+'" stroke="'+color+'" stroke-width="2.2" fill="none"/>'})();
 const wire=(x,sg)=>'<circle cx="'+x+'" cy="48" r="10" stroke="#435462" fill="#e8eff5"/>'+(sg===1?'<circle cx="'+x+'" cy="48" r="3" fill="#195f99"/>':'<path d="M'+(x-4)+' 44l8 8m0-8-8 8" stroke="#195f99" stroke-width="2"/>');
 return '<svg viewBox="0 0 400 244" role="img" aria-label="二本の導線の電流方向、点Pの位置、個々の磁場と合成磁場の方向。"><g font-size="13" fill="#263746"><path d="M32 48H370m-7-4 7 4-7 4" stroke="#435462" fill="none"/>'+wire(ax,1)+wire(bx,sign)+'<text x="'+ax+'" y="30" text-anchor="middle">A</text><text x="'+bx+'" y="30" text-anchor="middle">B</text><text x="370" y="67" text-anchor="end">x</text><path d="M'+px+' 62V225" stroke="#a6b3bc" stroke-dasharray="3 3"/><circle data-wire-probe cx="'+px+'" cy="48" r="5" fill="#a05a1b" stroke="white"/><text x="'+px+'" y="79" text-anchor="middle">P</text><g text-anchor="start"><text x="10" y="110" fill="#195f99">A の磁場</text><text x="10" y="152" fill="#a05a1b">B の磁場</text><text x="10" y="194" fill="#1b6750">合成磁場</text></g>'+(s.singular?'<text x="200" y="150" text-anchor="middle">導線上は適用外</text>':arrows(px,106,s.A,'#195f99')+arrows(px,148,s.B,'#a05a1b')+arrows(px,190,s.total,'#1b6750'))+'<text x="390" y="237" text-anchor="end">上向き：正 / ○：ゼロ</text></g></svg>';
}
export function wireAnimation(a){
 const p=wireParams(a.params),z=.5;
 return '<section class="animation" data-animation-kind="parallel-wire-field" data-animation="'+esc(JSON.stringify(p))+'" aria-label="平行導線の磁場"><h4>磁場の重ね合わせ</h4><p>'+esc(a.learningGoal)+'</p><figure><div data-wire-graphic>'+wireGraphic(p,z,1)+'</div></figure><div class="controls"><label>電流の向き <select data-wire-sign><option value="1">同方向</option><option value="-1">逆方向</option></select></label><button data-play type="button" aria-pressed="false">再生</button><button data-reset type="button">初期値</button><label class="slider-label">位置 x/d <input data-time type="range" min="'+p.min+'" max="'+p.max+'" step="0.01" value="'+z+'"></label></div><output data-state aria-live="off">'+esc(wireOutput(wireState(p,z,1)))+'</output><p>'+esc(a.caption)+'</p></section>';
}
