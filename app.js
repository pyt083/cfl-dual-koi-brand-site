const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');
toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', String(menu.classList.toggle('open'))));
for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', async () => {
    const color = button.dataset.copy;
    const status = document.querySelector('#copy-status');
    try {
      await navigator.clipboard.writeText(color);
      status.textContent = '已复制 ' + color;
    } catch {
      status.textContent = '色值 ' + color;
    }
  });
}
const preview = document.querySelector('dialog');
preview.querySelector('button').addEventListener('click', () => preview.close());
preview.addEventListener('click', event => { if (event.target === preview) preview.close(); });
for (const image of document.querySelectorAll('.card img')) {
  image.tabIndex = 0;
  image.setAttribute('role', 'button');
  image.setAttribute('aria-label', '放大查看 ' + image.alt);
  const show = () => {
    const large = preview.querySelector('img');
    large.src = image.src;
    large.alt = image.alt;
    preview.showModal();
  };
  image.addEventListener('click', show);
  image.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      show();
    }
  });
}
