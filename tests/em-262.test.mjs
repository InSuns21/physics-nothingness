import test from 'node:test';
import assert from 'node:assert/strict';
const b=2,r=2,rho=4,j=1,k=3,C=.1;
const K=b+r*(k-j),rc=K/j,rd=(K+b)/j;
const current=(v,J)=>v<0?J-v/rho:v<=b?J:J-(v-b)/r;
function state(R){
 if(R<rc){const I=(rho*j+b+r*k)/(R+rho+r);return [I,rho*(j-I),b+r*(k-I)];}
 if(R<=rd)return [j,R*j-K,K];
 const I=(2*b+r*(j+k))/(R+2*r);return [I,b+r*(j-I),b+r*(k-I)];
}
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9, a+' != '+b);
test('EM-262 charge calibration and open circuit',()=>{
 const qa=C*(b+r*j),qb=C*(b+r*k);
 near(qa,.4);near(qb,.8);near((qb-qa)/(C*(k-j)),r);
 near((k*qa-j*qb)/(C*(k-j)),b);near(qb**2/qa**2,4);
});
test('EM-262 piecewise voltage and power balance',()=>{
 for(let i=0;i<=1000;i++){const R=i/20,[I,a,v]=state(R);near(current(a,j),I);near(current(v,k),I);near(a+v,R*I);near(I*a+I*v,R*I*I);assert.equal(a<0,R<rc);}
 near(state(0)[1],-4);near(state(rc)[1],0);near(state(rd)[1],2);
 near(state(rc-1e-10)[1],state(rc)[1]);near(state(rd+1e-10)[1],state(rd)[1]);
 assert.ok(Math.abs(state(1e8)[1]-4)<1e-6);
});
test('EM-262 equal absorbed and load power, single cell peak',()=>{
 const I=(b+r*k+2*rho*j)/(r+2*rho),R=rho*(I-j)/I;
 const [ii,a,v]=state(R);near(I,1.6);near(R,1.5);near(ii,I);near(a,-2.4);near(v,4.8);near(-I*a,R*I*I);near(I*v,7.68);
 for(const J of [.25,1,3]){const U=b+r*J,V=r*J<=b?b:U/2,W=V*current(V,J);for(let n=0;n<=1000;n++){const x=U*n/1000;assert.ok(x*current(x,J)<=W+1e-9);}}
});
