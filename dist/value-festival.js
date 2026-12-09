const festivalDialog = document.querySelector('.vf-detail-dialog');
for (const trigger of document.querySelectorAll('[data-vf-detail]')) {
  trigger.addEventListener('click', () => {
    festivalDialog.querySelector('h2').textContent = trigger.dataset.vfDetail;
    festivalDialog.querySelector('p').textContent = trigger.dataset.vfDescription;
    festivalDialog.showModal();
  });
}

const festivalHeader = document.querySelector('.vf-top');
const festivalMenu = festivalHeader.querySelector('#menu');
const festivalMenuToggle = festivalHeader.querySelector('.menu-toggle');

function setFestivalMenu(open) {
  festivalMenu.classList.toggle('open', open);
  festivalMenuToggle.setAttribute('aria-expanded', String(open));
}

festivalMenuToggle.addEventListener('click', () => {
  setFestivalMenu(!festivalMenu.classList.contains('open'));
});
festivalHeader.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && festivalMenu.classList.contains('open')) {
    setFestivalMenu(false);
    festivalMenuToggle.focus();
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
