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
    if (work.prototype) return index === 0 ? sampleConceptCover(work) : '';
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
  if (work === facultyWork) return '교수 샘플';
  if (work.ex) return work.id;
  return [work.room, work.id && `학번 ${work.id}`].filter(Boolean).join(' · ');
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

const card = work => {
  const item = create('li', work === facultyWork ? 'wk faculty-card' : 'wk');
  const label = create('div', 'pl');
  label.append(create('p', 'work-meta', workMeta(work)), create('h3', '', work.t));
  const frame = create('button', 'fr');
  const media = create('span', 'pi');
  frame.type = 'button';
  frame.setAttribute('aria-label', `${work.t} 크게 보기`);
  frame.setAttribute('aria-haspopup', 'dialog');
  frame.onclick = () => {
    opener = frame;
    view(visibleWorks.indexOf(work));
  };
  const detailMark = create('span', 'frame-action');
  detailMark.setAttribute('aria-hidden', 'true');
  frame.append(media, detailMark);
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
const rotationPace = 5200;
const rotationSpeedLimit = 52;
const interactionDelay = 1000;
let rotationChoice;
const rotationEnabled = () => rotationChoice ?? !motion.matches;
const carouselRotation = new Map();
const rollGalleries = now => {
  if (rotationEnabled() && !document.hidden) {
    for (const {tick} of carouselRotation.values()) tick(now);
  }
  requestAnimationFrame(rollGalleries);
};
requestAnimationFrame(rollGalleries);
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

const carousel = (wall, section, works) => {
  const controls = create('div', 'carousel-controls');
  const back = arrow('carousel-prev', '이전 작품으로 이동', 'm14 5-7 7 7 7');
  const forward = arrow('carousel-next', '다음 작품으로 이동', 'm10 5 7 7-7 7');
  const position = create('span', 'carousel-position');
  const toggle = arrow('carousel-play', '전시 자동 넘기기', '');
  const toggleIcon = toggle.querySelector('path');
  controls.append(back, position, forward, toggle);
  let workCount = 0;
  const columns = [...wall.children].map(element => {
    const cards = [...element.querySelectorAll('.wk')];
    const start = workCount;
    workCount += cards.length;
    return {element, cards, start, end: workCount};
  });
  const maxScroll = () => Math.max(0, wall.scrollWidth - wall.clientWidth);
  const scrollTo = left => wall.scrollTo({left, behavior: motion.matches ? 'instant' : 'smooth'});
  const instant = left => {
    wall.classList.add('is-rolling');
    wall.scrollTo({left, behavior: 'instant'});
  };
  const modulo = (value, span) => (value % span + span) % span;
  let buffer = [];
  let bufferSize = 0;
  let origin = 0;
  let period = 0;
  let pitch = 0;
  let cardWidth = 0;
  let inset = 0;
  const wrap = (left, tolerance = .55) => {
    if (!period) return left;
    const offset = modulo(left - origin, period);
    return offset < tolerance || period - offset < tolerance ? origin : origin + offset;
  };

  const copyColumn = index => {
    const column = columns[index];
    const duplicate = column.element.cloneNode(true);
    duplicate.classList.add('carousel-buffer');
    duplicate.setAttribute('aria-hidden', 'true');
    duplicate.querySelectorAll('.wk').forEach((card, row) => {
      const media = card.querySelector('.pi');
      const work = works[column.start + row];
      if (work && media && !media.querySelector('img')) {
        if (observer) {
          mediaWorks.set(media, work);
          observer.observe(media);
        } else {
          showImage(media, work);
        }
      }
      const duplicateFrame = card.querySelector('button.fr');
      if (duplicateFrame) duplicateFrame.onclick = () => {
        const realFrame = column.cards[row].querySelector('button.fr');
        const offset = realFrame.getBoundingClientRect().left - duplicateFrame.getBoundingClientRect().left;
        instant(wall.scrollLeft + offset);
        realFrame.click();
      };
    });
    for (const part of duplicate.querySelectorAll('button, a')) part.tabIndex = -1;
    return duplicate;
  };

  const setBuffers = length => {
    for (const duplicate of buffer) {
      for (const media of duplicate.querySelectorAll('.pi')) observer?.unobserve(media);
      duplicate.remove();
    }
    bufferSize = length;
    const head = columns.slice(0, length).map((_, index) => copyColumn(index));
    const tail = columns.slice(columns.length - length).map((_, index) => copyColumn(columns.length - length + index));
    buffer = [...tail, ...head];
    wall.prepend(...tail);
    wall.append(...head);
  };

  const sync = () => {
    if (!wall.isConnected || !pitch) return;
    const from = (wall.scrollLeft - origin - inset - cardWidth / 2) / pitch;
    const firstSlot = Math.max(-bufferSize, Math.ceil(from));
    const lastSlot = Math.min(columns.length + bufferSize - 1, Math.floor(from + wall.clientWidth / pitch));
    const first = columns[modulo(firstSlot, columns.length)].start + 1;
    const last = columns[modulo(lastSlot, columns.length)].end;
    const range = (start, end) => start === end ? String(start) : `${start}–${end}`;
    const visible = first > last ? `${range(first, workCount)} · ${range(1, last)}` : range(first, last);
    const label = `${visible} / ${workCount}`;
    if (position.textContent !== label) position.textContent = label;
    back.disabled = !period;
    forward.disabled = !period;
    toggle.disabled = !period;
  };

  const measure = () => {
    if (!wall.isConnected || !wall.clientWidth) return;
    const first = columns[0].element.getBoundingClientRect();
    const second = columns[1]?.element.getBoundingClientRect();
    const last = columns.at(-1).element.getBoundingClientRect();
    const style = getComputedStyle(wall);
    const padding = parseFloat(style.paddingLeft) || 0;
    const usable = wall.clientWidth - padding - (parseFloat(style.paddingRight) || 0);
    const newPitch = second ? second.left - first.left : first.width;
    if (newPitch <= 0) return;
    const length = columns.length > 1 && last.right - first.left > usable + 1
      ? Math.min(columns.length, Math.ceil(wall.clientWidth / newPitch) + 2) : 0;
    const resized = length !== bufferSize || Math.abs(pitch - newPitch) > .1 || inset !== padding;
    if (!resized) {
      sync();
      return;
    }
    const progress = period ? (wrap(wall.scrollLeft) - origin) / period : 0;
    if (length !== bufferSize) setBuffers(length);
    inset = padding;
    pitch = newPitch;
    cardWidth = first.width;
    const shifted = columns[0].element.getBoundingClientRect().left;
    origin = length ? wall.scrollLeft + shifted - wall.getBoundingClientRect().left - wall.clientLeft - inset : 0;
    period = length ? buffer[length].getBoundingClientRect().left - shifted : 0;
    if (period) pitch = period / columns.length;
    defer();
    if (period) instant(origin + progress * period);
    else {
      wall.classList.remove('is-rolling');
      wall.scrollLeft = 0;
    }
    sync();
  };
  const step = direction => {
    if (!period) return;
    const left = wrap(wall.scrollLeft);
    if (Math.abs(left - wall.scrollLeft) > 1) instant(left);
    const slot = (left - origin + direction) / pitch;
    const index = direction < 0 ? Math.ceil(slot) - 1 : Math.floor(slot) + 1;
    scrollTo(origin + index * pitch);
  };

  /* 중복 카드와 같은 위치의 원본으로 옮겨 화면이 끊기지 않고 돌아감 */
  let resumeAt = 0;
  let lastFrame;
  let rollingLeft;
  let activePointer;
  const defer = (now = performance.now()) => {
    lastFrame = undefined;
    rollingLeft = undefined;
    resumeAt = now + interactionDelay;
  };
  const updateRotation = () => {
    const enabled = rotationEnabled();
    toggle.setAttribute('aria-pressed', String(enabled));
    toggle.title = enabled ? '자동 넘기기 일시 정지' : '자동 넘기기 재생';
    toggleIcon.setAttribute('d', enabled ? 'M9 5v14m6-14v14' : 'm9 5 10 7-10 7z');
    defer();
  };
  const tick = now => {
    const focus = document.activeElement;
    if (!wall.isConnected || !period || dialog.open || activePointer != null ||
        wall.contains(focus) || (controls.contains(focus) && focus.matches(':focus-visible')) ||
        (hover.matches && (section.matches(':hover') || controls.matches(':hover')))) {
      defer(now);
      return;
    }
    const rect = wall.getBoundingClientRect();
    const onscreen = Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0);
    if (rect.height <= 0 || onscreen < Math.min(rect.height, innerHeight) * .55) {
      defer(now);
      return;
    }
    if (now < resumeAt) return;
    if (lastFrame === undefined) rollingLeft = wrap(wall.scrollLeft);
    const elapsed = lastFrame === undefined ? 0 : Math.min(now - lastFrame, 50);
    lastFrame = now;
    const speed = Math.min(pitch / rotationPace, rotationSpeedLimit / 1000);
    rollingLeft = wrap(rollingLeft + speed * elapsed, 0);
    instant(rollingLeft);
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
      defer();
      if (period) scrollTo(event.key === 'Home' ? origin : origin + period - pitch);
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
    if (event.pointerType !== 'mouse' || event.button !== 0 || !period) return;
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
    const closest = origin + Math.round((wall.scrollLeft - origin) / pitch) * pitch;
    wall.classList.remove('is-dragging');
    scrollTo(Math.max(0, Math.min(maxScroll(), closest)));
    sync();
  };
  wall.addEventListener('pointerup', finish);
  wall.addEventListener('pointercancel', finish);
  wall.addEventListener('lostpointercapture', finish);
  wall.addEventListener('pointerleave', event => {
    if (drag?.id === event.pointerId && !drag.moved) drag = null;
    if (event.pointerType === 'mouse' && !wall.hasPointerCapture(event.pointerId)) finish(event);
  });
  wall.addEventListener('wheel', () => defer(), {passive: true});
  wall.addEventListener('mousedown', event => {
    if (event.target.closest('.carousel-buffer')) event.preventDefault();
  });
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
  let settle;
  wall.addEventListener('scroll', () => {
    if (lastFrame === undefined) {
      clearTimeout(settle);
      settle = setTimeout(() => {
        const focus = document.activeElement;
        if (!wall.isConnected || !period || lastFrame !== undefined || dialog.open ||
            activePointer != null || (focus !== wall && wall.contains(focus))) return;
        const left = wrap(wall.scrollLeft);
        if (Math.abs(left - wall.scrollLeft) > 1) instant(left);
      }, 140);
    }
    if (frame != null) return;
    frame = requestAnimationFrame(() => {
      frame = undefined;
      sync();
    });
  }, {passive: true});
  carouselUpdates.set(wall, measure);
  carouselResize?.observe(wall);
  requestAnimationFrame(measure);
  return controls;
};

const hall = list => {
  const section = create('section', 'hall');
  const wall = create('ul', 'wall');
  for (const work of list) {
    const column = create('li', 'carousel-column');
    const stack = create('ul');
    stack.append(card(work));
    column.append(stack);
    wall.append(column);
  }
  if (list.length > 1) wall.tabIndex = 0;
  wall.setAttribute('aria-label', '전시 작품');
  $('exhibit-actions').append(carousel(wall, section, list));
  section.append(wall);
  return section;
};

const facultyWork = SAMPLE[0];
const sampleWorks = SAMPLE.slice(1);
const catalogToggle = $('catalog-toggle');
const catalogSearch = $('catalog-search');
const catalogStatus = $('catalog-status');
const halls = $('halls');
const actions = $('exhibit-actions');

let catalogWorks = [];
let catalogExpanded = false;
let gridVisible;

const normalizeQuery = value => value.normalize('NFKC').toLowerCase();
const searchableText = work => normalizeQuery([
  work.t, work.d, work.scene, work.q, work.action, work.result,
  work.ex ? (work === facultyWork ? '교수 샘플' : '예시 작품') : `학번 ${work.id || ''} ${work.room || ''}`,
].filter(Boolean).join(' '));

const catalogGrid = list => {
  if (!list.length) return create('p', 'catalog-empty', '검색어에 맞는 작품이 없습니다.');
  const grid = create('ul', 'catalog-grid');
  grid.setAttribute('aria-label', '전시 작품');
  grid.append(...list.map(card));
  return grid;
};

const renderCatalog = () => {
  const query = normalizeQuery(catalogSearch.value).trim();
  const keywords = query.split(/\s+/).filter(Boolean);
  const matches = query ? catalogWorks.filter(work => {
    const searchable = searchableText(work);
    return keywords.every(keyword => searchable.includes(keyword));
  }) : catalogWorks;
  const showGrid = catalogExpanded || Boolean(query);
  catalogToggle.setAttribute('aria-expanded', String(showGrid));
  catalogToggle.textContent = showGrid ? '접기' : '전체 펼쳐보기';
  if (catalogStatus) catalogStatus.textContent = query ? `검색 결과 ${matches.length}점` : '';
  $('work-count').textContent = `작품 ${catalogWorks.length}점`;
  $('sample-credit').hidden = !matches.some(work => work.aiImage);
  if (gridVisible === showGrid && matches.length === visibleWorks.length &&
      matches.every((work, index) => work === visibleWorks[index])) return;

  const controls = actions.querySelector('.carousel-controls');
  const focusWasInGallery = halls.contains(document.activeElement) || controls?.contains(document.activeElement);
  if (dialog.open) dialog.close();
  observer?.disconnect();
  carouselResize?.disconnect();
  carouselRotation.clear();
  controls?.remove();
  visibleWorks = matches;
  gridVisible = showGrid;
  halls.replaceChildren(showGrid ? catalogGrid(visibleWorks) : hall(visibleWorks));
  if (focusWasInGallery) $('exhibit-title').focus({preventScroll: true});
};

catalogToggle.onclick = () => {
  catalogExpanded = !gridVisible;
  if (!catalogExpanded) catalogSearch.value = '';
  renderCatalog();
};
catalogSearch.addEventListener('input', renderCatalog);

let signature = '';
const hang = (list, message) => {
  $('say').textContent = message;
  const incoming = JSON.stringify(list);
  if (incoming === signature) return;
  signature = incoming;
  catalogWorks = [facultyWork, ...list];
  renderCatalog();
};

const retry = $('re');
const load = async () => {
  retry.disabled = true;
  $('say').textContent = '과제 시트에서 작품을 불러오는 중입니다.';
  try {
    const works = (await loadWorks()).filter(work => work.on);
    const count = works.length;
    const examples = sampleWorks.slice(0, Math.max(0, sampleWorks.length - count));
    if (count) {
      hang([...works, ...examples], `학생 작품 ${count}점 · 교수 및 기타 예시 ${examples.length + 1}점`);
    } else {
      hang([...sampleWorks, ...works], `학생 작품이 등록되기 전까지 예시 ${SAMPLE.length}점을 전시합니다.`);
    }
  } catch {
    if (catalogWorks.some(work => !work.ex)) {
      $('say').textContent = '과제 시트에 연결하지 못했습니다. 이전에 불러온 작품을 볼 수 있습니다.';
    } else {
      hang(sampleWorks, `과제 시트에 연결하지 못했습니다. 예시 ${SAMPLE.length}점을 전시합니다.`);
    }
  } finally {
    retry.disabled = false;
  }
};

retry.onclick = load;
hang(sampleWorks, '');
load();
}
