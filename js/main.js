// ─── Custom Cursor ───────────────────────────────────────────────
const cur  = document.getElementById('cursor');
const ring = document.getElementById('cring');

let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
});

(function tick() {
  rx += (mx - rx) * 0.13;
  ry += (my - ry) * 0.13;
  cur.style.left  = mx + 'px';
  cur.style.top   = my + 'px';
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(tick);
})();


// ─── Scroll Reveal ───────────────────────────────────────────────
const io = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  }),
  { threshold: 0.1 }
);

document.querySelectorAll('.reveal').forEach(el => {
  if (el.closest('#hero')) {
    // Hero elements reveal immediately on page load
    setTimeout(() => el.classList.add('visible'), 80);
  } else {
    io.observe(el);
  }
});
