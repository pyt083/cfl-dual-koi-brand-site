const festivalDialog = document.querySelector('.vf-detail-dialog');
for (const trigger of document.querySelectorAll('[data-vf-detail]')) {
  trigger.addEventListener('click', () => {
    festivalDialog.querySelector('h2').textContent = trigger.dataset.vfDetail;
    festivalDialog.querySelector('p').textContent = trigger.dataset.vfDescription;
    festivalDialog.showModal();
  });
}

const festivalMobileMenu = document.querySelector('.vf-mobile-menu');
festivalMobileMenu.addEventListener('click', (event) => {
  if (event.target.closest('a')) festivalMobileMenu.open = false;
});
festivalMobileMenu.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && festivalMobileMenu.open) {
    festivalMobileMenu.open = false;
    festivalMobileMenu.querySelector('summary').focus();
  }
});

function revealFestivalTarget() {
  const target = document.getElementById(location.hash.slice(1));
  const plan = target?.closest('.vf-plan');
  if (plan && !plan.open) {
    plan.open = true;
    target.scrollIntoView({ block: 'start' });
  }
}
window.addEventListener('hashchange', revealFestivalTarget);
revealFestivalTarget();
