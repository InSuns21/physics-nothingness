import {sample,crossingTimes} from './shm.mjs';
export const G={left:66,right:524,top:185,bottom:315,mid:250,rail:128,origin:280,scale:600};
export function graphPoint(p,t,x){return [G.left+(G.right-G.left)*t/p.T,G.mid-(G.mid-G.top)*x/p.A];}
export function spring(a,b,y=84){const n=16;let d='M'+a+' '+y;for(let i=1;i<=n;i++)d+=' L'+(a+(b-a)*i/(n+1)).toFixed(2)+' '+(y+(i%2?-10:10));return d+' L'+b+' '+y;}
export function curve(p){return sample(p).map((s,i)=>{const [x,y]=graphPoint(p,s.t,s.x);return (i?'L':'M')+x.toFixed(3)+' '+y.toFixed(3);}).join(' ');}
export function markers(p){const t=crossingTimes(p);return [...t.gate.map(s=>({t:s,x:p.gate})),...t.zero.map(s=>({t:s,x:0}))].map(s=>graphPoint(p,s.t,s.x));}
