// 이 페이지에서 내리는 만큼 진행되는 구역: 필기 영상(옆으로 넘어감) · CBT(이론 → 문제 → 답) · 시험 절차
{const $=s=>document.querySelector(s),{part,ease,narrow}=Hold,rail=$('.rail'),pick=$('.pick'),scr=$('.scr');let far=0;
Hold.init([
 {n:'video',span:()=>[$('.sh h2'),$('.cap')],len:()=>far*(narrow()?1:.8),measure(){far=Math.max(0,rail.scrollWidth-$('.vids').clientWidth);scr.style.setProperty('--w',scr.clientWidth+'px')},draw:p=>{if(!Hold.still)rail.style.transform=`translate3d(${-far*p}px,0,0)`}},
 {n:'cbt',span:()=>[$('.cbt'),$('.cbt')],len:vh=>vh*(narrow()?.62:.6),lead:.12,draw:p=>{
  scr.style.setProperty('--go',ease(p,.04,.5).toFixed(4));pick.style.setProperty('--a',ease(p,.58,.88).toFixed(4));pick.style.setProperty('--b',part(p,.86,.94).toFixed(3))}},
 Hold.exam()])}
