/* 주차별 페이지(pages/week-01.html ~ week-15.html): 내용은 js/data.js에서 가져옴
   본문은 1 제목 아래에 1.1, 1.2가 이어지며 짧은 이론 다음에 바로 실습이 옴 */
{
const n=N,w=W[n-1],l=L[n-1];
const mark=t=>t.replace(/\[(.+)\]/,'<mark>$1</mark>').replace('과제 시트',x=>`<a href="${SHEET}" target="_blank" rel="noopener">${x}</a>`);
/* 번호: 1 아래에 1.1, 1.2가 이론부터 실습까지 이어지며, 실습은 바탕색으로만 구분함 */
/* js/showNN.js에 표가 있는 항목은 예시 글 대신 그것을 보여 주고, 프롬프트도 쓰는 항목 안에 놓음 */
/* 작업 방법(js/how.js)을 먼저, 향기 사진기로 만든 표는 샘플로 구분해 그 아래에 놓음 */
const X=SHOW,H=HOW[n];
/* 작업 방법: 표 대신 이론처럼 풀어 보여 줌
   순서는 번호를 달고 ✓에 이렇게 되면 됨을 적으며, 나머지는 이름, 할 일, 바꿔 쓸 문구 차례로 놓음 */
const way=h=>{if(!h)return'';const [t,hd,rows]=h,num=/^\d+$/.test(rows[0][0]),long=!num&&rows.some(r=>r[0].replace(/<[^>]*>/g,'').length>16);
const say=i=>/적음|말함|할 말|제목은/.test(hd[i]),chk=i=>hd[i]==='이렇게 되면 됨';
const val=(x,i)=>say(i)?x.replace(/\(([^)]*)\)/g,'<mark>$1</mark>'):x;
const plain=/걸어갈 갈래|스스로 물어볼 것|이렇게 함|이렇게 적음|하는 일|볼 곳|배운 것/;
const sub=(r,i)=>`<p class="${chk(i)?'ck':'ws'}">${chk(i)?'<span class="sr">이렇게 되면 됨</span>':`<b>${hd[i]}</b>`}${val(r[i],i)}</p>`;
const li=(r,k)=>{const m=1;return `<li><span class="wk">${num?`<i>${k+1}</i>`:r[0]}</span><div><p>${m&&!plain.test(hd[1])?`<b>${hd[1]}</b>`:''}${val(r[m],m)}</p>${hd.map((_,i)=>i>m?sub(r,i):'').join('')}</div></li>`};
return `<div class="wy${num?' no':long?' lo':''}"><h5><em>작업 방법</em>${t}${hd.some((_,i)=>chk(i))?'<small aria-hidden="true">이렇게 되면 됨</small>':''}</h5><ol>${rows.map(li).join('')}</ol></div>`};
const sample=t=>FIG.sam('향기 사진기로 해 본 결과이며, 내 물건을 만들 때 참고만 함',t);
/* 필기시험의 범위와 확인 질문: 시험을 준비하는 주의 항목(exAt)에 놓음 */
const examT=H.exam?FIG.tab('시험 범위와 스스로 확인할 질문',['주차','핵심 개념','답할 수 있는지 확인하기'],H.exam[1].map(([w,q])=>[w,CONCEPT[parseInt(w)].map(k=>/[가-힣]/.test(k[1])?k[0]:`${k[0]}(${k[1]})`).join('<br>'),q])):'';
const vis=(k,t)=>{const f=X.fig[k],h=way(H.how[k]),s=f?(H.sam.includes(k)?sample(f):EG[n]?.[k]?FIG.egs(EG[n][k],f):f):h&&t?sample(`<p>${t}</p>`):'';return h||s||H.exAt===k?`<div class="vis">${h}${s}${(H.exAt===k?[0]:[]).map(()=>examT).join('')}${(ASK[n]||[]).filter(a=>a[0]===k).map(a=>ask(a[1],demoOf(a[1]),k,a[2])).join('')}${X.at===k&&(w.rub||!ASK[n])?extra:''}</div>`:''};
const ex=t=>t?`<p class="ex"><b>예시</b>${t}</p>`:'';
/* 핵심 개념(js/concept.js): 주차 맨 위에서 모아 보고, 본문에서는 그 개념을 설명하는 이론 바로 아래에 자세히 보여 줌 */
const KEY=CONCEPT[n],kn=k=>`${k[0]}<small>${k[1]}</small>`;
const keys=!KEY.length?'':`<div class="keys" id="key"><h2>이번 주 핵심 개념</h2><ul>${KEY.map(k=>`<li><h3>${kn(k)}</h3><p>${k[3]}</p><p class="at">본문 ${k[2]}</p></li>`).join('')}</ul></div>`;
const key=no=>KEY.filter(k=>k[2]===no).map(k=>`<div class="key"><p class="kn"><b>핵심 개념</b><strong>${kn(k)}</strong></p><p class="kd">${k[3]}</p><dl><div><dt>헷갈리지 않기</dt><dd>${k[4]}</dd></div><div><dt>예시, 향기 사진기</dt><dd>${k[5]}</dd></div><div><dt>${k[6]}에서 직접 하기</dt><dd>${k[7]}</dd></div></dl></div>`).join('');
/* 이론(js/theory.js): 살펴볼 것을 하나씩 풀어 적고, 그대로 바꿔 쓸 문구를 이어서 보여 줌 */
const tell=([,a,b])=>`<dl class="tl">${a.map(x=>`<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl><div class="say"><h5>문구 가이드${b.some(x=>x[1].includes('('))?'':''}</h5><dl>${b.map(x=>`<div><dt>${x[0]}</dt><dd>“${x[1].replace(/\(([^)]*)\)/g,'<mark>$1</mark>')}”</dd></div>`).join('')}</dl></div>`;
const part=(no,from,name,a,f,end='')=>!a.length?'':`<div role="group" aria-label="${name}"><ol>${a.map((t,i)=>`<li id="b${no}-${from+i+1}"><span>${no}.${from+i+1}</span><div><h4>${lane(t[0])}</h4>${f(t[1])}${name==='이론'?`<p>${TH[n][no+'.'+(from+i+1)][0]}</p>`:''}${key(no+'.'+(from+i+1))}${name==='이론'?tell(TH[n][no+'.'+(from+i+1)]):''}${vis(no+'.'+(from+i+1))?'':ex(t[2])}</div>${vis(no+'.'+(from+i+1),t[2])}</li>`).join('')}</ol>${end}</div>`;
const table=(t,no)=>t&&!(X&&X.tb0?.includes(no))?`<table class="cmp"><thead><tr>${t[0].map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${t.slice(1).map(r=>`<tr>${r.map((c,i)=>`<td data-h="${t[0][i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`:'';
const line=t=>`<p>${mark(t)}</p>`;
/* 제목 앞의 “기본,”과 “도전,”을 이름표로 바꿈 */
const lane=t=>t.replace(/^(기본|도전), /,(x,k)=>`<b class="lane${k==='도전'?' up':''}">${k}</b>`);
/* 프롬프트와 평가 기준은 실제로 쓰는 장 아래에 놓음 */
/* 프롬프트의 칸마다 향기 사진기로는 무엇을 넣었는지 따로 보여 줌 */
const demo=(t0,D,at)=>{let i=0;const r=[];t0.split('\n').forEach(t=>t.replace(/\[[^\]]*\]/g,(x,at)=>{const v=(D[n]||[])[i++],k=t.slice(0,at).replace(/\[[^\]]*\]/g,'').replace(/^[•\-\d. ]+/,'').replace(/[:,\s]+$/,'');if(v)r.push([k&&k.length<22?k:x.slice(1,-1),v])}));return r.length&&!String(X.fig[at]).includes('정리표')?sample(FIG.tab('프롬프트의 칸에 넣은 내용',['칸','향기 사진기라면'],r)):''};
/* k는 js/data.js에서 프롬프트가 적힌 이름이며, 놓을 자리는 ASK에 있음 */
const ask=(k,D,at,t)=>`<h3 class="ph">실습 프롬프트${t?`, ${t}`:''}</h3><div class="pbox"><button class="pc" data-p="${k}" type="button" aria-label="프롬프트 복사" title="프롬프트 복사"><svg class="i1" viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="12" height="12" rx="2.5"/><path d="M15.5 8.5V6A2.5 2.5 0 0 0 13 3.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5"/></svg><svg class="i2" viewBox="0 0 24 24" aria-hidden="true"><path d="m4.5 12.5 5 5 10-11"/></svg></button><span class="pcm" role="status"></span><pre>${esc(w[k]).replace(/\[[^\]]*\]/g,x=>`<mark>${x}</mark>`)}</pre></div>${demo(w[k],D,at)}`;
const extra=w.rub?`<table class="stack rub"><thead><tr><th>${n===7?'기획안 평가 항목 (20점 만점)':'과제 평가 항목 (20점 만점)'}</th>${n===7?'':'<th>채점</th>'}<th>배점</th><th>보는 점</th></tr></thead><tbody>${w.rub.map(r=>`<tr><td>${lane(r[0])}</td>${r[3]?`<td>${r[3]}</td>`:''}<td>${r[1]}점</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>`
:w.r?ask('r',DEMO,X.at):'';
/* 오늘 만드는 것: 완성 예시를 먼저 보여 주며, goal이 없으면 표로 보여 줌 */
/* 이번 주에 내 웹에 더하는 것: 도장과 버전 안내는 OT와 완성 기준에만 둠 */
const miss=`<div class="miss"><p><b>${n===1?'1주차':n===8?'중간고사':n===15?'기말고사':'내 웹에 더하는 것'}</b><span>${n===8||n===15?`필요한 것, <strong>${w.add}</strong>`:n===1?w.add:`<strong>${w.add}</strong>`}</span></p></div>${REF[n]?`<div class="ref"><h3>이어서 작업하기</h3><ol>${(n>2?['시작에 확인할 것','이어서 만들 것','마무리에 기준 문서(guide.md)를 업데이트할 것']:['먼저 볼 것','기준 문서(guide.md)에 적을 것','이어서 만들 것']).map((k,i)=>`<li><b>${k}</b><p>${REF[n][n>2?i:[0,2,1][i]]}</p></li>`).join('')}</ol></div>`:''}`;
const goal=X?`<div class="goal"><h2>${w.exam?'이번 주에 하는 일':'오늘 만드는 것'}</h2><p class="gt">${X.go.t}</p><p class="tip"><span aria-hidden="true">💡</span>${X.go.why}</p>${miss}${X.goal||FIG.tab(H.cap||'내 물건으로 채울 것',['담을 것','쓰는 방법','예시, 향기 사진기'],X.go.ex.map((e,i)=>[e[0],H.me[i],e[1]]),'goal3')}${X.more||''}</div>`:'';
/* 주차 완성 기준: 2주차만 만들기와 배포하기를 나란히 보여 주고, 나머지는 만들 것만 한 상자에 두 줄로 놓으며, js/how.js에 done이 있는 주차에만 나옴 */
const D=H.done;let dn=0;
/* 시작과 마무리: 3주차부터 본문 앞뒤에 놓으며, 순서는 js/how.js, 프롬프트는 js/data.js의 rs와 re에 있음 */
const step=(id,k,t,d,h,p,ex='')=>`<article id="${id}" class="stp"><h2><b class="lane">${k}</b>${t}</h2><p class="sd">${d}</p><div class="vis">${way(h)}${ask(p,demoOf(p),id)}${ex}</div></article>`;
const first=w.rs?step('st','시작','지금까지 한 것 확인하기','새 대화를 연 AI는 지난주를 모르므로, 두 파일을 먼저 읽혀 지금까지 한 것을 함께 확인한 다음 이번 주 작업을 시작함',START,'rs',sample(FIG.tab('AI가 정리해 준 지금까지 한 것',['주차','한 일'],Object.entries(LOG).filter(([k])=>+k<n).map(([k,v])=>[k+'주차',v])))):'';
const last=w.re?step('en','마무리','기준 문서 업데이트하고 깃허브에 올리기','만들면서 달라진 것까지 guide.md에 남겨야, 다음 주에 이 문서만 읽어도 그대로 이어서 만들 수 있음',H.end,'re'):'';
const done=D?`<article id="done" class="done"><h2>${n}주차 ${w.exam?'마치는':'완성'} 기준</h2><p class="dl">${D.lead}</p><div class="db${D.box.length>1?'':' one'}">${D.box.map(b=>`<section>${D.box.length>1?`<div class="dh"><h3>${b[0]}</h3></div>`:''}<ol>${b[1].map(r=>`<li><i>${++dn}</i><div><h4>${r[0]}</h4><p>${r[1].replace('과제 시트',x=>`<a href="${SHEET}" target="_blank" rel="noopener">${x}</a>`)}</p><small>${r[2]==='마무리'?'<a href="#en">마무리</a>':`<a href="#b${r[2].replace('.','-')}">본문 ${r[2]}</a>`}</small></div></li>`).join('')}</ol></section>`).join('')}</div></article>`:'';
const agenda=[...(KEY.length?[['key','','이번 주 핵심 개념']]:[]),...(first?[['st','','시작, 지금까지 한 것 확인하기']]:[]),...l.c.map((x,i)=>['s'+(i+1),i+1,x.t]),...(last?[['en','','마무리, 기준 문서 업데이트하고 올리기']]:[]),...(D?[['done','',`${n}주차 ${w.exam?'마치는':'완성'} 기준`]]:[])];
$('week').innerHTML=`<section class="band head"><div class="ti"><p>${n}주차, ${w.d}</p><h1>${w.t}</h1></div>
<div class="vi" id="vi">${pic(n)}<button id="stop" type="button" aria-label="움직임 멈추기" title="움직임 멈추기"><svg class="ps" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg><svg class="pl" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg></button></div>
<div class="gg"><h2>${w.exam?'시험에서 보는 것':'학습목표'}</h2><ul>${li(w.g)}</ul></div></section>
<section class="band plan${X?' show':''}"><div class="pre"><p class="gd">${w.exam?'시험 안내':'수업 안내'}</p>${keys}${goal}${l.in?`<div class="warm${X?' on':''}"><h2>도입 활동${X&&l.ik?'<small>위의 예시에서 이어서 함</small>':''}</h2><ol>${(l.ik||['살펴보기','해 보기','알게 되는 것']).map((k,i)=>`<li><b>${k}</b><p>${l.in[i]}</p></li>`).join('')}</ol></div>`:''}</div>
${first}${l.c.map((x,i)=>`<article id="s${i+1}"><h2><span>${i+1}</span>${lane(x.t)}</h2><div class="tp">${part(i+1,0,'이론',x.th,line,table(x.tb,i+1))}${part(i+1,x.th.length,'실습',x.pr,line,x.ok?`<p class="okc"><b>${D?`${i+1}장 확인`:'완성 기준'}</b>${x.ok}</p>`:'')}</div>${w.p===i+1&&!X?extra:''}</article>`).join('')}${last}${done}
</section>
<div class="go" role="navigation" aria-label="이전과 다음 주차">${n>1?`<a href="${page(n-1)}" rel="prev"><small>← 이전 주차</small>${n-1}주차 ${W[n-2].t}</a>`:`<a href="${OTP}" rel="prev"><small>← 수업 소개</small>OT</a>`}${n<15?`<a href="${page(n+1)}" rel="next"><small>다음 주차 →</small>${n+1}주차 ${W[n].t}</a>`:`<a href="${HOME}"><small>처음으로 →</small>15주 전체 보기</a>`}</div>`;
/* 표와 그림의 번호: 접힌 예시 안에서도 차례가 어긋나지 않게 여기에서 매김 */
[['표','.show .bk caption'],['그림','.show .ill figcaption']].forEach(([k,q])=>document.querySelectorAll(q).forEach((e,i)=>e.dataset.no=`${k} ${i+1}`));
/* 예시 상자: 2주차부터 본문의 예시는 토글로 닫아 두고, '오늘 만드는 것'의 예시는 늘 펼쳐 둠 */
if(n>1)document.querySelectorAll('.show .sam').forEach(s=>{if(s.closest('.goal'))return;const d=document.createElement('details'),m=document.createElement('summary'),p=s.querySelector('.sl');d.className='sam tog';m.className='sl';const [b,...r]=p.childNodes,c=s.querySelector('caption,.cap'),x=document.createElement('span');if(c){const h=document.createElement('strong'),y=c.cloneNode(true);y.querySelector('em')?.remove();h.textContent=y.textContent;x.append(h)}x.append(Object.assign(document.createElement('small'),{textContent:r.map(q=>q.textContent).join('')}));m.append(b,x);p.remove();d.append(m,...s.childNodes);s.replaceWith(d)});
$('stop').onclick=()=>{const t=$('vi').classList.toggle('still')?'움직임 켜기':'움직임 멈추기';$('stop').title=t;$('stop').setAttribute('aria-label',t)};
dock(agenda);
document.querySelectorAll('.pc').forEach(b=>b.onclick=()=>copy(b,w[b.dataset.p]));
if(X){FIG.run();X.run?.()}
}
