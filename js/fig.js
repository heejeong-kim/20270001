/* 본문에 넣는 표, 도판, 비교, 확인 문제, 정리표: js/show01.js ~ show15.js에서 내용을 넣어 씀
   표와 그림에는 번호를 붙이지 않음 */
const FIG=(()=>{
/* 누를 수 있는 곳에는 모두 이 안내를 붙임: 무엇을 누르면 무엇이 보이는지 적음 */
const tap=t=>`<p class="tap"><b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11V4.5a1.75 1.75 0 0 1 3.5 0V10l5.2 1.1a2.4 2.4 0 0 1 1.9 2.7l-.7 4.4A3.4 3.4 0 0 1 15.5 21h-3.3a3.4 3.4 0 0 1-2.7-1.3L5.3 14.4a1.6 1.6 0 0 1 2.4-2.1L9 13.5z"/></svg>눌러 보기</b>${t}</p>`;
const cell=(r,h)=>r.map((c,i)=>`<td data-h="${h[i]}">${c}</td>`).join('');
/* 와이어프레임: 그림을 만들기 전(9주차 전)의 웹 화면에 쓰는 빈 그림 자리와 색 상자 시제품 */
const slot='<div class="slot">그림 자리</div>';
const wire='<svg viewBox="0 0 200 200" role="img" aria-label="네모와 동그라미만으로 그린 색 상자 시제품"><g fill="#d5dae0" stroke="#7b838f" stroke-width="2"><rect x="24" y="44" width="34" height="16"/><rect x="14" y="60" width="126" height="78"/><rect x="146" y="72" width="40" height="66"/><circle cx="77" cy="99" r="28" fill="#eef0f3"/></g></svg>';
const tab=(cap,h,rows,cls='')=>`<table class="bk ${cls}${/^(순서|차례)$/.test(h[0])?' ord':''}"><caption>${cap}</caption><thead><tr>${h.map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${cell(r,h)}</tr>`).join('')}</tbody></table>`;
/* 작은 도판을 왼쪽에, 설명을 오른쪽에 둠 */
const ill=(svg,cap,body)=>`<div class="ill"><figure>${svg}<figcaption>${cap}</figcaption></figure><div>${body}</div></div>`;
/* 아쉬운 예와 좋은 예: [예, 까닭] */
/* 차례가 있는 일: [이름, 설명] */
const flow=a=>`<ol class="fl">${a.map(x=>`<li><b>${x[0]}</b><p>${x[1]}</p></li>`).join('')}</ol>`;
/* 글에 표시를 하고 아래에 풀이를 붙임 */
const doc=(cap,html,notes=[])=>`<div class="doc"><p class="cap">${cap}</p><div class="tx">${html}</div>${notes.length?`<dl>${notes.map(n=>`<div><dt>${n[0]}</dt><dd>${n[1]}</dd></div>`).join('')}</dl>`:''}</div>`;
const code=(cap,t)=>`<div class="doc"><p class="cap">${cap}</p><pre class="cd">${esc(t)}</pre></div>`;
/* 눌러 보는 전원 버튼: 3초를 채우면 켜지고, 일찍 떼면 다음에 할 일을 알려 줌 */
const shut=cap=>`<div class="shut" id="sh"><p class="cap">${cap}</p>${tap('동그란 버튼을 3초 동안 누르고 있으면 상태가 바뀌고, 일찍 떼면 다른 대답이 나옴')}<div><button type="button" id="sb">전원<br>길게 누르기</button><dl><div><dt>지금 상태</dt><dd id="ss">꺼짐</dd></div><div><dt>화면의 대답</dt><dd id="sa" aria-live="polite">전원 버튼을 3초 동안 눌러 보세요</dd></div></dl></div></div>`;
/* 글자색과 배경색의 명암비 재기 */
const ratio=(cap,f,b)=>`<div class="shut" id="cr"><p class="cap">${cap}</p>${tap('색 칸을 눌러 다른 색을 고르면 명암비가 바로 바뀜')}<div><p class="sw" id="cs">내 물건의 이름</p><dl><div><dt><label for="cf">글자색</label></dt><dd><input type="color" id="cf" value="${f}"></dd></div><div><dt><label for="cb">배경색</label></dt><dd><input type="color" id="cb" value="${b}"></dd></div><div><dt>명암비</dt><dd id="cv" aria-live="polite"></dd></div></dl></div></div>`;
const talk=a=>`<dl class="talk">${a.map(x=>`<div${x[0]?'':' class="fix"'}><dt>${x[0]||x[2]||'정리'}</dt><dd>${x[1]}</dd></div>`).join('')}</dl>`;
/* 확인 문제: 고를 말, [문장, 정답 번호, 까닭] */
const Q=[];
const quiz=(cap,labels,items)=>{const k=Q.push(items)-1;return `<div class="quiz"><p class="cap"><em>확인 문제</em>${cap}</p>${tap('맞다고 생각하는 버튼을 누르면 답과 까닭이 보임')}<ul>${items.map((q,i)=>`<li data-q="${k}-${i}"><p>${q[0]}</p><div role="group" aria-label="보기">${labels.map((l,j)=>`<button type="button" data-a="${j}" aria-pressed="false">${l}</button>`).join('')}</div><p class="qa" aria-live="polite">누르면 여기에 답이 보임</p></li>`).join('')}</ul></div>`};
/* 정리할 내용: [이름, 스스로 물어볼 것, 샘플]이며, 작업 방법 표가 함께 있는 항목(bare)에서는 물어볼 것을 되풀이하지 않음 */
const form=(cap,rows,bare)=>bare?tab(cap,['정리할 것','예시, 향기 사진기'],rows.map(r=>[r[0],r[2]])):tab(cap,['정리할 것','내 물건에 스스로 물어볼 것','예시, 향기 사진기'],rows);
/* 폴더 구조표: [깊이, 이름, 담는 것, 만드는 주차]이며 이름이 /로 끝나면 폴더임 */
const FO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h6l2 3h10v10H3z" fill="#cfe0fb"/></svg>',FI='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z" fill="#fff"/><path d="M14 3v4h4"/></svg>';
const tree=(cap,rows)=>tab(cap,['폴더와 파일','담는 것','만드는 주차'],rows.map((r,i)=>[`<span class="nd d${r[0]}${rows.slice(i+1).find(x=>x[0]<=r[0])?.[0]===r[0]?'':' z'}${r[0]===2&&rows.slice(i+1).some(x=>x[0]===1)?' thru':''}">${r[1].endsWith('/')?FO:FI}${r[1]}${r[4]?`<b>${r[4]}</b>`:''}</span>`,r[2],r[3]]),'tree');
/* 분기표: 처음, [첫 번째 선택, [[두 번째 선택, 결과], ...]] */
const fork=(cap,root,a)=>`<div class="fork"><p class="cap">${cap}</p><p class="rt">${root}</p><ul>${a.map(x=>`<li><b>${x[0]}</b><ul>${x[1].map(y=>`<li><b>${y[0]}</b><span>${y[1]}</span></li>`).join('')}</ul></li>`).join('')}</ul></div>`;
/* 골라 보기: [물음, [[고를 말, 다음 물음이나 결과], ...]]이며 고른 길을 위에 이어 보여 줌 */
let PK;const pick=(cap,node)=>{PK=node;return `<div class="pk" id="pk"><p class="cap">${cap}</p>${tap('버튼을 눌러 하나씩 고르면 고른 길과 결과가 보임')}<div class="pg"><div><p class="pq" id="pq"></p><div id="pb"></div></div><div class="rs" aria-live="polite"><p class="pt" id="pp"></p><p id="pr"></p></div></div></div>`};
/* 예시 상자: note는 표나 글의 제목이 없는 예시에서만 제목으로 보이고, 나머지는 향기 사진기 예시인지 가리는 데만 씀(js/week.js) */
const sam=(note,t)=>`<div class="sam"><p class="sl"><b>예시</b>${note}</p>${t}</div>`;
/* 개념을 이해하기 위한 예시: 일상 물건으로 살펴보며, 무엇을 살펴보는지 적음 */
const egs=(what,t)=>sam(`개념을 이해하기 위해 ${what} 살펴봄`,t);
/* 교수가 향기 사진기로 직접 만든 예시에 붙이는 딱지 */
const BY='<b class="by">향기 사진기 샘플</b>';
const cap=(t,x)=>`<div class="cp"><p class="cap">${t}</p>${x}</div>`;
const run=()=>{
if($('pk')){const go=(node,way)=>{const end=typeof node==='string';$('pp').textContent=way.length?'내가 고른 길: '+way.join(' → '):'아직 고르지 않음';$('pq').textContent=end?'모두 골랐음':node[0];$('pr').textContent=end?'결과: '+node:way.length?'하나 더 고르면 결과가 보임':'누르면 여기에 결과가 보임';$('pr').className=end?'got':'';$('pb').innerHTML=(end?[['처음부터 다시 고르기']]:node[1]).map((x,i)=>`<button type="button" data-i="${i}">${x[0]}</button>`).join('');
$('pb').onclick=e=>{const b=e.target.closest('button');if(!b)return;const x=end?0:node[1][b.dataset.i];x?go(x[1],[...way,x[0]]):go(PK,[]);$('pb').querySelector('button').focus({preventScroll:true})}};go(PK,[])}
document.querySelectorAll('[data-q]').forEach(l=>l.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const [k,i]=l.dataset.q.split('-'),q=Q[k][i],ok=+b.dataset.a===q[1];l.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});l.className=ok?'yes':'no';l.querySelector('.qa').textContent=(ok?'맞음, ':'다시 생각해 보기, ')+q[2]});
if($('sh')){const b=$('sb');let t0=0,r=0;const say=(x,y)=>{$('ss').textContent=x;$('sa').textContent=y};
const end=ok=>{if(!t0)return;clearInterval(r);t0=0;b.style.setProperty('--p',ok?1:0);say(ok?'완료':'꺼짐',ok?'전원이 켜졌어요, 이제 손을 떼도 돼요':'조금 일찍 뗐어요, 3초 동안 눌러 보세요')};
const go=()=>{if(t0)return;t0=Date.now();say('작동 중','켜지고 있어요, 손을 떼지 마세요');r=setInterval(()=>{const p=(Date.now()-t0)/3000;b.style.setProperty('--p',Math.min(p,1));if(p>=1)end(1)},50)};
b.onpointerdown=go;b.onpointerup=b.onpointerleave=b.onpointercancel=()=>end(0);b.oncontextmenu=e=>e.preventDefault();b.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();go()}};b.onkeyup=b.onblur=()=>end(0)}
if($('cr')){const L=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
const f=()=>{const x=L($('cf').value),y=L($('cb').value),r=(Math.max(x,y)+.05)/(Math.min(x,y)+.05);$('cs').style.color=$('cf').value;$('cs').style.background=$('cb').value;$('cv').textContent=(Math.floor(r*10)/10).toFixed(1)+':1, '+(r>=4.5?'본문 글자로 쓸 수 있음':'4.5:1보다 낮아 읽기 어려움')};$('cf').oninput=$('cb').oninput=f;f()}};
return {BY,cap,slot,wire,sam,egs,tap,fork,pick,tab,ill,flow,doc,code,shut,ratio,talk,quiz,form,tree,run}})();
