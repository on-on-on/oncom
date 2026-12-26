// 모니터와 태블릿에 뜨는 그림. 숫자는 모두 예시 데이터.
export const D=[['아메리카노',412,398,455,501,548,604],['카페라떼',286,301,322,340,351,338],['바닐라라떼',174,168,190,205,221,214],['유자차',205,232,187,142,96,71],['레몬에이드',58,64,97,163,248,337],['크루아상',143,151,166,170,182,195]]
const tot=D.map(r=>r.slice(1).reduce((a,b)=>a+b)),all=tot.reduce((a,b)=>a+b),mon=[1,2,3,4,5,6].map(k=>D.reduce((a,r)=>a+r[k],0))
const rank=tot.map(v=>tot.filter(q=>q>v).length+1),cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),fm=v=>Math.round(v).toLocaleString('en-US')
const COL=['#a9ecdf','#4fb0ee','#1f78b8','#ffc894','#ff8a52','#3d4757']
export const W=1590,H=900
const T=(g,s,x,y,z,c,w=500,al='left',f='P')=>{g.font=`${w} ${z}px ${f}, sans-serif`;g.textAlign=al;g.fillStyle=c;g.fillText(s,x,y)}
export function sheet(g,p,morph){ // p 0..1 표가 채워짐, morph 0..1 가로줄이 합계 숫자가 됨
  g.fillStyle='#0a0d12';g.fillRect(0,0,W,H);const a=1-cl(morph*2.4)
  if(a>0){g.globalAlpha=a
    T(g,'H4',34,40,21,'#dfe6ee',600);T(g,'fx',150,40,20,'#6c7784',500);const f='=SUM(B4:G4)';T(g,f.slice(0,Math.ceil(cl((p-.45)*6)*f.length)),196,40,22,'#8fd6ff',500,'left','M')
    const x0=60,cw=[178,122,122,122,122,122,122,140,136,120],X=[x0];cw.forEach(w=>X.push(X.at(-1)+w));const y0=62,rh=51
    g.strokeStyle='#1b222b';g.lineWidth=1.5;for(let r=0;r<=11;r++){g.beginPath();g.moveTo(0,y0+r*rh);g.lineTo(W,y0+r*rh);g.stroke()}
    'ABCDEFGHIJ'.split('').forEach((q,i)=>T(g,q,X[i]+cw[i]/2,y0+32,17,i==7?'#8fd6ff':'#697481',500,'center'))
    for(let r=1;r<=10;r++)T(g,r,30,y0+r*rh+33,16,'#566170',500,'center')
    T(g,'메뉴별 판매 현황',X[0]+12,y0+rh+36,24,'#f3f6fa',700)
    g.fillStyle='#121c27';g.fillRect(x0,y0+3*rh,W-x0,rh);['메뉴','1월','2월','3월','4월','5월','6월','합계','평균','순위'].forEach((q,i)=>T(g,q,X[i]+cw[i]/2,y0+3*rh+33,20,'#e2ebe8',600,'center'))
    D.forEach((r,i)=>{const y=y0+(4+i)*rh,q=cl((p-.02-i*.05)/.28)
      T(g,r[0],X[0]+14,y+33,20,'#e2ebe8',500)
      for(let k=1;k<7;k++){const s=cl(q*6-(k-1));if(!s)continue;const t=(r[k]-58)/546;g.globalAlpha=a*s;g.fillStyle=`rgba(46,146,204,${.10+.62*t})`;g.fillRect(X[k]+1,y+1,cw[k]-2,rh-2);T(g,fm(r[k]*s),X[k+1]-16,y+33,20,'#eef4fa',500,'right');g.globalAlpha=a}
      const s=cl((p-.45-i*.03)/.16);if(s){g.fillStyle='#125f86';g.fillRect(X[7]+4,y+9,(cw[7]-8)*tot[i]/tot[0]*.48*s,rh-18);T(g,fm(tot[i]*s),X[8]-14,y+33,20,'#fff',700,'right');T(g,(tot[i]/6*s).toFixed(1),X[9]-24,y+33,20,'#c3ccd6',500,'right')
        if(s>=1){if(rank[i]==1){g.fillStyle='#e8952e';g.beginPath();g.roundRect(X[9]+38,y+11,44,29,15);g.fill()}T(g,rank[i],X[9]+60,y+33,19,rank[i]==1?'#1b0c06':'#c3ccd6',rank[i]==1?800:500,'center')}}})
    const s=cl((p-.62)/.14),y=y0+10*rh;if(s){T(g,'합계',X[0]+14,y+33,20,'#fff',700);mon.forEach((v,k)=>T(g,fm(v*s),X[k+2]-16,y+33,20,'#fff',700,'right'));T(g,fm(all*s),X[8]-14,y+33,20,'#fff',700,'right')}
    if(p>.45){g.strokeStyle='#8fd6ff';g.lineWidth=3;g.strokeRect(X[7]+1.5,y0+4*rh+1.5,cw[7]-3,rh-3)}
    const c=cl((p-.6)/.4),by=846
    T(g,'월별 판매량',70,664,19,'#aeb8c4',600);g.fillStyle='#2a333e';g.fillRect(70,by,740,2)
    mon.forEach((v,k)=>{const q=1-(1-cl(c*1.7-k*.12))**3,h=v/1759*148*q,x=100+k*118;g.fillStyle=k==5?'#a9ecdf':'#1b6d98';g.fillRect(x,by-h,66,h);if(q>.05)T(g,fm(v*q),x+33,by-h-9,17,'#e8eef5',600,'center');T(g,(k+1)+'월',x+33,by+27,17,'#8e99a6',500,'center')})
    T(g,'메뉴별 비중',880,664,19,'#aeb8c4',600);let an=-Math.PI/2,lim=an+Math.PI*2*(1-(1-c)**3);g.lineWidth=36
    tot.forEach((v,i)=>{const e=an+v/all*Math.PI*2,q=Math.min(e,lim);if(q>an+.02){g.strokeStyle=COL[i];g.beginPath();g.arc(1010,770,68,an+.012,q-.012);g.stroke()}an=e
      if(c>.1+i*.1){const y=694+i*31;g.fillStyle=COL[i];g.fillRect(1170,y-12,12,12);T(g,D[i][0],1194,y,18,'#cdd6e0',500);T(g,(v/all*100).toFixed(1)+'%',1430,y,18,'#fff',700,'right')}})
    
    g.globalAlpha=1}
  if(morph>0)lines(g,cl((morph-.12)/.88))
}
let MK;const mask=()=>{if(MK)return MK;const w=W/3|0,h=H/3|0,c=Object.assign(document.createElement('canvas'),{width:w,height:h}),q=c.getContext('2d');q.font='800 '+h*.62+'px P, sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillStyle='#fff';q.fillText('8,935',w/2,h*.54);const d=q.getImageData(0,0,w,h).data;MK={w,h,a:(x,y)=>d[((y|0)*w+(x|0))*4+3]/255};return MK}
function lines(g,m){const k=mask(),N=58,gap=H/N,e=m*m*(3-2*m)
  for(let i=0;i<N;i++){const y=(i+.5)*gap,on=cl(e*1.5-Math.abs(i/N-.5)*.8);if(on<=0)continue
    const up=[],dn=[];for(let x=0;x<=W;x+=5){const v=k.a(Math.min(k.w-1,x/3),Math.min(k.h-1,y/3))*on,t=.8+v*gap*.36;up.push([x,y-t-v*2.2]);dn.push([x,y+t-v*2.2])}
    g.fillStyle='#4f93b9';g.globalAlpha=on*.55;g.fillRect(0,y-.7,W,1.4);g.globalAlpha=on;g.fillStyle='#e9f6ff';g.beginPath();let open=false
    for(let q=0;q<up.length;q++){const thick=dn[q][1]-up[q][1]>2;if(thick&&!open){open=q||.1}if((!thick||q==up.length-1)&&open){const s=open|0;g.moveTo(...up[s]);for(let z=s;z<=q;z++)g.lineTo(...up[z]);for(let z=q;z>=s;z--)g.lineTo(...dn[z]);g.closePath();open=false}}g.fill();g.globalAlpha=1}
  if(e>.55){g.globalAlpha=cl((e-.55)/.3);T(g,'=SUM(H4:H9)',W/2,96,30,'#8fd6ff',500,'center','M');g.globalAlpha=1}}
const C='#7c8794',K='#f0a552',F='#8fe0d2',N='#f6deA2',I='#eef2f6'
const CODE=[[['# 60점 이상은 몇 명일까요?',C]],[['def ',K],['solution',F],['(scores):',I]],[['    count = ',I],['0',N]],[],[['    for ',K],['score ',I],['in ',K],['scores:',I]],[['        if ',K],['score >= ',I],['60',N],[':',I]],[['            count += ',I],['1',N]],[],[['    return ',K],['count',I]],[],[['scores = [',I],['72',N],[', ',I],['55',N],[', ',I],['90',N],[', ',I],['61',N],[', ',I],['48',N],[']',I]],[['print',F],['(',I],['solution',F],['(scores))',I]]]
const LEN=CODE.flat().reduce((a,b)=>a+[...b[0]].length,0)
export function code(g,p,r){ // p 코드가 써짐, r 실행 결과
  g.fillStyle='#090b10';g.fillRect(0,0,W,H);let left=Math.floor(p*LEN),cx=88,cy=0;g.font='500 33px M, P, sans-serif';g.textAlign='left'
  CODE.forEach((ln,i)=>{const y=92+i*64;T(g,i+1,52,y,20,'#48525e',500,'right','M');let x=88;g.font='500 33px M, P, sans-serif';g.textAlign='left'
    for(const [s,c] of ln){if(left<=0)break;const q=[...s].slice(0,left).join('');left-=[...s].length;g.fillStyle=c;g.fillText(q,x,y);x+=g.measureText(q).width;cx=x;cy=y}})
  if(p<1||r<.02){g.fillStyle='#e8952e';g.fillRect(cx+4,cy-29,16,38)}
  g.fillStyle='#1c232c';g.fillRect(1030,0,2,H);T(g,'실행 결과',1086,92,25,'#8f9aa7',600)
  const V=[72,55,90,61,48],b=760,x0=1086;let n=0
  V.forEach((v,i)=>{const q=1-(1-cl(r*2.2-i*.22))**3,h=v*3.3*q,x=x0+i*88,ok=v>=60;if(ok&&r*2.2-i*.22>1)n++;g.fillStyle=ok?'#a9ecdf':'#262d37';g.fillRect(x,b-h,70,h);if(q>.4)T(g,v,x+35,ok?b-h-14:b-h+36,25,ok?'#a9ecdf':'#98a3b0',600,'center')})
  if(r>.02){g.fillStyle='#262d37';g.fillRect(x0,b,424,2);g.setLineDash([7,6]);g.strokeStyle='#e8952e';g.lineWidth=3;g.beginPath();g.moveTo(x0-10,b-198);g.lineTo(x0+(454)*cl(r*2),b-198);g.stroke();g.setLineDash([]);T(g,'60',x0+452,b-210,22,'#e8952e',600,'right')
    T(g,n,1076,330,230,'#fff',700)}
}
export function wire(g,w,h){ // 색이 들어가기 전, 선만 있는 포스터 (2400x1700 기준)
  const s=w/2400;g.save();g.scale(s,s);g.translate(560,86);g.scale(.9,.9);const bg='#1a2422',ln='#8fe0d2';g.fillStyle=bg;g.fillRect(-36,-36,1272,1772)
  g.save();g.beginPath();g.rect(0,0,1200,1700);g.clip();g.strokeStyle=ln;g.lineWidth=5;g.lineJoin='round'
  for(const r of [560,452,320]){g.beginPath();g.arc(600,640,r,0,7);g.stroke()}
  const P=(d,f)=>{const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}g.stroke(p)}
  P('M0 1010C180 900 330 900 520 1000S900 1110 1200 940V1720H0Z',bg);P('M0 1130C240 1040 420 1060 640 1130S1010 1180 1200 1090V1720H0Z',bg);P('M0 1270C260 1200 520 1230 760 1270S1080 1290 1200 1250V1720H0Z',bg);P('M600 770L800 1130H400Z',bg);P('M600 770L660 1130H540Z',bg);g.restore()
  g.strokeStyle=ln;g.lineWidth=5;g.strokeRect(0,0,1200,1700)
  g.fillStyle=ln;g.font='850 178px P, sans-serif';g.letterSpacing='-10.7px';g.textBaseline='alphabetic';g.fillText('달빛 캠핑',74,1552);g.letterSpacing='0px';g.font='600 50px P, sans-serif';g.fillText('10월 24일 토요일 저녁 7시',82,1628)
  g.fillStyle='#fff';for(const [x,y] of [[600,188],[1052,640],[600,1092],[148,640],[0,0],[1200,0],[0,1700],[1200,1700]])g.fillRect(x-13,y-13,26,26);g.restore()}

// 코드 편집기: 줄마다 실제로 실행되고, 검사한 점수만큼 옆 결과가 찬다. r 0..1 = 실행, V = 점수들
const RR=(g,x,y,w,h,r,f,s,l=2)=>{g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=l;g.stroke()}}
export function code2(g,p,r,V,big){
  const FS=big?48:39,LH=big?73:66,CW=FS*.6,X=big?92:112,PX=big?992:1010,TB=big?92:78,Y0=TB+(big?68:72)
  const q1=cl(r/.86),k=q1*V.length,cur=r>0&&r<.9?Math.min(V.length-1,k|0):-1,fr=cur<0?1:k-cur,done=r>=.9?V.length:Math.max(0,cur),ok=v=>v>=60,cnt=V.filter((v,i)=>ok(v)&&(i<done||(i==cur&&fr>.62))).length
  const L=[[['# 60점 이상은 몇 명일까요?',C]],[['def ',K],['solution',F],['(scores):',I]],[['  count = ',I],['0',N]],[['  for ',K],['score ',I],['in ',K],['scores:',I]],[['    if ',K],['score >= ',I],['60',N],[':',I]],[['      count += ',I],['1',N]],[['  return ',K],['count',I]],[],[['scores = [',I]].concat(V.flatMap((v,i)=>[[String(v),N],[i<4?', ':']',I]])),[['print',F],['(',I],['solution',F],['(scores))',I]]]
  g.fillStyle='#0b100f';g.fillRect(0,0,W,H);g.fillStyle='#0e1514';g.fillRect(PX-34,0,W,H);g.fillStyle='#070b0a';g.fillRect(0,0,W,TB)
  // 위쪽 탭과 실행 버튼
  g.fillStyle='#0b100f';g.fillRect(0,0,big?420:360,TB);g.fillStyle='#e8952e';g.fillRect(0,0,big?420:360,4);T(g,'solution.py',big?44:42,TB/2+(big?12:10),big?34:27,'#e2ebe8',500,'left','M')
  g.fillStyle='#1a2523';g.fillRect(0,TB,W,2);g.fillRect(PX-34,TB,2,H)
  {const on=r>0,w=big?168:140,h=big?58:46,x=W-w-(big?34:32),y=(TB-h)/2;RR(g,x,y,w,h,6,on?'#e8952e':null,on?null:'#38463f');g.fillStyle=on?'#1c1003':'#aeb9c5';const c=y+h/2,a=big?11:9;g.beginPath();g.moveTo(x+(big?30:26),c-a);g.lineTo(x+(big?30:26)+a*1.6,c);g.lineTo(x+(big?30:26),c+a);g.fill();T(g,'실행',x+(big?62:54),c+(big?12:9),big?33:26,on?'#1c1003':'#c6d0db',700)}
  // 지금 실행되는 줄
  const at=cur<0?(r>=.9?9:-1):fr<.42?3:fr<.62||!ok(V[cur])?4:5
  if(at>=0){const y=Y0+at*LH;g.fillStyle='rgba(232,149,46,.15)';g.fillRect(0,y-LH*.66,PX-34,LH*.94);g.fillStyle='#e8952e';g.fillRect(0,y-LH*.66,5,LH*.94)}
  if(p>.62)for(const [c,a,b] of [[1,2,6],[2,4,5],[3,5,5]]){g.fillStyle='#1b2725';g.fillRect(X+(c-1)*2*CW+2,Y0+a*LH-LH*.62,2,(b-a+1)*LH*.98)}
  const len=L.flat().reduce((a,b)=>a+[...b[0]].length,0);let left=Math.floor(p*len),cx=X,cy=Y0
  L.forEach((ln,i)=>{const y=Y0+i*LH;T(g,i+1,X-(big?30:42),y-2,FS*.6,i==at?'#f0a552':'#414c59',500,'right','M');let x=X;g.font=`500 ${FS}px M, P, sans-serif`;g.textAlign='left';let vi=0
    for(const [s,c] of ln){if(left<=0)break;const a=[...s].slice(0,left).join('');left-=[...s].length;g.font=`500 ${FS}px M, P, sans-serif`;if(i==8&&c==N){if(vi==cur)RR(g,x-5,y-FS*.86,g.measureText(a).width+10,FS*1.14,5,'#e8952e');g.fillStyle=vi==cur?'#1c1003':c;vi++}else g.fillStyle=c;g.fillText(a,x,y);x+=g.measureText(a).width;cx=x;cy=y}})
  if(p<1||r<=0){g.fillStyle='#e8952e';g.fillRect(cx+6,cy-FS*.82,FS*.42,FS*1.06)}
  // 편집기가 옆에 띄워 주는 지금 값
  if(cur>=0){const y=Y0+4*LH,x=X+20.6*CW,v=V[cur],s=fr<.42?`score = ${v}`:ok(v)?`${v}  통과`:`${v}  미달`;T(g,s,x,y,FS*.72,fr<.42?'#7f8b98':ok(v)?'#a9ecdf':'#8d98a5',500,'left','M')}
  // 결과
  const x0=PX+(big?14:26),x1=W-(big?40:46),b=H-(big?96:104),S=big?3.62:3.9,cw=(x1-x0)/V.length,bw=cw*.62
  T(g,'60점 이상',x0,TB+(big?64:66),big?38:29,'#8f9aa7',600);T(g,cnt,x0-(big?12:10),TB+(big?270:248),big?250:220,'#fff',700);g.font=`700 ${big?250:220}px P, sans-serif`;const nw=g.measureText(cnt).width;T(g,'명',x0+nw+4,TB+(big?270:248),big?66:54,'#fff',600)
  V.forEach((v,i)=>{const x=x0+i*cw+(cw-bw)/2,h=v*S,seen=i<done||i==cur,t=i<done?1:i==cur?cl(fr/.5):0,e=1-(1-t)**3,act=i==cur
    RR(g,x+1.5,b-h+1.5,bw-3,h-3,[6,6,0,0],'#101816','#26332f',2.5)
    if(e>0){g.save();g.beginPath();g.rect(x-4,b-h*e,bw+8,h*e+2);g.clip();RR(g,x,b-h,bw,h,[6,6,0,0],ok(v)?'#a9ecdf':'#3b4a46');g.restore()}
    if(act){g.fillStyle='#e8952e';g.fillRect(x,b+8,bw,5)}
    T(g,v,x+bw/2,b+(big?62:58),big?42:31,act?'#fff':seen?(ok(v)?'#a9ecdf':'#8d98a5'):'#56616e',600,'center')})
  g.fillStyle='#39463f';g.fillRect(x0,b,x1-x0,2.5);{const y=b-60*S;g.setLineDash([12,10]);g.strokeStyle='#e8952e';g.lineWidth=big?4:3;g.beginPath();g.moveTo(x0-(big?14:16),y);g.lineTo(x1+(big?16:18),y);g.stroke();g.setLineDash([])}
}
