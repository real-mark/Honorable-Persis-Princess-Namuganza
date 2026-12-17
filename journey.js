const roadmap = document.querySelector('.journey-roadmap');
const yearLinks = [...roadmap.querySelectorAll('.journey-year')];
const dialog = document.querySelector('.journey-dialog');
const dialogTitle = dialog.querySelector('h3');
const dialogYear = dialog.querySelector('time');
const dialogDetail = dialog.querySelector('.journey-dialog-detail');
let selected = yearLinks[0];

function showSelected() {
  for (const link of yearLinks) {
    const current = link === selected;
    link.toggleAttribute('aria-current', current);
    if (current) link.setAttribute('aria-current', 'true');
    if (mobile.matches) link.setAttribute('aria-haspopup', 'dialog');
    else link.removeAttribute('aria-haspopup');
    document.querySelector(link.hash).hidden = mobile.matches || !current;
  }
}

for (const link of yearLinks) {
  link.addEventListener('click', event => {
    event.preventDefault();
    selected = link;
    showSelected();
    if (!mobile.matches) return;
    const article = document.querySelector(link.hash);
    const year = article.querySelector('time');
    dialogTitle.textContent = article.querySelector('h3').textContent;
    dialogYear.textContent = year.textContent;
    dialogYear.dateTime = year.dateTime;
    dialogDetail.replaceChildren(...[...article.querySelector('.journey-detail').children].map(node => node.cloneNode(true)));
    dialog.showModal();
  });
}

dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
mobile.addEventListener('change', () => {
  if (dialog.open) dialog.close();
  showSelected();
});
showSelected();
