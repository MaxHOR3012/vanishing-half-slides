// Slide deck: arrow keys / space / click / swipe to move, F for fullscreen
const deck = document.getElementById('deck');
const slides = [...document.querySelectorAll('.slide')];
const count = document.getElementById('count');
const portraitQuery = matchMedia('(orientation: portrait) and (max-width: 900px)');
let i = Math.min(Math.max(parseInt(location.hash.slice(1), 10) - 1 || 0, 0), slides.length - 1);

function fit() {
  const portrait = portraitQuery.matches;
  document.body.classList.toggle('portrait', portrait);
  if (portrait) { deck.style.transform = ''; return; }
  const s = Math.min(innerWidth / 1600, innerHeight / 900);
  deck.style.transform = `translate(-50%, -50%) scale(${s})`;
}
function show(n) {
  i = Math.min(Math.max(n, 0), slides.length - 1);
  slides.forEach((el, k) => el.classList.toggle('active', k === i));
  slides[i].scrollTop = 0;
  count.textContent = `${i + 1} / ${slides.length}`;
  history.replaceState(null, '', `#${i + 1}`);
}

addEventListener('resize', fit);
portraitQuery.addEventListener?.('change', fit);
addEventListener('keydown', e => {
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); show(i + 1); }
  if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); show(i - 1); }
  if (e.key === 'Home') show(0);
  if (e.key === 'End') show(slides.length - 1);
  if (e.key === 'f' || e.key === 'F') {
    document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
  }
});
document.getElementById('prev').onclick = e => { e.stopPropagation(); show(i - 1); };
document.getElementById('next').onclick = e => { e.stopPropagation(); show(i + 1); };

// click left third = back, rest = forward (on phones only the buttons and swipes)
document.querySelector('.viewport').addEventListener('click', e => {
  if (portraitQuery.matches) return;
  show(e.clientX < innerWidth / 3 ? i - 1 : i + 1);
});

// swipe left / right
let sx = 0, sy = 0;
addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(dx < 0 ? i + 1 : i - 1);
}, { passive: true });

fit();
show(i);
