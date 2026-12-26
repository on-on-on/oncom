// 이 페이지에서 내리는 만큼 진행되는 구역: 결과물과 배점(한글 → 엑셀 → 파워포인트) · 시험 절차
{const $=s=>document.querySelector(s),{ease,part,narrow}=Hold,row=$('.subs'),subs=[...row.children],tabs=[...document.querySelectorAll('.tabs button')];
const F=[[0,.2],[.3,.54],[.66,.95]],G=[[0,.36],[.32,.66],[.62,.96]];
Hold.init([
 {n:'score',span:()=>[$('.qh'),row],len:vh=>vh*(narrow()?1.15:.62),lead:.22,draw:p=>{const x=ease(p,.22,.42)+ease(p,.56,.76);
  row.style.transform=narrow()&&!Hold.still?`translate3d(calc(${-x}*(100% + var(--x) + 4px)),0,0)`:'';subs.forEach((s,i)=>s.style.setProperty('--k',part(p,...(narrow()?F:G)[i])));tabs.forEach((t,i)=>t.ariaSelected=i===Math.round(x))}},
 Hold.exam()]);
tabs.forEach((t,i)=>t.addEventListener('click',()=>Hold.to('score',[.2,.52,.97][i])))}
