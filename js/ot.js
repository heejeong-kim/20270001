/* 수업 소개(OT) 페이지(pages/ot.html)의 내용이며, 주차별 역량은 js/data.js의 SW에서 가져옴 */
const OT=()=>{
/* 단계: 이름, 하는 일, 시작 주차, 끝 주차 */
const step=[
 ['준비','지금 쓰는 물건을 살펴보고, 웹 주소를 열고, 더할 기능을 기능 지도로 그림',1,3],
 ['개발','핵심 기능에 조절, 모으기, 지키기를 차례로 더하며 시제품을 네 번 키움',4,8],
 ['완성과 확장','고른 기능을 이어 1차본을 완성하고, 기본을 다듬거나 도전으로 길과 기능을 넓힘',9,12],
 ['발표와 입성','전시로 잇고, 내 물건을 발표하고, 박물관에 들어감',13,15]];
const exam={8:'중간고사',15:'기말고사'};
const weeks=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
/* 분석표, 기능 지도, 전시 라벨 그림은 주차 그림에 없어 여기에서 그림 */
const sheet=`<svg viewBox="0 0 200 180" aria-hidden="true">${bx(36,18,128,144,F,4,OL)}${[0,1,2,3,4,5].map(i=>bx(50,32+i*20,28,10,i%2?K:Q)+ln(`M90 ${37+i*20}H150`,K,5)).join('')}</svg>`;
const map=`<svg viewBox="0 0 200 180" aria-hidden="true">${ln('M52 90H100M100 90L146 44M100 90H146M100 90L146 136',K,6)}${ci(48,90,24,Q)}${[40,90,140].map(y=>bx(132,y-16,44,32,F,4,OL)).join('')}</svg>`;
const label=`<svg viewBox="0 0 200 180" aria-hidden="true">${bx(24,34,152,104,F,4,OL)}${bx(40,50,62,14,K)}${ln('M42 82H158M42 98H158M42 114H118',K,5)}${ci(150,60,10,Q)}${bx(92,138,16,24,K)}</svg>`;
const made=[
 ['물건 분석표','지금 쓰는 물건이 어떻게 작동하는지 여섯 줄로 보여 줌',sheet,'1주차'],
 ['전시실 소개','이름과 인사말, 색으로 내 전시실을 처음 보여 줌',pic(2),'2주차'],
 ['기능 지도','물건에 더할 기능이 어떻게 이어지는지 보여 줌',map,'3주차'],
 ['시제품','써 보면 정말 작동함',pic(4),'4~7주차'],
 ['제품 이미지 세 장','어떻게 생겼고 어디에서 쓰는지 보여 줌',pic(9),'9주차'],
 ['전시 라벨','왜 필요한 물건인지 네 줄로 알려 줌',label,'9주차'],
 ['분기표','결과를 어떻게 쓸지 여러 갈래로 보여 줌',pic(10),'10주차'],
 ['전시 페이지','만든 것을 하나로 이어 보여 줌',pic(13),'13주차']];
/* 기본과 도전: 구분, 기본, 도전 */
const two=[
 ['한마디로','물건이 결과를 만들고 모으는 것까지','결과를 쓰는 길이 갈라지고, 새로운 확장 기능까지 더함'],
 ['향기 사진기라면','냄새를 담고, 세기를 고르고, 앨범에 모음','필름을 간직할지 보낼지에 따라 결말이 여러 가지로 달라지고, 정한 해까지 봉인하는 타임캡슐과 점점 사라지는 냄새, 사라진 냄새 보관소를 더함'],
 ['11주차','1차본에서 빠진 곳을 채움','<b>두 번째 갈림길</b>을 만들어 결과를 여러 가지로 나눔'],
 ['12주차','화면마다 먼저 볼 것이 보이게 다듬음','결말마다 다른 모습을 입히고, 9주차까지 만든 기능 말고 <b>확장 기능</b>을 추가로 더함'],
 ['13주차','다듬은 작품을 전시로 이음','여러 갈래와 확장 기능까지 전시로 이음'],
 ['과제 20점','기본 12점과 발표 4점을 받을 수 있음','여기에 도전 4점(두 번째 갈림길 2점, 확장 기능 2점)을 더 받을 수 있음']];
/* 평가: 이름, 비율, 내용, 내는 곳 */
const score=[
 ['중간고사',30,'필기시험 10점, 1~7주차를 엮은 기획안 20점','8주차에 시험을 보며, 기획안은 7주차에 PDF로 만들어 내 웹에 시험 전까지 올림'],
 ['기말고사',30,'OX 열 문제 20점, 다른 학생의 작품을 보고 쓰는 회고 10점','15주차에 시험을 보며, 9~14주차에서 나온 OX 문제를 먼저 풀고 박물관에서 다른 학생의 작품을 보고 회고를 씀'],
 ['과제',20,'매주 깃허브에 올린 작업, 완성한 작품, 발표','<b>기본 12점, 도전 4점, 발표 4점</b>이며, <b>8주차에 6점</b>, <b>15주차에 나머지 14점</b>을 채점하고 발표는 14주차에 함'],
 ['출석',20,'수업 참여','병결은 학기 중 <b>총 3회</b>만 가능하며 <b class="hot">증빙 서류를 종이로 제출</b>하여 확인함']];
/* 언제 무엇을 몇 점으로 보는지: 시기, 보는 것, 기본, 도전 */
const part=[
 ['8주차','중간고사, 필기시험',10,10],['8주차','중간고사, 기획안',20,20],['8주차','과제, 콘셉트 2점과 기능 구현 4점',6,6],
 ['15주차','과제, 전시 표현 2점과 완성도 4점',6,6],['15주차','과제, 14주차에 한 발표',4,4],['15주차','과제, 두 번째 갈림길',0,2],['15주차','과제, 확장 기능',0,2],
 ['15주차','기말고사, OX 열 문제',20,20],['15주차','기말고사, 작품 회고',10,10],['매주','출석',20,20]];
const rule=[
 ['AI 표시','AI가 만든 이미지와 소리에는 “AI로 제작”이라고 적음'],
 ['인물과 브랜드','실제 인물의 얼굴과 목소리, 기존 브랜드의 로고와 캐릭터는 쓰지 않음'],
 ['AI 사용 기록','AI의 답은 고른 이유와 고친 부분을 함께 기록함'],
 ['회고','자신의 언어로 직접 쓰며, <b>AI로 쓴 회고는 낸 것으로 보지 않음</b>']];
const level=[
 ['상','1차본을 끝까지 작동하게 완성하고 결과의 쓰임까지 넓혔으며, 기획 의도와 융합 요소를 논리적으로 설명할 수 있음'],
 ['중','1차본을 끝까지 작동하게 만들었으나, 일부 설명이나 완성도가 부족함'],
 ['하','물건의 기본 기획은 있으나, 작품이 끝까지 작동하지 않음']];
return `<section class="band yel oh" id="ot"><div class="gl"><h1><span class="tag">OT</span><span class="em" aria-hidden="true">👋</span>수업 소개</h1><div><h3><span class="em" aria-hidden="true">🎯</span>학과 교육 목표</h3><p><b>생성형 AI(Generative AI), 디지털 플랫폼, 사용자 경험(UX)</b>을 바탕으로 융합 콘텐츠를 기획하고 제작하는 실무형 인재를 기름</p></div></div><div class="do"><h3><span class="em" aria-hidden="true">💡</span>이 수업에서 하는 일</h3>
<p class="say">지금 쓰는 물건에 기능을 더해 박물관에 올림</p>
<p class="fit"><span>융합 콘텐츠는 소프트웨어로 기능을 만들고, 인문학과 철학으로 질문을 던지고, 디자인과 예술로 보고 듣게 하는 일이며,</span> <span>늘 쓰는 물건에 “만약에”를 붙이면 되고, 코드는 AI와 함께 쓰므로 지금까지 배운 코딩이면 충분함</span></p></div>
<svg class="venn" viewBox="50 10 420 415" role="img" aria-label="기능을 만드는 소프트웨어, 질문을 던지는 인문학과 철학, 보고 듣게 하는 디자인과 예술이 만나는 곳에 융합 콘텐츠가 있음"><clipPath id="va"><circle cx="260" cy="150" r="135"/></clipPath><clipPath id="vb"><circle cx="190" cy="285" r="135"/></clipPath><circle cx="260" cy="150" r="135" fill="#ffd91a"/><circle cx="190" cy="285" r="135" fill="#fff"/><circle cx="330" cy="285" r="135" fill="#f2f0e9"/><g clip-path="url(#va)"><g clip-path="url(#vb)"><circle cx="330" cy="285" r="135" fill="#c2261b"/></g></g><g fill="none" stroke="#17150e" stroke-width="4"><circle cx="260" cy="150" r="135"/><circle cx="190" cy="285" r="135"/><circle cx="330" cy="285" r="135"/></g>
<g text-anchor="middle" fill="#17150e" font-family="Hahmlet,serif" font-weight="800"><g font-size="30"><text x="260" y="80">소프트웨어</text><g font-size="22"><text x="123" y="318">인문학·철학</text><text x="397" y="318">디자인·예술</text></g></g><g font-size="24" fill="#fff"><text x="260" y="233">융합</text><text x="260" y="263">콘텐츠</text></g>
<g font-family="IBM Plex Sans KR,sans-serif" font-weight="500" font-size="18"><text x="260" y="108">기능을 만듦</text><text x="123" y="345">질문을 던짐</text><text x="397" y="345">보고 듣게 함</text></g></g></svg></section>
<section class="band ot">
<div class="ob"><h3><span class="em" aria-hidden="true">🗓️</span>15주 동안 매주 하나씩 완성함</h3><div class="road">${step.map(s=>`<div style="--n:${s[3]-s[2]+1}"><div class="wk" aria-hidden="true">${weeks(s[2],s[3]).map(n=>`<i${exam[n]?' class="x"':''}>${n}</i>`).join('')}</div><h4>${s[0]}</h4><p>${s[1]}</p><ol start="${s[2]}">${weeks(s[2],s[3]).map(n=>`<li value="${n}"><span>${SW[n-1][0]}</span>${exam[n]?`<b>${exam[n]}</b>`:''}</li>`).join('')}</ol></div>`).join('')}</div></div>
<div class="ob"><h3><span class="em" aria-hidden="true">🎁</span>물건 하나를 매주 조금씩 키움</h3><table class="bk made"><thead><tr><th>결과물</th><th>관람객에게 하는 일</th><th>만드는 주차</th></tr></thead><tbody>${made.map(m=>`<tr><td data-h="결과물"><span class="th">${m[2]}</span>${m[0]}</td><td data-h="하는 일">${m[1]}</td><td data-h="주차">${m[3]}</td></tr>`).join('')}</tbody></table><p class="tot">9주차에 1차본을 완성하고, 13주차에 전시로 이어 온라인 전시 “2050 미래 박물관”에 들어감</p></div>
<div class="ob"><h3><span class="em" aria-hidden="true">🛤️</span>10주차에 기본과 도전 가운데 하나를 고름</h3><p class="lead one">분기는 10주차에 모두 함께 배우고 분기표까지 그린 뒤, 내 작품의 모습에 맞게 갈래를 정하며 기본을 다 채우면 도전으로 옮겨도 됨</p><table class="bk duo"><thead><tr><th>구분</th><th>기본</th><th>도전</th></tr></thead><tbody>${two.map(r=>`<tr><td data-h="구분">${r[0]}</td><td data-h="기본">${r[1]}</td><td data-h="도전">${r[2]}</td></tr>`).join('')}</tbody></table></div>
<div class="ob can r4"><div><h3><span class="em" aria-hidden="true">📊</span>평가는 과정과 결과를 함께 봄</h3><dl class="score">${score.map(s=>`<div><dt><span style="--n:${s[1]}">${s[1]}%</span></dt><dd><b>${s[0]}</b>${s[2]}<small>${s[3]}</small></dd></div>`).join('')}</dl></div><div><h3><span class="em" aria-hidden="true">🤝</span>수업 약속</h3><dl class="rule">${rule.map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl></div></div>
<div class="ob"><h3><span class="em" aria-hidden="true">🧮</span>기본은 96점, 도전은 100점까지 받을 수 있음</h3><p class="lead one">과제 20점에서 기본은 <b>최고 16점</b>, 도전은 <b>최고 20점</b>이며, 갈래는 10주차에 정하고 기본을 다 채운 뒤에 도전으로 옮겨도 됨</p><table class="bk big1 pt"><thead><tr><th>채점하는 때</th><th>보는 것</th><th>기본</th><th>도전</th></tr></thead><tbody>${part.map(r=>`<tr><td data-h="채점하는 때">${r[0]}</td><td data-h="보는 것">${r[1]}</td><td data-h="기본">${r[2]?r[2]+'점':'없음'}</td><td data-h="도전">${r[3]}점</td></tr>`).join('')}<tr class="tot"><td data-h="채점하는 때">합계</td><td data-h="보는 것">받을 수 있는 가장 높은 점수</td><td data-h="기본">${part.reduce((a,r)=>a+r[2],0)}점</td><td data-h="도전">${part.reduce((a,r)=>a+r[3],0)}점</td></tr></tbody></table></div>
<div class="ob"><h3><span class="em" aria-hidden="true">✅</span>과제는 8주차와 15주차에 서로 다른 기준으로 봄</h3><p class="lead one">과제 20점은 <b>8주차 6점</b>과 <b>15주차 14점</b>으로 나누어 채점함</p><div class="tk">${[[8,'시제품이 작동하는지를 봄'],[15,'완성해서 다른 사람에게 전할 수 있는지를 봄']].map(([k,w])=>{const all=TASK[k].reduce((a,r)=>a+ +r[1],0),up=TASK[k].filter(r=>r[0].startsWith('도전')).reduce((a,r)=>a+ +r[1],0);return `<section><h4>${k}주차 <small>${w}</small></h4><table class="bk big1 pt"><thead><tr><th>기준</th><th>보는 것</th><th>점수</th></tr></thead><tbody>${TASK[k].map(r=>`<tr><td data-h="기준">${r[0]}</td><td data-h="보는 것">${r[2].replace('결과 네 개가 모두','여러 결과가 모두')}</td><td data-h="점수">${r[1]}점</td></tr>`).join('')}<tr class="tot"><td data-h="기준">총점</td><td data-h="보는 것">${up?`기본은 최고 ${all-up}점, 도전은 최고 ${all}점`:'모두 같은 기준으로 봄'}</td><td data-h="점수">${all}점</td></tr></tbody></table></section>`}).join('')}</div></div>
<div class="ob can"><div><h3><span class="em" aria-hidden="true">🚀</span>학기가 끝나면 할 수 있는 것</h3><ul><li>지금 쓰는 물건에 “만약에”를 더한 상상을 작동하는 시제품으로 만들 수 있음</li><li>생성형 AI로 콘텐츠를 만들고 깃허브로 웹에 공개할 수 있음</li><li>기획 의도와 제작 과정을 자신의 말로 설명할 수 있음</li></ul></div><div><h3><span class="em" aria-hidden="true">🏅</span>성취수준</h3><dl>${level.map(l=>`<div><dt>${l[0]}</dt><dd>${l[1]}</dd></div>`).join('')}</dl></div></div>
<div class="ob share">${SHARE('h3','h4').replace('<h3>','<h3><span class="em" aria-hidden="true">📁</span>')}</div>
<div class="ob share"><h3><span class="em" aria-hidden="true">🧰</span>사용 도구는 자유롭게 선택함</h3><p class="lead one">아래 도구는 추천 예시이며, 다른 도구를 써도 되고 사용한 도구의 이름만 기록함</p><table class="bk big1"><thead><tr><th>쓰는 일</th><th>추천 예시</th><th>확인할 점</th></tr></thead><tbody>
<tr><td data-h="쓰는 일">발상, 글, 코드</td><td data-h="추천 예시">ChatGPT, Gemini, Claude</td><td data-h="확인할 점">하나를 주로 쓰고, 막힐 때 다른 도구와 비교함</td></tr>
<tr><td data-h="쓰는 일">제품 이미지</td><td data-h="추천 예시">Gemini, ChatGPT, Canva, Figma</td><td data-h="확인할 점">기준 이미지를 첨부해 같은 물건으로 유지함</td></tr>
<tr><td data-h="쓰는 일">소리와 음성</td><td data-h="추천 예시">Suno, ElevenLabs</td><td data-h="확인할 점">무료 요금제의 사용 범위를 작품 공개 전에 확인함</td></tr>
<tr><td data-h="쓰는 일">웹 저장과 배포</td><td data-h="추천 예시">GitHub, GitHub Pages</td><td data-h="확인할 점">GitHub Pages는 사이트 1GB 이하, 월 전송량 100GB 권장 한도</td></tr>
<tr><td data-h="쓰는 일">기획안과 발표 자료</td><td data-h="추천 예시">Google Docs, Notion, Canva</td><td data-h="확인할 점">7주차와 14주차에 PDF로 저장해 내 웹의 files 폴더에 넣음</td></tr></tbody></table>
<p class="note mt src">도구의 요금과 한도는 자주 바뀌므로 개강 전에 다시 확인해야 함 (출처: <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits">GitHub Pages 한도</a>, <a href="https://decentlaw.io/blog/koreas-ai-basic-act-six-months">인공지능기본법 표시 의무 해설</a>)</p>
<p class="note src">무료 계정으로 사용 시 다양한 LLM 모델을 사용해서 작업함</p></div>
</section>`};
