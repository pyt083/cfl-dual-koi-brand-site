const gallery = document.querySelector('.vi-kv-dialog');
const galleryTitle = gallery.querySelector('h2');
const galleryImage = gallery.querySelector('img');
const galleryDownload = gallery.querySelector('a[download]');
const galleryStatus = gallery.querySelector('[role="status"]');

for (const card of document.querySelectorAll('.vi-kv[data-kv-name]')) {
  card.addEventListener('click', async event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const name = card.dataset.kvName;
    const url = card.href;

    galleryTitle.textContent = name;
    galleryImage.hidden = true;
    galleryStatus.textContent = '正在加载高清主视觉…';
    galleryStatus.hidden = false;
    galleryImage.alt = name + '高清主视觉';
    galleryImage.src = url;
    galleryDownload.href = url;
    gallery.showModal();

    try {
      await galleryImage.decode();
      if (galleryImage.src !== url) return;
      galleryImage.hidden = false;
      galleryStatus.hidden = true;
    } catch {
      if (galleryImage.src !== url) return;
      galleryStatus.textContent = '预览暂未加载，可下载高清图查看。';
    }
  });
}

const typeGuide = document.querySelector('.vi-type-guide-dialog');
const typeGuideTrigger = document.querySelector('.vi-type-guide-trigger');

typeGuideTrigger.addEventListener('click', () => {
  for (const metric of typeGuide.querySelectorAll('[data-type-source]')) {
    const style = getComputedStyle(document.querySelector(metric.dataset.typeSource));
    const size = Math.round(parseFloat(style.fontSize) * 10) / 10;
    const line = Math.round(parseFloat(style.lineHeight) * 10) / 10;
    metric.textContent = '字号 ' + size + ' px · 字重 ' + style.fontWeight + ' · 行高 ' + line + ' px';
  }
  typeGuide.showModal();
});

typeGuide.addEventListener('click', event => {
  if (event.target === typeGuide) typeGuide.close();
});
