/* 확장 기능 “시간 보관함”: 봉인해 지킬지, 사라지게 둘지를 필름마다 정하고 30년을 넘겨 봄
   타임캡슐, 사라지는 냄새, 멸종된 냄새 보관소가 한 흐름으로 이어지며, 갈림길에서 고른 결과를 이어받음
   아껴 둔 필름은 봉인된 채로 시작하고, 열어 본 필름은 먼저 사라지고, 보낸 필름은 받은 사람에게 있어 나오지 않음 */
const YEAR = [2050, 2051, 2060, 2080];            // 타임라인의 네 자리: 지금, 1년 뒤, 10년 뒤, 30년 뒤
const STAY = [1, .68, .3, 0];                     // 봉인하지 않은 필름이 해마다 남아 있는 정도, 0이면 사라짐
/* 담은 냄새가 없을 때 놓아 두는 예시 세 장 */
const DEMO = [{ f: 0, s: 1, tag: '아껴 둠' }, { f: 1, s: 1 }, { f: 5, s: 2, tag: '열어 봄' }];
let era = 0, demo = false, flow = 0;              // era 타임라인에서 지금 있는 자리

const mine = () => { const a = album.filter(x => x.tag !== '보냄').slice(-8); demo = !a.length; return demo ? DEMO : a; };
const seal = x => x.c ?? (x.tag === '아껴 둠' ? 2 : 0);   // 0은 봉인하지 않음, 1에서 3은 여는 해의 자리
/* 필름 한 장이 그해에 어떤 모습인지: shut 봉인됨, open 오늘 열림, left 남은 정도 */
function look(x) {
  const k = seal(x);
  if (k && era < k) return { shut: true, left: 1, say: `${YEAR[k]}년에 열림, 그때까지 맡을 수 없음` };
  if (k && era === k) return { open: true, left: 1, say: '오늘 열렸어요, 담은 날과 똑같은 냄새예요' };
  const n = era - k + (x.tag === '열어 봄' && !k ? 1 : 0), left = STAY[Math.min(n, 3)];
  return { left, say: !left ? '사라졌어요, 아래 보관소로 옮겨졌어요' : k ? '열린 뒤로 조금씩 옅어지고 있어요' : left < .5 ? '거의 남지 않았어요' : left < 1 ? (x.tag === '열어 봄' && !era ? '열어 본 만큼 먼저 옅어졌어요' : '조금 옅어졌어요') : '봉인하지 않으면 조금씩 옅어져요' };
}
const goneAt = x => { const was = era; let y = 0; for (era = 0; era < 4; era++) if (!look(x).left) { y = YEAR[era]; break; } era = was; return y; };

function drawTime() {
  const list = mine(), g = $('films');
  /* 필름 자리는 그대로 두고 모습만 바꿔, 봉인이 열리고 색이 옅어지는 것이 이어져 보이게 함 */
  if (g.children.length !== list.length || [...g.children].some((li, i) => li.dataset.k !== [list[i].f, list[i].m, list[i].s].join())) {
    g.innerHTML = list.map((x, i) => `<li data-k="${[x.f, x.m, x.s].join()}"><div class="tf">${pic({ ...x, tag: '' })}<div class="cap8" aria-hidden="true"><i></i><i></i><b></b></div></div><h3>${about(x).name}</h3><p></p><fieldset data-i="${i}"><legend>여는 해</legend>${['봉인 안 함', 2051, 2060, 2080].map((t, k) => `<label><input type="radio" name="seal${i}" value="${k}"><span>${t}</span></label>`).join('')}</fieldset></li>`).join('');
  }
  let shut = 0, gone = [];
  list.forEach((x, i) => {
    const li = g.children[i], v = look(x);
    li.className = v.shut ? 'shut' : !v.left ? 'gone' : v.open ? 'open' : '';
    li.style.setProperty('--left', v.left);
    li.querySelector('.cap8 b').textContent = seal(x) ? YEAR[seal(x)] : '';
    li.querySelector('p').textContent = v.say;
    li.querySelector('fieldset').disabled = era > 0;
    li.querySelectorAll('input').forEach((r, k) => { r.checked = k === seal(x); });
    if (v.shut) shut++; if (!v.left) gone.push(x);
  });
  document.querySelectorAll('[name=era]').forEach((r, i) => { r.checked = i === era; });
  $('time').style.setProperty('--era', era / 3);
  $('demo').hidden = !demo;
  $('now').textContent = era ? `${YEAR[era]}년, ${shut ? `봉인된 필름 ${shut}장, ` : ''}${gone.length ? `사라진 냄새 ${gone.length}개` : '아직 사라진 냄새가 없음'}` : '2050년 지금, 필름마다 여는 해를 정한 다음 시간을 넘겨 보세요';
  $('flow').textContent = era === 3 ? '지금으로 돌아가기' : flow ? '멈추기' : '30년 넘겨 보기';
  $('lost').innerHTML = [...gone.map(x => { const f = about(x); return [f.name, `${goneAt(x)}년에 사라짐`, f.smell.join(', '), f.tint, 1]; })].map(x => `<li${x[4] ? ' class="mine"' : ''} style="--tint:${x[3]}"><h4>${x[0]}</h4><p>${x[1]}</p><p>${x[2]}</p></li>`).join('') + lostFrames();
  $('timeb').querySelector('small').textContent = '봉인해 지킬까, 사라지게 둘까';
}
function goto(n) { era = n; drawTime(); if (sound && album) { const open = mine().some(x => look(x).open); play(open ? click : paper); } }
function stopFlow() { clearInterval(flow); flow = 0; }
document.querySelectorAll('[name=era]').forEach((r, i) => r.addEventListener('change', () => { stopFlow(); goto(i); }));
$('flow').addEventListener('click', () => {
  if (flow) { stopFlow(); drawTime(); return; }
  if (era === 3) { goto(0); return; }
  goto(era + 1);
  if (era < 3) { flow = setInterval(() => { goto(era + 1); if (era === 3) { stopFlow(); drawTime(); } }, 2600); drawTime(); }
});
/* 봉인: 여는 해를 고르면 덮개가 닫힘, 고른 값은 앨범과 함께 저장됨 */
$('films').addEventListener('change', e => {
  const x = mine()[+e.target.closest('fieldset').dataset.i];
  x.c = +e.target.value; play(x.c ? click : paper);
  if (demo) drawTime(); else store();
});
$('timeb').addEventListener('click', () => { $('time').scrollIntoView(); $('th').focus({ preventScroll: true }); });
function toTime() { stopFlow(); era = 0; drawTime(); $('time').scrollIntoView(); $('th').focus({ preventScroll: true }); }   // 향기 유형 결과에서 이어짐
$('tocam').addEventListener('click', () => { box.scrollIntoView(); shutter.focus({ preventScroll: true }); });
document.addEventListener('album', drawTime);
drawTime();
