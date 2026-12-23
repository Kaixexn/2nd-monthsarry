// EDIT HERE
const LETTER="Happy 2nd monthsary, my love. Two months in, and I still smile when I see your name. I put your favorite song here for you. I hope we get to add many more months to this little place.";
const PHOTOS=[["","our first photo"],["","a favorite day"],["","just us"]]; // [file name, caption]
// Paste the YouTube link of "Heaven" by Bryan Adams between the quotes
const SONG_LINK="";
const $=s=>document.querySelector(s),env=$('#env'),dlg=$('dialog');
let busy=false,on=false;
env.onclick=()=>{if(busy)return;busy=true;env.classList.remove('wiggle');env.classList.add('open');setTimeout(()=>{$('#s1').hidden=true;$('#s2').hidden=false;scrollTo(0,0)},1500)};
$('#reseal').onclick=()=>{if(on)music();busy=false;env.className='wiggle';$('#s2').hidden=true;$('#s1').hidden=false;scrollTo(0,0)};
// MUSIC: the record opens the YouTube player and spins while it is open
function music(){
  const id=(SONG_LINK.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/)||[])[1];
  if(!id){window.open('https://www.youtube.com/results?search_query=Bryan+Adams+Heaven+official','_blank','noopener');return}
  on=!on;
  const p=$('#player'),b=$('[data-k=music]');
  p.hidden=!on;
  p.innerHTML=on?`<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1" title="Heaven by Bryan Adams" allow="autoplay; encrypted-media" allowfullscreen></iframe>`:'';
  b.classList.toggle('playing',on);b.setAttribute('aria-pressed',on);
  $('#state').textContent=on?'Tap to stop':'Play our song';
}
function open(html){$('#body').innerHTML=html;dlg.showModal()}
document.querySelectorAll('.item').forEach(b=>b.onclick=()=>{const k=b.dataset.k;
if(k==='music')return music();
if(k==='letter')return open(`<h2>For you</h2><p>${LETTER}</p>`);
$('#flash').className='';void $('#flash').offsetWidth;$('#flash').className='go';
setTimeout(()=>open(`<h2>Our moments</h2><div class="prints">${PHOTOS.map(([f,c])=>`<figure>${f?`<img src="${f}" alt="${c}">`:'<div>add photo</div>'}<figcaption>${c}</figcaption></figure>`).join('')}</div>`),200)});
$('#shut').onclick=()=>dlg.close();
