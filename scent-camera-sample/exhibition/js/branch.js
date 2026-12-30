/* 갈림길: 앨범에서 필름을 고른 다음, 두 번 고르면 결말 하나가 나옴
   결말은 12주차까지 네 가지, 13주차 전시부터 간직함 다섯과 보냄 다섯으로 열 가지
   answer 첫 번째로 고른 답을 기억하는 자리, 처음으로 돌아가면 비움
   level 작품이 자란 정도: 0 1차본, 1 첫 갈림길, 2 네 갈래의 글, 3 네 결말의 그림까지, 4 열 가지 결말의 전시 */
const ASK = {
  '': { say: f => `${f.name}, 이 냄새를 어떻게 할까요?`, pick: ['간직함', '보냄'] },
  '간직함': { say: () => level > 3 ? '간직하기로 했어요, 어떻게 간직할까요?' : '간직하기로 했어요, 지금 열어 볼까요?', pick: ['지금 열어 봄', '아껴 둠', '방에 걸어 둠', '다른 냄새와 섞음', '서랍 깊이 숨김'] },
  '보냄': { say: () => level > 3 ? '보낼 봉투를 꺼냈어요, 어떻게 보낼까요?' : '보낼 봉투를 꺼냈어요, 이름을 적을까요?', pick: ['이름을 적음', '이름 없이 보냄', '미래의 나에게 보냄', '떠난 사람에게 보냄', '바다에 띄움'] }
};
/* key 장면의 이름, title 큰 글, result 달라진 것, why 그렇게 되는 까닭, short 11주차에 글로만 보여 주던 결과 */
const ENDS = {
  '지금 열어 봄': { key: 'open', title: f => f.title, result: () => '꺼내 본 만큼 필름의 색이 옅어졌어요', why: '냄새도 기억처럼 꺼낼수록 옅어지기 때문이에요', short: '그날의 장면이 열리고 필름이 옅어졌어요' },
  '아껴 둠': { key: 'album', title: () => '앨범에 그대로 남습니다', result: () => '필름의 색이 처음과 똑같아요', why: '아끼면 남지만 다시 맡을 수는 없기 때문이에요', short: '필름이 앨범에 그대로 남았어요' },
  '이름을 적음': { key: 'letter', title: () => '답장이 왔어요', result: f => `받은 사람도 ${f.name} 냄새를 기억하게 됐어요`, why: '누가 보냈는지 알아야 마음이 돌아오기 때문이에요', short: '받은 사람에게서 답장이 왔어요' },
  '이름 없이 보냄': { key: 'night', title: () => '누가 보냈는지 모르는 냄새로 남습니다', result: () => '봉투가 멀어지고 답장은 오지 않아요', why: '마음은 전해도 대답은 들을 수 없기 때문이에요', short: '누가 보냈는지 모르는 냄새로 남았어요' },
  '방에 걸어 둠': { key: 'wall', title: () => '방의 냄새가 되었어요', result: f => `문을 열 때마다 ${f.name} 냄새가 먼저 반겨요`, why: '늘 곁에 두면 특별한 것도 일상이 되기 때문이에요' },
  '다른 냄새와 섞음': { key: 'mix', title: () => '처음 맡는 냄새가 됐어요', result: f => `${f.at}, 두 냄새가 만나 “${f.name}”${(f.name.charCodeAt(f.name.length - 1) - 44032) % 28 ? '이' : '가'} 됐어요`, why: '두 기억이 겹치면 새 이야기가 시작되기 때문이에요' },
  '서랍 깊이 숨김': { key: 'hide', title: () => '어디 두었는지 잊었어요', result: () => '몇 해 뒤 이사하던 날, 서랍 틈에서 다시 나왔어요', why: '잊고 지낸 만큼 더 놀랍게 돌아오기 때문이에요' },
  '미래의 나에게 보냄': { key: 'future', title: () => '30년 뒤의 내가 받아요', result: () => '봉투에 2080년 소인이 찍혔어요', why: '오늘을 가장 궁금해할 사람은 미래의 나이기 때문이에요' },
  '떠난 사람에게 보냄': { key: 'gone', title: () => '받는 사람 칸을 비워 두었어요', result: () => '답장은 없지만, 하고 싶던 말은 다 담았어요', why: '닿지 않아도 보내는 동안은 함께 있는 것 같기 때문이에요' },
  '바다에 띄움': { key: 'sea', title: () => '파도가 데려갔어요', result: () => '어느 바닷가에 닿을지는 아무도 몰라요', why: '놓아주어야 가장 멀리 갈 수 있기 때문이에요' }
};
const SCENE = { open: x => FILMS[x.f].file === 'film' ? 'scene_bakery' : 'scene_room', album: () => 'scene_album', letter: () => 'scene_letter', night: () => 'scene_night' };
for (const k of ['wall', 'mix', 'hide', 'future', 'gone', 'sea']) SCENE[k] = () => `scene_${k}`;
const choices = () => ASK[answer].pick.slice(0, level > 3 ? 5 : 2);   // 전시에서는 다섯 가지, 12주차까지는 두 가지
const paper = new Audio('sound/paper.mp3'), ending = $('ending');
let answer = '', level = 3, cur = null;   // cur 앨범에서 고른 필름

/* 셔터 아래의 버튼 두 개: 상태에 맞는 글과 할 일을 넣음 */
let jobs = [];
function buttons(list) {
  jobs = list.map(x => x[1]);
  ['c1', 'c2', 'c3', 'c4', 'c5'].forEach((id, i) => { $(id).hidden = !list[i]; $(id).textContent = list[i] ? list[i][0] : ''; });
  $('fork').dataset.only = list.length;
  $('fork').dataset.back = ''; $('home').setAttribute('aria-label', '처음으로');
}
function menu(s) {
  clearTimeout(timer);
  if (s === 'off' || s === 'blur') want = '';
  answer = ''; cur = null;
  box.dataset.pick = ''; box.dataset.from = '';
  const open = s === 'done' || s === 'near';
  $('fork').hidden = !open; $('keys').hidden = $('albumb').hidden = $('timeb').hidden = open;
  document.dispatchEvent(new Event('step'));   // 향기 유형까지 몇 번 남았는지 알려 줌, js/type.js
  if (s === 'near') buttons([['괜찮다고 함', agree], ['담지 않기', () => { reset(); shutter.focus({ preventScroll: true }); }]]);
  if (s !== 'done') return;
  msg.textContent = `냄새를 담았어요, ${FILMS[now].name} 필름을 앨범에 넣었어요`;
  buttons(level > 2 ? [['이 냄새 쓰기', () => useFilm(album.at(-1))], ['앨범에서 고르기', openBook]] : [[level ? '앨범에서 고르기' : '앨범 보기', openBook]]);
  if (want) timer = setTimeout(() => { useFilm(album.at(-1)); follow(1200); }, 2900);   // 네 갈래 그림을 먼저 눌렀다면 그 길로 이어 감
}
function agree() {                       // 괜찮다는 대답을 들은 다음에만 담음
  yes = true;
  if (auto) { press(true); return; }
  const w = want; set('off'); want = w; yes = true;
  msg.textContent = '괜찮다고 했어요, 이제 셔터를 3초 동안 눌러 보세요';
  shutter.focus({ preventScroll: true });
}
/* 분기의 시작: 앨범에서 고른 필름이 사진기 앞에 크게 나오고 첫 번째 물음을 물음 */
function useFilm(x) {
  const w = want; if (state !== 'done') { state = 'done'; box.dataset.state = 'done'; $('fork').hidden = false; $('keys').hidden = $('albumb').hidden = $('timeb').hidden = true; }
  want = w; cur = x; answer = ''; box.dataset.from = 'album';
  const f = about(x);
  box.style.setProperty('--tint', f.tint);
  $('held').innerHTML = $('efi').innerHTML = $('es').innerHTML = pic({ ...x, tag: '' });
  ask(); $('c1').focus({ preventScroll: true });
  if (level > 2) for (const k of ['open', 'album', 'letter', 'night', ...(level > 3 ? ['wall', 'mix', 'hide', 'future', 'gone', 'sea'] : [])]) new Image().src = `images/${SCENE[k](x)}.webp`;   // 결말 그림을 미리 받아 둠
}
function ask() {                         // 지금 물어볼 말과 버튼 두 개를 보여 줌
  const a = ASK[answer];
  box.dataset.pick = answer;
  msg.textContent = a.say(about(cur));
  document.dispatchEvent(new Event('step'));
  buttons(choices().map((t, i) => [t, () => pick(i)]));
  if (answer) { $('fork').dataset.back = '1'; $('home').setAttribute('aria-label', '앞 질문으로'); }
}
function pick(i) {
  const word = ASK[answer].pick[i];
  if (!answer) {
    if (level === 1) { msg.textContent = i ? '보낼 봉투를 꺼냈어요' : '앨범에 넣을 준비를 했어요'; return; }
    answer = word; ask(); if (i && level > 2) play(paper);
  } else if (level === 2) {
    seen(word); mark(word); msg.textContent = ENDS[word].short; buttons([]); $('home').focus();
  } else finish(answer, word);
}
/* 고른 길이 앨범에도 남음: 열어 본 필름은 옅어지고, 보낸 필름은 보냄으로 적힘 */
function mark(word) { cur.tag = { '지금 열어 봄': '열어 봄', '아껴 둠': '아껴 둠', '방에 걸어 둠': '걸어 둠', '다른 냄새와 섞음': cur.tag || '', '서랍 깊이 숨김': '숨겨 둠' }[word] ?? '보냄'; store(); }
/* 다른 냄새와 섞음: 앨범의 다른 필름 한 장과 섞어 새 필름을 만들고, 같은 필름으로 다시 골라도 한 번만 만듦 */
let made = null, shown = null;           // shown 결말에 보이는 필름
function mixNow() {
  if (made?.from === cur) return made.film;
  const other = [...album].reverse().find(x => x.m == null && x.f !== cur.f && x.tag !== '보냄') || { f: (cur.f + 3) % FILMS.length, s: cur.s };
  made = { from: cur, film: keep({ ...blend({ f: cur.f, s: cur.s }, other), tag: '섞음' }) };
  return made.film;
}
function finish(first, second) {         // 앞의 답과 지금 답에 맞는 결말을 엶
  const e = ENDS[second];
  seen(second); mark(second);
  shown = e.key === 'mix' ? mixNow() : cur;
  const f = about(shown);
  $('efi').innerHTML = $('es').innerHTML = pic({ ...shown, tag: '' });
  ending.dataset.e = e.key;
  $('eb').src = `images/${SCENE[e.key](cur)}.webp`;
  $('ep').textContent = `${first} → ${second}`;
  $('et').textContent = e.title(f); $('er').textContent = e.result(f); $('ew').textContent = e.why;
  $('el').textContent = f.reply;
  $('eu').innerHTML = e.key === 'open' ? f.smell.map(x => `<li>${x}</li>`).join('') : '';
  ending.style.setProperty('--tint', f.tint);
  ending.showModal(); ending.scrollTop = 0; $('et').focus({ preventScroll: true });
  if (e.key === 'letter' || e.key === 'album') play(paper);
}
$('c1').addEventListener('click', () => jobs[0]());
for (const i of [2, 3, 4]) $(`c${i + 1}`).addEventListener('click', () => jobs[i]());
$('c2').addEventListener('click', () => jobs[1]());
$('home').addEventListener('click', () => {
  if ($('fork').dataset.back) { clearTimeout(timer); want = ''; answer = ''; ask(); $('c1').focus({ preventScroll: true }); return; }   // 두 번째 질문에서는 앞 질문으로 돌아감
  reset(); shutter.focus({ preventScroll: true }); });
/* 다르게 골라 보기는 같은 필름으로 첫 질문부터, 처음으로는 사진기를 끄고 셔터부터 */
$('again').addEventListener('click', () => { answer = ''; ask(); ending.close(); $('c1').focus({ preventScroll: true }); });
$('first').addEventListener('click', () => ending.close('first'));
ending.addEventListener('close', () => { if (answer || ending.returnValue) { reset(); shutter.focus({ preventScroll: true }); } ending.returnValue = ''; });

/* 네 갈래 그림: want는 먼저 고른 길(예: '01'은 간직함, 아껴 둠), 본 결말에는 표시를 남김 */
let want = '', timer = 0;
const ways = [...document.querySelectorAll('[data-way]')];
function follow(wait) {
  timer = setTimeout(() => {
    if (!cur || !want) return;
    if (!answer) { const go = want.length > 1; pick(+want[0]); if (go) follow(1500); else want = ''; }   // 간직함, 보냄만 눌렀다면 두 번째 물음에서 기다림
    else { const i = +want[1]; want = ''; pick(i); }
  }, wait);
}
function seen(word) {
  const b = ways.find(x => x.textContent === word);
  b.classList.add('ok'); b.setAttribute('aria-label', b.getAttribute('aria-label').replace(', 봄 표시', '') + ', 봄 표시');
  count();
}
function count() {
  const all = level > 3 ? 10 : 4, n = ways.filter(x => x.classList.contains('ok') && (level > 3 || +x.dataset.way[1] < 2)).length, t = level > 3 ? '열' : '네';
  $('wn').textContent = !n ? '담은 냄새를 어떻게 쓸까' : n < all ? `${t} 가지 결말 가운데 ${n}개를 봄` : `${t} 가지 결말을 모두 봄`;
}
/* 결말 카드 넘기기: 손가락으로 밀거나, 마우스로 끌거나, 화살표를 누름 */
for (const g of document.querySelectorAll('.ways [data-first]')) {
  const ul = g.querySelector('ul'), arrows = [...g.querySelectorAll('[data-move]')];
  const edge = () => { arrows[0].disabled = ul.scrollLeft < 4; arrows[1].disabled = ul.scrollLeft > ul.scrollWidth - ul.clientWidth - 4; };
  for (const a of arrows) a.addEventListener('click', () => ul.scrollBy({ left: a.dataset.move * (ul.firstElementChild.offsetWidth + 10) * 2, behavior: 'smooth' }));
  let x0 = null, from = 0, moved = false;
  ul.addEventListener('pointerdown', e => { moved = false; if (e.pointerType === 'mouse' && !e.button) { x0 = e.clientX; from = ul.scrollLeft; } });
  addEventListener('pointermove', e => { if (x0 === null) return; if (Math.abs(e.clientX - x0) > 6) { moved = true; ul.classList.add('drag'); } if (moved) ul.scrollLeft = from + x0 - e.clientX; });
  addEventListener('pointerup', () => { x0 = null; ul.classList.remove('drag'); });
  ul.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);   // 끌고 나서 놓을 때는 고른 것으로 보지 않음
  ul.addEventListener('dragstart', e => e.preventDefault());
  ul.addEventListener('scroll', edge, { passive: true }); new ResizeObserver(edge).observe(ul);
}
for (const b of ways) b.addEventListener('click', () => {
  clearTimeout(timer); want = b.dataset.way;
  if (cur) { if (answer) { answer = ''; ask(); } follow(200); }
  else if (state === 'done') { useFilm(album.at(-1)); follow(900); }
  else if (state !== 'work') press(true);
});
