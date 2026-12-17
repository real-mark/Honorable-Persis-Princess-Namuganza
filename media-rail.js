const rail = document.querySelector('.media-rail');
const controls = document.querySelector('.media-controls');
const previous = controls.querySelector('[data-media-prev]');
const nextMedia = controls.querySelector('[data-media-next]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function updateMediaControls() {
  controls.hidden = rail.scrollWidth - rail.clientWidth <= 2;
  previous.disabled = rail.scrollLeft <= 1;
  nextMedia.disabled = rail.scrollWidth - rail.clientWidth - rail.scrollLeft <= 2;
}

function stepMedia(direction) {
  const [first, second] = rail.children;
  if (!second) return;
  const step = second.offsetLeft - first.offsetLeft;
  rail.scrollBy({left: direction * step, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
}

previous.addEventListener('click', () => stepMedia(-1));
nextMedia.addEventListener('click', () => stepMedia(1));
rail.addEventListener('scroll', updateMediaControls, {passive: true});
new ResizeObserver(updateMediaControls).observe(rail);

for (const image of rail.querySelectorAll('img')) {
  const hideMissingThumbnail = () => { if (!image.naturalWidth) image.hidden = true; };
  image.addEventListener('error', hideMissingThumbnail);
  if (image.complete) hideMissingThumbnail();
}

let drag = null;
let suppressClick = false;
rail.addEventListener('pointerdown', event => {
  if (controls.hidden || event.pointerType !== 'mouse' || event.button !== 0) return;
  suppressClick = false;
  drag = {pointer: event.pointerId, x: event.clientX, left: rail.scrollLeft};
});
rail.addEventListener('pointermove', event => {
  if (!drag || event.pointerId !== drag.pointer) return;
  const delta = event.clientX - drag.x;
  if (!rail.classList.contains('is-dragging') && Math.abs(delta) < 6) return;
  rail.classList.add('is-dragging');
  rail.setPointerCapture(event.pointerId);
  rail.scrollLeft = drag.left - delta;
  suppressClick = true;
});
function endMediaDrag() {
  drag = null;
  if (!rail.classList.contains('is-dragging')) return;
  const [first, second] = rail.children;
  if (!second) return;
  const step = second.offsetLeft - first.offsetLeft;
  const destination = Math.round(rail.scrollLeft / step) * step;
  rail.classList.remove('is-dragging');
  rail.scrollTo({left: destination, behavior: 'instant'});
}
window.addEventListener('pointerup', endMediaDrag);
rail.addEventListener('pointercancel', endMediaDrag);
rail.addEventListener('dragstart', event => event.preventDefault());
rail.addEventListener('click', event => {
  if (suppressClick && event.detail > 0) event.preventDefault();
  suppressClick = false;
}, true);
updateMediaControls();
