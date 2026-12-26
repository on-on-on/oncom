{
const $=s=>document.querySelector(s),clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---------- 시험 과목: 스크롤한 만큼 세 프로그램이 차례로 완성된다
const work=$('#work'),stage=$('#stage'),desk=$('#desk'),cv=$('#sheet'),ctx=cv.getContext('2d'),light=$('#light'),fade=$('#fade'),jobs=[...document.querySelectorAll('#jobs li')],title=$('#work h2');
// 모니터 화면(1590×900)을 책상 그림 속 모니터에 맞추는 값
const CAM={w:{src:'desk_fw.jpg',up:400,w:2560,h:1440,m:[[.7840550,.0295093,656.67627],[0,.7964917,75.602097],[0,2.3054152e-5,1]]},p:{src:'desk_fp.jpg',up:600,w:1260,h:2730,m:[[.7350847,.0236266,45.607609],[0,.7675577,575.996033],[0,3.7502552e-5,1]]}};
const END=4.05,TX=[250,250,650];
let place=null,ph=false,cur=still?END:0,last=-1,seen=0,lit=-1;
function layout(){
 const vw=stage.clientWidth,vh=stage.clientHeight,list=vw<1100||vw/vh<1.15,bar=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar'))||0;
 ph=vw<700;stage.className=list?'list':'lines';
 const cam=ph?CAM.p:CAM.w,at=(x,y,s)=>{const m=cam.m,d=m[2][1]*y+1;return[(m[0][0]*x+m[0][1]*y+m[0][2])/d*s,(m[1][1]*y+m[1][2])/d*s]};
 let W,L,T;
 if(!list){W=clamp((vh-90)*16/9,vw,vw*1.1);L=(vw-W)/2;T=clamp(vh*.1,84,120);title.style.top=clamp(vh*.05,26,60)+'px'}
 else{
  const avail=vh-bar,flat=vh<480,ht=clamp(avail*.035,14,40),top0=ph?68:0,min=flat?14:Math.max(ht,top0)+58;title.style.top=Math.max(ht,top0)+'px';title.style.display=flat?'none':'';
  const mh=w=>{const s=w/cam.w;return at(0,900,s)[1]-at(0,0,s)[1]};
  W=ph?vw:vw*1.75;let lh=52*2+102;
  if(avail-16-lh-min-mh(W)<8){stage.classList.add('mini');lh=88;W*=Math.min(1,(avail-16-lh-min-12)/mh(W))}
  const s=W/cam.w,a=at(0,0,s)[1],b=at(0,900,s)[1],free=avail-16-lh-min-(b-a);
  T=min+Math.max(0,free)*.3-a;L=ph&&W===vw?0:vw/2-at(795,450,s)[0];
  const jt=Math.min(avail-16-lh,T+b+Math.max(12,free*.6));$('#jobs').style.top=jt+'px';
  fade.style.height=vh-(T+b)-10+'px';fade.style.background=`linear-gradient(rgba(7,6,5,0),rgba(7,6,5,.92) ${clamp(jt-(T+b),30,170)}px,#070605 60%)`;
 }
 const s=W/cam.w,H=cam.h*s;
 if(!list){const gap=T+H;fade.style.height=vh-gap+Math.min(180,vh*.2)+'px';fade.style.background=gap<vh?`linear-gradient(rgba(7,6,5,0),#070605 ${Math.min(180,vh*.2)}px)`:'none'}
 if(!desk.src.endsWith(cam.src))desk.src=cam.src;
 desk.style.cssText=`left:${L}px;top:${T-cam.up*s}px;width:${W}px;height:${H+cam.up*s}px`;
 const m=cam.m;cv.style.width='1590px';cv.style.height='900px';
 // 원근 변환(확대·이동 포함)
 const a=i=>[m[0][i]*s+L*m[2][i],m[1][i]*s+T*m[2][i],m[2][i]],[c0,c1,c2]=[a(0),a(1),a(2)];
 cv.style.transform=`matrix3d(${c0[0]},${c0[1]},0,${c0[2]},${c1[0]},${c1[1]},0,${c1[2]},0,0,1,0,${c2[0]},${c2[1]},0,${c2[2]})`;
 const k=clamp((at(1590,0,s)[0]-at(0,0,s)[0])/1590*Math.min(devicePixelRatio||1,3)*1.08,.4,2);cv.width=Math.round(1590*k);cv.height=Math.round(900*k);
 // 설명 줄: 글은 제자리에 있고 점은 화면 속 결과물을 따라간다
 place=null;jobs.forEach(li=>[...li.children].forEach(e=>e.style.cssText=''));
 if(!list){const X=parseFloat(getComputedStyle(title).left),el=at(0,450,s)[0]+L-X-42,er=vw-X-(at(1590,450,s)[0]+L)-42;
  jobs.forEach((li,i)=>{const lf=li.classList.contains('l'),y=at(795,TX[i],s)[1]+T;li.lastElementChild.style.cssText=`${lf?'left':'right'}:${X}px;top:${y+14}px;width:${lf?el:er}px`});
  place=p=>jobs.forEach((li,i)=>{const[r,d]=li.children,lf=li.classList.contains('l'),q=Suite.pin(i,p),y=at(795,TX[i],s)[1]+T,x=at(q[0],TX[i],s)[0]+L;
   r.style.cssText=lf?`left:${X}px;width:${x-X}px;top:${y-.75}px`:`left:${x}px;right:${X}px;top:${y-.75}px`;d.style.cssText=`left:${x}px;top:${y}px`})}
 // 스크롤 길이
 work.style.height=still?'':vh+END*vh*(ph?.86:.98)+'px';last=-1;
}
function paint(p){
 const k=cv.width/1590;ctx.setTransform(k,0,0,k,0,0);Suite.draw(ctx,ph,Math.min(p,4));place&&place(p);
 const now=p>=3.3?9:clamp(Math.floor(p-.03)+1,1,3);
 if(now!==lit){lit=now;jobs.forEach((li,i)=>{li.classList.toggle('all',now===9);li.classList.toggle('on',i+1===now);li.classList.toggle('past',i+1<now&&now!==9)})}
}
let t0=0;
window.__at=v=>{hold=v;last=-1};let hold=null;
function tick(t){
 const dt=Math.min(.05,(t-t0)/1000);t0=t;
 const r=work.getBoundingClientRect(),vh=stage.clientHeight;
 if(r.top<innerHeight&&r.bottom>0){
  const want=hold!==null?(cur=hold):still?END:clamp(-r.top/(r.height-vh),0,1)*END;
  cur=Math.abs(want-cur)<.0008?want:cur+(want-cur)*(1-Math.exp(-dt*10));
  if(cur!==last){last=cur;paint(cur)}
  light.style.opacity=still?1:clamp(1.05-r.top/innerHeight*.95,.18,1);
 }
 requestAnimationFrame(tick);
}
let vw0=0,vh0=0;const fit=()=>{const w=stage.clientWidth,h=stage.clientHeight;if(w===vw0&&h===vh0)return;vw0=w;vh0=h;layout()};
fit();new ResizeObserver(fit).observe(stage);
document.fonts?.load('600 20px Pretendard','가1').then(()=>Promise.all(['500 20px Mono','500 20px Doc','700 20px Doc'].map(f=>document.fonts.load(f,'A가')))).then(()=>{last=-1;__shot();window.__ok=1});
requestAnimationFrame(tick);
// ---------- 출제 문항: 결과물 그림과 배점 막대
{const subs=[...document.querySelectorAll('.sub')],BG=['#e9e6e0','#0b100e','#e9e6e0'];
 const shot=()=>subs.forEach((s,i)=>{const v=s.firstElementChild,g=v.getContext('2d'),k=960;g.setTransform(1,0,0,1,0,0);g.fillStyle=BG[i];g.fillRect(0,0,960,600);
  if(i===0)g.setTransform(.8,0,0,.8,80,44);else if(i===1)g.setTransform(.604,0,0,.604,0,28);else g.setTransform(.54,0,0,.54,48,57);Suite.still(g,i)});
 shot();window.__shot=shot;
}
// ---------- 메뉴
const mb=$('#mb'),mn=$('#menu'),hr=$('.hr'),dark=['.top','#work','footer'].map($),hue=()=>{const y=hr.getBoundingClientRect().top+22;hr.classList.toggle('day',!mn.classList.contains('o')&&!dark.some(e=>{const r=e.getBoundingClientRect();return r.top<=y&&r.bottom>y}))},menu=o=>{mn.classList.toggle('o',o);hue();mb.ariaExpanded=o;mb.lastElementChild.textContent=o?'닫기':'메뉴'};
mb.addEventListener('click',()=>menu(!mn.classList.contains('o')));
mn.addEventListener('click',e=>e.target.closest('a')&&menu(false));
addEventListener('keydown',e=>e.key==='Escape'&&menu(false));addEventListener('scroll',hue,{passive:true});addEventListener('resize',hue);hue();
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#menu,.hr'))menu(false)});
const INSIDE=true,keyOf=a=>a.getAttribute('href').split('/')[1];
// ---------- 모래로 넘어오고 넘어가기
if(window.Sand){
 if(Sand.on)Promise.race([document.fonts.load('600 60px Pretendard','ITQ'),new Promise(r=>setTimeout(r,1500))]).then(()=>requestAnimationFrame(()=>scrollY<40&&!location.hash?Sand.gather((h=>{h.style.color='#f7f3ea';const q=Sand.glyphs(h);h.style.color='';return q})($('h1')),{ms:1400,amp:70,out:560}):Sand.fade()));
 if(INSIDE)document.querySelectorAll('a[href^="../"]:not([href^="../index.html"])').forEach(a=>a.addEventListener('click',e=>{if(!Sand.plain(e))return;e.preventDefault();
  // 다른 안내 페이지: 랜딩 위에 열려 있으면 랜딩이 갈아 끼운다
  let up=null;try{up=parent!==window&&parent.__go}catch(e){}if(up)up(keyOf(a),a.hash);else Sand.leave(Sand.texts(document.body),()=>location.href=a.href)}));
 if(INSIDE)document.querySelectorAll('a[href^="../index.html"]').forEach(a=>a.addEventListener('click',e=>{if(!Sand.plain(e))return;
  // 랜딩 위에 열려 있으면 랜딩에게 맡긴다(페이지를 새로 열지 않음)
  let up=null;try{up=parent!==window&&parent.__back}catch(e){}if(up){e.preventDefault();up(a.hash.slice(1));return}
  if(!Sand.can())return;e.preventDefault();Sand.leave(Sand.texts(document.body),()=>location.href=a.href)}));
}
}
