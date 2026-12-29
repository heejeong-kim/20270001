/* 수업 소개(OT) 페이지를 그리고, 오른쪽 아젠다에 큰 제목을 순서대로 넣음 */
{
$('week').innerHTML=OT()+`<div class="go" role="navigation" aria-label="처음과 1주차"><a href="${HOME}"><small>← 처음으로</small>15주 전체 보기</a><a href="${page(1)}" rel="next"><small>1주차 시작 →</small>1주차 ${W[0].t}</a></div>`;
const name=['15주 일정','만드는 것','기본과 도전','성적 평가와 수업 약속','시기별 점수','학기가 끝나면 할 수 있는 것','과제 제출','사용 도구'];
document.querySelectorAll('.ob').forEach((b,i)=>b.id='o'+(i+1));
dock([['ot','','수업 소개'],...name.map((t,i)=>['o'+(i+1),'',t])]);
}
