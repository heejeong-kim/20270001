/* 2050 미래 박물관의 전시 작품, 상세 보기, 과제 시트 연결 */
{
const nav = $('nav');
const showCurrentWeek = () => { nav.scrollLeft = nav.scrollWidth; };
showCurrentWeek();
document.fonts.ready.then(showCurrentWeek);

const create = (tag, name, content) => {
  const node = document.createElement(tag);
  if (name) node.className = name;
  if (content != null) node.textContent = content;
  return node;
};

const colors = [
  ['#f1dd8c', '#1e2521', '#a2523f'],
  ['#923f31', '#f3d88f', '#492923'],
  ['#e9dfc7', '#536b58', '#b85843'],
  ['#475c4d', '#d2bc7b', '#f4e9d1'],
  ['#293b33', '#d8bc72', '#a4503a'],
  ['#c49d63', '#304239', '#f5ead5'],
];

/* 작품 사진을 받기 전이나 파일이 없을 때 제목별로 같은 포스터를 보여 줌 */
const poster = title => {
  let hash = 7;
  for (const character of title) hash = (hash * 31 + character.codePointAt(0)) >>> 0;
  const [ground, primary, accent] = colors[hash % colors.length];
  const x = 217 + (hash >>> 5) % 56;
  const y = 66 + (hash >>> 11) % 29;
  const shapes = [
    `<circle cx="${x}" cy="${y}" r="59" fill="${primary}"/><path d="M${x - 59} ${y}a59 59 0 0 0 118 0Z" fill="${accent}"/>`,
    `<rect x="${x - 51}" y="${y - 47}" width="102" height="94" fill="${primary}"/><circle cx="${x}" cy="${y + 4}" r="34" fill="${accent}"/>`,
    `<circle cx="${x}" cy="${y}" r="61" fill="${primary}"/><circle cx="${x}" cy="${y}" r="44" fill="${ground}"/><circle cx="${x}" cy="${y}" r="29" fill="${accent}"/><circle cx="${x}" cy="${y}" r="13" fill="${ground}"/>`,
    `<path d="M${x - 64} ${y + 57}L${x} ${y - 56}L${x + 64} ${y + 57}Z" fill="${primary}"/><circle cx="${x + 22}" cy="${y - 28}" r="24" fill="${accent}"/>`,
  ];
  const art = create('span', 'po');
  art.setAttribute('aria-hidden', 'true');
  art.style.backgroundColor = ground;
  art.style.color = ['#923f31', '#475c4d', '#293b33'].includes(ground) ? '#fff7e8' : '#202821';
  art.innerHTML = `<svg viewBox="0 0 320 180" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">${shapes[(hash >>> 16) % shapes.length]}</svg>`;
  art.append(create('b', '', title));
  return art;
};

const fileNames = ['01_front', '02_result', '03_use'];
const imageLabels = ['정면', '결과', '쓰는 장면'];
const extensions = ['png', 'jpg', 'webp'];
const foundImages = new WeakMap();

const loadImage = source => new Promise(resolve => {
  const image = new Image();
  image.onload = () => resolve(source);
  image.onerror = () => resolve('');
  image.src = source;
});

const findImage = (work, index) => {
  if (!foundImages.has(work)) foundImages.set(work, []);
  const sources = foundImages.get(work);
  sources[index] ??= (async () => {
    if (work.im) return work.im[index] ? loadImage(work.im[index]) : '';
    if (!work.u) return '';
    for (const extension of extensions) {
      const source = await loadImage(`${work.u}images/${fileNames[index]}.${extension}`);
      if (source) return source;
    }
    return '';
  })();
  return sources[index];
};

const showImage = async (box, work, index = 0) => {
  const placeholder = poster(work.t);
  box.replaceChildren(placeholder);
  const source = await findImage(work, index);
  if (!source || !placeholder.isConnected) return;
  const image = create('img');
  image.src = source;
  image.alt = `${work.t} ${imageLabels[index]} 그림`;
  placeholder.replaceWith(image);
};

const mediaWorks = new WeakMap();
const observer = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    observer.unobserve(entry.target);
    showImage(entry.target, mediaWorks.get(entry.target));
  }
}, {rootMargin: '300px'}) : null;

const workMeta = work => {
  const label = work.ex ? '예시 작품' : work.room;
  const author = work.id ? (work.ex ? work.id : `학번 ${work.id}`) : '';
  return [label, author].filter(Boolean).join(' · ');
};

const linkTo = (link, work) => {
  link.href = work.u;
  link.textContent = work.ex ? '작품 열기' : '깃허브에서 작품 열기';
  if (work.u.startsWith('https://')) {
    link.target = '_blank';
    link.rel = 'noopener';
  } else {
    link.removeAttribute('target');
    link.removeAttribute('rel');
  }
};

let visibleWorks = [];
let current = 0;
let opener;
let detailVersion = 0;
const dialog = $('big');
const close = dialog.querySelector('.x');
const preview = $('bi');
const thumbnails = $('bh');
const previous = $('pv');
const next = $('nx');

const showThumbnails = async (work, version) => {
  const sources = await Promise.all(imageLabels.map((_, index) => findImage(work, index)));
  if (version !== detailVersion || sources.filter(Boolean).length < 2) return;
  thumbnails.hidden = false;
  let selected = sources.findIndex(Boolean);
  if (selected > 0) showImage(preview, work, selected);
  sources.forEach((source, index) => {
    if (!source) return;
    const button = create('button');
    button.type = 'button';
    button.setAttribute('aria-label', `${imageLabels[index]} 그림 보기`);
    button.setAttribute('aria-pressed', String(index === selected));
    const image = create('img');
    image.src = source;
    image.alt = '';
    button.append(image);
    button.onclick = () => {
      thumbnails.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
      selected = index;
      button.setAttribute('aria-pressed', 'true');
      showImage(preview, work, selected);
    };
    thumbnails.append(button);
  });
};

const view = index => {
  if (!visibleWorks.length) return;
  current = (index + visibleWorks.length) % visibleWorks.length;
  const work = visibleWorks[current];
  const version = ++detailVersion;
  $('bn').textContent = workMeta(work);
  $('bt').textContent = work.t;
  $('bd').textContent = work.d || '';
  $('bd').hidden = !work.d;
  linkTo($('ba'), work);
  const materialPath = work.ex ? work.p : `${work.u}files/talk.pdf`;
  $('bp').hidden = !materialPath;
  if (materialPath) $('bp').href = materialPath;
  else $('bp').removeAttribute('href');
  const position = $('position');
  if (position) position.textContent = `${current + 1} / ${visibleWorks.length}`;
  previous.disabled = next.disabled = visibleWorks.length < 2;
  thumbnails.hidden = true;
  thumbnails.replaceChildren();
  if (!dialog.open) {
    dialog.showModal();
    close.focus();
  }
  showImage(preview, work);
  showThumbnails(work, version);
};

previous.onclick = () => view(current - 1);
next.onclick = () => view(current + 1);
close.onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
};
dialog.onkeydown = event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  if (visibleWorks.length < 2) return;
  event.preventDefault();
  view(current + (event.key === 'ArrowLeft' ? -1 : 1));
};
dialog.addEventListener('close', () => {
  ++detailVersion;
  if (opener?.isConnected) opener.focus({preventScroll: true});
  else $('exhibit-title').focus({preventScroll: true});
  opener = null;
});

const card = (work, hasRoomHeading) => {
  const item = create('li', 'wk');
  const label = create('div', 'pl');
  label.append(create('p', 'work-meta', workMeta(work)), create(hasRoomHeading ? 'h4' : 'h3', '', work.t));
  if (!work.on) {
    const cloth = create('div', 'fr');
    cloth.append(create('span', 'cloth'));
    label.append(create('p', 'work-desc', '전시 준비 중'));
    item.append(cloth, label);
    return item;
  }

  const frame = create('button', 'fr');
  const media = create('span', 'pi');
  frame.type = 'button';
  frame.setAttribute('aria-label', `${work.t} 크게 보기`);
  frame.setAttribute('aria-haspopup', 'dialog');
  frame.onclick = () => {
    opener = frame;
    view(visibleWorks.indexOf(work));
  };
  frame.append(media, create('span', 'frame-action', '크게 보기'));
  if (observer && !work.im) {
    media.append(poster(work.t));
    mediaWorks.set(media, work);
    observer.observe(media);
  } else {
    showImage(media, work);
  }

  if (work.d) label.append(create('p', 'work-desc', work.d));
  const link = create('a', 'work-link');
  linkTo(link, work);
  link.setAttribute('aria-label', `${work.t} ${link.textContent}`);
  label.append(link);
  item.append(frame, label);
  return item;
};

const carouselUpdates = new WeakMap();
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const hover = matchMedia('(hover: hover)');
const rotationDelay = 3600;
let rotationChoice;
const rotationEnabled = () => rotationChoice ?? !motion.matches;
const carouselRotation = new Map();
setInterval(() => {
  const now = performance.now();
  for (const {tick} of carouselRotation.values()) tick(now);
}, 200);
motion.addEventListener('change', () => {
  for (const {update} of carouselRotation.values()) update();
});
document.addEventListener('visibilitychange', () => {
  for (const {defer} of carouselRotation.values()) defer();
});
const carouselResize = typeof ResizeObserver === 'function' ? new ResizeObserver(entries => {
  for (const entry of entries) carouselUpdates.get(entry.target)();
}) : null;
if (!carouselResize) addEventListener('resize', () => {
  for (const wall of $('halls').querySelectorAll('.wall')) carouselUpdates.get(wall)();
});

const arrow = (name, label, path) => {
  const button = create('button', name);
  button.type = 'button';
  button.setAttribute('aria-label', label);
  button.innerHTML = `<svg class="carousel-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
  return button;
};

const carousel = (wall, section) => {
  const controls = create('div', 'carousel-controls');
  const back = arrow('carousel-prev', '이전 작품으로 이동', 'm14 5-7 7 7 7');
  const forward = arrow('carousel-next', '다음 작품으로 이동', 'm10 5 7 7-7 7');
  const position = create('span', 'carousel-position');
  const toggle = arrow('carousel-play', '전시 자동 넘기기', '');
  const toggleIcon = toggle.querySelector('path');
  controls.append(back, position, forward, toggle);
  const cards = [...wall.children];
  const maxScroll = () => Math.max(0, wall.scrollWidth - wall.clientWidth);
  const scrollTo = left => wall.scrollTo({left, behavior: motion.matches ? 'instant' : 'smooth'});
  const edges = () => {
    const left = wall.getBoundingClientRect().left + wall.clientLeft;
    return [left, left + wall.clientWidth];
  };

  const sync = () => {
    if (!wall.isConnected || !wall.clientWidth) return;
    const [left, right] = edges();
    const visible = cards.flatMap((item, index) => {
      const bounds = item.getBoundingClientRect();
      const width = Math.min(right, bounds.right) - Math.max(left, bounds.left);
      return width >= bounds.width / 2 ? [index + 1] : [];
    });
    const first = visible[0] || 1;
    const last = visible.at(-1) || first;
    const range = first === last ? String(first) : `${first}–${last}`;
    const label = `${range} / ${cards.length}`;
    if (position.textContent !== label) position.textContent = label;
    back.disabled = wall.scrollLeft <= 1;
    forward.disabled = wall.scrollLeft >= maxScroll() - 1;
    toggle.disabled = maxScroll() <= 1;
  };

  const snapPoints = () => {
    const [left] = edges();
    const scrollPadding = parseFloat(getComputedStyle(wall).paddingLeft) || 0;
    const max = maxScroll();
    return [0, ...cards.map(item => {
      const offset = wall.scrollLeft + item.getBoundingClientRect().left - left - scrollPadding;
      return Math.min(max, Math.max(0, offset));
    }), max];
  };
  const step = direction => {
    const points = snapPoints();
    const target = direction < 0
      ? points.findLast(point => point < wall.scrollLeft - 1)
      : points.find(point => point > wall.scrollLeft + 1);
    if (target !== undefined) scrollTo(target);
  };
  /* 화면에 보이는 전시실을 자동으로 넘기되 관람 중에는 기다림 */
  let nextTurn = 0;
  let activePointer;
  const defer = () => { nextTurn = performance.now() + rotationDelay; };
  const updateRotation = () => {
    const enabled = rotationEnabled();
    toggle.setAttribute('aria-pressed', String(enabled));
    toggle.title = enabled ? '자동 넘기기 일시 정지' : '자동 넘기기 재생';
    toggleIcon.setAttribute('d', enabled ? 'M9 5v14m6-14v14' : 'm9 5 10 7-10 7z');
    defer();
  };
  const tick = now => {
    if (!rotationEnabled() || !wall.isConnected || maxScroll() <= 1 || document.hidden || dialog.open ||
        activePointer != null || section.contains(document.activeElement) || (hover.matches && section.matches(':hover'))) {
      nextTurn = now + rotationDelay;
      return;
    }
    const rect = wall.getBoundingClientRect();
    const onscreen = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0);
    if (rect.height <= 0 || onscreen < Math.min(rect.height, innerHeight) * .55) {
      nextTurn = now + rotationDelay;
      return;
    }
    if (now < nextTurn) return;
    nextTurn = now + rotationDelay;
    if (wall.scrollLeft >= maxScroll() - 1) wall.scrollTo({left: 0, behavior: 'instant'});
    else step(1);
  };
  toggle.onclick = () => {
    rotationChoice = !rotationEnabled();
    for (const {update} of carouselRotation.values()) update();
  };
  carouselRotation.set(wall, {tick, update: updateRotation, defer});
  updateRotation();
  back.onclick = () => {
    defer();
    step(-1);
  };
  forward.onclick = () => {
    defer();
    step(1);
  };
  wall.onkeydown = event => {
    if (event.target !== wall) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    } else if (event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      scrollTo(event.key === 'Home' ? 0 : maxScroll());
    }
  };

  /* 휴대폰의 스와이프는 브라우저에 맡기고 마우스로도 목록을 잡아 끌 수 있게 함 */
  let drag;
  let suppressClick = false;
  wall.addEventListener('pointerdown', event => {
    suppressClick = false;
    if (event.isPrimary) {
      activePointer = event.pointerId;
      defer();
    }
    if (event.pointerType !== 'mouse' || event.button !== 0 || maxScroll() <= 1) return;
    drag = {id: event.pointerId, x: event.clientX, y: event.clientY, left: wall.scrollLeft, moved: false};
  });
  wall.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    const distance = event.clientX - drag.x;
    if (!drag.moved) {
      if (Math.abs(distance) < 8 || Math.abs(distance) <= Math.abs(event.clientY - drag.y)) return;
      drag.moved = true;
      wall.classList.add('is-dragging');
      wall.setPointerCapture(event.pointerId);
      const selection = getSelection();
      if (wall.contains(selection?.anchorNode)) selection.removeAllRanges();
    }
    event.preventDefault();
    wall.scrollLeft = drag.left - distance;
  });
  const finish = event => {
    if (event.pointerId === activePointer) {
      activePointer = undefined;
      defer();
    }
    if (!drag || event.pointerId !== drag.id) return;
    const dragged = drag.moved;
    drag = null;
    if (!dragged) return;
    suppressClick = true;
    const left = wall.scrollLeft;
    const closest = snapPoints().reduce((best, point) => Math.abs(point - left) < Math.abs(best - left) ? point : best);
    wall.classList.remove('is-dragging');
    scrollTo(closest);
    sync();
  };
  wall.addEventListener('pointerup', finish);
  wall.addEventListener('pointercancel', finish);
  wall.addEventListener('lostpointercapture', finish);
  wall.addEventListener('pointerleave', event => {
    if (drag?.id === event.pointerId && !drag.moved) drag = null;
    if (event.pointerType === 'mouse' && !wall.hasPointerCapture(event.pointerId)) finish(event);
  });
  wall.addEventListener('wheel', defer, {passive: true});
  wall.addEventListener('dragstart', event => {
    if (drag) event.preventDefault();
  });
  wall.addEventListener('click', event => {
    if (!suppressClick || !event.detail) return;
    suppressClick = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);

  let frame;
  wall.addEventListener('scroll', () => {
    if (frame != null) return;
    frame = requestAnimationFrame(() => {
      frame = undefined;
      sync();
    });
  }, {passive: true});
  carouselUpdates.set(wall, sync);
  carouselResize?.observe(wall);
  requestAnimationFrame(sync);
  return controls;
};

const hall = (list, name = '', pending = false) => {
  const section = create('section', pending ? 'hall off' : 'hall');
  const header = create('header', 'hall-head');
  const wall = create('ul', 'wall');
  for (const work of list) wall.append(card(work, Boolean(name)));
  if (name) header.append(create('h3', '', name));
  if (list.length > 1) wall.tabIndex = 0;
  wall.setAttribute('aria-label', name ? `${name} 작품` : '전시 작품');
  header.append(carousel(wall, section));
  section.append(header, wall);
  return section;
};

let signature = '';
const hang = (list, message) => {
  $('say').textContent = message;
  const incoming = JSON.stringify(list);
  if (incoming === signature) return;
  signature = incoming;
  const halls = $('halls');
  const focusWasInGallery = halls.contains(document.activeElement);
  if (dialog.open) dialog.close();
  observer?.disconnect();
  carouselResize?.disconnect();
  carouselRotation.clear();
  const rooms = new Map();
  const pending = [];
  visibleWorks = list.filter(work => work.on);
  for (const work of list) {
    if (work.on) {
      if (!rooms.has(work.room)) rooms.set(work.room, []);
      rooms.get(work.room).push(work);
    } else {
      pending.push(work);
    }
  }
  const galleries = [...rooms].map(([room, works]) => hall(works, room === '예시' ? '' : room));
  if (pending.length) galleries.push(hall(pending, '준비 중 전시실', true));
  halls.replaceChildren(...galleries);
  if (focusWasInGallery) $('exhibit-title').focus({preventScroll: true});
  if ($('work-count')) $('work-count').textContent = `작품 ${visibleWorks.length}점`;
};

const retry = $('re');
const load = async () => {
  retry.disabled = true;
  $('say').textContent = '과제 시트에서 작품을 불러오는 중입니다.';
  try {
    const works = await loadWorks();
    const count = works.filter(work => work.on).length;
    if (count) hang(works, `과제 시트의 작품 ${count}점을 전시합니다.`);
    else hang([...SAMPLE, ...works], '학생 작품이 등록되면 이곳에 전시됩니다. 지금은 예시 작품을 볼 수 있습니다.');
  } catch {
    if (visibleWorks.some(work => !work.ex)) {
      $('say').textContent = '과제 시트에 연결하지 못했습니다. 이전에 불러온 작품을 볼 수 있습니다.';
    } else {
      hang(SAMPLE, '과제 시트에 연결하지 못했습니다. 예시 작품을 볼 수 있습니다.');
    }
  } finally {
    retry.disabled = false;
  }
};

retry.onclick = load;
hang(SAMPLE, '');
load();
}
