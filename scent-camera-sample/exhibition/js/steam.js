/* 커피잔의 김: 잔이 나오는 사진 위에 투명한 막을 얹고, 결이 있는 옅은 김을 천천히 피워 올림
   잔의 자리는 사진 안의 비율임: x 잔 가운데, y 잔 입구, w 입구 너비의 절반, h 김이 오르는 높이, a 진하기 */
{
  const CUPS = {
    '03_use': { x: .717, y: .432, w: .062, h: .235, a: .42 },
    film_night: { x: .85, y: .318, w: .105, h: .26, a: .36 },
    scene_room: { x: .945, y: .372, w: .085, h: .27, a: .36 }
  };
  const N = 34, S = 128, calm = matchMedia('(prefers-reduced-motion:reduce)');
  /* 결이 있는 김 조각 네 장: 구름 무늬를 가운데로 갈수록 진하게 오려 냄 */
  const puff = k => {
    const c = document.createElement('canvas'); c.width = c.height = S;
    const g = c.getContext('2d'), d = g.createImageData(S, S);
    const h = (x, y) => { const v = Math.sin(x * 127.1 + y * 311.7 + k * 74.7) * 43758.5453; return v - Math.floor(v); };
    const n = (x, y) => { const i = Math.floor(x), j = Math.floor(y), s = v => v * v * (3 - 2 * v), u = s(x - i), v = s(y - j); return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v; };
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const a = x / S, b = y / S, bend = n(a * 3 + 9, b * 3) * 1.6;
      const f = n(a * 3.6 + bend, b * 1.9) * .74 + n(a * 7 + bend * 1.6, b * 3.4) * .26;
      const strand = 1 - Math.abs(f * 2 - 1), r = Math.max(0, 1 - Math.hypot(a - .5, b - .5) * 2), i = (y * S + x) * 4;
      d.data[i] = 255; d.data[i + 1] = 246; d.data[i + 2] = 236;
      d.data[i + 3] = 255 * Math.pow(strand, 2.1) * r * r * (3 - 2 * r);
    }
    g.putImageData(d, 0, 0); return c;
  };
  const puffs = [0, 1, 2, 3].map(puff);
  const seeds = Array.from({ length: N }, (_, i) => ({ u: i / N, x: Math.random() * 2 - 1, r: Math.random() * 6.28, s: .8 + Math.random() * .5, v: Math.random() < .5 ? -1 : 1 }));
  const hosts = new Map();                 // 사진 하나에 막 하나
  let raf = 0, time = 20, last = 0;

  const paint = (img, o) => {
    const cup = CUPS[(img.currentSrc || img.src).replace(/^.*\/|\.\w+$/g, '')], cv = o.cv, W = img.offsetWidth, H = img.offsetHeight;
    cv.hidden = !cup || !W; if (cv.hidden || !img.naturalWidth) return;
    const k = Math.min(1, 900 / W), cs = getComputedStyle(img);
    if (cv.width !== Math.round(W * k) || cv.height !== Math.round(H * k)) { cv.width = Math.round(W * k); cv.height = Math.round(H * k); }
    cv.style.cssText = `position:absolute;pointer-events:none;max-width:none;left:${img.offsetLeft}px;top:${img.offsetTop}px;width:${W}px;height:${H}px;transform:${cs.transform}`;   // 사진이 천천히 움직이면 김도 똑같이 따라감
    /* 화면에 맞춰 잘린 사진에서도 잔 위에 오도록 자리를 셈함 */
    const z = cs.objectFit === 'cover' ? Math.max(W / img.naturalWidth, H / img.naturalHeight) : W / img.naturalWidth;
    const iw = img.naturalWidth * z, ih = img.naturalHeight * z, [px, py] = cs.objectPosition.split(' ').map(v => parseFloat(v) / 100);
    const cx = (W - iw) * px + cup.x * iw, cy = (H - ih) * py + cup.y * ih, w = cup.w * iw, up = cup.h * iw;
    const g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(k, 0, 0, k, 0, 0);
    for (let i = 0; i < N; i++) {
      const p = seeds[i], u = (p.u + time / 9) % 1;
      const sway = Math.sin(u * 5.5 - time * .55) * .42 + Math.sin(u * 10 - time * .85 + 2) * .16;
      const x = cx + p.x * w * (.62 - .2 * u) + sway * w * u * 1.3, y = cy - up * Math.pow(u, .92), r = w * (.55 + 1.15 * u) * p.s;
      g.globalAlpha = cup.a * Math.min(1, u / .13) * Math.pow(1 - u, 1.25);
      g.save(); g.translate(x, y); g.rotate(Math.sin(p.r + time * .16 * p.v) * .5); g.drawImage(puffs[i % 4], -r, -r * 1.45, r * 2, r * 2.9); g.restore();
    }
    /* 잔 입구보다 아래로 내려온 김은 지움 */
    const f = g.createLinearGradient(0, cy - w * .1, 0, cy + w * .22); f.addColorStop(0, '#0000'); f.addColorStop(1, '#000');
    g.globalAlpha = 1; g.globalCompositeOperation = 'destination-out'; g.fillStyle = f; g.fillRect(cx - w * 4, cy - w * .1, w * 8, w * 4); g.globalCompositeOperation = 'source-over';
  };
  const loop = t => {
    raf = 0; time += Math.min((t - last) / 1000, .05); last = t;
    let any = false;
    for (const [img, o] of hosts) { if (!img.isConnected) { io.unobserve(img); hosts.delete(img); } else if (o.seen) { any = true; paint(img, o); } }
    if (any) run();
  };
  const run = () => { if (!raf && !document.hidden && !calm.matches && !document.body.classList.contains('still')) raf = requestAnimationFrame(loop); };
  const io = new IntersectionObserver(es => { for (const e of es) { const o = hosts.get(e.target); if (o) { o.seen = e.isIntersecting; if (o.seen) paint(e.target, o); } } last = performance.now(); run(); });
  const scan = () => {
    for (const img of document.querySelectorAll('.shots img,.end>img,#wbody .ph img,#eb')) {
      if (hosts.has(img) || (img.id !== 'eb' && !CUPS[img.src.replace(/^.*\/|\.\w+$/g, '')])) continue;
      const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); cv.hidden = true;
      img.after(cv); const o = { cv, seen: false }; hosts.set(img, o); io.observe(img);
      img.addEventListener('load', () => { paint(img, o); run(); });
    }
  };
  scan();
  new MutationObserver(scan).observe($('wbody'), { childList: true });
  new MutationObserver(() => { last = performance.now(); run(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('visibilitychange', () => { last = performance.now(); run(); });
  addEventListener('resize', () => { for (const [img, o] of hosts) if (o.seen) paint(img, o); });
}
