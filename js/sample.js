/* 박물관 주소의 #work-N에 해당하는 예시 작품을 전시함 */
{
const questions = [
  '물건이 나를 찾게 되면, 나는 무엇을 덜 챙기게 될까',
  '돌보는 때를 알려 주면, 돌보는 마음도 자랄까',
  '내 기분을 물건이 먼저 알아도 괜찮을까',
  '잃어버리지 않는 것이 늘 좋은 일일까',
  '깨는 시간을 물건에 맡겨도 괜찮을까',
];
const workPath = index => `sample.html#work-${index}`;
const visual = $('v');
const figure = visual.closest('figure');
const demo = $('experience');
const action = $('act');
const reset = $('reset');
const result = $('result');

const setResult = value => {
  result.textContent = value;
  figure.classList.toggle('demo-active', Boolean(value));
  reset.disabled = !value;
};

const showImage = (work, source) => {
  const image = document.createElement('img');
  image.alt = `${work.t} 작품 이미지`;
  image.width = 800;
  image.height = 550;
  image.addEventListener('error', () => {
    if (!image.isConnected) return;
    const fallback = document.createElement('p');
    fallback.className = 'sample-image-fallback';
    fallback.textContent = '작품 이미지를 불러오지 못했습니다.';
    image.replaceWith(fallback);
    $('sample-credit').hidden = true;
  }, {once: true});
  visual.replaceChildren(image);
  image.src = source;
};

const draw = () => {
  const requested = Number(location.hash.match(/^#work-([1-9]\d*)$/)?.[1] || 1);
  const work = SAMPLE.find(item => item.u === workPath(requested)) || SAMPLE[1];
  const legacy = Number(work.u.match(/^sample\.html#work-([1-5])$/)?.[1] || 0);
  const question = work.q || questions[legacy - 1] || '';
  const hasDemo = Boolean(work.prototype && work.scene && work.action && work.result);

  document.title = `${work.t} | 2050 미래 박물관`;
  $('n').textContent = work.id?.startsWith('예시') ? work.id : ['예시 작품', work.id].filter(Boolean).join(' · ');
  $('t').textContent = work.t;
  $('d').textContent = work.d || '';
  $('q').textContent = question;
  $('question').hidden = !question;
  $('sample-credit').hidden = true;

  visual.classList.toggle('sample-drawing', Boolean(legacy));
  if (legacy) {
    visual.innerHTML = `<svg viewBox="40 40 330 320" role="img" aria-label="작품 일러스트">${SAMPLE_DRAWINGS[legacy - 1]}</svg>`;
  } else {
    const source = work.prototype ? sampleConceptCover(work) : work.im?.[0];
    if (source) {
      $('sample-credit').hidden = !work.aiImage;
      showImage(work, source);
    } else {
      visual.textContent = work.t;
    }
  }

  demo.hidden = !hasDemo;
  $('scene').textContent = hasDemo ? work.scene : '';
  action.textContent = hasDemo ? work.action : '';
  action.onclick = hasDemo ? () => setResult(work.result) : null;
  setResult('');
};

reset.onclick = () => {
  action.focus();
  setResult('');
};
addEventListener('hashchange', draw);
draw();
}
