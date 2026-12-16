const $ = selector => document.querySelector(selector);
const portrait = $('figure img');
const still = $('figure canvas');
const toggle = $('.portrait-toggle');
function setPortraitMotion(playing) {
 portrait.hidden = !playing;
 still.hidden = playing;
 toggle.classList.toggle('play', !playing);
 toggle.setAttribute('aria-label', playing ? 'Pause animation' : 'Play animation');
}
function enablePortraitControls() {
 still.getContext('2d').drawImage(portrait, 0, 0);
 toggle.hidden = false;
 toggle.onclick = () => setPortraitMotion(portrait.hidden);
 setPortraitMotion(!matchMedia('(prefers-reduced-motion: reduce)').matches);
}
if (portrait.naturalWidth && portrait.complete) enablePortraitControls();
else portrait.addEventListener('load', enablePortraitControls, {once:true});
const series = (n,draw) => Array.from({length:n},(_,i)=>draw(i)).join('');
$('.waves').innerHTML = series(42,i=>`<path d="M-10 ${340+i*3} C380 ${460+i*2} 320 ${40+9*i} 650 ${160+6*i} S920 ${50+i*5} 1070 ${45+i*5}"/>`);
const illustrations = {
 market:series(9,i=>`<path opacity=".18" d="M20 ${26+14*i}h208"/>`)+
 series(16,i=>`<path opacity=".15" d="M${26+13*i} 20v129"/>`)+
 series(29,i=>`<path opacity=".25" stroke-width="4" d="M${26+7*i} 145v-${8+Math.sin(i*7)**2*21}"/>`)+
 '<path d="M22 112l10 -9 5 4 10 -18 6 10 8 -4 8 4 8 -19 6 4 6 -16 9 -7 6 8 6 -3 8 16 8 -6 8 12 6 -3 8 -16 7 4 6 -11 8 1 8 -21 8 9 6 -4 7 14 7 -4 8 -14 7 5 9 -17" stroke-width="2"/><circle cx="219" cy="31" r="3" fill="currentColor"/>',
 pitch:'<rect x="23" y="19" width="204" height="130"/><path d="M125 19v130M23 48h34v72H23M227 48h-34v72h34"/><circle cx="125" cy="84" r="22"/>'+
 [[40,84],[76,34],[76,66],[76,102],[76,134],[122,47],[108,84],[122,121],[163,39],[187,84],[163,129]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="currentColor"/>`).join(''),
 housing:series(9,i=>`<path d="M${23+i*20} 138v-${45+i*4}l20 -18 20 18v${45+i*4}z" opacity=".8"/>`)
};
for(const [key,art] of Object.entries(illustrations)) $('.'+key).innerHTML='<svg viewBox="0 0 250 168" aria-hidden="true">'+art+'</svg>';
for(const item of [...$('#papers').children].slice(0,2)) $('#selection').append(item.cloneNode(true));
const projects=[
 ['PolyTimeSeriesMetrics','Polymarket Soccer Match Recorder','I built a tool to record live order books and trades during soccer matches for my research on prediction markets.'],
 ['ModelParameters_Turkey','Macroeconomic Models of Türkiye','An interactive literature review of macroeconomic models and the parameters researchers use to study the Turkish economy.'],
 ['gold-miner-bargaining-game','Gold Miner Bargaining Game','An interactive bargaining experiment designed to collect data on how players negotiate.']
];
$('#tools').innerHTML=projects.map(([slug,title,description],i)=>`<article><small>0${i+1}</small><div><h3>${title}</h3><p>${description}</p><div class="links"><a href="https://halilozt.github.io/${slug}/${i===1?'?lang=en':''}">Open project ↗</a><a href="https://github.com/HalilOzt/${slug}">GitHub ↗</a></div></div></article>`).join('');
function menu(open){
 $('nav').classList.toggle('open',open);
 $('.menu').setAttribute('aria-expanded',open);
}
$('.menu').onclick=()=>menu(!$('nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape') menu(false)});
$('header').addEventListener('click',e=>{if(e.target.closest('a')) menu(false)});
function navigate(){
 const sections=[...document.querySelectorAll('main>section')];
 const active=sections.find(s=>'#'+s.id===location.hash)||sections[0];
 sections.forEach(s=>s.hidden=s!==active);
 for(const a of document.querySelectorAll('nav a')){
  if(a.hash==='#'+active.id){
   a.setAttribute('aria-current','page');
   document.title='Halil Ozturk | '+(active.id==='about'?'Economics':a.textContent);
  }else a.removeAttribute('aria-current');
 }
 menu(false);
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',navigate);
navigate();
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',event=>{if(a.hash===location.hash){event.preventDefault();window.scrollTo(0,0)}}));
const shelf = $('.shelf');
const viewer = $('dialog');
const books = Array.from(shelf.children);
let current = 0;
function arrange() {
 books.forEach((book,i)=>{
  const tilt = ((i*41+3)%25)-12;
  book.style.setProperty('--tilt',tilt+'deg');
  book.style.setProperty('--offset',((i*17+7)%29-14)+'%');
  book.style.setProperty('--size',0.85+((i*13)%19)/100);
  book.style.setProperty('--shift',((i*11)%9-4)+'%');
 });
 shelf.replaceChildren(...books);
}
function displayBook(i){
 current=(i+books.length)%books.length;
 const book=books[current];
 $('dialog img').src=book.querySelector('img').src;
 $('#book-title').textContent=book.dataset.title;
 $('#author').textContent=book.dataset.author;
 $('.pager span').textContent=(current+1)+' / '+books.length;
 if(!viewer.open) viewer.showModal();
}
arrange();
shelf.addEventListener('click',e=>{
 const book=e.target.closest('.book');
 if(book) displayBook(books.indexOf(book));
});
$('#shuffle').onclick=()=>{
 for(let i=books.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [books[i],books[j]]=[books[j],books[i]];
 }
 arrange();
};
$('#prev').onclick=()=>displayBook(current-1);
$('#next').onclick=()=>displayBook(current+1);
$('#close').onclick=()=>viewer.close();
viewer.onkeydown=e=>{
 if(e.key==='ArrowLeft') displayBook(current-1);
 if(e.key==='ArrowRight') displayBook(current+1);
};
viewer.onclick=e=>{if(e.target===viewer) viewer.close()};
window.addEventListener('hashchange',()=>viewer.close());
