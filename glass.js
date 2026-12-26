// 진짜 유리판: 3D 그림을 한 번 그려 두고, 판이 놓인 자리만 뿌옇게 하고 깎인 가장자리에서 그림을 꺾는다.
import {Scene,OrthographicCamera,Mesh,PlaneGeometry,ShaderMaterial,WebGLRenderTarget,Vector2,NoColorSpace} from 'three'
const VS='void main(){gl_Position=vec4(position.xy,0.,1.);}',M=(fs,u)=>new ShaderMaterial({vertexShader:VS,fragmentShader:'precision highp float;'+fs,uniforms:u,depthTest:false,depthWrite:false})
export function glass(R){
  const cam=new OrthographicCamera(-1,1,1,-1,0,1),geo=new PlaneGeometry(2,2),mk=m=>{const s=new Scene,q=new Mesh(geo,m);q.frustumCulled=false;s.add(q);return s}
  const d=M(`uniform sampler2D s;uniform vec2 r,px;void main(){vec2 t=gl_FragCoord.xy/r;gl_FragColor=vec4((texture2D(s,t+px*vec2(.3,.3)).rgb+texture2D(s,t+px*vec2(-.3,.3)).rgb+texture2D(s,t+px*vec2(.3,-.3)).rgb+texture2D(s,t-px*vec2(.3,.3)).rgb)*.25,1.);}`,{s:{value:null},r:{value:new Vector2},px:{value:new Vector2}})
  const b=M(`uniform sampler2D s;uniform vec2 r,o;void main(){vec2 t=gl_FragCoord.xy/r;vec3 c=texture2D(s,t).rgb;float w=1.;for(int i=1;i<9;i++){float x=float(i)*1.5,g=exp(-x*x/34.);c+=(texture2D(s,t+o*x).rgb+texture2D(s,t-o*x).rgb)*g;w+=2.*g;}gl_FragColor=vec4(c/w,1.);}`,{s:{value:null},r:{value:new Vector2},o:{value:new Vector2}})
  const g=M(`uniform sampler2D s,f;uniform vec2 v,L;uniform float pr,day,W;uniform vec4 q0,q1;uniform vec2 a;uniform float sh;
 float box(vec2 p,vec2 c,vec2 h,float r){vec2 d=abs(p-c)-h+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
 float sd(vec2 p,vec4 q,float menu){vec2 h=q.zw*.5,c=q.xy+h;if(menu>.5)return q.x-p.x;
  if(sh<.5){vec2 d=abs(p-c)-h+30.;return pow(pow(max(d.x,0.),3.)+pow(max(d.y,0.),3.),1./3.)+min(max(d.x,d.y),0.)-30.;}
  if(sh<1.5)return box(p,c,h,3.);
  if(sh<2.5){float T=36.,A=box(p,c,h,9.),wx=q.z*.46;vec2 lo=vec2(q.x+wx,q.y-60.),hi=vec2(q.x+q.z+60.,q.y+T);float N=-box(p,(lo+hi)*.5,(hi-lo)*.5,13.),k=12.,x=max(k-abs(A-N),0.)/k;return max(A,N)+x*x*k*.25;}
  float D=box(p,c,h,3.);vec2 m=p-vec2(q.x+q.z,q.y);return max(D,(m.x-m.y+40.)*.7071);}
 float n21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 vec3 S(vec2 p){return texture2D(s,vec2(p.x,v.y-p.y)/v).rgb;}vec3 F(vec2 p){return texture2D(f,vec2(p.x,v.y-p.y)/v).rgb;}
 vec3 one(vec3 c,vec2 p,vec4 q,float al,float menu){if(al<.004)return c;float d=sd(p,q,menu);
  if(d>.8){float k=menu>.5?.5*exp(-d/26.):.42*exp(-max(sd(p-vec2(0.,14.),q,menu),0.)/22.);return c*(1.-k*al*mix(1.,.55,day));}
  vec2 n=normalize(vec2(sd(p+vec2(.7,0.),q,menu)-sd(p-vec2(.7,0.),q,menu),sd(p+vec2(0.,.7),q,menu)-sd(p-vec2(0.,.7),q,menu))+1e-5);
  float fac=smoothstep(-W-.6,-W+.6,d),e=clamp(1.+d/W,0.,1.);float cur=sh<.5&&menu<.5?1.:0.;
  float k=mix(fac*(13.+e*8.),pow(e,2.2)*38.,cur);
  vec3 bl=vec3(F(p-n*k*.92).r,F(p-n*k).g,F(p-n*k*1.08).b),rf=vec3(S(p-n*k*.92).r,S(p-n*k).g,S(p-n*k*1.08).b);
  vec3 x=mix(bl,rf,mix(fac*.5,e*e*.7,cur));
  float lu=dot(x,vec3(.3,.59,.11));x=mix(vec3(lu),x,1.25);
  float ft=fac*(1.-cur);vec3 dk=mix(x*1.18+.022,vec3(.085,.090,.084),.34-.18*ft),dy=mix(x*.55,vec3(.150,.105,.080),.66-.25*ft);vec3 o=mix(dk,dy,day);if(menu>.5){float ol=dot(o,vec3(.3,.59,.11));o*=min(1.,(.2+(ol-.2)*.15)/max(ol,1e-3));}
  float li=dot(n,L);o+=ft*mix(.030+.060*li,.015+.075*li,day);
  float rim=smoothstep(-1.35,-.45,d),inr=(1.-smoothstep(0.,1.1,abs(d+W)))*(1.-cur);
  o+=rim*(pow(max(li,0.),1.5)*mix(.66,.50,day)+pow(max(-li,0.),2.)*mix(.16,-.10,day)+mix(.06,.03,day));o+=inr*mix(.03+.10*max(li,0.)+.05*max(-li,0.),.10*max(li,0.)-.07*max(-li,0.)+.02,day);
  o+=cur*pow(e,3.)*(.10*max(li,0.)+.03);
  o+=(n21(floor(p*pr))-.5)*mix(.020,.026,day);
  return mix(c,o,al*smoothstep(.7,-.3,d));}
 void main(){vec2 p=vec2(gl_FragCoord.x,v.y*pr-gl_FragCoord.y)/pr;vec3 c=S(p);c=one(c,p,q0,a.x,0.);c=one(c,p,q1,a.y,1.);gl_FragColor=vec4(c,1.);}`,{s:{value:null},f:{value:null},v:{value:new Vector2},L:{value:new Vector2(-.5,-.866)},pr:{value:1},day:{value:0},W:{value:9},q0:{value:null},q1:{value:null},a:{value:new Vector2},sh:{value:1}})
  const sd=mk(d),sb=mk(b),sg=mk(g);let A,B,C,vw=0,vh=0,pr=1
  const G={sh:1,target:()=>A,size(w,h,p){if(w==vw&&h==vh&&p==pr&&A)return;vw=w;vh=h;pr=p;A?.dispose();B?.dispose();C?.dispose();A=new WebGLRenderTarget(w*p,h*p,{samples:4});const o={depthBuffer:false};B=new WebGLRenderTarget(Math.ceil(w/2),Math.ceil(h/2),o);C=B.clone()},
   draw(q0,a0,q1,a1,day){const bw=B.width,bh=B.height;d.uniforms.s.value=A.texture;d.uniforms.r.value.set(bw,bh);d.uniforms.px.value.set(1/bw,1/bh);R.setRenderTarget(B);R.render(sd,cam)
    b.uniforms.r.value.set(bw,bh);b.uniforms.s.value=B.texture;b.uniforms.o.value.set(1/bw,0);R.setRenderTarget(C);R.render(sb,cam);b.uniforms.s.value=C.texture;b.uniforms.o.value.set(0,1/bh);R.setRenderTarget(B);R.render(sb,cam)
    const u=g.uniforms;u.s.value=A.texture;u.f.value=B.texture;u.v.value.set(vw,vh);u.pr.value=pr;u.day.value=day;u.q0.value=q0;u.q1.value=q1;u.a.value.set(a0,a1);u.sh.value=G.sh;u.W.value=vw<700?5:7;R.setRenderTarget(null);R.render(sg,cam)}}
  return G}
