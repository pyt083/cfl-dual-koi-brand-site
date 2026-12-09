const ipHero = document.querySelector('.ip-intro-hero');
const ipFrames = [...ipHero.querySelectorAll('.ip-hero-image')];
const ipTitles = [...ipHero.querySelectorAll('.ip-hero-title-frame')];
const ipCounter = document.getElementById('ip-slide-count');
let ipFrame = 0;

function turnIpHero(direction) {
  ipFrame = (ipFrame + direction + ipFrames.length) % ipFrames.length;
  for (const [index, frame] of ipFrames.entries()) frame.hidden = ipFrame !== index;
  for (const [index, title] of ipTitles.entries()) title.hidden = ipFrame !== index;
  ipCounter.textContent = `${ipFrame + 1} / ${ipFrames.length}`;
}

for (const button of ipHero.querySelectorAll('[data-ip-turn]')) {
  button.addEventListener('click', () => turnIpHero(Number(button.dataset.ipTurn)));
}

ipHero.addEventListener('keydown', (event) => {
  if (!event.target.closest('.ip-carousel')) return;
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    turnIpHero(event.key === 'ArrowRight' ? 1 : -1);
  }
});

let startSwipe;
ipHero.addEventListener('touchstart', (event) => {
  startSwipe = event.touches.length === 1 && !event.target.closest('button') ? event.touches[0] : null;
}, { passive: true });
ipHero.addEventListener('touchend', (event) => {
  if (!startSwipe) return;
  const end = event.changedTouches[0];
  const x = end.clientX - startSwipe.clientX;
  const y = end.clientY - startSwipe.clientY;
  startSwipe = null;
  if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.5) turnIpHero(x < 0 ? 1 : -1);
}, { passive: true });
ipHero.addEventListener('touchcancel', () => { startSwipe = null; });

const ipAssetDialog = document.querySelector('.ip-asset-dialog');
const dialogImage = ipAssetDialog.querySelector('img');
for (const trigger of document.querySelectorAll('[data-ip-image]')) {
  trigger.addEventListener('click', () => {
    const title = trigger.dataset.ipTitle;
    dialogImage.src = `/cfl-dual-koi-brand-site/art/${trigger.dataset.ipDirectory ?? "ip-intro-poster"}/${trigger.dataset.ipImage}.webp`;
    dialogImage.alt = title;
    document.getElementById('ip-image-title').textContent = title;
    ipAssetDialog.showModal();
  });
}
ipAssetDialog.addEventListener('click', (event) => {
  if (event.target === ipAssetDialog) ipAssetDialog.close();
});

const ipMasthead = document.querySelector('.ip-intro-top');
const ipMenuToggle = ipMasthead.querySelector('.menu-toggle');
const ipMenu = ipMasthead.querySelector('#menu');

function toggleIpMenu(open) {
  ipMenu.classList.toggle('open', open);
  ipMenuToggle.setAttribute('aria-expanded', String(open));
}

ipMenuToggle.addEventListener('click', () => toggleIpMenu(!ipMenu.classList.contains('open')));
ipMasthead.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && ipMenu.classList.contains('open')) {
    toggleIpMenu(false);
    ipMenuToggle.focus();
  }
});
