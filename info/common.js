// 시험 일정 페이지가 쓰는 것: 날짜 계산, 최신 자료 불러오기, 메뉴, 링크
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const web=u=>/^https:\/\//.test(u)?esc(u):'#';
// 오늘은 한국 날짜
const TODAY=window.TODAY||new Date(Date.now()+324e5).toISOString().slice(0,10);
const day=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)},df=s=>Math.round((day(s)-day(TODAY))/864e5);
const md=s=>{const x=day(s);return x.getMonth()+1+'.'+String(x.getDate()).padStart(2,'0')},wd=s=>'일월화수목금토'[day(s).getDay()];
const ARROW='<svg class="ic" aria-hidden="true"><use href="#arr"/></svg>';
// 공개 시험 자료를 읽을 수 있으면 최신으로 바꾼다. 못 읽으면(미리보기 등) data.js 그대로
async function fresh(){
 if(/claude/.test(location.hostname)||self.origin==='null'||window.TODAY)return false;
 try{const d=await(await fetch('https://raw.githubusercontent.com/on-on-on/exam/main/exams.json',{signal:AbortSignal.timeout(4000),cache:'no-cache'})).json(),k=e=>e.cat+e.exam+e.round,m=new Map(DATA.exams.map(e=>[k(e),e]));(d.exams||[]).forEach(e=>e.cat&&e.exam&&m.set(k(e),e));DATA.exams=[...m.values()];return true}catch(e){return false}
}
// ---------- 메뉴와 위 버튼 색
const mb=$('#mb'),mn=$('#menu'),hr=$('.hr');
const hue=()=>{const l=$('#after'),y=hr.getBoundingClientRect().top+22,r=l&&l.getBoundingClientRect();hr.classList.toggle('day',!!l&&!mn.classList.contains('o')&&r.top<=y&&r.bottom>y)};
const menu=o=>{mn.classList.toggle('o',o);hue();mb.ariaExpanded=o;mb.lastElementChild.textContent=o?'닫기':'메뉴'};
mb.addEventListener('click',()=>menu(!mn.classList.contains('o')));
mn.addEventListener('click',e=>e.target.closest('a')&&menu(false));
addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#menu,.hr'))menu(false)});
addEventListener('scroll',hue,{passive:true});addEventListener('resize',hue);hue();
const cap=$("#cap")||{style:{}},shade=()=>{cap.style.opacity=Math.min(1,scrollY/160)};addEventListener('scroll',shade,{passive:true});shade();
// 들어오는 순간에는 버튼 색이나 장면이 처음 모양에서 미끄러지지 않게 전환을 잠깐 멈춘다
const html=document.documentElement;html.classList.add('hold');
const calm=new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>{html.classList.remove('hold');r()})));
// 직접 스크롤하기 전(뒤로 가기, 새로고침으로 보던 자리에 돌아왔을 때)에는 장면을 훑지 않고 그 자리로 바로 간다
let moved=false;['wheel','touchstart','keydown','pointerdown'].forEach(e=>addEventListener(e,()=>moved=true,{passive:true,once:true}));
const photo=u=>Promise.race([new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=u}),new Promise(r=>setTimeout(r,4000))]);
const fonts=l=>Promise.race([Promise.all(l.map(x=>document.fonts.load(x,'가1손'))),new Promise(r=>setTimeout(r,2500))]);
// 모래가 걷혀 화면이 보일 때까지는 움직임을 시작하지 않는다
const veiled=()=>{try{if(window.Sand&&Sand.on)return true;if(parent!==window){if(frameElement&&frameElement.style.visibility==='hidden')return true;if(parent.Sand&&parent.Sand.on)return true}}catch(e){}return false};
const shown=new Promise(r=>{const a=Date.now(),f=()=>!veiled()||Date.now()-a>14000?r():setTimeout(f,60);f()});
// 모래로 넘어오고 넘어가기: 다른 안내 페이지와 같은 방식
if(window.Sand){
 if(Sand.on)Promise.race([document.fonts.load('600 60px Pretendard',$('h1').textContent),new Promise(r=>setTimeout(r,1500))]).then(()=>requestAnimationFrame(()=>{if(scrollY>40)return Sand.fade();const h=$('h1');h.style.color='#f7f3ea';const q=Sand.glyphs(h);h.style.color='';Sand.gather(q,{ms:950,amp:60})}));
 // 과정·공고 목록은 자료를 새로 읽으면 다시 그려지므로 문서 전체에서 받는다
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="../"]');if(!a||!Sand.plain(e))return;const h=a.getAttribute('href'),home=h.startsWith('../index.html');let up=null;
  try{up=parent!==window&&(home?parent.__back:parent.__go)}catch(e){}
  if(up){e.preventDefault();home?up(a.hash.slice(1)):up(h.split('/')[1],a.hash);return}
  if(home&&!Sand.can())return;e.preventDefault();Sand.leave(Sand.texts(document.body),()=>location.href=a.href)});
}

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
