let roleSource;
let roleModalRequest = 0;

function fetchRoleProfiles() {
  roleSource ??= fetch('/cfl-dual-koi-brand-site/role-cards.html').then((response) => {
    if (!response.ok) throw new Error('Role profiles could not be loaded');
    return response.text();
  }).then((content) => new DOMParser().parseFromString(content, 'text/html')).catch((error) => {
    roleSource = undefined;
    throw error;
  });
  return roleSource;
}

async function openRoleProfile(link) {
  const id = link.dataset.roleCard;
  const request = ++roleModalRequest;
  let dialog = document.getElementById(id);
  if (!dialog) {
    const source = await fetchRoleProfiles();
    if (request !== roleModalRequest) return;
    dialog = source.getElementById(`profile-${id}`)?.content.firstElementChild.cloneNode(true);
    if (!dialog) throw new Error('Role profile is missing');
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    document.body.append(dialog);
  }
  if (!dialog.open) {
    dialog.showModal();
    dialog.addEventListener('close', () => link.focus({ preventScroll: true }), { once: true });
    dialog.querySelector('.brand-dialog-content').scrollTop = 0;
  }
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-role-card]');
  if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  openRoleProfile(link).catch(() => { location.href = link.href; });
});
