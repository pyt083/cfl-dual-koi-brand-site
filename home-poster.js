const siteNavigation = document.getElementById('menu');
const menuToggle = document.querySelector('.ref-site-nav .menu-toggle');

menuToggle.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', String(siteNavigation.classList.toggle('open')));
});

document.querySelector('.ref-site-nav').addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteNavigation.classList.contains('open')) {
    siteNavigation.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.focus();
  }
});

for (const swatch of document.querySelectorAll('[data-copy]')) {
  swatch.addEventListener('click', async () => {
    const status = document.getElementById('copy-status');
    const { copy } = swatch.dataset;
    try {
      await navigator.clipboard.writeText(copy);
      status.textContent = '已复制 ' + copy;
    } catch {
      status.textContent = '色值 ' + copy;
    }
  });
}
