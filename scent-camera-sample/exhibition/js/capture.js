/* 향기 사진기 체험
   상태(State)는 다섯 가지: off 꺼짐, near 담아도 되는지 물어봄, work 작동 중, done 완료, blur 너무 일찍 뗌 */
const HOLD = 3000;                       // 셔터를 누르고 있어야 하는 시간, 3000은 3초
const $ = id => document.getElementById(id);
const box = $('shoot'), msg = $('msg'), shutter = $('shutter'), film = $('film');
const TEXT = {
  off: '셔터를 3초 동안 길게 눌러 냄새를 담아 보세요',
  near: '사람이 가까이 있어요, 담아도 될까요?',
  work: '담는 중이에요, 소리와 분홍빛으로 주변에 알리고 있어요',
  blur: '냄새가 흐릿하게 찍혔어요, 3초 동안 눌러 보세요'
};
/* 필름 여덟 장: 셔터를 누를 때마다 다른 냄새가 찍힘
   file 그림, name 이름, when 날짜, at 장소, mix 섞을 때 앞에 붙는 말과 뒤에 붙는 말, title 열었을 때의 제목, smell 냄새 세 가지, reply 받은 사람의 답장, tint 그 냄새의 빛깔 */
const FILMS = [
  { file: 'film', when: '11월 18일 저녁', at: '빵집 앞', mix: ['은은한', '빵집'], name: '동네 빵집', reply: '열자마자 식빵 냄새가 나서 한참 그대로 앉아 있었어요, 문 닫던 날이 떠오르네요', title: '그날 저녁이 방 안에 번집니다', smell: ['갓 구운 식빵', '비에 젖은 우산', '오래된 나무 문'], tint: '255,206,198' },
  { file: 'film_sea', when: '8월 2일 새벽', at: '방파제 끝', mix: ['바다 냄새 나는', '바닷가'], name: '새벽 바다', reply: '바람 냄새가 그대로예요, 그날 추워서 웃던 게 생각났어요', title: '새벽 바다가 방 안에 번집니다', smell: ['소금기 어린 바람', '젖은 밧줄', '햇볕에 마른 미역'], tint: '176,222,218' },
  { file: 'film_orange', when: '12월 24일 낮', at: '할머니 댁 마루', mix: ['귤 향 나는', '할머니 댁'], name: '할머니 댁 귤', reply: '까자마자 겨울 장판 냄새까지 나는 것 같아요, 할머니가 불러 주시던 목소리도요', title: '할머니 댁 겨울이 방 안에 번집니다', smell: ['막 까 놓은 귤껍질', '따뜻한 장판', '잘 마른 솜이불'], tint: '255,205,150' },
  { file: 'film_lavender', when: '6월 21일 해 질 녘', at: '언덕 위 꽃밭', mix: ['라벤더 향 나는', '언덕'], name: '라벤더 언덕', reply: '창문을 닫고 천천히 맡았어요, 다음 여름에는 같이 올라가요', title: '해 질 녘 언덕이 방 안에 번집니다', smell: ['바람에 눕는 라벤더', '햇볕에 데워진 풀', '흙먼지 이는 길'], tint: '214,198,240' },
  { file: 'film_pine', when: '1월 1일 아침', at: '뒷산 솔숲', mix: ['솔바람 부는', '솔숲'], name: '뒷산 솔숲', reply: '새해 첫 숲을 이렇게 받네요, 보리차 끓여 놓고 기다릴게요', title: '새해 첫 숲이 방 안에 번집니다', smell: ['갓 꺾인 솔가지', '얼었던 흙', '보온병 속 보리차'], tint: '196,222,184' },
  { file: 'film_coffee', when: '3월 9일 오전', at: '문 닫는 다방', mix: ['커피 향 나는', '다방'], name: '오래된 다방', reply: '그 의자 냄새를 다시 맡을 줄 몰랐어요, 고마워요', title: '다방의 마지막 아침이 방 안에 번집니다', smell: ['갓 볶은 원두', '낡은 가죽 의자', '눅눅한 신문지'], tint: '240,206,176' },
  { file: 'film_hydrangea', when: '7월 5일 밤', at: '비 오는 버스 정류장', mix: ['비 오는 날의', '정류장'], name: '비 오는 정류장', reply: '비 오는 날마다 꺼내 보고 싶어져요, 우산은 잘 말렸어요', title: '비 오는 밤이 방 안에 번집니다', smell: ['젖은 아스팔트', '비를 맞은 수국', '누군가의 비누 향'], tint: '190,208,238' },
  { file: 'film_ginkgo', when: '10월 30일 오후', at: '학교 앞 골목', mix: ['은행잎 쌓인', '골목'], name: '은행나무 골목', reply: '교복 입고 뛰던 골목이 보여요, 떡볶이 먹으러 가요', title: '하굣길 골목이 방 안에 번집니다', smell: ['발밑의 은행잎', '떡볶이 국물', '새 공책'], tint: '250,224,160' }
];
let now = -1, bag = [];                  // now 지금 나온 필름, bag 아직 나오지 않은 필름
try { now = +(localStorage.getItem('film') ?? -1); } catch {}   // 지난번에 마지막으로 본 필름
/* 처음 누를 때부터 다른 필름이 나오고, 여덟 장이 모두 나올 때까지 겹치지 않음 */
function nextFilm() {
  if (!bag.length) bag = FILMS.map((_, i) => i).sort(() => Math.random() - .5);
  if (bag.at(-1) === now) bag.unshift(bag.pop());   // 바로 앞에 본 필름은 맨 뒤로 미룸
  now = bag.pop();
  try { localStorage.setItem('film', now); } catch {}
  const f = FILMS[now];
  /* 필름 그림 여덟 장은 index.html에 모두 놓아 두고, 지금 필름만 보이게 함 */
  document.querySelectorAll('[data-film]').forEach(img => { img.hidden = img.dataset.film !== f.file; });
  box.style.setProperty('--tint', f.tint);
}
const whir = new Audio('sound/shutter.mp3'), click = new Audio('sound/click.mp3');
let state = 'off', begin = 0, frame = 0, auto = false, sound = true;
let once = false;                        // 설정 “한 번만 눌러 찍기”를 켰는지 기억함

/* 조절: 렌즈 둘레의 다이얼로 향의 세기를 고름, 고른 세기만큼 필름이 분홍으로 물듦 */
const POWER = ['옅게', '보통', '짙게'];
let power = 1;                           // 처음 값은 보통
const dye = (el, n) => { el.style.filter = `url(#dye${n})`; };
function turn(n) {
  if (state === 'work') return;          // 담는 동안에는 세기가 바뀌지 않음
  power = n;
  box.dataset.power = n;
  document.querySelectorAll('[name=power]').forEach((r, i) => { r.checked = i === n; });
}
document.querySelectorAll('[name=power]').forEach((r, i) => r.addEventListener('change', () => { turn(i); turn(power); }));
$('lens').addEventListener('click', () => turn((power + 1) % 3));

/* 지키기: 사람이 가까이 있으면 담기 전에 먼저 물어봄, yes는 괜찮다는 대답을 들었는지 기억함 */
let near = false, yes = false;
$('near').addEventListener('click', e => {
  near = !near; yes = false;
  e.currentTarget.setAttribute('aria-checked', near);
  if (state === 'near' || state === 'off') set('off');
});

function set(next) {
  state = next;
  box.dataset.state = next;
  if (next !== 'done') msg.textContent = next === 'off' && once ? '셔터를 한 번만 눌러 냄새를 담아 보세요' : TEXT[next];
  menu(next);                            // 상태에 맞는 버튼을 보여 줌, 내용은 js/branch.js에 있음
}
function progress(p) {                   // 0에서 1까지, 원과 화면 색이 함께 차오름
  box.style.setProperty('--p', p);
  box.style.setProperty('--on', p);
}
function play(a) { if (sound) { a.currentTime = 0; a.play().catch(() => {}); } }

function press(byItself) {
  if (state === 'work') return;          // 작동 중에 또 눌러도 필름이 두 장 나오지 않게 함
  auto = byItself;
  if (near && !yes) { set('near'); return; }
  yes = false;
  dye(film, power);
  nextFilm();
  set('work');
  play(whir);
  begin = performance.now();
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(tick);
}
function tick(time) {
  const p = Math.min(Math.max((time - begin) / HOLD, 0), 1);
  progress(Math.max(p, .001));
  if (p < 1) { frame = requestAnimationFrame(tick); return; }
  whir.pause();
  play(click);
  if (navigator.vibrate) navigator.vibrate(30);
  progress(0);
  keep({ f: now, s: power });             // 모으기: 나온 필름을 앨범에 넣음, js/album.js
  set('done');
}
function release() {                     // 3초가 되기 전에 떼면 흐릿한 필름이 나옴
  if (state !== 'work' || auto) return;
  cancelAnimationFrame(frame);
  whir.pause();
  progress(0);
  set('blur');
}

/* 누르기: 아래 버튼과 사진 속 셔터 모두 같은 일을 함 */
for (const el of [shutter, $('hot')]) {
  el.addEventListener('pointerdown', e => { if (e.button) return; e.preventDefault(); shutter.focus({ preventScroll: true, focusVisible: false }); try { el.setPointerCapture(e.pointerId); } catch {} press(once); });
  for (const n of ['pointerup', 'pointercancel']) el.addEventListener(n, release);
  el.addEventListener('contextmenu', e => e.preventDefault());   // 휴대폰에서 길게 눌러도 메뉴가 뜨지 않게 함
}
/* 키보드: 스페이스나 엔터를 누르고 있기 */
shutter.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) press(once); } });
shutter.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') release(); });
shutter.addEventListener('blur', release);
/* 화면 읽기 프로그램은 누르고 있을 수 없으므로 한 번 누르면 3초를 대신 셈 */
shutter.addEventListener('click', e => { if (e.detail === 0 && state !== 'work') press(true); });
$('auto').addEventListener('click', e => {
  once = !once;
  e.currentTarget.setAttribute('aria-checked', once);
  if (state === 'off' || state === 'blur') set('off');
});
$('snd').addEventListener('click', e => {
  sound = !sound;
  if (!sound) whir.pause();
  e.currentTarget.setAttribute('aria-checked', sound);
});
function reset() { yes = false; cancelAnimationFrame(frame); whir.pause(); progress(0); set('off'); }

$('re').addEventListener('click', () => { reset(); box.scrollIntoView(); });
