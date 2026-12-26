// 페이지가 넘어갈 때의 모래. 떠나는 화면이 모래로 풀리고(leave), 다음 화면의 제목으로 모인다(gather).
// 풀림과 모임은 한 움직임이다: 구름에서 멈추지 않고, 다음 화면이 준비되는 대로 날던 모래가 그대로 방향을 틀어 모인다.
// 모래는 따로 도는 일꾼(worker)이 그린다. 다음 페이지를 불러오느라 화면이 바빠도 모래는 끊기지 않는다. 일꾼을 못 쓰는 브라우저에서는 여기서 그린다.
(()=>{
const TONE=[[.62,[.965,.933,.871]],[.90,[.933,.871,.769]],[.95,[1,.41,.28]],[1,[.69,.886,1]]];
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const cl=v=>Math.min(1,Math.max(0,v)),ss=v=>{v=cl(v);return v*v*(3-2*v)};
// a 떠난 자리 · h 구름 · b 모일 자리 / c 떠날 때 색 · e 모래 색 · g 모일 때 색 / d 알갱이마다 다른 값
const VS=`attribute vec2 a,h,b;attribute vec3 c,e,g,d;uniform float t1,t2,T,amp;uniform vec2 v;uniform float pr;varying vec4 col;
vec2 w(vec2 p,float s){return vec2(sin(p.y*.011+s*.9)+.55*sin(p.x*.017-p.y*.006+s*.6),cos(p.x*.012-s*.7)+.55*cos(p.y*.015+p.x*.007+s*.8));}
float s5(float k){k=clamp(k,0.,1.);return k*k*k*(k*(k*6.-15.)+10.);}
void main(){float k1=clamp(t1*1.5-(a.x/v.x*.32+d.x*.18),0.,1.);k1=k1*k1*(3.-2.*k1);float k2=s5(t2*1.45-(b.x/v.x*.25+d.x*.2));
vec2 q=mix(a,h,k1);q+=(w(q,T*1.3+d.z*2.)*(12.+16.*d.z)+vec2(T*(10.+26.*d.z),-T*(4.+12.*d.y)))*k1;
vec2 p=mix(q,b,k2);p+=w(p,d.z*2.+T*.6)*amp*sin(3.14159*k2)*(.35+.65*d.z)*.6;
gl_Position=vec4(p.x/v.x*2.-1.,1.-p.y/v.y*2.,0.,1.);gl_PointSize=max(1.,mix(d.y*1.1,1.75,k2)*pr);
col=vec4(mix(mix(c,e,smoothstep(.05,.6,k1)),g,smoothstep(.35,.9,k2)),mix(mix(.92,.55+.35*d.z,k1),.95,k2));}`;
const FS=`precision mediump float;varying vec4 col;uniform float al;void main(){float r=length(gl_PointCoord-.5);float q=col.a*al*(1.-smoothstep(.3,.5,r));gl_FragColor=vec4(col.rgb*q,q);}`;
const LEAVE=480;
// 그리는 쪽: 일꾼과 화면이 같은 것을 쓴다
function engine(cv,vw,vh,pr,N,tell){
 const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return null;
 const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return null;
 gl.useProgram(p);const U={},buf={};for(const n of ['t1','t2','T','amp','v','pr','al'])U[n]=gl.getUniformLocation(p,n);
 for(const [n,s] of [['a',2],['h',2],['b',2],['c',3],['e',3],['g',3],['d',3]]){const l=gl.getAttribLocation(p,n);buf[n]=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf[n]);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,0,0)}
 const set=(n,f)=>{gl.bindBuffer(gl.ARRAY_BUFFER,buf[n]);gl.bufferData(gl.ARRAY_BUFFER,f,gl.STATIC_DRAW)};
 gl.uniform2f(U.v,vw,vh);gl.uniform1f(U.pr,pr);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.viewport(0,0,cv.width,cv.height);
 const r=rng(11),d=new Float32Array(N*3),e=new Float32Array(N*3),r2=rng(17);for(let i=0;i<N;i++){const q=r();d[i*3]=r();d[i*3+1]=q<.55?1.15:q<.9?1.7:2.3;d[i*3+2]=r();const z=r2();e.set(TONE.find(t=>z<=t[0])[1],i*3)}set('d',d);set('e',e);
 // 구름: 두 페이지가 같은 씨앗으로 만들어 같은 자리에서 이어진다
 const h=new Float32Array(N*2),r3=rng(7),G=()=>Math.sqrt(-2*Math.log(1-r3()))*Math.cos(6.28318*r3()),sx=vw*(vw<700?.25:.2),sy=vh*.12;
 for(let i=0;i<N;i++){let x=G()*sx,y=G()*sy;for(let k=0;k<2;k++){const u=x,w=y;x+=Math.sin(w*.012+k*1.7)*sx*.34;y+=Math.sin(u*.013+k*2.1)*sy*.42}h[i*2]=vw*.5+x;h[i*2+1]=vh*.42+y}
 set('h',h);for(const n of ['a','b'])set(n,h);for(const n of ['c','g'])set(n,e);
 let T=0,t1=0,t2=0,G2=null,F=0,fa=1,last=0,dark=0,gone=0,sp=1,end=0;
 return {
  leave(p,c){set('a',p);set('c',c);t1=0;last=0},
  cloud(){t1=1;dark=gone=1},
  gather(p,c,o){set('b',p);set('g',c);t2=0;G2=o},
  fade(ms){F=ms},fast(){if(G2)sp=2.5},
  frame(n){if(end)return;
   // 한 장이 늦어도 건너뛰지 않고 이어서 움직인다
   const dt=last?Math.min(40,Math.max(0,n-last)):0;last=n;T+=dt/1000;t1=Math.min(1,t1+dt/LEAVE);let al=cl(t1*12),bg=ss(t1*2.3);
   // 글자가 다 만들어진 뒤에야 다음 화면이 드러나고, 모래 글자는 진짜 제목이 보인 다음 걷힌다
   if(G2){t2+=dt*sp/(G2.ms*.62);const o=(t2-1.02)/G2.out;bg*=1-ss(o*1.25);al*=1-ss((o-.45)/.55);if(o>=1)end=1}
   else if(F){fa-=dt/F;const q=ss(fa);bg*=q;al*=q;if(fa<=0)end=1}
   gl.uniform1f(U.t1,t1);gl.uniform1f(U.t2,Math.min(1,t2));gl.uniform1f(U.T,T);gl.uniform1f(U.al,al);gl.uniform1f(U.amp,G2?G2.amp:0);gl.clearColor(.0118*bg,.0118*bg,.0157*bg,bg);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.POINTS,0,N);
   if(!dark&&t1>=.52){dark=1;tell('dark')}if(!gone&&t1>=.95){gone=1;tell('gone')}if(end)tell('end')},
  lose(){gl.getExtension('WEBGL_lose_context')?.loseContext()}}}

// ---------- 일꾼
if(typeof document=='undefined'){let E=null,id=0;const loop=()=>{if(!E)return;E.frame(performance.now());requestAnimationFrame(loop)};
 onmessage=({data:m})=>{
  if(m.k=='test'){let ok=0;try{const c=new OffscreenCanvas(8,8),e=typeof requestAnimationFrame=='function'&&engine(c,8,8,1,8,()=>{});if(e){e.frame(1);e.lose();ok=1}}catch(e){}postMessage({k:'test',ok});return}
  if(m.k=='open'){E?.lose();id=m.id;const my=id;E=engine(m.cv,m.vw,m.vh,m.pr,m.N,s=>postMessage({k:s,id:my}));if(!E){postMessage({k:'end',id:my});postMessage({k:'bad'});return}E.leave(m.p,m.c);loop();return}
  if(m.id!=id||!E)return;
  if(m.k=='gather')E.gather(m.p,m.c,m.o);else if(m.k=='fade')E.fade(m.ms);else if(m.k=='fast')E.fast();else if(m.k=='close'){E.lose();E=null}};
 return}

// ---------- 화면
window.Sand=(()=>{
const KEY='sand',calm=matchMedia('(prefers-reduced-motion:reduce)').matches,me=document.currentScript?.src;
let N=0,vw=0,vh=0,box=null,live=false,ending=false,E=null,raf=0,W=null,wok=false,id=0,cb={},t0=0;
const count=()=>innerWidth<700?6000:13000;
// 일꾼은 첫 화면이 한가할 때 미리 불러 둔다
if(!calm&&me&&window.parent===window&&window.OffscreenCanvas&&HTMLCanvasElement.prototype.transferControlToOffscreen)addEventListener('load',()=>setTimeout(()=>{try{W=new Worker(me);W.onerror=()=>{wok=false;W=null};W.onmessage=({data:m})=>{if(m.k=='test')wok=!!m.ok;else if(m.k=='bad')wok=false;else if(m.id==id)tell(m.k)};W.postMessage({k:'test'})}catch(e){W=null}},1200));
const tell=k=>{const f=cb[k];if(f){cb[k]=null;f()}};
function open(p,c){vw=innerWidth;vh=innerHeight;id++;const pr=Math.min(devicePixelRatio||1,2);
 box=document.createElement('canvas');box.setAttribute('aria-hidden','true');box.style.cssText='position:fixed;left:0;top:0;z-index:60;width:'+vw+'px;height:'+vh+'px';box.width=vw*pr;box.height=vh*pr;
 if(wok&&W&&p){const o=box.transferControlToOffscreen();document.body.append(box);W.postMessage({k:'open',id,cv:o,vw,vh,pr,N,p,c},[o,p.buffer,c.buffer]);E=null;return true}
 E=engine(box,vw,vh,pr,N,tell);if(!E){box=null;return false}document.body.append(box);if(p)E.leave(p,c);const f=()=>{raf=requestAnimationFrame(f);E?.frame(performance.now())};raf=requestAnimationFrame(f);return true}
function clear(){cancelAnimationFrame(raf);raf=0;if(live&&!E&&W)W.postMessage({k:'close',id});E?.lose();E=null;box?.remove();box=null;live=ending=false;cb={}}
// 점 목록([x,y,r,g,b]...)에서 N개를 고른다
function pick(list,seed){const r=rng(seed),p=new Float32Array(N*2),c=new Float32Array(N*3),n=list.length/5;for(let i=0;i<N;i++){const j=(r()*n|0)*5;p[i*2]=list[j]+r()-.5;p[i*2+1]=list[j+1]+r()-.5;c[i*3]=list[j+2];c[i*3+1]=list[j+3];c[i*3+2]=list[j+4]}return [p,c]}
// 그림(캔버스)에서 밝기 차이가 있는 자리를 점으로
function pixels(src,n=count()*1.4){const W=innerWidth,H=innerHeight,w=Math.min(480,Math.round(W*.6)),h=Math.round(w*H/W),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(src,0,0,w,h);const d=g.getImageData(0,0,w,h).data,L=new Float32Array(w*h);let m=0;
 for(let i=0;i<w*h;i++){L[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255;m+=L[i]}m/=w*h;const o=[],r=rng(3),day=m>.35;let tot=0;const wt=i=>{const x=i%w,e=x<w-2?Math.abs(L[i]-L[i+2]):0;return day?.05+e*2+Math.abs(L[i]-m)*.7:Math.max(0,L[i]-.03)**.8+e},WT=new Float32Array(w*h);for(let i=0;i<w*h;i++)tot+=WT[i]=wt(i);
 for(let i=0;i<w*h;i++){let q=WT[i]/tot*n;while(q>0){if(r()<q)o.push((i%w+r())/w*W,((i/w|0)+r())/h*H,d[i*4]/255,d[i*4+1]/255,d[i*4+2]/255);q--}}return o}
// 화면에 보이는 글자 자리를 점으로
function texts(root,n=12000,per=1){const o=[],r=rng(5),R=document.createRange(),W=document.createTreeWalker(root,4),box=[];let tot=0;for(let e;e=W.nextNode();){if(!e.data.trim())continue;const pe=e.parentElement;if(pe.closest('script,style,svg'))continue;R.selectNodeContents(e);let s=null,m;for(const q of R.getClientRects()){if(q.bottom<0||q.top>innerHeight||q.right<0||q.left>innerWidth)continue;if(!s){s=getComputedStyle(pe);m=s.color.match(/[\d.]+/g).map(Number)}if(s.visibility=='hidden')break;const a=q.width*q.height;tot+=a;box.push([q,a,m])}}
 for(const [q,a,m] of box){const k=Math.min(a*per,a/tot*n);for(let i=0;i<k;i++)o.push(q.left+r()*q.width,q.top+q.height*(.2+.6*r()),m[0]/255,m[1]/255,m[2]/255)}return o}
// 제목 글자의 실제 획을 점으로
function glyphs(el){const s=getComputedStyle(el),c=document.createElement('canvas'),b=el.getBoundingClientRect(),k=b.width>600?1:2,W=Math.ceil(b.width),H=Math.ceil(b.height)+40;c.width=W*k;c.height=H*k;const g=c.getContext('2d',{willReadFrequently:true});g.scale(k,k);g.font=`${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;g.fillStyle='#fff';const A=g.measureText('가').fontBoundingBoxAscent,D=g.measureText('가').fontBoundingBoxDescent,R=document.createRange(),t=el.firstChild;
 for(let i=0;i<t.data.length;i++){R.setStart(t,i);R.setEnd(t,i+1);const q=R.getBoundingClientRect();g.fillText(t.data[i],q.left-b.left,q.top-b.top+(q.height-A-D)/2+A)}
 const d=g.getImageData(0,0,c.width,c.height).data,o=[],m=s.color.match(/[\d.]+/g).map(v=>v/255);for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>120)o.push(b.left+(x+.5)/k,b.top+(y+.5)/k,m[0],m[1],m[2]);return o}
// nav: 주소가 정말 바뀌는 이동. 이때만 모래가 다 풀린 뒤 넘어간다. 아니면 화면이 덮이자마자 다음 화면을 준비한다
function leave(points,go,{nav=true}={}){if(calm||live||points.length<500){go();return}N=count();const [p,c]=pick(points,21);t0=Date.now();cb={};
 const next=()=>{if(nav){try{sessionStorage.setItem(KEY,t0)}catch(e){}setTimeout(()=>live&&document.visibilityState=='visible'&&clear(),9000)}go()};cb[nav?'gone':'dark']=next;cb.end=clear;live=true;ending=false;if(!open(p,c)){live=false;cb={};go()}}
// 다음 페이지: 앞 페이지의 구름을 바로 이어 그린다
let from=null;try{from=+sessionStorage.getItem(KEY);sessionStorage.removeItem(KEY)}catch(e){}
function begin(){if(!from||calm||Date.now()-from>20000)return;N=count();cb={end:clear};if(!open())return;E.cloud();document.documentElement.classList.remove('sanding');live=true;setTimeout(()=>live&&!ending&&fade(),12000)}
const finish=()=>{ending=true;return new Promise(ok=>{cb.end=()=>{clear();ok()}})};
function fade(ms=320){if(!live)return Promise.resolve();const r=finish();E?E.fade(ms):W.postMessage({k:'fade',id,ms});return r}
// 모일 자리로. ms 날아가는 시간, out 다 모인 뒤 걷히는 비율
function gather(points,{ms=950,amp=60,out=.42}={}){if(!live)return Promise.resolve();if(points.length<50)return fade();const [p,c]=pick(points,31),o={ms,amp,out},r=finish(),my=id;E?E.gather(p,c,o):W.postMessage({k:'gather',id,p,c,o},[p.buffer,c.buffer]);
 const fast=()=>{if(live&&id==my)E?E.fast():W.postMessage({k:'fast',id})};for(const k of ['pointerdown','wheel','keydown','touchmove'])addEventListener(k,fast,{once:true,passive:true});return r}
addEventListener('pageshow',e=>{if(e.persisted)clear()});
if(document.body)begin();document.documentElement.classList.remove('sanding');
return {leave,gather,fade,pixels,texts,glyphs,clear,get on(){return live},get worker(){return wok},can:()=>!calm,plain:e=>!(e.metaKey||e.ctrlKey||e.shiftKey||e.button)}
})();
})();
