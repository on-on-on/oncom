// 이 페이지에서 내리는 만큼 진행되는 구역: 결과물과 배점(GTQ 1급 → 2급 → GTQi 1급 → 2급) · 시험 절차
{const $=s=>document.querySelector(s),{ease,part,narrow}=Hold,row=$('.subs'),subs=[...row.children],lvs=[...document.querySelectorAll('.lvs')],lv=[...document.querySelectorAll('.lv')];
const F=[[0,.16],[.22,.38],[.52,.68],[.76,.95]],G=[[0,.4],[.25,.65],[.3,.7],[.55,.95]];
Hold.init([
 {n:'score',span:()=>[$('.qh'),lv[0]],len:vh=>vh*(narrow()?1.3:.55),lead:.22,draw:p=>{const n=narrow()&&!Hold.still,m=(v,g='20px')=>n?`translate3d(calc(${-v}*(100% + ${g})),0,0)`:'';
  row.style.transform=m(ease(p,.42,.6),'var(--x) + 4px');lvs[0].style.transform=m(ease(p,.16,.3));lvs[1].style.transform=m(ease(p,.7,.84));lv.forEach((e,i)=>e.style.setProperty('--k',part(p,...(narrow()?F:G)[i])))}},
 Hold.exam()])}
