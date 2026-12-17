const impactPopupMode = window.matchMedia('(max-width: 760px), (hover: none)');
const impactDialog = document.getElementById('impact-dialog');
const impactTitle = impactDialog.querySelector('h3');
const impactPhoto = impactDialog.querySelector('figure');
const impactDetail = impactDialog.querySelector('.impact-dialog-detail');

for (const card of document.querySelectorAll('.impact-card')) {
  const frame = card.querySelector('.impact-frame');
  const trigger = card.querySelector('.impact-story-trigger');
  const detail = card.querySelector('.impact-story-detail');
  const heading = card.querySelector('h3');
  let pinned = false;

  function reveal(open) {
    detail.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
  }

  function updateMode() {
    pinned = false;
    reveal(false);
    trigger.setAttribute('aria-controls', impactPopupMode.matches ? impactDialog.id : detail.id);
    if (impactPopupMode.matches) {
      trigger.removeAttribute('aria-expanded');
      trigger.setAttribute('aria-haspopup', 'dialog');
    } else {
      trigger.removeAttribute('aria-haspopup');
    }
  }

  frame.addEventListener('pointerenter', () => {
    if (!impactPopupMode.matches) reveal(true);
  });
  frame.addEventListener('pointerleave', () => {
    if (!pinned && !frame.contains(document.activeElement)) reveal(false);
  });
  frame.addEventListener('focusin', () => {
    if (!impactPopupMode.matches) reveal(true);
  });
  frame.addEventListener('focusout', event => {
    if (!frame.contains(event.relatedTarget) && !frame.matches(':hover')) {
      pinned = false;
      reveal(false);
    }
  });
  frame.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !detail.hidden) {
      pinned = false;
      trigger.focus();
      reveal(false);
    }
  });
  trigger.addEventListener('click', () => {
    if (!impactPopupMode.matches) {
      pinned = !pinned;
      reveal(pinned);
      return;
    }
    impactTitle.textContent = heading.textContent;
    impactPhoto.replaceChildren(frame.querySelector('img').cloneNode());
    impactDetail.replaceChildren(...Array.from(detail.children, node => node.cloneNode(true)));
    impactDialog.showModal();
  });
  impactPopupMode.addEventListener('change', updateMode);
  updateMode();
}

impactDialog.addEventListener('click', event => {
  if (event.target === impactDialog || event.target.closest('a[href^="#"]')) impactDialog.close();
});
impactPopupMode.addEventListener('change', () => {
  if (impactDialog.open) impactDialog.close();
});
