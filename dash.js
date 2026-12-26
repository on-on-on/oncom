// 컴활 화면: p 0 = 숫자뿐인 표, p 1 = 다 만든 대시보드. 내리는 만큼 진행된다. 폰은 글씨가 큰 배치를 쓴다.
import {D} from './screens.js'
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=v=>{v=cl(v);return v*v*(3-2*v)},ln=(a,b,v)=>cl((v-a)/(b-a)),mix=(a,b,k)=>a+(b-a)*k,out=v=>1-(1-cl(v))**3,fm=v=>Math.round(v).toLocaleString('en-US')
const tot=D.map(r=>r.slice(1).reduce((a,b)=>a+b)),all=tot.reduce((a,b)=>a+b),mon=[1,2,3,4,5,6].map(k=>D.reduce((a,r)=>a+r[k],0)),rank=tot.map(v=>tot.filter(q=>q>v).length+1),top=Math.max(...mon)
const COL=['#a9ecdf','#4fbfae','#1f8a7d','#f6d9a0','#e8952e','#3d4f4c'],HD=['메뉴','1월','2월','3월','4월','5월','6월','합계','평균','순위']
const LAY={
 w:{W:1590,H:900,x0:60,y0:62,raw:[262,212,212,212,212,212,208,0,0,0],fin:[178,122,122,122,122,122,122,140,136,120],a:[38,51],t:[84,51],e:[0,51],h:[92,51],r:[102,51],s:51,f:[35,20],hf:[28,20],tf:[36,24],sm:[21,17,16],pad:[22,16],by:846,bh:142,bx:100,bs:118,bw:66,bl:[70,740],ly:658,lf:19,vf:17,dx:1010,dy:768,dr:68,dw:36,gx:1170,gp:1430,gy:688,gs:31,gf:18},
 p:{W:1000,H:566,x0:36,y0:36,raw:[204,126,126,126,126,126,126,0],fin:[150,110,110,110,110,110,110,152],a:[24,24],t:[58,38],e:[0,0],h:[58,32],r:[65,31],s:33,f:[29,19],hf:[23,17],tf:[29,20],sm:[17,14,13],pad:[14,12],by:536,bh:96,bx:44,bs:90,bw:54,bl:[36,540],ly:392,lf:17,vf:15,dx:676,dy:474,dr:46,dw:26,gx:766,gp:966,gy:416,gs:25,gf:16}}
const T=(g,s,x,y,z,c,w=500,al='left',f='P')=>{g.font=`${w} ${z}px ${f}, sans-serif`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y)}
export const size=v=>[LAY[v].W,LAY[v].H]
export function dash(g,p,v='w'){const L=LAY[v],{W,H,x0,y0}=L,nc=L.fin.length,m2=(q,k)=>mix(q[0],q[1],k)
  g.globalAlpha=1;g.fillStyle='#0b100f';g.fillRect(0,0,W,H)
  const k=ss(ln(.05,.50,p)),cw=L.raw.map((q,i)=>mix(q,L.fin[i],k)),X=[x0];cw.forEach(w=>X.push(X.at(-1)+w))
  const Y=[y0];Y.push(Y[0]+m2(L.a,k));Y.push(Y[1]+m2(L.t,k));Y.push(Y[2]+m2(L.e,k));Y.push(Y[3]+m2(L.h,k));const rh=m2(L.r,k);for(let i=0;i<6;i++)Y.push(Y.at(-1)+rh);const yT=Y.at(-1)
  const fs=m2(L.f,k),mid=i=>(Y[i]+Y[i+1])/2,pad=m2(L.pad,k),[s1,s2,s3]=L.sm,sel=ln(.36,.40,p)
  T(g,sel>0?'H4':'A1',x0*.55,y0*.52,s1,'#dfe6ee',600);T(g,'fx',x0*2.5,y0*.52,s1-1,'#6c7784',500);const f='=SUM(B4:G4)',typed=Math.ceil(ln(.36,.47,p)*f.length);if(typed)T(g,f.slice(0,typed),x0*3.25,y0*.52,s1+1,'#8fe0d2',500,'left','M')
  g.strokeStyle='#1b222b';g.lineWidth=1.5;const line=y=>{g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()};Y.forEach(line);g.globalAlpha=ss(ln(.7,1,k));line(yT+L.s)
  g.globalAlpha=1-k;if(k<1){g.beginPath();for(let i=0;i<7;i++){g.moveTo(X[i],Y[1]);g.lineTo(X[i],yT)}g.stroke()}g.globalAlpha=1
  for(let i=0;i<nc;i++){const a=i<7?1:ss(ln(.55,1,k));if(!a)continue;g.globalAlpha=a;T(g,'ABCDEFGHIJ'[i],X[i]+cw[i]/2,mid(0),s2,i==7&&sel>0?'#8fe0d2':'#697481',500,'center')}g.globalAlpha=1
  const no=v=='w'?[1,0,3,4,5,6,7,8,9]:[1,0,3,4,5,6,7,8,9];no.forEach((r,i)=>r&&T(g,r,x0/2,mid(i+1),s3,'#566170',500,'center'))
  T(g,'메뉴별 판매 현황',x0+12,mid(1),m2(L.tf,k),'#f3f6fa',700)
  g.globalAlpha=k;g.fillStyle='#12211f';g.fillRect(x0,Y[3],W-x0,Y[4]-Y[3]);g.globalAlpha=1
  for(let i=0;i<nc;i++){const a=i<7?1:ss(ln(.55,1,k));if(!a)continue;g.globalAlpha=a;T(g,HD[i],i==0?x0+12:X[i+1]-pad,mid(3),m2(L.hf,k),k<.5?'#98a4b1':'#dbe3ec',600,i?'right':'left')}g.globalAlpha=1
  // 숫자는 처음부터 다 있고, 색이 왼쪽 위에서 번진다
  D.forEach((r,i)=>{const y=mid(4+i),y1=Y[4+i]
    for(let m=1;m<7;m++){const c=ss(ln(.10+i*.022+m*.026,.23+i*.022+m*.026,p)),t=(r[m]-58)/546;if(c){g.fillStyle=`rgba(34,152,138,${(.10+.62*t)*c})`;g.fillRect(X[m]+1,y1+1,cw[m]-2,rh-2)}T(g,fm(r[m]),X[m+1]-pad,y,fs,c>.4?'#eef4fa':'#c9d1da',500,'right')}
    T(g,r[0],x0+12,y,fs,'#dbe3ec',500)
    const s=out(ln(.42+i*.022,.58+i*.022,p)),fe=L.f[1],q3=rh/51;if(s>0){g.fillStyle='#0f6b63';g.fillRect(X[7]+4,y1+9*q3,(cw[7]-8)*tot[i]/tot[0]*.44*s,rh-18*q3);T(g,fm(tot[i]*s),X[8]-pad*.8,y,fe,'#fff',700,'right')
      if(nc>8){T(g,(tot[i]/6*s).toFixed(1),X[9]-pad,y,fe,'#c3ccd6',500,'right');const q=ss(ln(.58+i*.012,.64+i*.012,p));if(q){g.globalAlpha=q;const cx=X[10]-pad-14;if(rank[i]==1){g.fillStyle='#e8952e';g.beginPath();g.roundRect(cx-22,y-15,44,29,15);g.fill()}T(g,rank[i],cx,y,19,rank[i]==1?'#1b0c06':'#c3ccd6',rank[i]==1?800:500,'center');g.globalAlpha=1}}}})
  if(sel>0){g.globalAlpha=sel;g.strokeStyle='#8fe0d2';g.lineWidth=v=='w'?3:2.4;g.strokeRect(X[7]+1.5,Y[4]+1.5,cw[7]-3,rh-3);g.globalAlpha=1}
  const s=out(ln(.50,.64,p));if(s>0){const y=yT+L.s/2,fe=L.f[1];g.globalAlpha=ln(0,.3,s);T(g,'10',x0/2,y,s3,'#566170',500,'center');T(g,'합계',x0+12,y,fe,'#fff',700);mon.forEach((q,m)=>T(g,fm(q*s),X[m+2]-pad,y,fe,'#fff',700,'right'));T(g,fm(all*s),X[8]-pad*.8,y,fe,'#fff',700,'right');g.globalAlpha=1}
  // 차트: 표가 줄어들며 자리가 나는 대로 자란다
  const c=ln(.33,1,p);if(c>0){const by=L.by,room=by-(yT+L.s)-L.lf*2.6;g.globalAlpha=ss(ln(.12,.24,c))*ss(ln(.75,1,k));T(g,'월별 판매량',L.bl[0],L.ly,L.lf,'#aeb8c4',600);T(g,'메뉴별 비중',L.dx-L.dr*1.9,L.ly,L.lf,'#aeb8c4',600);g.globalAlpha=ln(0,.08,c);g.fillStyle='#2a333e';g.fillRect(L.bl[0],by,L.bl[1]*out(c*3),2);g.globalAlpha=1
    mon.forEach((q0,m)=>{const q=out(c*1.55-m*.045),h=Math.min(q0/top*L.bh*q,Math.max(0,room+30)),x=L.bx+m*L.bs;if(q<=0)return;g.fillStyle=m==5?'#a9ecdf':'#17756c';g.fillRect(x,by-h,L.bw,h);g.globalAlpha=ln(.1,.4,q);T(g,fm(q0*q),x+L.bw/2,by-h-L.vf*.8,L.vf,'#e8eef5',600,'center');T(g,(m+1)+'월',x+L.bw/2,by+L.vf*1.2,L.vf,'#8e99a6',500,'center');g.globalAlpha=1})
    let an=-Math.PI/2;const lim=an+Math.PI*2*ss(ln(.20,.95,c));g.lineWidth=L.dw
    tot.forEach((q0,i)=>{const e=an+q0/all*Math.PI*2,q=Math.min(e,lim);if(q>an+.03){g.strokeStyle=COL[i];g.beginPath();g.arc(L.dx,L.dy,L.dr,an+.012,q-.012);g.stroke()}const b=ss(ln(.26+i*.10,.39+i*.10,c)),y=L.gy+i*L.gs;an=e;if(b){g.globalAlpha=b;g.fillStyle=COL[i];g.fillRect(L.gx,y-6,12,12);T(g,D[i][0],L.gx+22,y,L.gf,'#cdd6e0',500);T(g,(q0/all*100).toFixed(1)+'%',L.gp,y,L.gf,'#fff',700,'right');g.globalAlpha=1}})}
  g.textBaseline='alphabetic'}
