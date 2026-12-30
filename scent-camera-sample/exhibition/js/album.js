/* 앨범: 담은 필름이 날짜, 장소, 향의 세기와 함께 쌓이고, 두 장을 고르면 새 향이 나옴
   필름 한 장은 { f 냄새 번호, s 세기 0에서 2, m 섞은 두 번째 냄새 번호, tag 어떻게 썼는지 } */
const book = $('book'), shelf = $('shelf');
let album = [], picked = [], sure = false;
try { album = JSON.parse(localStorage.getItem('scent-album')) || []; } catch {}   // 새로 고쳐도 남아 있음
album = album.filter(x => FILMS[x?.f] && POWER[x.s] && (x.m == null || FILMS[x.m]));

const store = () => {
  try { localStorage.setItem('scent-album', JSON.stringify(album)); } catch {}
  $('count').textContent = album.length;
  const last = album.slice(-4).reverse();
  document.dispatchEvent(new Event('album'));   // 시간 보관함도 함께 바뀜, js/time.js
  $('mini').innerHTML = [0, 1, 2, 3].map(i => last[i] ? `<i>${pic(last[i])}</i>` : '<i></i>').join('');
};
function keep(item) { album.push(item); store(); return item; }

/* 담은 필름과 수집 현황을 한 앨범에서 확인함 */
function drawCollection() {
  const collected = new Set(album.filter(film => film.m == null).map(film => film.f));
  const missing = FILMS.filter((_, index) => !collected.has(index));
  const mixed = album.filter(film => film.m != null).length;
  const progress = collected.size === FILMS.length
    ? `${FILMS.length}가지 냄새를 모두 담았어요`
    : `${FILMS.length}가지 냄새 중 ${collected.size}가지를 담았어요`;
  $('collection-progress').textContent = progress + (mixed ? ` · 섞은 향 ${mixed}개` : '');
  $('uncollected').hidden = !missing.length;
  $('uncollected-list').replaceChildren(...missing.map(film => {
    const name = document.createElement('li');
    name.textContent = film.name;
    return name;
  }));
}

/* 받침에 맞춰 이나 가를 붙임 */
const iga = w => w + ((w.charCodeAt(w.length - 1) - 44032) % 28 ? '이' : '가');
/* 필름 한 장이 품은 이야기: 섞은 필름은 두 냄새를 합쳐 새로 만듦 */
function about(x) {
  const a = FILMS[x.f];
  if (x.m == null) return a;
  const b = FILMS[x.m], name = `${b.mix[0]} ${a.mix[1]}`, c = a.tint.split(',').map((v, i) => Math.round((+v + +b.tint.split(',')[i]) / 2));
  return { file: a.file, name, when: '섞어서 만든 향', at: `${a.name}, ${b.name}`, title: `${iga(name)} 방 안에 번집니다`, smell: [a.smell[0], b.smell[0], a.smell[1]], tint: c.join(), reply: '두 냄새가 한꺼번에 나서 놀랐어요, 같이 갔던 두 곳이 나란히 떠올라요' };
}
/* 필름 그림: 섞은 필름은 그림 두 장을 겹쳐 찍은 사진처럼 보여 줌 */
const pic = x => `<span class="fv${x.tag === '열어 봄' ? ' faded' : ''}" style="filter:url(#dye${x.s})"><img src="images/${FILMS[x.f].file}.webp" width="720" height="864" alt="">${x.m == null ? '' : `<img class="m2" src="images/${FILMS[x.m].file}.webp" width="720" height="864" alt=""><b>${about(x).name}<small>두 장을 섞은 새 향</small></b>`}</span>`;

/* 섞은 이름이 자연스럽도록, 뒤쪽 냄새가 앞에 붙는 말이 되고 앞쪽 냄새가 장소가 됨 */
const ORDER = ['film', 'film_ginkgo', 'film_coffee', 'film_orange', 'film_lavender', 'film_sea', 'film_pine', 'film_hydrangea'];
function blend(a, b) {
  const [p, q] = [a, b].sort((x, y) => ORDER.indexOf(FILMS[x.f].file) - ORDER.indexOf(FILMS[y.f].file));
  return { f: p.f, m: q.f, s: Math.max(a.s, b.s) };
}

function draw(say) {
  const none = !album.length;
  drawCollection();
  shelf.innerHTML = album.map((x, i) => { const t = about(x); return `<li><button type="button" data-i="${i}" aria-pressed="${picked.includes(i)}"${x.tag === '보냄' ? ' disabled' : ''}>${pic(x)}<span class="cap"><b>${t.name}</b>${t.when}<br>${x.m == null ? t.at : '원래 두 장은 그대로 있음'}<br>향의 세기 ${POWER[x.s]}${x.tag ? `<em>${x.tag}</em>` : ''}</span></button></li>`; }).join('');
  $('blank').hidden = !none; $('clear').hidden = none;
  $('clear').textContent = sure ? '한 번 더 누르면 모두 비움' : '모두 비우기';
  $('take').hidden = !level || picked.length !== 1;
  $('mixup').hidden = picked.length !== 2;
  $('tell').textContent = say || (none ? '' : picked.length === 2 ? '두 장을 골랐어요' : picked.length ? (level ? '이 필름을 쓰거나, 한 장 더 골라 섞어 보세요' : '한 장 더 고르면 섞을 수 있어요') : level ? '쓸 필름 한 장을 고르거나, 두 장을 골라 섞어 보세요' : '두 장을 고르면 섞어서 새 향을 만들 수 있어요');
}
function openBook() { picked = []; sure = false; draw(); book.showModal(); book.scrollTop = 0; }

shelf.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const i = +b.dataset.i; sure = false;
  picked = picked.includes(i) ? picked.filter(x => x !== i) : [...picked.slice(-1), i];
  draw(); shelf.querySelector(`[data-i="${i}"]`).focus({ preventScroll: true });
});
$('mixup').addEventListener('click', () => {
  const [a, b] = picked.map(i => album[i]);
  if (a.m != null || b.m != null) { draw('이미 섞은 필름은 다시 섞을 수 없어요, 다른 필름을 골라 보세요'); return; }
  if (a.f === b.f) { draw('같은 냄새예요, 다른 필름을 골라 보세요'); return; }
  const x = keep(blend(a, b)); picked = [album.length - 1];
  play(paper); draw(`${iga(about(x).name)} 나왔어요, 원래 두 장도 그대로 있어요`);
  const n = shelf.lastElementChild; n.classList.add('new'); n.scrollIntoView({ block: 'nearest' }); n.firstChild.focus({ preventScroll: true });
});
$('clear').addEventListener('click', () => {
  if (!sure) { sure = true; draw(); return; }
  album = []; picked = []; sure = false; store(); draw(); $('shut').focus();
});
$('take').addEventListener('click', () => { const x = album[picked[0]]; book.close(); useFilm(x); box.scrollIntoView(); });
$('shut').addEventListener('click', () => book.close());
$('albumb').addEventListener('click', openBook);
$('back-to-shutter').addEventListener('click', () => {
  book.close();
  box.scrollIntoView();
  shutter.focus({ preventScroll: true });
});
store();
