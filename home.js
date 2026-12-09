function findDialog(id) {
  const dialog = document.getElementById(id);
  return dialog instanceof HTMLDialogElement && dialog.classList.contains('brand-dialog') ? dialog : null;
}

function showBrandDialog(dialog) {
  if (dialog.open) return;
  dialog.showModal();
  dialog.querySelector('.brand-dialog-content').scrollTop = 0;
}

for (const trigger of document.querySelectorAll('[data-dialog]')) {
  trigger.addEventListener('click', event => {
    const dialog = findDialog(trigger.dataset.dialog);
    if (!dialog) return;
    event.preventDefault();
    showBrandDialog(dialog);
  });
}

for (const dialog of document.querySelectorAll('.brand-dialog')) {
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

function openBookmarkedDialog() {
  const dialog = findDialog(location.hash.slice(1));
  if (dialog) showBrandDialog(dialog);
}

window.addEventListener('hashchange', openBookmarkedDialog);
openBookmarkedDialog();
