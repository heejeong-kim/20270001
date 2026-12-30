/* 모든 페이지가 함께 쓰는 기능: 저장, 복사, 주차 메뉴, TOP 버튼 */
W.forEach((w,i)=>w.n=i+1);
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('obj2050-'+k))??d}catch{return d}},put=(k,v)=>{try{localStorage.setItem('obj2050-'+k,JSON.stringify(v))}catch{}};
const li=a=>a.map(x=>`<li>${x}</li>`).join('');
/* 클립보드 복사: 아이콘이 체크로 바뀌고 옆에 결과를 글로 알려 줌 */
const clip=async t=>{try{await navigator.clipboard.writeText(t);return true}catch{const a=document.createElement('textarea');let ok=false;a.value=t;document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch{}a.remove();return ok}};
const copy=async(b,t)=>{const ok=await clip(t),m=b.nextElementSibling;b.classList.toggle('ok',ok);m.textContent=ok?'복사됨':'직접 선택해 복사';clearTimeout(b.t);b.t=setTimeout(()=>{b.classList.remove('ok');m.textContent=''},1600)};
/* 현재 위치: 주차 페이지는 body의 data-week로, 수업 소개는 data-page="ot"로 알림 */
const N=+document.body.dataset.week||0,AT=document.body.dataset.page==='ot',ROOT=N||AT?'../':'';
const page=n=>`${ROOT}pages/week-${String(n).padStart(2,'0')}.html`,HOME=ROOT+'index.html',OTP=ROOT+'pages/ot.html';
$('nav').innerHTML=`<a href="${HOME}"${N||AT?'':' class="on" aria-current="page"'} aria-label="강의 첫 페이지" title="강의 첫 페이지"><svg class="cover" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.4C9.8 4.8 6.6 4.3 3 4.6v13.8c3.6-.3 6.8.2 9 1.8 2.2-1.6 5.4-2.1 9-1.8V4.6c-3.6-.3-6.8.2-9 1.8Zm0 0v13.8M6.2 8.6c1.1 0 2.1.2 3 .5M6.2 12c1.1 0 2.1.2 3 .5M17.8 8.6c-1.1 0-2.1.2-3 .5M17.8 12c-1.1 0-2.1.2-3 .5"/></svg></a><a href="${OTP}"${AT?' class="on" aria-current="page"':''} aria-label="OT 수업 소개" title="OT 수업 소개"><span class="ic"><svg class="cover" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.6"/><path d="m15.8 8.2-2.2 5.4-5.4 2.2 2.2-5.4Z"/></svg>OT</span></a>`+W.map(w=>`<a href="${page(w.n)}"${w.n===N?' class="on" aria-current="page"':''} aria-label="${w.n}주차 ${w.t}">${w.n}주</a>`).join('');
$('nav').scrollLeft=$('nav').querySelector('.on').offsetLeft-$('nav').clientWidth/2+30;
/* 맨 위로 가는 플로팅 버튼: 300px 넘게 내려가면 나타남 */
addEventListener('scroll',()=>{$('top').hidden=scrollY<300;$('top').style.bottom=Math.max(20,innerHeight-(document.querySelector('.go')||document.querySelector('footer')).getBoundingClientRect().top+12)+'px'},{passive:true});
/* 표를 한 줄로 맞춤: 두 줄이 되는 칸이 있는 표만 글 길이에 맞춰 칸 너비를 다시 나눔 (접힌 예시는 펼칠 때 맞춤) */
const lines=c=>{const g=document.createRange(),y=[];g.selectNodeContents(c);for(const q of g.getClientRects())if(q.width>1&&!y.some(v=>Math.abs(v-q.bottom)<12))y.push(q.bottom);return y.length-c.querySelectorAll('br').length};
const fit=(root=document)=>root.querySelectorAll('table:not(.made)').forEach(t=>{t.classList.remove('fit');const c=[...t.querySelectorAll('th,td')];c.forEach(x=>x.classList.toggle('nb',x.textContent.length<13));if(c.length&&t.offsetWidth&&getComputedStyle(c[c.length-1]).display==='table-cell'&&c.some(x=>lines(x)>1))t.classList.add('fit')});
document.fonts.ready.then(()=>fit());addEventListener('load',()=>fit());
let fitT;addEventListener('resize',()=>{clearTimeout(fitT);fitT=setTimeout(()=>fit(),120)});
document.addEventListener('toggle',e=>e.target.open&&fit(e.target),true);
$('top').onclick=()=>{scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});$('nav').querySelector('.on').focus({preventScroll:true})};
/* 오른쪽 플로팅 버튼: 아젠다를 누르면 목차가 열리고, 지금 보는 장이 표시됨. 넓은 화면에서는 1600 바깥에 놓임 */
const dock=agenda=>{
const side=document.createElement('div');side.id='side';
side.innerHTML=`<nav id="agl" aria-label="아젠다" hidden><ol>${agenda.map(a=>`<li><a href="#${a[0]}"><span>${a[1]}</span>${a[2]}</a></li>`).join('')}</ol></nav><button id="ag" type="button" aria-expanded="false" aria-controls="agl" aria-label="아젠다" title="아젠다"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h12M9 12h12M9 18h12"/><path d="M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg></button>`;
document.body.append(side);side.append($('top'));
const open=v=>{$('agl').hidden=!v;$('ag').setAttribute('aria-expanded',v)};
$('ag').onclick=()=>open($('agl').hidden);
$('agl').onclick=e=>e.target.closest('a')&&open(false);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('agl').hidden){open(false);$('ag').focus()}});
addEventListener('click',e=>side.contains(e.target)||open(false));
const spot=()=>{side.style.bottom=Math.max(20,innerHeight-document.querySelector('.go').getBoundingClientRect().top+12)+'px';
let on='';agenda.forEach(a=>{if($(a[0]).getBoundingClientRect().top<innerHeight*.4)on=a[0]});
side.querySelectorAll('a').forEach(a=>a.hash==='#'+on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};
addEventListener('scroll',spot,{passive:true});addEventListener('resize',spot);spot();
};
/* 과제 안내: 수업 소개(pages/ot.html)에 넣음 (a: 큰 제목 태그, b: 작은 제목 태그) */
/* html 작업이 어려운 학생이 PDF를 올리는 구글 드라이브 폴더: OT에만 안내하며, 폴더가 바뀌면 여기만 고침 */
const DRIVE={2:'1vlcGlawmuRlBXHo5vnDBto_ylyasLSLj',3:'1HC5IJPP5iYLUao9dTa1hEiBs-ZzL1jI_',4:'12zF-Humm1pOw6CngOmrKnREOOpfSjOYt',5:'1-Z6_y8qMqER8CpH0wzc8l0xmV4oCkv5e',6:'1K93vDVPjQJqYbWnEQ5GpJxL5-ZAONf_U',9:'1FJdXFuGsWRV6sZIJCbs5Rx4blA7-BIGt',10:'1pXO3DZ9odQHyWxoAxSAt3ypP1dmbSnfA',11:'1uqRveAfos59doqVmvD0IzlVSyt6cminN',12:'1OgSVmF2qnu1Q71-pZZrG1o4H-Zx8Zgi1',13:'16batDYEyCMUzxinXZ2YpCg1_rCETeL_B'};
const SHARE=(a,b)=>`<${a}>과제는 매주 깃허브에 올림</${a}><p class="lead one">2주차부터 매주 <b>결과와 만든 과정</b>을 함께 올려 쌓고, 14주차에 마무리한 <b>완성품</b>을 2050 미래 박물관에 전시함</p>
<div class="cards"><div><${b}>매주 하는 일</${b}><p>기준 문서(guide.md)를 읽어 지금까지 한 것을 확인하고, 지난주 파일에 이어서 만든 다음, 기준 문서를 업데이트하고 그 주의 파일을 깃허브에 올림</p></div>
<div><${b}>파일에 담는 차례</${b}><p>위에는 그 주에 완성한 <b>결과</b>를, 아래에는 실습에서 적고 그린 <b>만든 과정</b>을 차례대로 넣으며, 무엇을 넣을지는 그 주의 완성 기준에서 확인함</p></div>
<div><${b}>지킬 것</${b}><p>깃허브 아이디, 웹페이지, 기획안과 발표 자료, 과제 시트에는 이름, 연락처, 다른 사람의 얼굴을 넣지 않음</p></div>
<div class="fold"><${b}>주차마다 깃허브에 올리는 것</${b}><table class="bk sheet"><thead><tr><th>주차</th><th>올리는 것</th><th>이렇게 되면 됨</th></tr></thead><tbody>${[['2주차','학번으로 저장소를 만들고, 1주차 분석표와 2주차 전시실 소개, 만든 과정을 담은 첫 화면을 올림','휴대폰에서 내 주소가 열림'],['3주차','물건 소개 화면과 만든 과정을 담은 w3.html','첫 화면의 3주차에 버튼이 생김'],['4~6주차, 9~13주차','그 주의 시제품과 만든 과정을 담은 파일 하나(w4.html처럼), 그림을 넣은 주에는 images 폴더도 올림','첫 화면의 그 주차에 버튼이 생김'],['7주차, 꼭 배포함','1~7주차를 하나로 모은 웹과 중간 기획안(plan.pdf)','내 주소에서 시제품과 기획안이 열림'],['14주차, 꼭 배포함','만든 과정을 뺀 완성품(w14.html), 발표 자료, 회고를 더한 웹','내 작품이 박물관에 걸림']].map(r=>`<tr><td data-h="주차">${r[0]}</td><td data-h="올리는 것">${r[1]}</td><td data-h="되면 됨">${r[2]}</td></tr>`).join('')}</tbody></table><p class="sum">1주차에 만든 것은 2주차에 함께 올리고, 8주차와 15주차에는 시험을 봄</p></div>
<div class="fold"><${b}>선택, 구글 드라이브에 올리기</${b}><p>생성형 AI(Generative AI)의 토큰(Token)이 부족해 그 주의 산출물을 깃허브에 올리지 못하면, PDF로 정리해 구글 드라이브에 올려도 됨</p><ul class="pdf"><li>그 주에 올릴 <b>결과와 만든 과정</b>을 PDF 하나로 정리함</li><li>파일 이름은 <b>학번.pdf</b>로 하고, 이름과 연락처는 적지 않음</li><li>아래에서 그 주차의 폴더를 열어 올림</li></ul><p class="dvs">${Object.keys(DRIVE).map(k=>`<a href="https://drive.google.com/drive/folders/${DRIVE[k]}" target="_blank" rel="noopener" aria-label="${k}주차 구글 드라이브 폴더 열기">${k}주차 ↗</a>`).join('')}</p></div>
<div class="fold"><${b}>깃허브 주소 적는 곳</${b}><table class="bk sheet"><thead><tr><th>칸</th><th>적는 때</th><th>이렇게 적음</th></tr></thead><tbody>${[['학번','2주차','20270001'],['주제','3주차','내 물건의 이름과 하는 일 (예: 향기 사진기, 냄새를 필름에 담음)'],['깃허브주소','2주차','https://아이디.github.io/20270001/']].map(r=>`<tr><td data-h="칸">${r[0]}</td><td data-h="적는 때">${r[1]}</td><td data-h="이렇게 적음">${r[2]}</td></tr>`).join('')}</tbody></table><p class="go2"><a href="${SHEET}" target="_blank" rel="noopener">과제 시트 열기</a><span>내 반의 탭을 고르고 내 줄에만 적으며, 다른 사람의 줄은 고치지 않음</span></p></div>
<div class="gate"><${b}>박물관에 들어가는 방법</${b}><p>8주차와 15주차를 뺀 13개 주차 가운데 <b>10개 이상</b>을 올리면 마지막 주에 “2050 미래 박물관”의 학생 전시관에 들어감</p><p>놓친 주차는 그 주차의 파일을 나중에라도 올림</p><p>단, <b>7주차와 14주차</b>에는 이전 주차를 모두 올렸는지 필수로 확인해 점수를 채점함</p></div></div>`;
