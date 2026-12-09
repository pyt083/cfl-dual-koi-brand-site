const valueFeature = document.querySelector('.value-feature');
const valueFrames = [...valueFeature.querySelectorAll('.val-hero')];
const valueCounter = valueFeature.querySelector('output');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const playControl = valueFeature.querySelector('[data-feature-pause]');
let valueFrame = 0;
let userPaused = motionPreference.matches;
let hovering = false;
let visibleInViewport = true;
let timer;

function showValueFrame(index) {
  valueFrame = (index + valueFrames.length) % valueFrames.length;
  valueFeature.style.setProperty('--feature', valueFrame);
  for (const [i, frame] of valueFrames.entries()) {
    frame.inert = i !== valueFrame;
    frame.setAttribute('aria-hidden', String(i !== valueFrame));
  }
  valueCounter.textContent = `${valueFrame + 1} / ${valueFrames.length}`;
}

function scheduleValueFrame() {
  clearTimeout(timer);
  if (userPaused || hovering || !visibleInViewport || document.hidden ||
      valueFeature.contains(document.activeElement)) return;
  timer = setTimeout(() => {
    showValueFrame(valueFrame + 1);
    scheduleValueFrame();
  }, 6200);
}

function syncValuePlayback() {
  playControl.textContent = userPaused ? '▶' : 'Ⅱ';
  playControl.setAttribute('aria-label', userPaused ? '播放主视觉轮播' : '暂停主视觉轮播');
  scheduleValueFrame();
}

for (const button of valueFeature.querySelectorAll('[data-feature-step]')) {
  button.addEventListener('click', () => {
    showValueFrame(valueFrame + Number(button.dataset.featureStep));
    scheduleValueFrame();
  });
}
playControl.addEventListener('click', () => {
  userPaused = !userPaused;
  syncValuePlayback();
});
valueFeature.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'mouse') hovering = true;
  scheduleValueFrame();
});
valueFeature.addEventListener('pointerleave', () => {
  hovering = false;
  scheduleValueFrame();
});
valueFeature.addEventListener('focusin', scheduleValueFrame);
valueFeature.addEventListener('focusout', () => setTimeout(scheduleValueFrame, 0));
valueFeature.addEventListener('keydown', (event) => {
  if (!event.target.closest('.value-feature-nav')) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showValueFrame(valueFrame + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
motionPreference.addEventListener('change', (event) => {
  userPaused = event.matches;
  syncValuePlayback();
});
document.addEventListener('visibilitychange', scheduleValueFrame);
new IntersectionObserver(([entry]) => {
  visibleInViewport = entry.isIntersecting;
  scheduleValueFrame();
}, { threshold: 0 }).observe(valueFeature);

let swipeOrigin;
valueFeature.addEventListener('touchstart', (event) => {
  swipeOrigin = event.touches.length === 1 && !event.target.closest('button,a') ? event.touches[0] : null;
}, { passive: true });
valueFeature.addEventListener('touchend', (event) => {
  if (!swipeOrigin) return;
  const point = event.changedTouches[0];
  const x = point.clientX - swipeOrigin.clientX;
  const y = point.clientY - swipeOrigin.clientY;
  swipeOrigin = null;
  if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.5) {
    showValueFrame(valueFrame + (x < 0 ? 1 : -1));
    scheduleValueFrame();
  }
}, { passive: true });
valueFeature.addEventListener('touchcancel', () => { swipeOrigin = null; });
showValueFrame(0);
syncValuePlayback();
