const personalMedia={"bowling":"media/bowling.webp","lab":"media/lab.webp","atlanta":"media/atlanta.webp","team":"media/team.webp","ted":"media/ted.webp","graduation":"media/graduation.webp","boat":"media/boat.webp","stadium":"media/stadium.webp","beach":"media/beach.webp","cricket2":"media/cricket2.webp","stage":"media/stage.webp","setup":"media/setup.webp","lab2":"media/lab2.webp","grad2":"media/grad2.webp","diwali":"media/diwali.webp","friends":"media/friends.webp","halloween":"media/halloween.webp","portrait":"media/portrait.webp","cad":"media/cad.webp","cfd":"media/cfd.webp"};
const photoItems=[["bowling","On the field","Cricket","Hong Kong U19 · Match photography","wide"],["lab","Hands-on physics","Building","Experimental setup",""],["atlanta","Atlanta after dark","Life","Georgia",""],["team","Representing Hong Kong","Cricket","U19 team lineup","wide"],["ted","Behind TEDxWIS","Leadership","West Island School · 2026",""],["graduation","A chapter closes","Leadership","West Island School · 2026",""],["boat","Out on the water","Life","Time away from the desk","tall"],["stadium","Game night","Life","Georgia Tech","tall"],["beach","Somewhere slower","Life","A moment away",""],["cricket2","Between deliveries","Cricket","Hong Kong U19",""],["stage","Before the talks","Leadership","TEDxWIS 2026","tall"],["setup","The experiment","Building","Physics apparatus and measurements",""],["lab2","Testing the setup","Building","Hands-on experimentation","tall"],["grad2","Graduation day","Leadership","West Island School",""],["diwali","Diwali at school","Life","West Island School",""],["friends","Good company","Life","Friends",""],["halloween","Halloween","Life","October 2026",""]];
let category='All',visiblePhotos=photoItems.slice(),photoIndex=0;
const filters=['All','Cricket','Building','Leadership','Life'];
function gallery(){visiblePhotos=photoItems.filter(p=>category==='All'||p[2]===category);$('photoFilters').innerHTML=filters.map(c=>`<button data-category="${esc(c)}" aria-pressed="${c===category}">${esc(c)}</button>`).join('');$('photoCount').textContent=String(visiblePhotos.length).padStart(2,'0')+' / FRAMES';const tiles=visiblePhotos.map((p,i)=>`<button class="photo-tile ${esc(p[4])}" data-photo="${i}" aria-label="View ${esc(p[1])}"><img src="${personalMedia[p[0]]}" alt="${esc(p[1])}" loading="lazy"><span class="photo-label"><strong>${esc(p[1])}</strong><small>${esc(p[3])}</small></span></button>`);
 const spreads = [];
 for (let i = 0; i < tiles.length; i += 3) {
   spreads.push('<div class="photo-spread">' + tiles.slice(i, i + 3).join('') + '</div>');
 }
 $('photoGrid').innerHTML = spreads.join('');
}
function showPhoto(i){photoIndex=(i+visiblePhotos.length)%visiblePhotos.length;const p=visiblePhotos[photoIndex];$('photoFull').src=personalMedia[p[0]];$('photoFull').alt=p[1];$('photoTitle').textContent=p[1];$('photoCaption').textContent=p[3];if(!$('photoDialog').open)$('photoDialog').showModal()}
$('photoFilters').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(b){category=b.dataset.category;gallery();$('photoFilters').querySelector('[aria-pressed=true]').focus()}});$('photoGrid').addEventListener('click',e=>{const b=e.target.closest('[data-photo]');if(b)showPhoto(+b.dataset.photo)});const viewer = $('photoDialog');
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
gallery();
