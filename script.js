const LETTER_PAGES = [
  `Happy 2nd Monthsary,

I just want to take this moment to say how sorry I am for the times I've fallen short, for the moments when I may have made things difficult, and for the times when I failed to understand you the way I should have. I'm sorry for the times when my emotions get the best of me, for the things I say without thinking, and for the moments when I unintentionally make you feel unappreciated and unloved. I know I'm not always easy to understand, and I know there are still a lot of things I need to learn and improve about myself. But please know that I'm always willing to learn, grow, and become better, not only for myself but also for us. I know that I am not that perfect girlfriend of yours, but I hope you know that I'm trying to be the best of the best para sa atoa duha. I am sorry if nay sometimes nga dili mo mafeel akong love, klen. I am sorry if nay sometimes nga mafeel nimo nga nagbag-o ko or nay changes sa akoa or between us. I am sorry for that. But I promise walay nagbag-o everyday; still the same. Palangga kaayo tika, klen.`,
  `At the same time, I want you to know how genuinely grateful I am for you. Thank you for being here, for choosing to stay, for your patience, understanding, and for all the little things you do that sometimes I might not even notice or acknowledge enough to say thank you for every detail and everything you do for me.

Thank you for making time for me despite how busy life gets, especially ga-on work ka. Thank you kay bisan ing-ana imong schedule, ga make jud ka'g time sakoa. Thank you kay bisan kapoy ka gikan sa imong ginabuhat, dili ka ko ginapasagdan. Thank you for the conversations, the laughter, the memories, the simple moments, and even the ordinary days that become special just because I get to spend them with you. I appreciate every effort you make, even those things you probably think are nothing. Believe me, they mean more to me than you know.

Kani nga thank you nako sa imoha, klen, kulang pa jud kaayo ni. Dili na nako ma-isa-isa tanan, but I hope you know that I always appreciate all the things you do, even if it's small or big.`,
  `I hope you never doubt how much I appreciate you. I'm thankful that I get to know you beyond the things everyone else sees. I'm thankful for the opportunity to understand you, to learn about your thoughts, your dreams, your little habits, and even the parts of you that you don't always show to other people. I want you to feel that you are appreciated, heard, understood, and valued. I may not always be good at expressing these things, but I hope my actions will eventually speak for the feelings I sometimes struggle to put into words.

And lastly, I just want to remind you how much I love you. Maybe I don't always say it in the best way, and maybe there are days when I struggle to show it properly, but my feelings for you are genuine. I love you not only because of the happiness you bring into my life, but also because of the person you are. Promise, klen, dili nako ma-explain how kind you are and how generous you are. Love kaayo nako kung unsa ug kinsa ka, klen. And I love getting to know you more, spending time with you, making memories with you, and discovering new things about you as time goes by. I love the little things about us, even the simplest and most random moments.`,
  `I don't expect us to have everything figured out. I know there will be misunderstandings, difficult days, and moments when we won't see things the same way. But I hope we continue to choose understanding over pride, communication over silence, and patience over giving up. I want us to grow individually while also growing together. I want to be someone who brings you peace, supports you, celebrates your achievements, and reminds you that you don't have to go through everything alone.

I hope you know that I'm proud of you, even for the things you don't give yourself enough credit for. I hope you never feel like your efforts go unnoticed because I see them, and I appreciate them. I may not be able to give you everything, but I promise to give you sincerity, honesty, understanding, and all the love I can give.

Happy monthsary, my klen! ♡`,
];

const LETTER =
  'Happy 2nd monthsary, my love. Two months in, and I still smile when I see your name. I put your favorite song here for you. I hope we get to add many more months to this little place.';
const PHOTOS = [
  ['assets/pictures.webp', 'our favorite memory'],
  ['', 'a favorite day'],
  ['', 'just us'],
]; // [file name, caption]
const SONG_FILE = 'assets/heaven.mp3';
const $ = (s) => document.querySelector(s),
  env = $('#env'),
  dlg = $('dialog');
let busy = false,
  on = false;

const audio = $('#audio');
audio.volume = +$('#vol').value / 100;

audio.addEventListener('play', () => {
  musicStarted = true;
  playing(true);
  syncMiniPlayer();
  $('#miniPlay').textContent = '⏸︎';
  $('#miniPlay').setAttribute('aria-label', 'Pause');
});
audio.addEventListener('pause', () => {
  playing(false);
  $('#miniPlay').textContent = '▶︎';
  $('#miniPlay').setAttribute('aria-label', 'Play');
});
audio.addEventListener('ended', () => playing(false));

env.onclick = () => {
  if (busy) return;
  busy = true;
  env.classList.remove('wiggle');
  env.classList.add('open');
  setTimeout(() => {
    $('#s1').hidden = true;
    $('#s2').hidden = false;
    animateSection($('#s2'), 'section-enter');
    scrollTo(0, 0);
  }, 2400);
};
$('#reseal').onclick = () => {
  busy = false;
  env.className = 'wiggle';
  $('#s2').hidden = true;
  $('#s1').hidden = false;
  scrollTo(0, 0);
};
const clock = (s) =>
  Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
const lines = LYRICS.trim()
  .split('\n')
  .filter(Boolean)
  .map((t) => {
    const m = t.match(/^\[(\d+):(\d+(?:\.\d+)?)\]\s*(.*)/);
    return m ? { at: m[1] * 60 + +m[2], text: m[3] } : { text: t };
  });

function showLine(time, length) {
  if (!lines.length) {
    $('#line').textContent = 'Our song, just for you';
    $('#next').textContent = 'Add the words in lyrics.js';
    return;
  }
  let i = 0;
  if (lines[0].at === undefined) {
    if (length)
      i = Math.min(lines.length - 1, Math.floor((time / length) * lines.length));
  } else
    lines.forEach((l, n) => {
      if (l.at <= time) i = n;
    });
  $('#line').textContent = lines[i].text;
  $('#next').textContent = lines[i + 1] ? lines[i + 1].text : '';
}
function playing(v) {
  on = v;
  $('#pp').textContent = v ? '⏸︎' : '▶︎';
  $('#pp').setAttribute('aria-label', v ? 'Pause' : 'Play');
  $('#s3').classList.toggle('playing', v);
}
function music() {
  musicStarted = true;
  $('#s2').hidden = true;
  $('#s3').hidden = false;
  animateSection($('#s3'), 'section-slide');
  $('#miniPlayer').hidden = true;
  scrollTo(0, 0);
  showLine(audio.currentTime, audio.duration || 0);
  if (audio.paused) audio.play().catch(() => {});
}
$('#pp').onclick = () => {
  on ? audio.pause() : audio.play().catch(() => {});
};
$('#rw').onclick = () => {
  if (Number.isFinite(audio.duration)) {
    audio.currentTime = Math.max(0, audio.currentTime - 10);
  }
};
$('#ff').onclick = () => {
  if (Number.isFinite(audio.duration)) {
    audio.currentTime = Math.min(audio.duration, audio.currentTime + 10);
  }
};
$('#seek').oninput = (e) => {
  if (Number.isFinite(audio.duration)) {
    audio.currentTime = (audio.duration * e.target.value) / 100;
  }
};
$('#vol').oninput = (e) => {
  audio.volume = e.target.value / 100;
};
$('#miniPlay').onclick = () => {
  on ? audio.pause() : audio.play().catch(() => {});
};
$('#miniSeek').oninput = (e) => {
  if (Number.isFinite(audio.duration)) {
    audio.currentTime = (audio.duration * e.target.value) / 100;
  }
};
$('#home').onclick = () => {
  $('#s3').hidden = true;
  $('#s2').hidden = false;
  animateSection($('#s2'), 'section-enter');
  scrollTo(0, 0);
};
setInterval(() => {
  const t = audio.currentTime,
    d = audio.duration;
  if (!d) return;
  $('#now').textContent = clock(t);
  $('#left').textContent = '-' + clock(d - t);
  $('#seek').value = (t / d) * 100;
  $('#miniSeek').value = (t / d) * 100;
  showLine(t, d);
}, 250);

function open(html) {
  $('#body').innerHTML = html;
  dlg.showModal();
}
document.querySelectorAll('.item').forEach(
  (b) =>
    (b.onclick = () => {
      const k = b.dataset.k;
      if (k === 'music') return music();
      if (k === 'letter') {
        letterPageIndex = 0;
        $('#s2').hidden = true;
        $('#s5').hidden = false;
        animateSection($('#s5'), 'section-enter');
        renderLetterPage();
        syncMiniPlayer();
        scrollTo(0, 0);
        return;
      }
      $('#flash').className = '';
      void $('#flash').offsetWidth;
      $('#flash').className = 'go';
      setTimeout(() => {
        $('#s2').hidden = true;
        $('#s4').hidden = false;
        animateSection($('#s4'), 'section-enter');
        scrollTo(0, 0);
      }, 200);
    }),
);
$('#shut').onclick = () => dlg.close();
$('#photosBack').onclick = () => {
  $('#galleryFullscreen').hidden = true;
  $('#s4').hidden = true;
  $('#s2').hidden = false;
  animateSection($('#s2'), 'section-enter');
  scrollTo(0, 0);
};
$('#letterBack').onclick = () => {
  $('#s5').hidden = true;
  $('#s2').hidden = false;
  syncMiniPlayer();
  scrollTo(0, 0);
};

let letterPageIndex = 0;

function renderLetterPage(direction = 0) {
  const page = $('#letterPage');
  const turning = $('#turningPage');
  const text = LETTER_PAGES[letterPageIndex];

  page.classList.remove('turn-left', 'turn-right');
  turning.className = 'turning-page';
  turning.innerHTML = page.innerHTML;

  if (direction !== 0) {
    turning.classList.add(direction > 0 ? 'flip-next' : 'flip-prev');
  }

  if (direction !== 0) {
    setTimeout(() => {
      $('#letterTitle').textContent = letterPageIndex === 0 ? 'Happy 2nd Monthsary' : 'For you';
      $('#letterText').textContent = text;
    }, 280);
    setTimeout(() => {
      turning.className = 'turning-page';
      turning.innerHTML = '';
    }, 760);
  } else {
    $('#letterTitle').textContent = 'Happy 2nd Monthsary';
    $('#letterText').textContent = text;
  }

  $('#letterPageCount').textContent = `Page ${letterPageIndex + 1} of ${LETTER_PAGES.length}`;
  $('#letterPrev').disabled = letterPageIndex === 0;
  $('#letterNext').disabled = letterPageIndex === LETTER_PAGES.length - 1;
}
$('#letterPrev').onclick = () => {
  if (letterPageIndex === 0) return;
  letterPageIndex -= 1;
  renderLetterPage(-1);
};
$('#letterNext').onclick = () => {
  if (letterPageIndex === LETTER_PAGES.length - 1) return;
  letterPageIndex += 1;
  renderLetterPage(1);
};

const GALLERY = Array.from({ length: 10 }, (_, i) => `assets/${i + 1}.jpg`);
let galleryIndex = 0;

function showGalleryPhoto(index) {
  galleryIndex = (index + GALLERY.length) % GALLERY.length;
  const src = GALLERY[galleryIndex];
  $('#galleryPhoto').src = src;
  $('#galleryPhoto').alt = `Memory ${galleryIndex + 1}`;
  $('#galleryFullPhoto').src = src;
  $('#galleryFullPhoto').alt = `Memory ${galleryIndex + 1}`;
  $('#galleryCount').textContent = `${galleryIndex + 1} / ${GALLERY.length}`;
  $('#galleryFullCount').textContent = `${galleryIndex + 1} / ${GALLERY.length}`;

  document.querySelectorAll('.gallery-thumb').forEach((thumb, i) => {
    thumb.classList.toggle('active', i === galleryIndex);
    thumb.setAttribute('aria-current', i === galleryIndex ? 'true' : 'false');
  });
}

function buildGalleryThumbs() {
  $('#galleryThumbs').innerHTML = GALLERY.map((src, i) =>
    `<button class="gallery-thumb${i === 0 ? ' active' : ''}" type="button" data-index="${i}" aria-label="View memory ${i + 1}" aria-current="${i === 0 ? 'true' : 'false'}"><img src="${src}" alt="Memory ${i + 1}"></button>`
  ).join('');
  document.querySelectorAll('.gallery-thumb').forEach((thumb) => {
    thumb.onclick = () => showGalleryPhoto(+thumb.dataset.index);
  });
}

buildGalleryThumbs();
$('#galleryPrev').onclick = () => showGalleryPhoto(galleryIndex - 1);
$('#galleryNext').onclick = () => showGalleryPhoto(galleryIndex + 1);
$('#galleryFullPrev').onclick = () => showGalleryPhoto(galleryIndex - 1);
$('#galleryFullNext').onclick = () => showGalleryPhoto(galleryIndex + 1);
$('#galleryView').onclick = () => {
  $('#galleryFullscreen').hidden = false;
  showGalleryPhoto(galleryIndex);
};
$('#galleryClose').onclick = () => {
  $('#galleryFullscreen').hidden = true;
  $('#galleryFullPrev').hidden = false;
  $('#galleryFullNext').hidden = false;
  showGalleryPhoto(galleryIndex);
};
$('#bannerView').onclick = () => {
  $('#galleryFullPhoto').src = 'assets/pictures.webp';
  $('#galleryFullPhoto').alt = 'Our favorite memory';
  $('#galleryFullCount').textContent = 'Our favorite memory';
  $('#galleryFullPrev').hidden = true;
  $('#galleryFullNext').hidden = true;
  $('#galleryFullscreen').hidden = false;
};

let galleryTouchStart = 0;
$('#galleryView').onpointerdown = (event) => galleryTouchStart = event.clientX;
$('#galleryView').onpointerup = (event) => {
  const distance = event.clientX - galleryTouchStart;
  if (Math.abs(distance) > 45) showGalleryPhoto(galleryIndex + (distance < 0 ? 1 : -1));
};

document.addEventListener('keydown', (event) => {
  if ($('#s4').hidden) return;
  if (!$('#galleryFullscreen').hidden) {
    if (event.key === 'Escape') $('#galleryFullscreen').hidden = true;
  }
  if (event.key === 'ArrowLeft') showGalleryPhoto(galleryIndex - 1);
  if (event.key === 'ArrowRight') showGalleryPhoto(galleryIndex + 1);
});

let musicStarted = false;

function syncMiniPlayer() {
  const mini = $('#miniPlayer');
  mini.hidden = !$('#s3').hidden || !musicStarted;
}

function animateSection(section, variant = 'section-enter') {
  section.classList.remove('section-enter', 'section-slide');
  void section.offsetWidth;
  section.classList.add(variant);
}
