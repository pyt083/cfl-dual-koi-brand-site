const materialPreview = document.querySelector('.camp-preview');
const previewImage = materialPreview.querySelector('img');
const previewCaption = materialPreview.querySelector('p');

for (const card of document.querySelectorAll('[data-material]')) {
  card.addEventListener('click', () => {
    const title = card.querySelector('b').textContent;
    previewImage.src = card.querySelector('img').src;
    previewImage.alt = title;
    document.getElementById('material-title').textContent = title;
    previewCaption.textContent = card.dataset.caption;
    materialPreview.showModal();
  });
}

const join = document.querySelector('.camp-join');
for (const trigger of document.querySelectorAll('[data-join]')) {
  trigger.addEventListener('click', (event) => {
    event.preventDefault();
    join.showModal();
  });
}

const form = document.getElementById('blessing-form');
const blessingStatus = document.getElementById('blessing-status');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const entry = new FormData(form);
  const blessing = entry.get('blessing').trim();
  if (!blessing) {
    blessingStatus.textContent = '请先写一句祝福。';
    form.elements.blessing.focus();
    return;
  }

  const text = `#全民好运传球挑战# 我是${entry.get('role')}。\n${blessing}\n这一球好运，传给你！`;
  try {
    await navigator.clipboard.writeText(text);
    blessingStatus.textContent = '祝福已复制，发给下一位接球人吧！';
  } catch {
    blessingStatus.textContent = text;
  }
});

const sectionLinks = document.querySelectorAll('.camp-index nav a');
function markSection() {
  const current = location.hash || '#overview';
  for (const link of sectionLinks) {
    if (link.hash === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('hashchange', markSection);
markSection();
