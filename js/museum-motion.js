/* 정문의 빛, 원근감, 진열 작품 */
{
const gate = $('gate');
const image = gate.querySelector('.entrance-image');
const reveal = gate.querySelector('.entrance-reveal');
const slides = [...gate.querySelectorAll('.vitrine-slide')];
const vitrineLabel = $('vitrine-label');
const toggle = $('museum-motion');
const description = gate.querySelector('.entrance-description');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let motion = !reduce.matches;
const isOnscreen = () => {
  const bounds = gate.getBoundingClientRect();
  return bounds.bottom > 0 && bounds.top < innerHeight;
};
let shown = isOnscreen();
let poseFrame = 0;

let currentSlide = Math.max(0, slides.findIndex(slide => slide.classList.contains('is-current')));
let vitrineTimer;
const paintLabel = () => {
  if (!vitrineLabel) return;
  const name = slides[currentSlide]?.dataset.label || '';
  vitrineLabel.textContent = name;
  vitrineLabel.hidden = !name;
};
const canRotate = () => slides.length > 1 && motion && !reduce.matches && shown && !document.hidden;
const scheduleVitrine = () => {
  clearTimeout(vitrineTimer);
  vitrineTimer = undefined;
  if (!canRotate()) return;
  for (const slide of slides) {
    if (!slide.hasAttribute('src') && slide.dataset.src) slide.src = slide.dataset.src;
  }
  vitrineTimer = setTimeout(rotateVitrine, 6000);
};
const rotateVitrine = () => {
  vitrineTimer = undefined;
  if (!canRotate()) return;
  for (let offset = 1; offset < slides.length; offset++) {
    const index = (currentSlide + offset) % slides.length;
    const next = slides[index];
    if (!next.complete || !next.naturalWidth) continue;
    for (const slide of slides) slide.classList.remove('is-previous');
    slides[currentSlide].classList.replace('is-current', 'is-previous');
    next.classList.add('is-current');
    currentSlide = index;
    paintLabel();
    break;
  }
  scheduleVitrine();
};
slides[currentSlide]?.classList.add('is-current');
paintLabel();

const startReveal = () => {
  if (motion && !reduce.matches) gate.classList.add('scene-revealing', 'text-revealing');
};
if (image.complete && image.naturalWidth) startReveal();
else image.addEventListener('load', startReveal, {once: true});
reveal.addEventListener('animationend', () => gate.classList.remove('scene-revealing'));
description.addEventListener('animationend', event => {
  if (event.animationName === 'entrance-type') gate.classList.remove('text-revealing');
});

const resetPose = () => {
  cancelAnimationFrame(poseFrame);
  gate.style.removeProperty('--scene-x');
  gate.style.removeProperty('--scene-y');
};

const updateMotion = () => {
  toggle.hidden = reduce.matches;
  toggle.setAttribute('aria-pressed', String(motion));
  toggle.title = motion ? '정문 모션 멈추기' : '정문 모션 재생하기';
  gate.classList.toggle('motion-paused', !motion);
  if (!motion) {
    resetPose();
    gate.classList.remove('scene-revealing', 'text-revealing');
  }
  scheduleVitrine();
};

gate.classList.toggle('motion-idle', !shown);
updateMotion();
toggle.onclick = () => {
  motion = !motion;
  updateMotion();
};
reduce.addEventListener('change', event => {
  motion = !event.matches;
  updateMotion();
});

const updateVisibility = visible => {
  if (visible === shown) return;
  shown = visible;
  gate.classList.toggle('motion-idle', !shown);
  scheduleVitrine();
};
if ('IntersectionObserver' in window) {
  new IntersectionObserver(([event]) => updateVisibility(event.isIntersecting)).observe(gate);
} else {
  const check = () => updateVisibility(isOnscreen());
  addEventListener('scroll', check, {passive: true});
  addEventListener('resize', check);
}
document.addEventListener('visibilitychange', scheduleVitrine);

gate.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || !motion || !shown) return;
  const bounds = gate.getBoundingClientRect();
  const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 24;
  const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 16;
  cancelAnimationFrame(poseFrame);
  poseFrame = requestAnimationFrame(() => {
    gate.style.setProperty('--scene-x', `${x}px`);
    gate.style.setProperty('--scene-y', `${y}px`);
  });
});
gate.addEventListener('pointerleave', resetPose);
}
