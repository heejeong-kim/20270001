/* 예시 작품 페이지: 주소 끝의 번호(#work-1 ~ #work-5)에 맞는 물건을 보여 줌 */
{
const QS=['물건이 나를 찾게 되면, 나는 무엇을 덜 챙기게 될까','돌보는 때를 알려 주면, 돌보는 마음도 자랄까','내 기분을 물건이 먼저 알아도 괜찮을까','잃어버리지 않는 것이 늘 좋은 일일까','깨는 시간을 물건에 맡겨도 괜찮을까'];
const draw=()=>{const i=Math.min(5,Math.max(1,+(location.hash.match(/\d/)||[1])[0])),w=SAMPLE[i];document.title=w.t;$('u').textContent='https://'+w.a+'/';$('n').textContent=w.id;$('t').textContent=w.t;$('d').textContent=w.d;$('q').textContent=QS[i-1];$('v').innerHTML=`<svg viewBox="40 40 330 320">${SAMPLE_DRAWINGS[i-1]}</svg>`};
addEventListener('hashchange',draw);draw();
}
