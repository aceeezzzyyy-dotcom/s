const $ = s => document.querySelector(s);
const audio = $('#audio'), video = $('video'), play = $('#play'), popup = $('#popup');

function show(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === id));
  if (id !== 'video') video.pause();
  scrollTo(0, 0);
}
// The phone or browser Back button also moves between surprises
function go(id) { history.pushState(id, ''); show(id); }
history.replaceState('welcome', '');
addEventListener('popstate', e => show(e.state || 'welcome'));
$('#open').onclick = () => go('menu');
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));

document.querySelectorAll('.gift').forEach(g => g.onclick = () => {
  g.classList.add('open');
  setTimeout(() => { $('#msg').textContent = g.dataset.msg; popup.showModal(); }, 500);
});
$('#ok').onclick = () => popup.close();
popup.onclose = () => document.querySelectorAll('.gift').forEach(g => g.classList.remove('open'));

$('#envelope').onclick = e => {
  const env = e.currentTarget;
  env.classList.add('opening');
  setTimeout(() => { env.hidden = true; $('#paper').hidden = false; }, 600);
};

const fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
play.onclick = () => audio.paused ? audio.play() : audio.pause();
audio.onplay = () => { video.pause(); play.textContent = '❚❚ Pause'; $('.player').classList.add('playing'); };
audio.onpause = () => { play.textContent = '▶ Play'; $('.player').classList.remove('playing'); };
video.onplay = () => audio.pause();
audio.ontimeupdate = () => {
  $('#seek').value = audio.currentTime / audio.duration * 100 || 0;
  $('#time').textContent = fmt(audio.currentTime);
};
$('#seek').oninput = e => { if (audio.duration) audio.currentTime = e.target.value / 100 * audio.duration; };

for (let i = 0; i < 35; i++) {
  const f = document.createElement('span');
  f.textContent = ['❄', '❅', '•', '✦', '♡'][i % 5];
  f.style.cssText = `left:${Math.random() * 100}vw;font-size:${10 + Math.random() * 14}px;animation-duration:${8 + Math.random() * 10}s;animation-delay:-${Math.random() * 15}s`;
  $('#snow').append(f);
}

// If a file isn't in assets/, try the same name next to index.html
document.querySelectorAll('img, video, audio').forEach(el => {
  const retry = () => {
    const src = el.getAttribute('src');
    if (src.startsWith('assets/')) el.src = src.slice(7);
  };
  el.addEventListener('error', retry);
  if (el.error || (el.tagName === 'IMG' && el.complete && !el.naturalWidth)) retry();
});
