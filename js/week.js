/* 주차별 페이지(pages/week-01.html ~ week-15.html): 내용은 js/data.js에서 가져옴
   본문은 1 제목 아래에 1.1, 1.2가 이어지며 짧은 이론 다음에 바로 실습이 옴 */
{
const n=N,w=W[n-1],l=L[n-1];
const mark=t=>t.replace(/\[(.+)\]/,'<mark>$1</mark>').replace('과제 시트',x=>`<a href="${SHEET}" target="_blank" rel="noopener">${x}</a>`);
/* 번호: 1 아래에 1.1, 1.2가 이론부터 실습까지 이어지며, 실습은 바탕색으로만 구분함 */
/* js/showNN.js에 표가 있는 항목은 예시 글 대신 그것을 보여 주고, 프롬프트도 쓰는 항목 안에 놓음 */
/* 작업 방법(js/how.js)을 먼저, 향기 사진기로 만든 표는 샘플로 구분해 그 아래에 놓음 */
const X=SHOW,H=HOW[n];
/* 작업 방법: 제목 줄과 칸이 나뉜 표로 보여 주며, 채워 쓸 문구의 빈칸은 색으로 표시함 */
const way=h=>{if(!h)return'';const [t,hd,rows]=h,num=/^\d+$/.test(rows[0][0]);
const say=i=>/적음|말함|할 말|제목은/.test(hd[i]),chk=i=>hd[i]==='이렇게 되면 됨';
const val=(x,i)=>say(i)?x.replace(/\(([^)]*)\)/g,'<mark>$1</mark>'):x;
return `<div class="wy"><table class="wt c${hd.length}${num?' no':''}" aria-label="${t}"><thead><tr>${hd.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map((r,k)=>`<tr>${r.map((x,i)=>i?`<td data-h="${hd[i]}"${chk(i)?' class="ck"':''}>${val(x,i)}</td>`:`<th scope="row">${num?`<i>${k+1}</i>`:x}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`};
const sample=t=>FIG.sam('향기 사진기로 해 본 결과이며, 내 물건을 만들 때 참고만 함',t);
/* 필기시험의 범위와 확인 질문: 시험을 준비하는 주의 항목(exAt)에 놓음 */
const examT=H.exam?FIG.tab('시험 범위와 스스로 확인할 질문',['주차','핵심 개념','답할 수 있는지 확인하기'],H.exam[1].map(([w,q])=>[w,CONCEPT[parseInt(w)].map(k=>/[가-힣]/.test(k[1])?k[0]:`${k[0]}(${k[1]})`).join('<br>'),q])):'';
const vis=(k,t)=>{const f=X.fig[k],h=way(H.how[k]),s=f?(H.sam.includes(k)?sample(f):EG[n]?.[k]?FIG.egs(EG[n][k],f):f):h&&t?sample(`<p>${t}</p>`):'';return h||s||H.exAt===k?`<div class="vis">${h}${s}${(H.exAt===k?[0]:[]).map(()=>examT).join('')}${(ASK[n]||[]).filter(a=>a[0]===k).map(a=>ask(a[1],demoOf(a[1]),k,a[2])).join('')}${X.at===k&&(w.rub||!ASK[n])?extra:''}</div>`:''};
const ex=t=>t?`<p class="ex"><b>예시</b>${t}</p>`:'';
/* 핵심 개념(js/concept.js): 주차 맨 위에서 모아 보고, 본문에서는 그 개념을 설명하는 이론 바로 아래에 자세히 보여 줌 */
const KEY=CONCEPT[n],kn=k=>`${k[0]}<small>${k[1]}</small>`;
const keys=!KEY.length?'':`<div class="keys" id="key"><h2>이번 주 핵심 개념</h2><ul>${KEY.map(k=>`<li><h3>${kn(k)}</h3><p>${k[3]}</p><p class="at">본문 ${k[2]}</p></li>`).join('')}</ul></div>`;
const IGI='<svg class="ig" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5.2"/><circle cx="12" cy="12" r="4.2"/><circle class="dot" cx="17.1" cy="6.9" r="1.2"/></svg>';
const more=m=>!m?'':`<p class="kh">${IGI}${m[0].startsWith('인스타그램')?'':'인스타그램 '}${m[0]}</p><ul class="kl">${m.slice(1).map(([a,e,b,c])=>`<li><b>${a}<small>${e}</small></b><span>${b}</span><p>${c}</p></li>`).join('')}</ul>`;
const key=no=>KEY.filter(k=>k[2]===no).map(k=>`<div class="key"><p class="kn"><b>핵심 개념</b><strong>${kn(k)}</strong></p><p class="kd">${k[3]}</p>${more(MORE[n+'-'+k[2]])}<dl><div><dt>헷갈리지 않기</dt><dd>${k[4]}</dd></div><div><dt>예시, 향기 사진기</dt><dd>${k[5]}</dd></div><div><dt>${k[6]}에서 직접 하기</dt><dd>${k[7]}</dd></div></dl></div>`).join('');
/* 이론(js/theory.js): 살펴볼 것을 하나씩 풀어 적고, 그대로 바꿔 쓸 문구를 이어서 보여 줌 */
const tell=([a,b])=>`${a.length?`<dl class="tl">${a.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>`:''}<div class="say"><h5>문구 가이드${b.some(x=>x[1].includes('('))?'':''}</h5><dl>${b.map(x=>`<div><dt>${x[0]}</dt><dd>“${x[1].replace(/\(([^)]*)\)/g,'<mark>$1</mark>')}”</dd></div>`).join('')}</dl></div>`;
/* 항목 안의 소단원(js/theory.js의 SUB) */
const sub=k=>{const a=typeof SUB!=='undefined'&&SUB[n]?.[k];return a?`<div class="sus n${a.length}">${a.map(([t,d,e],i)=>`<section class="su"><h5><span>${i+1}</span>${t}</h5><ul>${d.map(x=>`<li>${x}</li>`).join('')}</ul><p class="se"><b>예시</b>${FIG.BY}<span>${e}</span></p></section>`).join('')}</div>`:''};
const part=(no,from,name,a,f,end='')=>!a.length?'':`<div role="group" aria-label="${name}"><ol>${a.map((t,i)=>`<li id="b${no}-${from+i+1}"><span>${no}.${from+i+1}</span><div><h4>${lane(t[0])}</h4>${f(t[1])}${name==='이론'?(TH[n][no+'.'+(from+i+1)][2]||[]).map(x=>`<p class="dp">${x}</p>`).join(''):''}${key(no+'.'+(from+i+1))}${name==='이론'?sub(no+'.'+(from+i+1))+tell(TH[n][no+'.'+(from+i+1)]):sub(no+'.'+(from+i+1))}${vis(no+'.'+(from+i+1))?'':ex(t[2])}</div>${vis(no+'.'+(from+i+1),t[2])}</li>`).join('')}</ol>${end}</div>`;
const table=(t,no)=>t&&!(X&&X.tb0?.includes(no))?`<table class="cmp"><thead><tr>${t[0].map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${t.slice(1).map(r=>`<tr>${r.map((c,i)=>`<td data-h="${t[0][i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`:'';
const line=t=>`<p>${mark(t)}</p>`;
/* 제목 앞의 “기본,”과 “도전,”을 이름표로 바꿈 */
const lane=t=>t.replace(/^(기본|도전), /,(x,k)=>`<b class="lane${k==='도전'?' up':''}">${k}</b>`);
/* 프롬프트와 평가 기준은 실제로 쓰는 장 아래에 놓음 */
/* 프롬프트의 칸마다 향기 사진기로는 무엇을 넣었는지 따로 보여 줌 */
const demo=(t0,D,at)=>{let i=0;const r=[];t0.split('\n').forEach(t=>t.replace(/\[[^\]]*\]/g,(x,at)=>{const v=(D[n]||[])[i++],k=t.slice(0,at).replace(/\[[^\]]*\]/g,'').replace(/^(?:[•\-]\s*|\d+\.\s*|\s+)+/,'').replace(/[:,\s]+$/,'');if(v)r.push([k&&k.length<22?k:x.slice(1,-1),v])}));return r.length&&!String(X.fig[at]).includes('정리표')?sample(FIG.tab('프롬프트의 칸에 넣은 내용',['칸','향기 사진기라면'],r)):''};
/* k는 js/data.js에서 프롬프트가 적힌 이름이며, 놓을 자리는 ASK에 있음 */
const ask=(k,D,at,t)=>`<h3 class="ph">실습 프롬프트${t?`, ${t}`:''}</h3><div class="pbox"><button class="pc" data-p="${k}" type="button" aria-label="프롬프트 복사" title="프롬프트 복사"><svg class="i1" viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M15.5 8.5V6A2.5 2.5 0 0 0 13 3.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5"/></svg><svg class="i2" viewBox="0 0 24 24" aria-hidden="true"><path d="m4.5 12.5 5 5 10-11"/></svg></button><span class="pcm" role="status"></span><pre>${esc(w[k]).replace(/\[[^\]]*\]/g,x=>`<mark>${x}</mark>`)}</pre></div>${demo(w[k],D,at)}`;
const rubT=(t,R)=>`<table class="stack rub"><thead><tr><th>${t}</th><th>배점</th><th>보는 점</th></tr></thead><tbody>${R.map(r=>`<tr><td>${lane(r[0])}</td><td>${r[1]}점</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>`;
const extra=w.rub?(n===7?rubT('기획안 평가 기준 (20점)',w.rub)+rubT('과제 평가 기준 (6점, 8주차에 채점)',w.as):rubT('과제 평가 기준 (14점, 15주차에 채점)',w.rub))
:w.r?ask('r',DEMO,X.at):'';
/* 오늘 만드는 것: 완성 예시를 먼저 보여 주며, goal이 없으면 표로 보여 줌 */
/* 이번 주에 내 웹에 더하는 것: 도장과 버전 안내는 OT와 완성 기준에만 둠 */
/* 표와 겹치는 줄을 뺀 주차: 제목, 까닭 한 줄, 채울 표만 남김 */
const LEAN=[2,3,4,5,6,7,9,10,11,12,13,14];
const miss=LEAN.includes(n)?'':`<div class="miss"><p><b>${n===1?'1주차':n===8?'중간고사':n===15?'기말고사':'내 웹에 더하는 것'}</b><span>${n===8||n===15?`필요한 것, <strong>${w.add}</strong>`:n===1?w.add:`<strong>${w.add}</strong>`}</span></p></div>${REF[n]?`<div class="ref"><h3>이어서 작업하기</h3><ol>${(n>2?['시작에 확인할 것','이어서 만들 것','마무리에 기준 문서(guide.md)를 업데이트할 것']:['먼저 볼 것','기준 문서(guide.md)에 적을 것','이어서 만들 것']).map((k,i)=>`<li><b>${k}</b><p>${REF[n][n>2?i:[0,2,1][i]]}</p></li>`).join('')}</ol></div>`:''}`;
const goal=X?`<div class="goal"><h2>${w.exam?'이번 주에 하는 일':'오늘 만드는 것'}</h2>${X.go.t?`<p class="gt">${X.go.t}</p>`:''}<p class="tip"><span aria-hidden="true">💡</span>${X.go.why}</p>${miss}${X.goal||FIG.tab(H.cap||'내 물건으로 채울 것',['담을 것','쓰는 방법','예시, 향기 사진기'],X.go.ex.map((e,i)=>[e[0],H.me[i],e[1]]),'goal3')}${X.more||''}</div>`:'';
/* 주차 완성 기준: 2주차만 만들기와 배포하기를 나란히 보여 주고, 나머지는 만들 것만 한 상자에 두 줄로 놓으며, js/how.js에 done이 있는 주차에만 나옴 */
const D=H.done;let dn=0;
/* 제출: 완성 기준 문장(js/how.js의 done.lead)에 올리는 말을 이어 적고, 그 옆에 깃허브로 가는 링크 하나만 둠 */
const send=SEND.includes(n)?' <a class="gh" href="https://github.com" target="_blank" rel="noopener">깃허브 열기<span aria-hidden="true">↗</span></a>':'';
/* 시작과 마무리: 교안 본문이 아니라 참고이므로 수업 안내 맨 아래에 작게 둠. 자세한 순서와 프롬프트는 2주차 4.2와 4.3에만 있음 */
const note=n>2&&!w.exam?`<aside class="nt" id="nt" aria-label="참고, 시작과 마무리"><p><b>시작</b>guide.md와 지난주 파일을 AI에게 읽혀 지금까지 한 것을 확인함</p><p><b>마무리</b>${n===14?'guide.md의 기록을 업데이트해 깃허브의 파일도 새것으로 바꿈':n===7?'guide.md를 업데이트하고 w7.html의 결과 아래에 “만든 과정”을 넣은 다음, 5장에서 웹으로 모아 배포함':`guide.md를 업데이트하고, 결과 아래에 “만든 과정”을 넣은 w${n}.html을 깃허브에 올림`}</p><a class="nb" href="${page(2)}#s4">2주차 4장 방법 보기<span aria-hidden="true">→</span></a></aside>`:'';
const done=D?`<article id="done" class="done"><h2>${n}주차 ${w.exam?'마치는':'완성'} 기준</h2><p class="dl">${D.lead}${send}</p>${D.sub?`<p class="dl ds">${D.sub}</p>`:''}<div class="db${D.box.length>1?'':' one'}">${D.box.map(b=>`<section>${D.box.length>1?`<div class="dh"><h3>${b[0]}</h3></div>`:''}<ol>${b[1].map(r=>`<li><i>${++dn}</i><div><h4>${r[0]}</h4><p>${r[1].replace('과제 시트',x=>`<a href="${SHEET}" target="_blank" rel="noopener">${x}</a>`)}</p><small>${r[2]==='마무리'?'<a href="#nt">마무리</a>':`<a href="#b${r[2].replace('.','-')}">본문 ${r[2]}</a>`}</small></div></li>`).join('')}</ol></section>`).join('')}</div></article>`:'';
const agenda=[...(KEY.length?[['key','','이번 주 핵심 개념']]:[]),...l.c.flatMap((x,i)=>[['s'+(i+1),i+1,x.t]]),...(D?[['done','',`${n}주차 ${w.exam?'마치는':'완성'} 기준`]]:[])];
$('week').innerHTML=`<section class="band head"><div class="ti"><p>${n}주차, ${w.d}</p><h1>${w.t}</h1></div>
<div class="vi" id="vi">${pic(n)}<button id="stop" type="button" aria-label="움직임 멈추기" title="움직임 멈추기"><svg class="ps" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg><svg class="pl" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg></button></div>
<div class="gg"><h2>${w.exam?'시험에서 보는 것':'학습목표'}</h2><ul>${li(w.g)}</ul></div></section>
<section class="band plan${X?' show':''}"><div class="pre"><p class="gd">${w.exam?'시험 안내':'수업 안내'}</p>${keys}${goal}${note}</div>
${l.c.map((x,i)=>`<article id="s${i+1}"><h2><span>${i+1}</span>${lane(x.t)}</h2><div class="tp">${part(i+1,0,'이론',x.th,line,table(x.tb,i+1))}${part(i+1,x.th.length,'실습',x.pr,line,x.ok?`<p class="okc"><b>${i+1}장 확인</b>${x.ok}</p>`:'')}</div>${w.p===i+1&&!X?extra:''}</article>`).join('')}${done}
</section>
<div class="go" role="navigation" aria-label="이전과 다음 주차">${n>1?`<a href="${page(n-1)}" rel="prev"><small>← 이전 주차</small>${n-1}주차 ${W[n-2].t}</a>`:`<a href="${OTP}" rel="prev"><small>← 수업 소개</small>OT</a>`}${n<15?`<a href="${page(n+1)}" rel="next"><small>다음 주차 →</small>${n+1}주차 ${W[n].t}</a>`:`<a href="${HOME}"><small>처음으로 →</small>15주 전체 보기</a>`}</div>`;
/* 예시 상자: 머리 줄에는 '예시'와, 무엇으로 무엇을 보여 주는지 말하는 제목 하나만 둠(예: 윤정이 향기 사진기와 만나는 네 순간). 안쪽에서는 같은 제목을 되풀이하지 않음. 향기 사진기로 만든 예시의 딱지는 내용 바로 위에 붙임
   2주차부터 본문의 예시는 토글로 닫아 두고, '오늘 만드는 것'의 예시는 늘 펼쳐 둠 */
/* 프롬프트의 칸을 채운 예시의 제목: 그 주에 나오는 차례대로 씀 */
const PT={1:['향기 사진기로 AI에게 물어본 내용'],
2:['향기 사진기로 정한 전시실과 디자인','향기 사진기 웹페이지의 맨 위 폴더','향기 사진기로 3주차를 시작하며 적은 말','향기 사진기로 2주차를 마무리하며 적은 말'],
3:['향기 사진기로 AI에게 핵심 기능을 물은 내용','향기 사진기로 AI에게 이어지는 기능을 물은 내용','향기 사진기를 소개할 화면의 내용'],
4:['향기 사진기의 시제품 1에 넣은 내용'],5:['향기 사진기의 시제품 2에 넣은 내용'],
6:['향기 사진기의 시제품 3에 넣은 앨범','향기 사진기에서 막힌 곳을 AI에게 보여 준 내용'],
7:['향기 사진기로 AI에게 걱정되는 점을 물은 내용','향기 사진기의 시제품 4에 넣은 내용','향기 사진기의 웹에 이은 파일'],
9:['향기 사진기를 쓰는 장면으로 적은 내용','향기 사진기의 1차본에 넣은 반응','향기 사진기에 더한 합치기 기능'],
10:['향기 사진기의 첫 번째 선택과 네 길'],11:['향기 사진기가 기억할 값 두 가지'],12:['향기 사진기의 결말마다 달라지는 것','향기 사진기에 첫 번째로 더한 타임캡슐'],
13:['향기 사진기의 전시 페이지에 넣은 내용'],14:['향기 사진기의 발표 초안에서 다듬을 네 줄','향기 사진기의 최종 웹에 이은 파일']}[n]||[];
document.querySelectorAll('.show .sam caption').forEach(c=>{if(c.textContent==='프롬프트의 칸에 넣은 내용'&&PT.length)c.textContent=PT.shift()});
document.querySelectorAll('.show .sam').forEach(s=>{
  const p=s.querySelector('.sl'),b=p.firstElementChild,note=[...p.childNodes].filter(q=>q!==b).map(q=>q.textContent).join('');
  let c=s.querySelector('caption,.cap');
  if(c?.querySelector('em'))c=null; /* 확인 문제의 제목은 문제와 함께 그대로 둠 */
  const own=c?.querySelector('.by')||(!s.querySelector('.by')&&/향기 사진기/.test(note+(c?.textContent||'')));
  c?.querySelectorAll('.by').forEach(q=>q.remove());
  const h=document.createElement('strong');h.textContent=c?c.textContent:note;
  p.replaceChildren(b,h);
  if(c)c.parentNode.setAttribute('aria-label',h.textContent);
  if(own){if(!c){c=document.createElement('p');c.className='cap';p.after(c)}c.innerHTML=FIG.BY;c.classList.add('lb')}else c?.remove();
  if(n<2||s.closest('.goal'))return;
  const d=document.createElement('details'),m=document.createElement('summary');
  d.className='sam tog';m.className='sl';m.append(b,h);p.remove();d.append(m,...s.childNodes);s.replaceWith(d)});
$('stop').onclick=()=>{const t=$('vi').classList.toggle('still')?'움직임 켜기':'움직임 멈추기';$('stop').title=t;$('stop').setAttribute('aria-label',t)};
dock(agenda);
document.querySelectorAll('.pc').forEach(b=>b.onclick=()=>copy(b,w[b.dataset.p]));
if(X){FIG.run();X.run?.()}
}
