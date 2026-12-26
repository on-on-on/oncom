// 책상: 실제 물건 모양에 렌더 그림을 입힌다. 카메라가 그림 사이를 지나가도 물건이 겹치거나 찢어지지 않는다
import {Scene,Group,Mesh,OrthographicCamera,PlaneGeometry,BufferGeometry,BufferAttribute,ShaderMaterial,Vector2,Vector3,Texture,WebGLRenderTarget,Color,NearestFilter,LinearFilter,LinearMipmapLinearFilter,NoColorSpace,DoubleSide} from 'three'
const v3=a=>({value:new Vector3(...a)})
export async function desk(R,CAMS,img,IM,an){
 const [J,B]=await Promise.all([fetch('desk.json').then(r=>r.json()),img('geo.png').then(()=>{const m=IM['geo.png'],c=document.createElement('canvas');c.width=m.width;c.height=m.height;const q=c.getContext('2d',{willReadFrequently:true,colorSpace:'srgb'});q.drawImage(m,0,0);const d=q.getImageData(0,0,c.width,c.height).data,o=new Uint8Array(m.width*m.height*3);for(let i=0,j=0;j<o.length;i+=4){o[j++]=d[i];o[j++]=d[i+1];o[j++]=d[i+2]}return o.buffer})])
 const g=new BufferGeometry,n=J.nv,id=new Uint8Array(B,n*8,n*4)
 {const p=new Uint16Array(B,0,n*4),P=new Float32Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++)P[i*3+k]=J.lo[k]+(J.hi[k]-J.lo[k])*p[i*4+k]/65535
  const N=new Int8Array(n*3),I=new Uint8Array(n);for(let i=0;i<n;i++){const q=new Int8Array(B,n*8+i*4,3);N[i*3]=q[0];N[i*3+1]=q[1];N[i*3+2]=q[2];I[i]=id[i*4+3]}
  g.setAttribute('position',new BufferAttribute(P,3));g.setAttribute('nor',new BufferAttribute(N,3,true));g.setAttribute('gid',new BufferAttribute(I,1));g.setIndex(new BufferAttribute(new Uint16Array(B,n*12,J.ni),1))}
 const fl=new PlaneGeometry(320,280,1,1).translate(0,80,0);{const c=fl.attributes.position.count;fl.setAttribute('nor',new BufferAttribute(new Float32Array(c*3).map((_,i)=>i%3==2?1:0),3));fl.setAttribute('gid',new BufferAttribute(new Uint8Array(c),1))}
 for(const k of ['nit','acc']){const c=CAMS[k];J.cam[k]={C:k=='acc'?[c.C[0]+22,c.C[1]-.2,c.C[2]]:c.C,f:c.f,r:c.r,u:c.u,hw:c.sx,up:c.sy,dn:c.sy}}
 const tex=(n,near)=>{const t=new Texture(IM[n]);t.colorSpace=NoColorSpace;t.minFilter=LinearMipmapLinearFilter;t.anisotropy=an;t.needsUpdate=true;return t}
 const VS='attribute vec3 nor;attribute float gid;varying vec3 P;varying vec3 Nn;varying float I;void main(){P=position;Nn=nor;I=gid;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}'
 // 그림을 찍은 자리에서 본 물건 번호. 가려진 곳에 남의 그림이 묻지 않게 한다
 const FL=J.fl[0],idv=new ShaderMaterial({vertexShader:`attribute float gid;varying float I;varying float Z;uniform vec3 C,F,X,U;uniform vec3 K;uniform float hide;void main(){I=gid;vec3 d=position-C;float z=dot(d,F);Z=z;vec2 p=vec2(dot(d,X)/K.x,(dot(d,U)+K.z*z)/(K.y+K.z)*2.-z);gl_Position=vec4(p,(z*301.-600.)/299.,z);if(abs(gid-hide)<.5)gl_Position=vec4(9.,9.,9.,1.);}`,fragmentShader:'precision highp float;varying float I;varying float Z;void main(){float q=Z/300.*255.;gl_FragColor=vec4(I/255.,floor(q)/255.,fract(q),1.);}',side:DoubleSide,uniforms:{C:v3([0,0,0]),F:v3([0,0,0]),X:v3([0,0,0]),U:v3([0,0,0]),K:v3([1,1,1]),hide:{value:-1}}})
 const ids={},idS=new Scene,idM=new Mesh(g,idv),dumC=new OrthographicCamera(-1,1,1,-1,0,1);idM.frustumCulled=false;idS.add(idM)
 const idmap=(k,w,h,hide=-1)=>{const key=k+hide;if(ids[key])return ids[key];const c=J.cam[k],u=idv.uniforms;u.C.value.set(...c.C);u.F.value.set(...c.f);u.X.value.set(...c.r);u.U.value.set(...c.u);u.K.value.set(c.hw,c.up,c.dn);u.hide.value=hide
  const t=new WebGLRenderTarget(w,h,{minFilter:NearestFilter,magFilter:NearestFilter,generateMipmaps:false}),pr=R.getRenderTarget(),cc=R.getClearColor(new Color),ca=R.getClearAlpha()
  R.setRenderTarget(t);R.setClearColor(0,0);R.clear();R.render(idS,dumC);R.setRenderTarget(pr);R.setClearColor(cc,ca);return ids[key]=t}
 const HEAD=`precision highp float;varying vec3 P;varying vec3 Nn;varying float I;uniform vec3 cam;uniform float dist;
 struct Cm{vec3 C,F,X,U,K;vec2 px;};float Cv=0.;
 vec4 pick(sampler2D t,sampler2D m,Cm c,vec3 p,float id){vec3 d=p-c.C;float z=dot(d,c.F);vec2 v=vec2(dot(d,c.X)/z/c.K.x*.5+.5,(dot(d,c.U)/z+c.K.z)/(c.K.y+c.K.z)),e=min(v,1.-v);
  float w=smoothstep(0.,.13,min(e.x,e.y))*step(0.,z);vec2 o=c.px*1.7;vec4 a=texture2D(m,v+o),b=texture2D(m,v-o),e1=texture2D(m,v+vec2(o.x,-o.y)),f=texture2D(m,v+vec2(-o.x,o.y));
  vec4 ok=1.-step(vec4(.5),abs(vec4(a.r,b.r,e1.r,f.r)*255.-id));if(abs(id-${FL}.)<.5)ok*=1.-step(vec4(.45),abs(vec4(a.g+a.b/255.,b.g+b.b/255.,e1.g+e1.b/255.,f.g+f.b/255.)*300.-z));
  float s=dot(ok,vec4(.25));if(s<.99)v+=o*1.3*vec2(ok.x-ok.y+ok.z-ok.w,ok.x-ok.y-ok.z+ok.w)/max(1.,s*4.);Cv=max(Cv,w*smoothstep(0.,.25,s));w*=w*w;w*=s>.99?1.:2e-6+.05*s*s;w+=1e-7*step(0.,z)*step(.5,id);float q=length(cam-c.C)/dist;return vec4(texture2D(t,v).rgb,w/(1e-3+q*q*q*q));}\n`
 const plateU=(name,k,img_,hide)=>{const c=J.cam[k],m=IM[img_],w=Math.min(1600,m.width),h=Math.round(w*m.height/m.width);return {[name+'t']:{value:tex(img_)},[name+'m']:{value:idmap(k,w,h,hide).texture},[name+'c']:cu(k,w,h)}}
 const cu=(k,w=1,h=1)=>{const c=J.cam[k];return {value:{C:new Vector3(...c.C),F:new Vector3(...c.f),X:new Vector3(...c.r),U:new Vector3(...c.u),K:new Vector3(c.hw,c.up,c.dn),px:new Vector2(1/w,1/h)}}}
 const decl=a=>a.map(q=>`uniform sampler2D ${q}t,${q}m;uniform Cm ${q}c;`).join(''),sumW=a=>'vec4 S=vec4(0.),T;'+a.map(q=>`T=pick(${q}t,${q}m,${q}c,P,I);S+=vec4(T.rgb*T.a,T.a);`).join('')
 const G={cam:{value:new Vector3},dist:{value:1}}
 const pair=(fs,un,o={})=>{const m=new ShaderMaterial({vertexShader:VS,fragmentShader:HEAD+fs,uniforms:{...G,...un},side:DoubleSide,...(o.cen?{vertexShader:o.vertexShader}:o)}),q=new Group,a=new Mesh(g,m),b=new Mesh(fl,m);a.frustumCulled=b.frustumCulled=false;q.add(a,b);q.visible=false;q.mat=m;return q}
 const val=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,{value:v}]))
 const MON=J.mon,inMon=`(I>${Math.min(...MON)-.5}&&I<${Math.max(...MON)+.5})`
 // 밤
 const night=pair(`${decl(['n','h'])}uniform sampler2D ab,fl;uniform Cm flc;uniform float dim,glow,fo,acc,row;
 vec3 at(Cm c,vec3 p){vec3 d=p-c.C;float z=dot(d,c.F);return vec3(dot(d,c.X)/z/c.K.x*.5+.5,(dot(d,c.U)/z+c.K.z)/(c.K.y+c.K.z),z);}
 void main(){if(${inMon})discard;vec4 T=pick(nt,nm,nc,P,I);float far4=pow(length(cam-nc.C)/dist,4.)+1e-3;vec3 n=T.rgb;
  if(I<.5){vec3 v=at(flc,P);vec2 e=min(v.xy,1.-v.xy);float ins=smoothstep(0.,.05,min(e.x,e.y))*step(0.,v.z);vec2 q=vec2(31.-abs(mod(P.x+26.,114.)-57.),-9.-abs(mod(P.y+9.,26.)-13.));
   vec3 k=mix(texture2D(fl,at(flc,vec3(q,0.)).xy).rgb*.7,texture2D(fl,v.xy).rgb*1.15,ins);n=mix(k,n,smoothstep(.03,.95,T.a*far4));n*=smoothstep(60.,28.,abs(P.x-2.5))*smoothstep(56.,22.,P.y);}
  float m=exp(-length((P.xy-vec2(-1.,6.))*vec2(.055,.075))*1.6),pool=1.-smoothstep(9.,24.,length((P.xy-vec2(27.,-.7))*vec2(.9,1.15)));
  vec3 c=n*dim+vec3(.29,.35,.31)*(n*2.2+.02)*m*glow;c*=mix(1.,mix(.34,.96,pool),fo);
  if(acc>0.){vec4 A=pick(ht,hm,hc,P,I);vec3 t=at(hc,P);vec2 e=min(t.xy,1.-t.xy);float rim=smoothstep(0.,.07,e.x)*smoothstep(0.,.09,e.y)*step(0.,t.z)*smoothstep(.02,.9,A.a*(pow(length(cam-hc.C)/dist,4.)+1e-3));
   vec3 L=P-vec3(22.,-.2,0.);float l=(L.x-6.4)/15.6+.5,y=(1.-(L.y/11.05+.5))*1700.,k=(y-338.)/122.,w=1.;if(l>0.&&l<1.&&k>0.&&k<9.&&P.z>.3)w=smoothstep(0.,.22,row*10.4-floor(k)-l);
   vec3 q=mix(texture2D(ab,t.xy).rgb,A.rgb,w);q=q*dim+vec3(.29,.35,.31)*(q*2.2+.02)*m*glow;float hi=dot(q,vec3(.3,.59,.11));q*=mix(1.,mix(.34,.96,pool)*mix(1.,.86,smoothstep(.45,.95,hi)),fo);c=mix(c,q,acc*rim);}
  gl_FragColor=vec4(c,1.);}`,{...plateU('n','nit','i_nit.jpg'),...plateU('h','acc','i_acc.jpg'),ab:{value:tex('i_accb.jpg')},fl:{value:tex('n_c.jpg')},flc:cu('nc'),...val({dim:1,glow:0,fo:0,acc:0,row:0})})
 // 정면(첫 구간)
 const front=(v,FU,REV)=>{const n='f'+v,c=CAMS[n];J.cam[n]={C:c.C,f:c.f,r:c.r,u:c.u,hw:c.sx,up:c.sy,dn:c.sy}
  const q=pair(`${decl(['j','n'])}uniform sampler2D fl;uniform Cm flc;uniform float rev,scr,fade,tm,Us,ef;uniform vec4 box;uniform vec2 dim;${REV}
  void main(){float wl=step(Nn.y,-.5)*step(I,.5);if(I<.5&&wl<.5&&P.y>61.9)discard;vec3 d=P-jc.C;float z=dot(d,jc.F);if(z<=0.)discard;vec2 t=vec2(dot(d,jc.X)/z/jc.K.x*.5+.5,(dot(d,jc.U)/z+jc.K.z)/(jc.K.y+jc.K.z));if(t.x<0.||t.x>1.||t.y<0.||t.y>1.)discard;
   vec2 o=jc.px*mix(1.5,7.,wl);vec4 ok=1.-step(vec4(.5),abs(vec4(texture2D(jm,t+o).r,texture2D(jm,t-o).r,texture2D(jm,t+vec2(o.x,-o.y)).r,texture2D(jm,t+vec2(-o.x,o.y)).r)*255.-I));float s=dot(ok,vec4(.25)),mv=smoothstep(.002,.02,length(cam-jc.C)/dist);
   if(wl>.5)for(int i=0;i<16;i++){float r=float(i)*2.39996;s=min(s,1.-step(.5,texture2D(jm,t+jc.px*(1.+float(i)*.45)*vec2(cos(r),sin(r))).r*255.));}vec2 t2=t;if(s<.99&&wl<.5)t2+=mv*o*1.6*vec2(ok.x-ok.y+ok.z-ok.w,ok.x-ok.y-ok.z+ok.w)/max(1.,s*4.);vec3 a=texture2D(jt,t).rgb,c=mix(a,texture2D(jt,t2).rgb,mv);
   vec3 fb=Us>1.2?texture2D(jt,vec2(t.x,.82),3.).rgb:t.x<.5?texture2D(jt,vec2(.212,t.y),3.).rgb*mix(.45,1.,clamp(t.x/.2,0.,1.)):texture2D(jt,vec2(.79,t.y),3.).rgb;if(wl<.5){vec4 T=pick(nt,nm,nc,P,I);float nv=smoothstep(.01,.5,T.a*(pow(length(cam-nc.C)/dist,4.)+1e-3));vec3 e=P-flc.C;float ez=dot(e,flc.F);vec3 k=I<.5?texture2D(fl,vec2(dot(e,flc.X)/ez/flc.K.x*.5+.5,(dot(e,flc.U)/ez+flc.K.z)/(flc.K.y+flc.K.z))).rgb:c*.6;fb=mix(k,T.rgb*.8,nv)*(I<.5?.55:1.);}
   c=mix(c,fb,mv*(1.-(wl>.5?step(.9,s):smoothstep(.2,.8,s))));c=max(c,vec3(.0275,.0235,.0196));
   vec2 q=vec2(t.x,1.-t.y),e2=min(t,1.-t);float edge=smoothstep(0.,.006+ef,e2.x)*smoothstep(0.,.05,1.-t.y)*smoothstep(0.,.02,t.y);
   float f1=smoothstep(box.w,box.w+.08,q.y),w=vn(P.xy*.055+vec2(tm*.10,tm*.045))*.65+vn(P.xy*.13-vec2(tm*.07,0.))*.35;c*=1.+f1*(w-.5)*.42;
   float m=reveal(q,box,dim,Us,rev,scr)*edge*fade;gl_FragColor=vec4(mix(vec3(.0275,.0235,.0196),c,m),1.);}`,{...plateU('j',n,'i_'+n+'.jpg'),...plateU('n','nit','i_nit.jpg'),fl:{value:tex('n_c.jpg')},flc:cu('nc'),...FU})
  const wg=new PlaneGeometry(400,160).rotateX(Math.PI/2).translate(0,62,78),wn=wg.attributes.position.count;wg.setAttribute('nor',new BufferAttribute(new Float32Array(wn*3).map((_,i)=>i%3==1?-1:0),3));wg.setAttribute('gid',new BufferAttribute(new Uint8Array(wn),1));const w=new Mesh(wg,q.mat);w.frustumCulled=false;q.add(w);return q}
 // 아침 (방향마다 그림이 따로 있다)
 const sets={}
 const load=async v=>{if(sets[v])return sets[v];const N=['0','1','2','k','kb'].map(q=>`d_${v}${q}.jpg`).concat(['d_c.jpg',`d_${v}t.png`,'mon.png']);await Promise.all(N.filter(q=>!IM[q]).map(img))
  const P0=plateU('p',v+'0',N[0]),P1=plateU('q',v+'1',N[1]),P2=plateU('r',v+'2',N[2]),PK=plateU('k',v+'k',N[3]),PB=plateU('b',v+'k',N[4],FL),fu={fl:{value:tex(N[5])},flc:cu('dc')}
  const FILL=`if(I<.5){vec3 d=P-flc.C;float z=dot(d,flc.F);vec2 v=vec2(dot(d,flc.X)/z/flc.K.x*.5+.5,(dot(d,flc.U)/z+flc.K.z)/(flc.K.y+flc.K.z));S=vec4(mix(texture2D(fl,v).rgb,S.rgb/max(S.a,1e-6),smoothstep(.0,.85,Cv)),1.);}`
  const day=pair(`${decl(['p','q','r'])}uniform sampler2D fl;uniform Cm flc;void main(){${sumW(['p','q','r'])}${FILL}gl_FragColor=vec4(S.rgb/max(S.a,1e-6),1.);}`,{...P0,...P1,...P2,...fu})
  const cad=pair(`${decl(['p','q','k','b'])}uniform sampler2D fl;uniform Cm flc;uniform float f,cl;uniform sampler2D L;void main(){bool F=abs(I-${FL}.)<.5;float cut=f*2.1;if(F&&f<.999&&P.z>cut)discard;${sumW(['p','q'])}if(!F)S*=mix(1.,1e-5,(1.-smoothstep(4.6,5.6,length(P.xy-vec2(-17.0,-.5))))*(1.-smoothstep(0.,.5,f)));T=pick(kt,km,kc,P,I);float a=smoothstep(.15,1.,f);if(F)a=1.;S+=vec4(T.rgb*T.a,T.a)*a;if(!F){T=pick(bt,bm,bc,P,I);S+=vec4(T.rgb*T.a,T.a)*(1.-a*.9995);}${FILL}
   vec3 c=S.rgb/max(S.a,1e-6);if(F)c=mix(c,vec3(.910,.584,.180),(1.-smoothstep(0.,.07,cut-P.z))*step(f,.985));if(I>.5&&I<68.5&&P.x<-8.6&&Nn.x<-.3)c=min(c,vec3(.05,.40,.34));if(cl>.3&&I>82.5&&I<88.5&&abs(Nn.z)<.3)discard;
   if(cl>0.&&abs(I-81.)<.5&&P.z>-.05){vec3 e=P-bc.C;float z=dot(e,bc.F);vec2 v=vec2(dot(e,bc.X)/z/bc.K.x*.5+.5,(dot(e,bc.U)/z+bc.K.z)/(bc.K.y+bc.K.z)),m=vec2(21.3973*P.x+.0063*P.y+468.992,.0643*P.x-21.6218*P.y+18.173),t=vec2((m.x+90.)/332.,1.-(m.y+106.)/238.);
   float in_=smoothstep(-88.6,-86.,m.x)*smoothstep(240.,238.2,m.x)*smoothstep(-104.6,-102.,m.y)*smoothstep(129.6,127.,m.y);vec3 q=texture2D(L,t).rgb,pg=vec3(0.);for(int i=0;i<16;i++){float a_=float(i)*2.39996,r_=.05+.17*sqrt(float(i)/16.);vec3 e2=P+vec3(cos(a_)*r_,sin(a_)*r_,0.)-bc.C;float z2=dot(e2,bc.F);pg=max(pg,texture2D(bt,vec2(dot(e2,bc.X)/z2/bc.K.x*.5+.5,(dot(e2,bc.U)/z2+bc.K.z)/(bc.K.y+bc.K.z)),1.5).rgb);}vec3 g=mix(c,pg*.994,in_);g*=mix(vec3(1.),vec3(.44,.49,.55),q.b);g*=mix(vec3(1.),vec3(1.,.58,.50),q.g*.85);g*=mix(vec3(1.),vec3(.15,.17,.20),q.r);c=mix(c,g,cl);}
   gl_FragColor=vec4(c,1.);}`,{...P0,...P1,...PK,...PB,...fu,...val({f:0,cl:0,L:null})},{vertexShader:VS.replace('void main(){','uniform float f;void main(){').replace(/}$/,`if(abs(gid-${FL}.)<.5&&f<.0005)gl_Position=vec4(9.,9.,9.,1.);}`),cen:1})
  return sets[v]={day,cad,P0,tl:tex(N[6]),mon:tex(N[7])}}
 // 선 그림: 물건 번호와 면 방향을 먼저 그려 두고, 달라지는 자리에 선을 긋는다
 const nmM=new ShaderMaterial({vertexShader:VS,fragmentShader:`precision highp float;varying vec3 P;varying vec3 Nn;varying float I;uniform sampler2D t,m;uniform vec3 C,F,X,U,K;void main(){vec3 n=normalize(Nn);vec3 d=P-C;float z=dot(d,F);vec2 v=vec2(dot(d,X)/z/K.x*.5+.5,(dot(d,U)/z+K.z)/(K.y+K.z)),e=min(v,1.-v);float w=step(0.,min(e.x,e.y))*step(0.,z)*(1.-step(.5,abs(texture2D(m,v).r*255.-I)));vec2 o=n.xy/(abs(n.x)+abs(n.y)+abs(n.z));if(n.z<0.)o=(1.-abs(o.yx))*sign(o+1e-6);gl_FragColor=vec4(o*.5+.5,texture2D(t,v).r*w,I/255.);}`,side:DoubleSide,uniforms:{t:{value:null},m:{value:null},C:v3([0,0,0]),F:v3([0,0,0]),X:v3([0,0,0]),U:v3([0,0,0]),K:v3([1,1,1])}}),nmS=new Scene,nm=new Mesh(g,nmM);nm.frustumCulled=false;nmS.add(nm)
 const useLines=s=>{const c=s.P0.pc.value,u=nmM.uniforms;u.t.value=s.tl;u.m.value=s.P0.pm.value;for(const k of 'CFXUK')u[k].value.copy(c[k])}
 return {J,front,night,load,sets,nmS,useLines,see(c,T){G.cam.value.copy(c);G.dist.value=T}}}
