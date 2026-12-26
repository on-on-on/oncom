{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],T=Trip,cl=(v,a,b)=>Math.min(b,Math.max(a,v));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,trip=$('#trip'),stage=$('#stage'),vid=$('#vid'),hd=$('.hd'),els=$$('[data-t]').map(e=>({e,t:e.dataset.t.split(' ').map(Number),tn:e.dataset.n&&e.dataset.n.split(' ').map(Number),fix:e.classList.contains('shd')||e.classList.contains('tag')}));
const STOP=[0,3.45,5.8,8.5,T.END];// 움직임을 줄인 화면에서는 이 다섯 자리만 보여 준다
let cur=0,last=-1,lit=0,litAt=0,hold=null,first=1;
T.init($('#cv'),vid,()=>{last=-1;boot()});
// 스크롤 길이 → 장면 시간. 읽을 것이 있는 자리는 더 오래 머문다 [장면 시간, 그 앞까지의 빠르기]
const MAP=[[0,0]];for(const[u,w]of[[.75,.8],[3.2,1],[3.75,2.1],[5.4,1],[6.1,1.9],[8.1,1],[8.85,2.1],[11.1,1],[T.END,.9]]){const p=MAP[MAP.length-1];MAP.push([u,p[1]+(u-p[0])*w])}
const LEN=MAP[MAP.length-1][1],conv=(v,a,b)=>{let i=0;while(i<MAP.length-2&&v>MAP[i+1][a])i++;const p=MAP[i],q=MAP[i+1];return p[b]+(v-p[a])*(q[b]-p[b])/(q[a]-p[a])};
const vhOf=()=>stage.clientHeight,len=()=>LEN*vhOf()*(T.nar?.6:.68),toY=u=>conv(u,0,1)/LEN*len();
let laid=[0,0];function lay(){laid=[stage.clientWidth,stage.clientHeight];const ch=T.size(stage),b=document.body.classList;b.toggle('nar',T.nar);const r=vhOf()/stage.clientWidth;b.toggle('low',vhOf()<600);b.toggle('short',r<1.95);b.toggle('tight',r>.645);trip.style.height=vhOf()+len()+'px';
 const S=T.ST;$$('.st').forEach((e,i)=>{if(T.nar){e.style.left='';e.style.top='auto'}else{e.style.left=i?S.x[i]+26+'px':'';if(!i)e.style.left='var(--ed)';e.style.top=S.y[i]+22+'px'}});
 $$('.sn').forEach((e,i)=>{e.style.left=i?S.x[i]+12+'px':'var(--x)';e.style.top=S.y[i]+8+'px'});
 if(T.nar){let b=parseFloat(getComputedStyle($('.nt')).bottom)+34;$$('.st').reverse().forEach(e=>{e.style.bottom=b+'px';b+=e.offsetHeight})}else $$('.st').forEach(e=>e.style.bottom='');
 last=-1;if(ch)boot()}
function boot(){T.first().then(()=>{last=-1;window.__first=1;return T.rest()}).then(()=>{last=-1;window.__ok=1}).catch(e=>console.error(e))}
// 태블릿 속 강의 영상: 책상이 보이는 동안만 돈다
let play=false;function film(u){play=u>3.7&&u<6.7;if(u>1.2&&vid.preload=='none'){vid.preload='auto';vid.load()}if(play&&vid.paused&&!still)vid.play().catch(()=>{});else if(!play&&!vid.paused)vid.pause()}
const vis=(o,k,v)=>{if(o[k]!==v){o[k]=v;return true}return false};
function words(u,li){for(const o of els){const{e,t:t1,tn,fix}=o,t=T.nar&&tn||t1,a=t[0]<-1?(bySand&&e.tagName=='H1'?1:li):T.ez(u,t[0],t[1]),b=1-T.ez(u,t[2],t[3]),v=Math.round(a*b*250)/250,on=v>.01;
  if(vis(o,'on',on))e.style.visibility=on?'visible':'hidden';if(!on)continue;if(vis(o,'v',v))e.style.opacity=v;if(!fix){const y=((1-a)*16-(1-b)*10).toFixed(1);if(vis(o,'y',y))e.style.transform=y==0?'none':`translate3d(0,${y}px,0)`}}
 const g=$('.tag');if(u>7.4&&u<9.1){const z=$('.tag.st1'),c=T.spot('sta',u)[0],l=(T.nar?22:46)*T.ez(u,7.7,7.95);z.style.setProperty('--h',l+'px');z.style.visibility=c[1]-l-z.offsetHeight-7<(T.nar?62:6)?'hidden':'';z.style.transform=`translate(${c[0]}px,${c[1]-l-z.offsetHeight-7}px)`;const q=T.spot('win',u),x=(q[0][0]+q[1][0])/2,y=(q[0][1]+q[1][1])/2,h=(T.nar?20:58)*T.ez(u,7.55,7.8);g.style.setProperty('--h',h+'px');g.style.transform=`translate(${x}px,${y-h-g.offsetHeight-7}px)`}
 if(T.nar&&u>4.7&&u<6.4){const p=$$('.ph'),q=T.tab(u),r=T.desk(u,[.5,.8635]);p[0].style.top=Math.max(q[0][1]-Math.max(46,vhOf()*.062),0)+'px';p[1].style.top=Math.min(r[1],vhOf()-78)+'px'}
 const day=u>1.4&&u<2.18&&li>.9||u>9.3&&u<9.98;hd.classList.toggle('day',day);hue(day)}
function read(){const r=trip.getBoundingClientRect();return conv(cl(-r.top/len(),0,1)*LEN,1,0)}
// 앞 화면의 모래가 아직 도는 동안에는 불을 켜지 않고, 제목만 먼저 보인다
let bySand=!!(window.Sand&&Sand.on);const busy=()=>{try{if(parent!==window&&parent.Sand&&parent.Sand.on){bySand=true;return true}}catch(e){}return false};
// 움직이는 동안 한 장 그리는 간격을 재서, 계속 느리면 선명도를 한 단계 낮춘다
// 낮춰도 빨라지지 않으면(절전 모드로 30장만 그리는 폰 등) 원래대로 돌리고 더 재지 않는다
let pt=0,cnt=0,sum=0,was=0,done=false;function pace(t){const d=t-pt;pt=t;if(done||d>120||!window.__ok||hold!==null)return;cnt++;sum+=d;if(cnt<24)return;const m=sum/cnt;cnt=sum=0;if(was){if(m>was*.88){T.sharp();done=true;return}was=0}if(m>22&&T.ease())was=m}
let seen=0,t0=0;function tick(t){busy();if(stage.clientHeight===laid[1]&&stage.clientWidth===laid[0])seen=read();const dt=Math.min(.05,(t-t0)/1000);t0=t;const want=hold!==null?hold:still?STOP.reduce((a,b)=>Math.abs(b-read())<Math.abs(a-read())?b:a):read();
 if(hold!==null||still||first||Math.abs(want-cur)>3.4){cur=want;first=0}else cur=Math.abs(want-cur)<.0006?want:cur+(want-cur)*(1-Math.exp(-dt*9));
 // 처음 들어오면 불이 켜진다
 if(window.__first&&!window.__wait&&!busy()){if(!litAt)litAt=t;const l=still||cur>.4?1:T.ez((t-litAt)/1000,.35,1.75);lit=Math.max(lit,l)}
 const key=cur+lit*100;if((key!==last||play&&T.fresh())&&trip.getBoundingClientRect().bottom>0){last=key;pace(t);T.draw(cur,lit);film(cur);words(cur,T.lin(lit,.45,1))}
 requestAnimationFrame(tick)}
window.__at=v=>{hold=v;last=-1};
// ---------- 메뉴
const mb=$('#mb'),mn=$('#menu'),hr=$('.hr');let dayNow=false;function hue(d){if(d!==undefined)dayNow=d;const s=stage.getBoundingClientRect();hr.classList.toggle('day',dayNow&&s.bottom>60&&!mn.classList.contains('o'))}
const menu=o=>{mn.classList.toggle('o',o);hue();mb.ariaExpanded=o;mb.lastElementChild.textContent=o?'닫기':'메뉴'};
mb.addEventListener('click',()=>menu(!mn.classList.contains('o')));mn.addEventListener('click',e=>e.target.closest('a')&&menu(false));
addEventListener('keydown',e=>e.key==='Escape'&&menu(false));addEventListener('scroll',()=>hue(),{passive:true});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#menu,.hr'))menu(false)});
// 오시는 길로 바로 가기
const WAY=8.5,go=(h,smooth)=>{const y=trip.offsetTop+(h=='#way'?toY(WAY):0);scrollTo({top:y,behavior:smooth?'smooth':'instant'})};
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#way"],a[href="#top"]');if(a){e.preventDefault();first=1;go(a.hash);history.replaceState(history.state,'',a.hash=='#way'?'#way':location.pathname+location.search)}});
// '아래로 스크롤'을 누르면 다음 장면까지 천천히 내려간다. 손을 대면 바로 멈춘다
let glide=0;const halt=()=>{cancelAnimationFrame(glide);glide=0};['wheel','touchstart','keydown','pointerdown'].forEach(n=>addEventListener(n,halt,{passive:true}));
$$('.dn').forEach(d=>d.addEventListener('click',()=>{halt();const a=scrollY,b=trip.offsetTop+toY(+d.dataset.to||T.END);if(still){scrollTo({top:b,behavior:'instant'});return}let s=0;const f=t=>{s=s||t;const v=Math.min(1,(t-s)/3000),e=v<.5?2*v*v:1-2*(1-v)*(1-v);scrollTo({top:a+(b-a)*e,behavior:'instant'});glide=v<1?requestAnimationFrame(f):0};glide=requestAnimationFrame(f)}));
lay();new ResizeObserver(()=>{const u=seen;lay();if(Math.abs(u-read())>.02&&u>.05&&u<T.END)scrollTo({top:trip.offsetTop+toY(u),behavior:'instant'})}).observe(stage);
if(location.hash=='#way'){history.scrollRestoration='manual';go('#way');window.__sandAt=$('#wayh')}
addEventListener('hashchange',()=>{if(location.hash=='#way'){first=1;go('#way')}});
requestAnimationFrame(tick);
// 이 페이지가 홈페이지 폴더(about) 밖에서 따로 열렸을 때는 각 페이지 주소로 잇는다
const INSIDE=/\/about\//.test(location.pathname),ART={},keyOf=a=>a.getAttribute('href').split('/')[1];
if(!INSIDE)$$('a[href^="../"]').forEach(a=>{const h=a.getAttribute('href'),k=ART[keyOf(a)];a.href='https://claude.ai/artifact/'+(k||'R5kqWrHr675e4uavet7VPT'+h.slice(13));a.target='_blank';a.rel='noopener'});
// ---------- 모래로 넘어오고 넘어가기
if(window.Sand){
 if(Sand.on){window.__wait=1;const way=location.hash=='#way';(way?new Promise(r=>setTimeout(r,500)):Promise.race([document.fonts.load('600 60px Pretendard','할 줄'),new Promise(r=>setTimeout(r,1500))])).then(()=>requestAnimationFrame(()=>{(way?Sand.fade():Sand.gather(Sand.glyphs($('h1')),{ms:1400,amp:70,out:560})).then(()=>window.__wait=0)}))}
 if(INSIDE)$$('a[href^="../"]:not([href^="../index.html"])').forEach(a=>a.addEventListener('click',e=>{if(!Sand.plain(e))return;e.preventDefault();let up=null;try{up=parent!==window&&parent.__go}catch(e){}if(up)up(keyOf(a),a.hash);else Sand.leave(Sand.texts(document.body),()=>location.href=a.href)}));
 if(INSIDE)$$('a[href^="../index.html"]').forEach(a=>a.addEventListener('click',e=>{if(!Sand.plain(e))return;let up=null;try{up=parent!==window&&parent.__back}catch(e){}if(up){e.preventDefault();up(a.hash.slice(1));return}if(!Sand.can())return;e.preventDefault();Sand.leave(Sand.texts(document.body),()=>location.href=a.href)}));
}
}
