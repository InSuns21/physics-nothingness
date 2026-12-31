import test from 'node:test';
import assert from 'node:assert/strict';
const F=(m,I,r,h)=>m*I*r*r/(2*(r*r+h*h)**1.5);
const Phi=(m,r,L,d)=>m*r*r/4*(1/d**2-1/(d+L)**2);
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10*Math.max(1,Math.abs(a),Math.abs(b)),a+' != '+b);
test('EM-158: finite interval induction and symmetric signed areas',()=>{
 const [m,r,L,d,v]=[.005,.04,.8,.4,.2];
 const E=-2*v/d*(Phi(m,r,L,d/2)-Phi(m,r,L,d));
 close(E,-m*r*r*v/(2*d)*(3/d**2-1/(d/2+L)**2+1/(d+L)**2));
 assert.ok(E<0);
 const [a,A,B]=[.15,.002,.003];
 const widths=[a/v,L/(2*v),L/(2*v),a/v];
 const means=[-v*A/a,-2*v*B/L,2*v*B/L,v*A/a];
 close(means.reduce((sum,x,i)=>sum+x*widths[i],0),0);
});
test('EM-158: axial force, restoration and power',()=>{
 const [m,r,h,M,g,R]=[.005,.04,.03,.016,10,.4];
 const I=2*M*g*(r*r+h*h)**1.5/(m*r*r);
 close(I,5);close(F(m,I,r,h),M*g);close(R*I,2);
 close(R*I*I,10);close(R*I*I*60,600);
 assert.ok(F(m,I,r,h+.001)<M*g);assert.ok(F(m,I,r,h-.001)>M*g);
 const I2=2*M*g*(r*r+h*h/4)**1.5/(m*r*r);
 close((I2/I)**2,((r*r+h*h/4)/(r*r+h*h))**3);
 const mu0=4*Math.PI*1e-7;
 const Bloop=mu0*I*r*r/(2*(r*r+h*h)**1.5);
 close(F(m,I,r,h),m*Bloop/mu0);
});
