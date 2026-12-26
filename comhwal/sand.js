// 페이지가 넘어갈 때의 모래. 떠나는 화면이 모래로 풀리고(leave), 다음 페이지에서 같은 모래가 이어받아 모인다(arrive).
// 평소에는 랜딩이 안내 페이지를 위에 얹어 열기 때문에 페이지가 끊기지 않는다(nav:false). 주소로 따로 열었을 때만 다음 페이지가 이어받는다.
// 두 페이지가 같은 모래 구름을 그리도록 자리는 정해진 씨앗으로 만들고, 시작 시각만 넘겨준다.
window.Sand=(()=>{
const KEY='sand',BG='3,3,4',TONE=[[.62,[.965,.933,.871]],[.90,[.933,.871,.769]],[.95,[1,.41,.28]],[1,[.69,.886,1]]],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const VS=`attribute vec2 a,b;attribute vec3 c,e,d;uniform float t,T,arr,amp;uniform vec2 v;uniform float pr;varying vec4 col;
vec2 w(vec2 p,float s){return vec2(sin(p.y*.011+s*.9)+.55*sin(p.x*.017-p.y*.006+s*.6),cos(p.x*.012-s*.7)+.55*cos(p.y*.015+p.x*.007+s*.8));}
void main(){float k=clamp(t*1.55-d.x*.55,0.,1.);k=k*k*k*(k*(k*6.-15.)+10.);vec2 p=mix(a,b,k);float m=sin(3.14159*k),f=arr>.5?1.-k:k;
p+=w(p,d.z*2.)*amp*m*(.5+d.z)+(w(p,T)*7.+vec2(sin(T*.7+d.z*40.),cos(T*.6+d.z*31.))*4.)*f;
gl_Position=vec4(p.x/v.x*2.-1.,1.-p.y/v.y*2.,0.,1.);gl_PointSize=max(1.,d.y*pr);col=vec4(mix(c,e,smoothstep(.1,.7,k)),mix(.92,.62+.3*d.z,f));}`;
const FS=`precision mediump float;varying vec4 col;uniform float al;void main(){float r=length(gl_PointCoord-.5);float q=col.a*al*(1.-smoothstep(.32,.5,r));gl_FragColor=vec4(col.rgb*q,q);}`;
let box,cv,gl,U,buf={},N=0,raf=0,t0=0,vw=0,vh=0,run=null,live=false;
const count=()=>innerWidth<700?30000:62000;
const clock=()=>(Date.now()-t0)/1000;
function open(){if(box)return true;vw=innerWidth;vh=innerHeight;N=count();
 box=document.createElement('div');box.setAttribute('aria-hidden','true');box.style.cssText='position:fixed;inset:0;z-index:60;background:rgba('+BG+',0)';
 cv=document.createElement('canvas');cv.style.cssText='position:absolute;inset:0;width:'+vw+'px;height:'+vh+'px';const pr=Math.min(devicePixelRatio||1,2);cv.width=vw*pr;cv.height=vh*pr;
 gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl){box=null;return false}
 const sh=(k,s)=>{const o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);return o},p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)){box=null;return false}
 gl.useProgram(p);U={};for(const n of ['t','T','arr','amp','v','pr','al'])U[n]=gl.getUniformLocation(p,n);
 for(const [n,s] of [['a',2],['b',2],['c',3],['e',3],['d',3]]){const l=gl.getAttribLocation(p,n);buf[n]=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf[n]);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,s,gl.FLOAT,false,0,0)}
 gl.uniform2f(U.v,vw,vh);gl.uniform1f(U.pr,pr);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.viewport(0,0,cv.width,cv.height);
 box.append(cv);document.body.append(box);
 const r=rng(11),d=new Float32Array(N*3);for(let i=0;i<N;i++){const q=r();d[i*3]=r();d[i*3+1]=q<.62?1:q<.92?1.45:2;d[i*3+2]=r()}set('d',d);return true}
const set=(n,f)=>{gl.bindBuffer(gl.ARRAY_BUFFER,buf[n]);gl.bufferData(gl.ARRAY_BUFFER,f,gl.STATIC_DRAW)};
// 두 페이지가 같이 쓰는 구름
function cloud(){const r=rng(7),o=new Float32Array(N*2),g=()=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(6.28318*r()),sx=vw*(vw<700?.25:.2),sy=vh*.13;
 for(let i=0;i<N;i++){let x=g()*sx,y=g()*sy;for(let k=0;k<2;k++){const u=x,w=y;x+=Math.sin(w*.012+k*1.7)*sx*.34;y+=Math.sin(u*.013+k*2.1)*sy*.42}o[i*2]=vw*.5+x;o[i*2+1]=vh*.42+y}return o}
const tone=()=>{const r=rng(17),o=new Float32Array(N*3);for(let i=0;i<N;i++){const q=r();o.set(TONE.find(t=>q<=t[0])[1],i*3)}return o};
// 점 목록([x,y,r,g,b]...)에서 N개를 고른다
function pick(list,seed){const r=rng(seed),p=new Float32Array(N*2),c=new Float32Array(N*3),n=list.length/5;for(let i=0;i<N;i++){const j=(r()*n|0)*5;p[i*2]=list[j]+r()-.5;p[i*2+1]=list[j+1]+r()-.5;c[i*3]=list[j+2];c[i*3+1]=list[j+3];c[i*3+2]=list[j+4]}return [p,c]}
// 그림(캔버스)에서 밝기 차이가 있는 자리를 점으로
function pixels(src,n=60000){const w=Math.min(720,Math.round(vw*.75||innerWidth*.75)),W=innerWidth,H=innerHeight,h=Math.round(w*H/W),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(src,0,0,w,h);const d=g.getImageData(0,0,w,h).data,L=new Float32Array(w*h);let m=0;
 for(let i=0;i<w*h;i++){L[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255;m+=L[i]}m/=w*h;const o=[],r=rng(3),day=m>.35;let tot=0;const wt=i=>{const x=i%w,e=x<w-2?Math.abs(L[i]-L[i+2]):0;return day?.05+e*2+Math.abs(L[i]-m)*.7:Math.max(0,L[i]-.03)**.8+e},WT=new Float32Array(w*h);for(let i=0;i<w*h;i++)tot+=WT[i]=wt(i);
 for(let i=0;i<w*h;i++){let q=WT[i]/tot*n;while(q>0){if(r()<q)o.push((i%w+r())/w*W,((i/w|0)+r())/h*H,d[i*4]/255,d[i*4+1]/255,d[i*4+2]/255);q--}}return o}
// 화면에 보이는 글자 자리를 점으로
function texts(root,n=30000,per=1){const o=[],r=rng(5),R=document.createRange(),W=document.createTreeWalker(root,4),box=[];let tot=0;for(let e;e=W.nextNode();){if(!e.data.trim())continue;const pe=e.parentElement,s=getComputedStyle(pe);if(s.visibility=='hidden'||pe.closest('script,style,svg'))continue;R.selectNodeContents(e);const m=s.color.match(/[\d.]+/g).map(Number);for(const q of R.getClientRects()){if(q.bottom<0||q.top>innerHeight||q.right<0||q.left>innerWidth)continue;const a=q.width*q.height;tot+=a;box.push([q,a,m])}}
 for(const [q,a,m] of box){const k=Math.min(a*per,a/tot*n);for(let i=0;i<k;i++)o.push(q.left+r()*q.width,q.top+q.height*(.2+.6*r()),m[0]/255,m[1]/255,m[2]/255)}return o}
// 제목 글자의 실제 획을 점으로
function glyphs(el){const s=getComputedStyle(el),c=document.createElement('canvas'),b=el.getBoundingClientRect(),k=b.width>600?1:2,W=Math.ceil(b.width),H=Math.ceil(b.height)+40;c.width=W*k;c.height=H*k;const g=c.getContext('2d',{willReadFrequently:true});g.scale(k,k);g.font=`${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;g.fillStyle='#fff';const A=g.measureText('가').fontBoundingBoxAscent,D=g.measureText('가').fontBoundingBoxDescent,R=document.createRange(),t=el.firstChild;
 for(let i=0;i<t.data.length;i++){R.setStart(t,i);R.setEnd(t,i+1);const q=R.getBoundingClientRect();g.fillText(t.data[i],q.left-b.left,q.top-b.top+(q.height-A-D)/2+A)}
 const d=g.getImageData(0,0,c.width,c.height).data,o=[],m=s.color.match(/[\d.]+/g).map(v=>v/255);for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>120)o.push(b.left+(x+.5)/k,b.top+(y+.5)/k,m[0],m[1],m[2]);return o}
function frame(){raf=requestAnimationFrame(frame);if(run)run(performance.now());}
function paint(t,arr,al,amp){gl.uniform1f(U.t,t);gl.uniform1f(U.T,clock());gl.uniform1f(U.arr,arr);gl.uniform1f(U.al,al);gl.uniform1f(U.amp,amp);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.POINTS,0,N)}
const bg=a=>box.style.background=`rgba(${BG},${a})`,cl=v=>Math.min(1,Math.max(0,v)),ss=v=>{v=cl(v);return v*v*(3-2*v)};
function clear(){cancelAnimationFrame(raf);raf=0;run=null;live=false;box?.remove();gl?.getExtension('WEBGL_lose_context')?.loseContext();box=null}
function leave(points,go,{nav=true}={}){if(calm||live||points.length<500||!open()){go();return}live=true;t0=Date.now();const [p,c]=pick(points,21);set('a',p);set('c',c);set('b',cloud());set('e',tone());const s=performance.now();let gone=false;
 run=n=>{const t=(n-s)/1150;bg(ss(t*2.1));paint(cl(t),0,cl(t*9),46);if(t>=.92&&!gone){gone=true;if(nav){try{sessionStorage.setItem(KEY,t0)}catch(e){}setTimeout(()=>live&&document.visibilityState=='visible'&&clear(),9000)}go()}};frame()}
// 다음 페이지: 앞 페이지의 구름을 바로 이어 그린다
let from=null;try{from=+sessionStorage.getItem(KEY);sessionStorage.removeItem(KEY)}catch(e){}
function begin(){if(!from||calm||Date.now()-from>20000||!open())return;document.documentElement.classList.remove('sanding');live=true;t0=from;bg(1);const c=cloud(),e=tone();set('a',c);set('b',c);set('c',e);set('e',e);run=()=>paint(0,1,1,0);run();frame();setTimeout(()=>live&&!run.end&&fade(),12000)}
function fade(ms=500){if(!live)return Promise.resolve();const s=performance.now();return new Promise(ok=>{run=n=>{const t=(n-s)/ms;bg(1-ss(t));paint(0,1,1-ss(t),0);if(t>=1){clear();ok()}};run.end=1})}
// 모일 자리로. hold: 다 모인 뒤 그대로 두기(점으로 모일 때)
function gather(points,{ms=1350,amp=60,keep=false,out=520}={}){if(!live)return Promise.resolve();if(points.length<50)return fade();const [p,c]=pick(points,31);set('a',cloud());set('c',tone());set('b',p);if(!keep)set('e',c);const s=performance.now();let sp=1,last=s,t=0;const fast=()=>sp=3.5;for(const k of ['pointerdown','wheel','keydown','touchmove'])addEventListener(k,fast,{once:true,passive:true});
 return new Promise(ok=>{run=n=>{t+=(n-last)*sp;last=n;const k=t/ms,o=(t-ms*.86)/out;bg(1-ss(o*1.15));paint(cl(k),1,1-ss((o-.25)/.75),amp);if(o>=1){clear();ok()}};run.end=1})}
addEventListener('pageshow',e=>{if(e.persisted)clear()});
if(document.body)begin();document.documentElement.classList.remove('sanding');
return {leave,gather,fade,pixels,texts,glyphs,clear,get on(){return live},can:()=>!calm,plain:e=>!(e.metaKey||e.ctrlKey||e.shiftKey||e.button)}
})();
