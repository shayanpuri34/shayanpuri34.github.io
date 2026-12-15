const viewer = document.getElementById('photoDialog');
const fullPhoto = document.getElementById('photoFull');
const prints = document.querySelectorAll('.print');
const filters = document.getElementById('photoFilters');

filters.addEventListener('click', event => {
  const selected = event.target.closest('[data-category]');
  if (!selected) return;
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
  let count = 0;
  for (const print of prints) {
    print.hidden = selected.dataset.category !== 'All' && print.dataset.section !== selected.dataset.category;
    if (!print.hidden) count++;
  }
  document.getElementById('photoCount').textContent = count + ' / FRAMES';
});

document.getElementById('photoGrid').addEventListener('click', event => {
  const print = event.target.closest('.print');
  if (!print) return;
  const thumbnail = print.querySelector('img');
  fullPhoto.src = thumbnail.src;
  fullPhoto.alt = thumbnail.alt;
  viewer.showModal();
});

async function dismissPhoto() {
  if (!viewer.open || viewer.classList.contains('closing')) return;
  viewer.classList.add('closing');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    await viewer.animate([{opacity:1},{opacity:0,transform:'translateY(5px)'}],{duration:160,easing:'ease-in'}).finished;
  viewer.close();
  viewer.classList.remove('closing');
}
$('photoClose').onclick=dismissPhoto;
viewer.addEventListener('cancel',e=>{e.preventDefault();dismissPhoto()});
viewer.addEventListener('click',e=>{if(e.target===viewer)dismissPhoto()});
