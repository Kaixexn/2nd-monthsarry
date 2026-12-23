const LETTER =
  'Happy 2nd monthsary, my love. Two months in, and I still smile when I see your name. I put your favorite song here for you. I hope we get to add many more months to this little place.';
const PHOTOS = [
  ['', 'our first photo'],
  ['', 'a favorite day'],
  ['', 'just us'],
]; // [file name, caption]
const SONG_LINK = 'https://www.youtube.com/watch?v=vf3zFvcKQkw';
const $ = (s) => document.querySelector(s),
  env = $('#env'),
  dlg = $('dialog');
let busy = false,
  on = false;
env.onclick = () => {
  if (busy) return;
  busy = true;
  env.classList.remove('wiggle');
  env.classList.add('open');
  setTimeout(() => {
    $('#s1').hidden = true;
    $('#s2').hidden = false;
    scrollTo(0, 0);
  }, 1500);
};
$('#reseal').onclick = () => {
  busy = false;
  env.className = 'wiggle';
  $('#s2').hidden = true;
  $('#s1').hidden = false;
  scrollTo(0, 0);
};
const videoId = (SONG_LINK.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/) || [])[1];
let yt,
  ready = false;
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
function makePlayer() {
  yt = new YT.Player('yt', {
    videoId,
    width: '100%',
    height: '100%',
    playerVars: { playsinline: 1, rel: 0 },
    events: {
      onReady: () => {
        ready = true;
        yt.setVolume(+$('#vol').value);
        if (!$('#s3').hidden) yt.playVideo();
      },
      onStateChange: (e) => playing(e.data === 1),
    },
  });
}
function music() {
  $('#s2').hidden = true;
  $('#s3').hidden = false;
  scrollTo(0, 0);
  showLine(0, 0);
  if (!videoId) {
    $('#art').textContent = 'Paste the song link into SONG_LINK in script.js';
    return;
  }
  if (ready) return yt.playVideo();
  if (!window.onYouTubeIframeAPIReady) {
    window.onYouTubeIframeAPIReady = makePlayer;
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    document.head.append(s);
  }
}
$('#pp').onclick = () => {
  if (ready) on ? yt.pauseVideo() : yt.playVideo();
};
$('#rw').onclick = () => {
  if (ready) yt.seekTo(Math.max(0, yt.getCurrentTime() - 10), true);
};
$('#ff').onclick = () => {
  if (ready) yt.seekTo(yt.getCurrentTime() + 10, true);
};
$('#seek').oninput = (e) => {
  if (ready) yt.seekTo((yt.getDuration() * e.target.value) / 100, true);
};
$('#vol').oninput = (e) => {
  if (ready) yt.setVolume(+e.target.value);
};
$('#home').onclick = () => {
  if (ready) yt.pauseVideo();
  $('#s3').hidden = true;
  $('#s2').hidden = false;
  scrollTo(0, 0);
};
setInterval(() => {
  if (!ready || $('#s3').hidden) return;
  const t = yt.getCurrentTime(),
    d = yt.getDuration();
  if (!d) return;
  $('#now').textContent = clock(t);
  $('#left').textContent = '-' + clock(d - t);
  $('#seek').value = (t / d) * 100;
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
      if (k === 'letter') return open(`<h2>For you</h2><p>${LETTER}</p>`);
      $('#flash').className = '';
      void $('#flash').offsetWidth;
      $('#flash').className = 'go';
      setTimeout(
        () =>
          open(
            `<h2>Our moments</h2><div class="prints">${PHOTOS.map(([f, c]) => `<figure>${f ? `<img src="${f}" alt="${c}">` : '<div>add photo</div>'}<figcaption>${c}</figcaption></figure>`).join('')}</div>`,
          ),
        200,
      );
    }),
);
$('#shut').onclick = () => dlg.close();
