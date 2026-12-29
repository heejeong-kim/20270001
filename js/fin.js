/* 15주차 맨 아래 인사: 보일 때만 움직이고 버튼으로 멈춤 */
{
const f=document.getElementById('fin'),b=document.getElementById('finstop');
b.onclick=()=>{const t=f.classList.toggle('still')?'움직임 켜기':'움직임 멈추기';b.title=t;b.setAttribute('aria-label',t)};
new IntersectionObserver(([e])=>f.classList.toggle('on',e.isIntersecting),{threshold:.2}).observe(f);
}
