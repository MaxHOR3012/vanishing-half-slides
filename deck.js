// Slide deck: arrow keys / space / click to move, F for fullscreen
const deck = document.getElementById('deck');
const slides = [...document.querySelectorAll('.slide')];
const count = document.getElementById('count');
let i = Math.min(Math.max(parseInt(location.hash.slice(1), 10) - 1 || 0, 0), slides.length - 1);

function fit() {
  const s = Math.min(innerWidth / 1600, innerHeight / 900);
  deck.style.transform = `translate(-50%, -50%) scale(${s})`;
}
function show(n) {
  i = Math.min(Math.max(n, 0), slides.length - 1);
  slides.forEach((el, k) => el.classList.toggle('active', k === i));
  count.textContent = `${i + 1} / ${slides.length}`;
  history.replaceState(null, '', `#${i + 1}`);
}

addEventListener('resize', fit);
addEventListener('keydown', e => {
  if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); show(i + 1); }
  if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); show(i - 1); }
  if (e.key === 'Home') show(0);
  if (e.key === 'End') show(slides.length - 1);
  if (e.key === 'f' || e.key === 'F') {
    document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
  }
});
document.getElementById('prev').onclick = () => show(i - 1);
document.getElementById('next').onclick = () => show(i + 1);
document.querySelector('.viewport').addEventListener('click', e => {
  show(e.clientX < innerWidth / 3 ? i - 1 : i + 1);
});

fit();
show(i);
