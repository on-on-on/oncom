// 모니터 장면 아래의 구역들도 내리는 만큼 진행된다. 일곱 과목이 같이 쓴다.
// 아래 내용 전체를 겹겹의 sticky 상자로 감싸 구역마다 한 번씩 화면에 머물게 하고, 머무는 동안의 스크롤을 그 구역의 진행(0~1)으로 쓴다. 되돌리면 되감긴다.
// Hold.init([{n:이름, span:()=>[맨 위 요소, 맨 아래 요소], len:화면높이=>머무는 길이, lead:미리 시작하는 길이(화면 높이의 몇 배), measure, draw:p=>{}}])
window.Hold=(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>document.querySelector(s),clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),part=(p,a,b)=>clamp((p-a)/(b-a),0,1),ease=(p,a=0,b=1)=>{const t=part(p,a,b);return t*t*(3-2*t)};
const narrow=()=>innerWidth<900,vhOf=()=>$('#stage').clientHeight;
let SEC=[],run,core,boxes=[],t0=0;
function fit(){
 SEC.forEach(s=>s.measure&&s.measure());const vh=vhOf(),c=core.getBoundingClientRect().top,H=core.offsetHeight,up=narrow()?70:88,dn=24;let add=0,prev=-1;
 SEC.forEach((s,i)=>{const [a,b]=s.span(),t=a.getBoundingClientRect().top-c,e=b.getBoundingClientRect().bottom-c,h=e-t;
  // 다 들어가면 가운데, 넘치면 아래 끝을 맞춘다
  let o=h<=vh-up-dn?t-Math.max(up,(vh-h)/2):h<=vh-up+30?t-up:e-vh+dn;
  s.o=prev=Math.max(prev+1,Math.round(clamp(o,0,H-vh)));s.at=s.o+add;s.size=Math.round(s.len(vh));add+=s.size;
  boxes[i][0].style.top=-s.at+'px';boxes[i][1].style.height=H+add+'px'});
}
function tick(t){const dt=Math.min(.05,(t-t0)/1000);t0=t;const y=-run.getBoundingClientRect().top,vh=vhOf();
 if(y>-vh*1.2)for(const s of SEC){const l=vh*(s.lead||0),want=clamp((y-s.at+l)/(s.size+l||1),0,1);
  if(s.p===undefined)s.p=want;else if(s.p===want&&s.done)continue;
  s.p=Math.abs(want-s.p)<.0006?want:s.p+(want-s.p)*(1-Math.exp(-dt*14));s.done=s.p===want;s.draw(s.p)}
 requestAnimationFrame(tick)}
const redraw=()=>SEC.forEach(s=>{s.measure&&s.measure();s.draw(still?1:s.p||0)});
function init(list){SEC=list;
 if(still){document.documentElement.classList.add('still');redraw();new ResizeObserver(redraw).observe($('#stage'));return}
 run=document.createElement('div');core=document.createElement('div');run.id='run';core.className='hold';$('#study').before(run);run.append(core);
 for(const s of ['#study','#exam','#cert','#class','footer'])$(s)&&core.append($(s));
 // 안쪽 상자가 먼저 머물고, 풀리면 바깥 상자가 머문다
 let el=core;SEC.forEach(()=>{const b=document.createElement('div');b.className='hold';el.replaceWith(b);b.append(el);boxes.push([el,b]);el=b});el.classList.remove('hold');
 fit();redraw();const ro=new ResizeObserver(()=>{fit();SEC.forEach(s=>s.done=false)});ro.observe(core);ro.observe($('#stage'));
 document.fonts.ready.then(()=>{fit();redraw();if(location.hash)setTimeout(()=>go(location.hash.slice(1)),60)});
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&go(a.hash.slice(1),true))e.preventDefault()});
 requestAnimationFrame(tick)}
// 메뉴의 '수강 안내'처럼 안쪽 자리로 갈 때는 머무는 길이만큼 더해 준다
function go(id,smooth){const e=document.getElementById(id);if(!e||!run||!run.contains(e))return false;
 const o=e.getBoundingClientRect().top-core.getBoundingClientRect().top;let y=o;SEC.forEach(s=>{if(s.o<o)y+=s.size});
 scrollTo({top:run.offsetTop+y,behavior:smooth?'smooth':'instant'});return true}
// 탭을 눌렀을 때: 그 구역의 진행이 p인 자리로
function to(n,p){const s=SEC.find(s=>s.n===n);if(!s||still)return;const l=vhOf()*(s.lead||0);scrollTo({top:run.offsetTop+s.at-l+(s.size+l)*p,behavior:'smooth'})}
// ---------- 자주 쓰는 구역
// 그림 한 장: 폰과 PC의 크기를 따로 받아 그린다
function scene(n,sel,wide,phone,paint,len,lead=.1){const v=$(sel),g=v.getContext('2d');let k=1,cw=0,z;
 return{n,span:()=>narrow()?[v.closest('.qz'),v]:[v.closest('.gain'),v.closest('.gain')],len:vh=>vh*len,lead,
  measure(){const s=narrow()?phone:wide,w=v.clientWidth,d=Math.min(devicePixelRatio||1,3);if(w===cw&&s===z)return;cw=w;z=s;v.style.aspectRatio=s.join('/');k=Math.min(2.4,w*d/s[0]);v.width=Math.round(s[0]*k);v.height=Math.round(s[1]*k)},
  draw(p){g.setTransform(k,0,0,k,0,0);paint(g,narrow(),p)}}}
const exam=()=>({n:'exam',span:()=>[$('#exam h2'),$('#way')],len:vh=>vh*.42,lead:.3,draw:p=>$('#way').style.setProperty('--t',part(p,0,.94).toFixed(4))});
return{still,init,redraw,go,to,scene,exam,part,ease,narrow,get SEC(){return SEC},get run(){return run}}
})();

// 아래로 스크롤 안내. 누르면 다음 내용까지 내려가고, 손을 대면 멈춘다
{const lead=document.querySelector('.lead'),next=document.querySelector('.facts');if(lead&&next){
const d=document.createElement('button'),fx=document.createElement('div'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;d.type='button';d.className='dn';d.innerHTML='<span>아래로 스크롤</span><svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="21.4"/><path d="M16.5 19.8l5.5 5.5 5.5-5.5"/></svg>';d.setAttribute('aria-label','아래로 스크롤');fx.className='dnf';
const say=lead.querySelector('p'),show=()=>{fx.classList.toggle('off',scrollY>30);if(say)say.classList.toggle('up',innerWidth>=900&&say.getBoundingClientRect().top<84)};
const hero=document.querySelector('.hero'),place=()=>{if(hero&&innerWidth>=900){if(d.parentNode!==hero)hero.append(d);fx.remove()}else{if(d.parentNode!==fx)fx.append(d);if(!fx.isConnected)document.body.append(fx)}};
place();show();new ResizeObserver(place).observe(lead);document.fonts.ready.then(place);addEventListener('scroll',show,{passive:true});
let id=0;const halt=()=>{cancelAnimationFrame(id);id=0};['wheel','touchstart','keydown','pointerdown'].forEach(n=>addEventListener(n,halt,{passive:true}));
d.addEventListener('click',()=>{halt();const a=scrollY,b=a+next.getBoundingClientRect().top-(innerWidth<900?84:104);if(still){scrollTo({top:b,behavior:'instant'});return}let s=0;const f=t=>{s=s||t;const v=Math.min(1,(t-s)/1300),e=v<.5?2*v*v:1-2*(1-v)*(1-v);scrollTo({top:a+(b-a)*e,behavior:'instant'});id=v<1?requestAnimationFrame(f):0};id=requestAnimationFrame(f)})}}

// PC: 오른쪽 위 버튼 뒤로 지나가는 글자와 링크는 버튼에 닿기 직전에 흐려진다. 폰은 버튼 뒤에 깐 띠가 이 일을 한다
(()=>{const hr=document.querySelector('.hr');if(!hr)return;const U='.btn,.lnk,.n,dd,.two',A='section.wrap,#after,#yr,#jb,.gs,.gd,.nx,footer',R=document.createRange();let list=[],on=new Set,q=0;
const find=()=>{list=[];document.querySelectorAll(A).forEach(s=>s.querySelectorAll('*').forEach(e=>{if(e.closest('.lead,svg,.scr,#stage')||e.parentElement.closest(U))return;if(e.matches(U)||[...e.childNodes].some(n=>n.nodeType===3&&n.data.trim()))list.push(e)}))};
const off=e=>{e.style.removeProperty('opacity');e.style.removeProperty('pointer-events');on.delete(e)};
const run=()=>{q=0;if(innerWidth<900){on.forEach(off);return}const b=hr.getBoundingClientRect();
 for(const e of list){let r=e.getBoundingClientRect();if(r.top>b.bottom+12||r.bottom<b.top-40||!r.width){if(on.has(e))off(e);continue}
  if(!e.matches('.btn')){R.selectNodeContents(e);r=R.getBoundingClientRect()}
  if(r.right<b.left-6||r.left>b.right+6){if(on.has(e))off(e);continue}
  const v=Math.min(1,Math.max(0,(r.top-b.bottom+6)/12));if(v===1){if(on.has(e))off(e);continue}
  e.style.setProperty('opacity',v.toFixed(2),'important');e.style.setProperty('pointer-events',v<.5?'none':'auto');on.add(e)}};
const ask=()=>{q=q||requestAnimationFrame(run)};find();ask();addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);addEventListener('load',()=>{find();ask()});
new MutationObserver(m=>{if(m.some(x=>x.addedNodes.length)){find();ask()}}).observe(document.body,{childList:true,subtree:true})})();
