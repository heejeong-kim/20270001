/* 정문의 빛, 원근감, 입장 전환 */
{
const gate = $('gate');
const image = gate.querySelector('.entrance-image');
const reveal = gate.querySelector('.entrance-reveal');
const toggle = $('museum-motion');
const entry = $('go');
const gallery = $('exhibits');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
let motion = !reduce.matches;
let entering = false;
let shown = true;
let poseFrame = 0;

const startReveal = () => {
  if (motion && !reduce.matches) gate.classList.add('scene-revealing', 'text-revealing');
};
if (image.complete && image.naturalWidth) startReveal();
else image.addEventListener('load', startReveal, {once: true});
reveal.addEventListener('animationend', () => gate.classList.remove('scene-revealing'));
entry.addEventListener('animationend', event => {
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
};

updateMotion();
toggle.onclick = () => {
  motion = !motion;
  updateMotion();
};
reduce.addEventListener('change', event => {
  motion = !event.matches;
  updateMotion();
});

if ('IntersectionObserver' in window) {
  new IntersectionObserver(([event]) => {
    shown = event.isIntersecting;
    gate.classList.toggle('motion-idle', !shown);
  }).observe(gate);
}

gate.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || !motion || !shown || entering) return;
  const bounds = gate.getBoundingClientRect();
  const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 38;
  const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 24;
  cancelAnimationFrame(poseFrame);
  poseFrame = requestAnimationFrame(() => {
    gate.style.setProperty('--scene-x', `${x}px`);
    gate.style.setProperty('--scene-y', `${y}px`);
  });
});
gate.addEventListener('pointerleave', resetPose);

entry.addEventListener('click', event => {
  if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (!motion || reduce.matches) return;
  event.preventDefault();
  if (entering) return;
  entering = true;
  resetPose();
  gate.classList.remove('scene-revealing', 'text-revealing');
  gate.classList.add('is-entering');
  window.setTimeout(() => {
    if (location.hash !== entry.hash) history.pushState(null, '', entry.hash);
    gallery.focus({preventScroll: true});
    gallery.scrollIntoView({behavior: motion && !reduce.matches ? 'smooth' : 'instant'});
  }, 570);
  window.setTimeout(() => {
    gate.classList.remove('is-entering');
    entering = false;
  }, 1250);
});
}
