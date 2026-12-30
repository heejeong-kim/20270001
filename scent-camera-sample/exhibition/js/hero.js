/* 히어로 움직임: 냄새 알갱이가 떠다니다가 셔터를 누르면 렌즈로 빨려 들어가고, 필름이 나오면 다시 피어오름 */
{
  const cv = $('air'), cx = cv.getContext('2d'), stage = $('stage'), mot = $('mot');
  const LENS = [.454, .39], FILM = [.451, .66];                   // 사진 속 렌즈와 필름의 가운데
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  let on = !calm.matches, seen = true, W = 0, H = 0, last = 0, raf = 0;
  /* 부드러운 점 두 가지를 미리 그려 두고 되풀이해 씀 */
  const dots = ['255,214,206', '236,240,238', ...FILMS.map(f => f.tint)].map(c => {
    const s = document.createElement('canvas'); s.width = s.height = 64;
    const g = s.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, `rgba(${c},1)`); r.addColorStop(.25, `rgba(${c},.55)`); r.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = r; g.fillRect(0, 0, 64, 64); return s;
  });
  const rnd = (a, b) => a + Math.random() * (b - a);
  const born = (p, first) => {
    const out = state === 'done' && !first, a = rnd(0, Math.PI * 2), d = rnd(.3, .55);
    p.x = out ? FILM[0] + rnd(-.05, .05) : LENS[0] + Math.cos(a) * d; p.y = out ? FILM[1] + rnd(-.08, .06) : LENS[1] + Math.sin(a) * d * 1.05;
    p.out = out; p.age = first ? rnd(0, 6) : 0; p.life = rnd(6, 11); p.r = rnd(.0035, .0095) * (Math.random() < .12 ? 2.6 : 1); p.k = out ? now + 2 : Math.random() < .65 ? 0 : 1;   // 필름에서 피어오를 때는 그 냄새의 색
    p.w = rnd(0, 6.28); p.s = rnd(.6, 1.3);
    return p;
  };
  const P = Array.from({ length: 70 }, () => born({}, true));
  const size = () => { const k = Math.min(devicePixelRatio || 1, 1.5); W = cv.width = Math.round(cv.clientWidth * k); H = cv.height = Math.round(cv.clientHeight * k); };
  const draw = t => {
    raf = 0;
    const dt = Math.min((t - last) / 1000, .05); last = t;
    cx.clearRect(0, 0, W, H); cx.globalCompositeOperation = 'lighter';
    const pull = state === 'work';
    for (const p of P) {
      p.age += dt;
      const dx = LENS[0] - p.x, dy = LENS[1] - p.y, d = Math.hypot(dx, dy) || .001;
      if (pull) {                                                   // 누르는 동안 소용돌이치며 렌즈로 모임
        const v = (.16 + .05 / (d + .12)) * p.s * dt / d;
        p.x += (dx - dy * .7) * v; p.y += (dy + dx * .7) * v; p.age = Math.min(p.age, p.life - 1.5);
        if (d < .05) born(p);
      } else {                                                      // 평소에는 천천히 떠다님
        p.x += (Math.sin(t / 2600 + p.w) * .012 + (p.out ? 0 : dx * .022)) * p.s * dt;
        p.y += (Math.cos(t / 3100 + p.w) * .010 - (p.out ? .035 : .012)) * p.s * dt;
      }
      if (p.age > p.life) born(p);
      const a = Math.min(1, p.age / 1.4, (p.life - p.age) / 1.4) * (pull ? .95 : .62) * (.75 + .25 * Math.sin(t / 700 + p.w)), r = p.r * W * (pull ? .8 : 1);
      if (a > 0) { cx.globalAlpha = a; cx.drawImage(dots[p.k], p.x * W - r, p.y * H - r, r * 2, r * 2); }
    }
    run();
  };
  const run = () => { if (on && seen && !document.hidden && !raf) raf = requestAnimationFrame(draw); };
  const apply = () => {
    document.body.classList.toggle('still', !on);   // 이 표시 하나로 모든 화면의 움직임을 멈춤
    mot.setAttribute('aria-label', on ? '움직임 멈추기' : '움직임 켜기');
    mot.querySelector('path').setAttribute('d', on ? 'M8.5 6v12M15.5 6v12' : 'M8 5.5l10 6.5-10 6.5Z');
    if (!on) { cancelAnimationFrame(raf); raf = 0; cx.clearRect(0, 0, W, H); stage.style.setProperty('--mx', 0); stage.style.setProperty('--my', 0); }
    last = performance.now(); run();
  };
  mot.addEventListener('click', () => { on = !on; apply(); });
  calm.addEventListener('change', () => { on = !calm.matches; apply(); });
  document.addEventListener('visibilitychange', () => { last = performance.now(); run(); });
  const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; last = performance.now(); run(); }); io.observe(box);
  const ro = new ResizeObserver(size); ro.observe(cv);
  /* 마우스를 따라 사진기가 아주 조금 움직임 */
  box.addEventListener('pointermove', e => {
    if (!on || e.pointerType !== 'mouse' || state === 'work') return;
    stage.style.setProperty('--mx', ((.5 - e.clientX / innerWidth) * 16).toFixed(1)); stage.style.setProperty('--my', ((.5 - e.clientY / innerHeight) * 10).toFixed(1));
  });
  size(); apply();
}
