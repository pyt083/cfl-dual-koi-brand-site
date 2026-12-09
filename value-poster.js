const sectionDirectories = document.querySelectorAll('.val-index nav');
function markValueSection() {
  for (const directory of sectionDirectories) {
    const links = [...directory.querySelectorAll('a')];
    const active = links.find((link) => link.pathname === location.pathname && link.hash === location.hash) ??
      links.find((link) => link.hasAttribute('data-default'));
    for (const link of links) {
      if (link === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
}
window.addEventListener('hashchange', markValueSection);
markValueSection();

const templateDialog = document.querySelector('.val-template-dialog');
const identityForm = document.getElementById('value-template-form');
const identityStatus = document.getElementById('value-template-status');
for (const button of document.querySelectorAll('[data-role]')) {
  button.addEventListener('click', () => {
    if (button.dataset.role) identityForm.elements.role.value = button.dataset.role;
    if (button.dataset.before) identityForm.elements.before.value = button.dataset.before;
    if (button.dataset.after) identityForm.elements.after.value = button.dataset.after;
    identityStatus.textContent = '';
    templateDialog.showModal();
  });
}
identityForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const { role, before, after } = Object.fromEntries(new FormData(identityForm));
  if (!before.trim() || !after.trim()) {
    identityStatus.textContent = '请填写两处留白。';
    return;
  }

  const phrase = `今天我是${role}：说好${before.trim()}，还是${after.trim()}了。`;
  try {
    await navigator.clipboard.writeText(phrase);
    identityStatus.textContent = '已复制。' + phrase;
  } catch {
    identityStatus.textContent = phrase;
  }
});
