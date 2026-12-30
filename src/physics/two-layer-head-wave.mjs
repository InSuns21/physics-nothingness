// Ideal head-wave geometry in two flat homogeneous layers.
export function layerParams(p){
 if(![p.c1,p.c2,p.h].every(Number.isFinite)||!(p.c2>p.c1&&p.c1>0&&p.h>0))throw new RangeError('layer parameters');
 const sin=p.c1/p.c2,cos=Math.sqrt(1-sin*sin),leg=p.h*sin/cos,minX=2*leg,intercept=2*p.h*cos/p.c1,cross=intercept/(1/p.c1-1/p.c2);
 return {...p,sin,cos,leg,minX,intercept,cross};
}
export function layerArrivals(p,x){
 if(!Number.isFinite(x)||x<0)throw new RangeError('distance');
 const direct=x/p.c1,head=x+1e-9>=p.minX?x/p.c2+p.intercept:null;
 return {x,direct,head,first:head===null?direct:Math.min(direct,head)};
}
export function layerDepth(c1,c2,intercept){
 if(![c1,c2,intercept].every(Number.isFinite)||!(c2>c1&&c1>0&&intercept>0))throw new RangeError('measurements');
 return c1*intercept/(2*Math.sqrt(1-(c1/c2)**2));
}
