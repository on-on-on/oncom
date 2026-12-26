// 첫 등장: 점 하나 -> 모래 -> 모니터 -> 책상. 알갱이마다 늦고 빠름이 다르고, 끌림이 있어 살짝 지나쳤다 돌아온다.
export const REV=`float rn(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rn(i),rn(i+vec2(1,0)),f.x),mix(rn(i+vec2(0,1)),rn(i+vec2(1,1)),f.x),f.y);}
float reveal(vec2 q,vec4 box,vec2 dim,float u,float rev,float scr){vec2 X=q*dim,b=vec2(.5,box.w)*dim;vec2 e=X-b;e.x/=1.55;if(e.y<0.)e.y*=.75;float d=length(e)/u+(vn(X/(46.*u))-.5)*90.;float m=1.-smoothstep(rev-170.,rev,d);
 vec2 k=max(box.xy-q,q-box.zw)*dim/u;float o=1.-smoothstep(10.,26.,max(k.x,k.y));return max(m,o*scr);}`
export const BOX={w:[.2564,.0525,.7436,.5391],p:[.0359,.211,.9641,.4489]},DIM={w:[1920,1080],p:[900,1950]},UN={w:1,p:1.55}
export const T0={dot:.12,cloud:.62,mon:1.12,desk:1.5,on:2.95,end:4.1}
const VS=`#version 300 es
precision highp float;precision highp int;
layout(location=0) in vec2 uv;layout(location=1) in float kind;
uniform float t,M,u,dpr,U,rev,scr,vis;uniform vec2 res,ctr,img,dim,mid;uniform vec4 box;out vec4 col;
${REV}
uint s;float r(){s=s*747796405u+2891336453u;uint w=((s>>((s>>28u)+4u))^s)*277803737u;w=(w>>22u)^w;return float(w)/4294967295.;}
float spr(float x,float w,float z){if(x<=0.)return 0.;float d=w*sqrt(1.-z*z);return 1.-exp(-z*w*x)*(cos(d*x)+z*w/d*sin(d*x));}
float ss(float x){x=clamp(x,0.,1.);return x*x*(3.-2.*x);}
vec2 fl(vec2 p,float k){p/=k*u;return vec2(sin(p.y*1.7+t*.9+sin(p.x*1.1+1.3)*1.8),cos(p.x*1.5-t*.8+sin(p.y*1.3)*1.8));}
void main(){s=uint(gl_VertexID)*1973u+9277u;for(int i=0;i<3;i++)r();
 float a=r(),b=r(),c=r(),d=r(),e=r(),f=r(),g=r(),h=r();bool mon=float(gl_VertexID)<M;
 vec2 T=ctr+(uv-.5)*img,mc=ctr+((box.xy+box.zw)*.5-.5)*img,hf=(box.zw-box.xy)*.5*img;
 float an=mon?atan(T.y-mc.y,T.x-mc.x):a*6.28318;
 vec2 dir=vec2(cos(an),sin(an));vec2 cc=mix(mid,mc,ss((t-.55)/1.05));
 // 점
 float pop=spr(t-${T0.dot},17.,.42);float R0=7.6*u*(b<.03?1.+6.*c*c:pow(c,.62));vec2 p0=mid+dir*R0*pop;
 // 모래 구름
 float n=2.7,rs=pow(pow(abs(cos(an)),n)+pow(abs(sin(an)),n),-1./n);
 float sr=d<.34?1.-abs(e+f-1.)*.16:d<.8?sqrt(e)*.98:pow(e,1.1)*.62;
 float gr=spr(t-${T0.cloud}-g*.16,7.5+2.*h,.60);float br=1.+.035*sin(t*5.+a*6.28);
 float tw=(1.-gr)*1.1;vec2 d2=vec2(dir.x*cos(tw)-dir.y*sin(tw),dir.x*sin(tw)+dir.y*cos(tw));
 vec2 p1=cc+d2*rs*sr*vec2(hf.x*.42,hf.y*.50)*br+fl(cc+dir*sr*hf*.4,34.)*3.2*u+(f<.2?dir*-log(max(g,.02))*34.*u:vec2(0.));
 vec2 q=mix(p0,p1,gr);vec2 P;float al=(.25+.75*pow(h,1.3));
 if(mon){float dl=c*c*.62;float k=spr(t-${T0.mon}-dl,5.6+2.6*b,.62);P=mix(q,T,k);float w=clamp(1.-k,0.,1.);P+=(fl(P,120.)*44.+fl(P,38.)*13.)*u*pow(w,.8)*step(.001,k);al*=.62+.38*clamp(k,0.,1.);}
 else{float v=(t-${T0.desk}-c*.72)/(.86+.3*b);
  float bot=mc.y+hf.y+4.*u;vec2 nk=vec2(mc.x+(d-.5)*88.*u,bot),ft=vec2(mc.x+(d-.5)*(94.+30.*e)*u,bot+112.*u*(.86+.2*e));
  float x1=ss(v/.34),x2=clamp((v-.34)/.14,0.,1.),x3=clamp((v-.48)/.52,0.,1.);x2*=x2;x3=1.-pow(1.-x3,3.);
  P=mix(q,nk,x1);P=mix(P,ft,x2);P=mix(P,T,x3);float w=x3*(1.-x3)*4.;P+=(fl(P,96.)*vec2(24.,10.)+(vec2(e,f)-.5)*vec2(20.,10.))*u*w;
  al*=(v<=0.?(g<.18?1.:0.):min(1.,(g<.18?1.:0.)+smoothstep(.02,.3,v)))*mix(.8,1.,x3);}
 al*=mix(.5,1.,kind);float set=smoothstep(2.4,3.,t);P+=(vec2(sin(t*(6.+5.*e)+a*40.),cos(t*(5.+6.*f)+b*40.)))*(.32+.5*step(.9,c))*u*mix(.4,1.,set)+(c>.88?(vec2(e,f)-.5)*3.6*u*set:vec2(0.));
 al*=smoothstep(0.,.10,t)*(1.-reveal(uv,box,dim,U,rev,scr))*vis;
 float dm=(.55+1.75*pow((a+d+e)/3.,1.7)*1.35)*mix(.82,1.,kind)*(U>1.?1.12:1.)*img.x/dim.x;gl_PointSize=max(1.15,dm*dpr)+.8;al*=min(1.,.35+dm*dpr*.65);
 vec3 C1=f<.62?vec3(.965,.933,.871):f<.9?vec3(.933,.871,.769):f<.95?vec3(.96,.62,.22):vec3(.42,.86,.78);
 col=vec4(C1,al);gl_Position=al<.004?vec4(2.,2.,2.,1.):vec4(P.x/res.x*2.-1.,1.-P.y/res.y*2.,0.,1.);}`
const FS=`#version 300 es
precision mediump float;in vec4 col;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float d=1.-smoothstep(.55,1.,length(p));o=vec4(col.rgb*col.a*d,col.a*d);}`
export function grains(gl,buf,v){
  const [n1,n2]=new Uint32Array(buf,0,2),N=n1+n2,sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x},p=gl.createProgram()
  gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p))
  const va=gl.createVertexArray();gl.bindVertexArray(va);const b1=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b1);gl.bufferData(gl.ARRAY_BUFFER,new Uint8Array(buf,8,N*4),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.UNSIGNED_SHORT,true,0,0)
  const b2=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b2);gl.bufferData(gl.ARRAY_BUFFER,new Uint8Array(buf,8+N*4,N),gl.STATIC_DRAW);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,1,gl.UNSIGNED_BYTE,false,0,0);gl.bindVertexArray(null)
  const L=k=>gl.getUniformLocation(p,k),q=Object.fromEntries('t M u dpr U rev scr vis res ctr img dim mid box'.split(' ').map(k=>[k,L(k)]))
  return {draw({t,rev,scr,vis,vw,vh,dpr,ctr,img}){const u=(BOX[v][2]-BOX[v][0])*img[0]/935*(v=='p'?1.35:1);gl.useProgram(p);gl.bindVertexArray(va);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE)
    gl.uniform1f(q.t,t);gl.uniform1f(q.M,n1);gl.uniform1f(q.u,u);gl.uniform1f(q.dpr,dpr);gl.uniform1f(q.U,UN[v]);gl.uniform1f(q.rev,rev);gl.uniform1f(q.scr,scr);gl.uniform1f(q.vis,vis);gl.uniform2f(q.res,vw,vh);gl.uniform2f(q.ctr,...ctr);gl.uniform2f(q.img,...img);gl.uniform2f(q.dim,...DIM[v]);gl.uniform2f(q.mid,vw/2,vh/2);gl.uniform4f(q.box,...BOX[v])
    gl.drawArrays(gl.POINTS,0,N);gl.bindVertexArray(null)},free(){gl.deleteBuffer(b1);gl.deleteBuffer(b2);gl.deleteVertexArray(va);gl.deleteProgram(p)}}}
