/* 냄새 탐정: 보관소에서 이름표가 떨어진 냄새 세 개의 이름을 단서로 되찾는 이야기
   단서는 세 개까지 차례로 나오고, 틀려도 막히지 않고 다음 단서가 나오며 그림이 조금 더 또렷해짐
   이름을 되찾을 때마다 쪽지 한 조각이 나오고, 세 조각이 모이면 누가 왜 이름표를 뗐는지 알게 됨 */
const lostFrames = (() => {
const paint = (a, b, x) => `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${a}" x1="0" y1="0" x2=".5" y2="1">${b.map((c, i) => `<stop offset="${i / (b.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect width="320" height="200" fill="url(#${a})"/>${x}</svg>`;
const lines = (x, y, w, n, c) => Array.from({ length: n }, (_, i) => `<rect x="${x}" y="${y + i * 6}" width="${i === n - 1 ? w * .6 : w}" height="2" fill="${c}"/>`).join('');
/* 새벽 문 앞에 놓인 신문 */
const paperArt = paint('ga', ['#1d2836', '#4a4d55', '#a87f62'], `<rect y="150" width="320" height="50" fill="#2a2725"/><rect x="196" width="124" height="150" fill="#33261f"/><rect x="210" y="14" width="96" height="136" fill="#46342a"/><circle cx="222" cy="86" r="4" fill="#d9b98c"/><path d="M196 150h124l-26 14H170z" fill="#f0c89333"/><ellipse cx="136" cy="177" rx="100" ry="9" fill="#0006"/><g transform="translate(48 82) skewX(-8)"><rect x="8" y="6" width="172" height="90" fill="#a9a294"/><rect width="172" height="90" fill="#e6dfcf"/><rect x="10" y="9" width="152" height="13" fill="#2b2926"/><rect x="10" y="30" width="62" height="40" fill="#8d887c"/><path d="M10 70l20-22 14 12 12-9 16 19z" fill="#57534b"/>${lines(82, 31, 36, 8, '#8b857a')}${lines(126, 31, 36, 8, '#8b857a')}<rect y="82" width="172" height="8" fill="#cdc5b3"/></g>`);
/* 등 하나가 켜진 헌책방 책장 */
const shopArt = paint('gb', ['#2b1c12', '#5b3b22', '#23170f'], [18, 76, 134].map((y, r) => Array.from({ length: 21 }, (_, i) => { const h = 34 + (i * 7 + r * 5) % 13, w = 9 + (i * 3 + r) % 5; return `<rect x="${10 + i * 14.6}" y="${y + 48 - h}" width="${w}" height="${h}" fill="${['#8c4a35', '#c9a56b', '#5e6b52', '#d8c7a0', '#6d4a3a', '#a5793f', '#46545c'][(i * 5 + r * 3) % 7]}"/><rect x="${10 + i * 14.6}" y="${y + 56 - h}" width="${w}" height="2" fill="#f3e3bd66"/>`; }).join('') + `<rect y="${y + 48}" width="320" height="8" fill="#3a2517"/>`).join('') + `<path d="M160 0v34" stroke="#160e08" stroke-width="2"/><path d="M142 46a18 14 0 0 1 36 0z" fill="#1a110a"/><circle cx="160" cy="48" r="7" fill="#ffe6ae"/><path d="M142 46h36l70 154H72z" fill="#ffd99226"/>`);
/* 물 위에 남은 마지막 얼음 */
const iceArt = paint('gc', ['#16283a', '#54809a', '#b9d3dc'], `<path d="M0 118l46-30 32 18 40-40 38 34 44-22 48 30 72-26v60H0z" fill="#7fa5b8"/><rect y="134" width="320" height="66" fill="#1f4558"/><path d="M84 138l16-58 34-38 30 20 20-10 40 46 14 40z" fill="#e8f4f7"/><path d="M134 42l30 20-14 76H84l16-58z" fill="#c4dfe8"/><path d="M164 62l20-10 40 46-36 40h-38z" fill="#a4ccda"/><path d="M118 74l12 28-8 36M178 76l-6 26 14 36" fill="none" stroke="#7db2c6" stroke-width="2"/><path d="M84 138h154l-30 36-52 14-46-18z" fill="#4d8aa0" opacity=".65"/>${[[126, 158], [150, 168], [172, 154], [188, 164], [140, 148]].map(b => `<circle cx="${b[0]}" cy="${b[1]}" r="3" fill="none" stroke="#dff3f8"/>`).join('')}`);

const CASES = [
  { name: '종이 신문', gone: '2041년에 사라짐', smell: '갓 찍은 잉크, 새벽 공기에 눅눅해진 종이', tint: '206,200,186', art: paperArt, pick: ['새 교과서', '종이 신문', '택배 상자', '영화 포스터'], right: 1,
    clue: [['남은 냄새', '갓 찍은 잉크, 새벽 공기에 눅눅해진 종이'], ['남은 흔적', '넘길 때마다 손끝이 까매졌음'], ['마지막 기록', '해 뜨기 전 문 앞에 툭 떨어지고, 하루가 지나면 헌것이 되었음']],
    back: '새벽 문 앞에 툭, 하루의 첫 소리가 돌아왔어요', note: '새벽에는 신문을 돌렸어요, 잉크 냄새가 나면 하루가 시작됐지요' },
  { name: '동네 헌책방', gone: '2044년에 사라짐', smell: '바랜 책장, 오래된 나무 책꽂이', tint: '222,190,150', art: shopArt, pick: ['학교 도서관', '골동품 가게', '동네 헌책방', '오래된 문구점'], right: 2,
    clue: [['남은 냄새', '바랜 책장, 오래된 나무 책꽂이'], ['남은 흔적', '첫 장에 모르는 사람의 이름과 날짜가 적혀 있음'], ['마지막 기록', '다 읽은 이야기를 반값에 데려가던 골목 가게']],
    back: '골목 끝의 등이 켜지고, 책장 넘기는 소리가 돌아왔어요', note: '낮에는 헌책방을 지켰어요, 거기서 빙하 사진이 실린 책을 처음 펼쳤어요' },
  { name: '빙하', gone: '2048년에 사라짐', smell: '차가운 돌, 아주 오래된 눈', tint: '176,208,226', art: iceArt, pick: ['빙하', '겨울 바다', '눈 덮인 산', '얼음 창고'], right: 0,
    clue: [['남은 냄새', '차가운 돌, 아주 오래된 눈'], ['남은 흔적', '녹을 때 옛날 공기 방울이 톡톡 터지는 소리가 남'], ['마지막 기록', '해마다 조금씩 뒤로 물러나다가 마지막 조각이 바다로 떨어졌음']],
    back: '오래 갇혀 있던 공기가 톡톡, 아주 먼 겨울이 돌아왔어요', note: '평생 모은 돈으로 그 빙하를 보러 갔어요, 아무 냄새도 없을 줄 알았는데 오래된 눈 냄새가 났어요' },
];
let found = [], at = -1, shown = 1, miss = [], won = false;   // at -1은 사건의 시작, 3은 끝맺음
try { found = JSON.parse(localStorage.getItem('scent-case') || '[]').filter(i => CASES[i]); } catch { found = []; }
if (CASES.every((_, i) => found.includes(i))) at = 3;
const keep = () => { try { localStorage.setItem('scent-case', JSON.stringify(found)); } catch { /* 저장이 막혀도 이야기는 이어짐 */ } };
const notes = () => found.length ? `<ol class="memo" aria-label="모은 쪽지">${CASES.map((c, i) => found.includes(i) ? `<li>${c.note}</li>` : '').join('')}</ol>` : '';

function drawCase(say = '') {
  const c = CASES[at], pic = $('cpic'), t = $('ctext');
  pic.className = 'cpic' + (at < 0 ? ' c-start' : at > 2 ? ' c-end' : won ? ' c-won' : '');
  pic.style.setProperty('--blur', won || !c ? '0px' : ['26px', '15px', '8px', '4px'][Math.min(shown - 1 + (miss.length > 2 ? 1 : 0), 3)]);
  if (pic.dataset.at !== String(at)) {
    pic.dataset.at = at;
    pic.innerHTML = (c ? [c] : CASES).map(x => `<div class="art">${x.art}</div>`).join('') + '<b class="tag"></b>';
  }
  pic.querySelector('.tag').textContent = won ? c.name : at > 2 ? '이름을 되찾은 냄새 세 개' : '이름표 없음';
  if (at < 0) t.innerHTML = `<h4 tabindex="-1">이름표 세 개가 떨어진 밤</h4><p>2050년의 어느 밤, 보관소의 냄새 세 개에서 이름표가 사라졌어요</p><p>문은 잠겨 있었고, 바닥에는 찢어진 쪽지 조각만 남아 있었어요</p><p>이름을 잃은 냄새는 아무도 떠올리지 못해 점점 흐려져요, 오늘 밤의 탐정이 되어 이름을 찾아 주세요</p><div class="cbtn"><button class="btn main" type="button" data-do="next">사건 맡기</button></div>`;
  else if (at > 2) t.innerHTML = `<h4 tabindex="-1">이름표를 뗀 사람</h4><p>쪽지 세 조각을 맞추자 한 사람의 삶이 되었어요</p>${notes()}<p>이름표를 뗀 사람은 이 냄새들을 맡긴 사람이었어요, 쪽지의 뒷면에는 이렇게 적혀 있었어요</p><blockquote>이름이 붙어 있으면 다들 이름만 읽고 지나가요, 이름이 없어야 잠깐 멈춰 떠올려 주지요</blockquote><p>그리고 액자 하나를 비워 두었대요, 당신이 잊고 싶지 않은 냄새의 자리예요</p><div class="cbtn"><button class="btn main" type="button" data-do="cam">빈 액자에 걸 냄새 담으러 가기</button><button class="btn" type="button" data-do="again">사건 다시 맡기</button></div>`;
  else if (won) t.innerHTML = `<h4 tabindex="-1">${c.name}, 이름을 되찾음</h4><p>${c.back}</p><p class="got">액자 뒤에서 쪽지 조각이 나왔어요</p>${notes()}<div class="cbtn"><button class="btn main" type="button" data-do="next">${found.length > 2 ? '쪽지 세 조각 맞춰 보기' : '다음 냄새 찾기'}</button></div>`;
  else t.innerHTML = `<h4 tabindex="-1">${['첫', '두', '세'][at]} 번째 냄새, 이 냄새의 이름은?</h4><dl>${c.clue.slice(0, shown).map(x => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join('')}</dl><p class="say" role="status">${say}</p><div class="pick">${c.pick.map((p, i) => `<button type="button" data-pick="${i}"${miss.includes(i) ? ' disabled' : ''}>${p}</button>`).join('')}</div>${shown < 3 ? '<button class="more" type="button" data-do="clue">단서 하나 더 보기 →</button>' : ''}`;
}
const focusCase = () => $('ctext').querySelector('h4').focus({ preventScroll: true });
function openCase(i) { at = i; shown = 1; miss = []; won = false; drawCase(); focusCase(); }
$('ctext').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.pick) {
    const k = +b.dataset.pick;
    if (k === CASES[at].right) { won = true; found = [...found, at]; keep(); play(click); drawCase(); drawTime(); focusCase(); return; }
    miss.push(k); const more = shown < 3; if (more) shown++;
    play(paper); drawCase(more ? `${b.textContent}의 냄새는 아니에요, 대신 단서가 하나 더 나왔어요` : `${b.textContent}의 냄새도 아니에요, 그림이 조금 더 또렷해졌어요`);
    $('ctext').querySelector('.pick button:not(:disabled)').focus({ preventScroll: true });
    return;
  }
  const go = b.dataset.do;
  if (go === 'clue') { shown++; play(paper); drawCase('단서가 하나 더 나왔어요'); $('ctext').querySelector('.pick button:not(:disabled)').focus({ preventScroll: true }); }
  if (go === 'next') { const n = CASES.findIndex((_, i) => !found.includes(i)); play(paper); openCase(n < 0 ? 3 : n); }
  if (go === 'again') { found = []; keep(); openCase(-1); drawTime(); }
  if (go === 'cam') $('tocam').click();
  if ($('case').getBoundingClientRect().top < 0 && go !== 'cam') $('case').scrollIntoView();
});
/* 아래 액자를 눌러도 그 냄새의 사건이 열림 */
$('lost').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const i = +b.dataset.case; play(paper); openCase(i); $('case').scrollIntoView();
});
/* 보관소의 액자: 이름을 되찾기 전에는 빛깔만, 되찾으면 그림과 이름이 걸림 */
const frames = () => CASES.map((c, i) => found.includes(i)
  ? `<li class="back" style="--tint:${c.tint}"><div class="fr">${c.art}</div><h4>${c.name}</h4><p>${c.gone}</p><p>${c.smell}</p></li>`
  : `<li style="--tint:${c.tint}"><button class="fr" type="button" data-case="${i}"><span>이름표 없음</span></button><p>누군가 이름표를 떼어 감</p><p>액자를 누르면 단서가 나와요</p></li>`).join('')
  + (found.length > 2 ? '<li class="empty"><div class="fr"><span>비워 둔 자리</span></div><p>당신이 잊고 싶지 않은 냄새</p></li>' : '');
drawCase();
return frames;
})();
