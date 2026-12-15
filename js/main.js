(() => {
  const items = document.querySelectorAll('.faq-item');

  items.forEach((item) => {
    const question = item.querySelector('.faq-question');
    const sign = item.querySelector('.faq-sign');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      items.forEach((other) => {
        other.classList.remove('is-open');
        other.querySelector('.faq-sign').textContent = '+';
      });

      if (!isOpen) {
        item.classList.add('is-open');
        sign.textContent = '–';
      }
    });
  });
})();

// Cinematic hero: bokeh, dust and mouse parallax
(() => {
  const hero = document.querySelector('.hero');
  const bokeh = document.getElementById('bokeh');
  const dust = document.getElementById('dust');
  if (!hero || !bokeh || !dust) return;
  const R = (a, b) => a + Math.random() * (b - a);
  const cols = ['#ffcf8a', '#b9a8ff', '#7ff0ff', '#ff9fc8'];
  bokeh.innerHTML = Array.from({ length: 46 }, () => {
    const s = R(6, 38);
    return `<i style="left:${R(0,100)}%;top:${R(35,98)}%;width:${s}px;height:${s}px;--b:${R(2,8)}px;--o:${R(.25,.8)};--c:${cols[Math.floor(R(0,4))]};--t:${R(2,6)}s"></i>`;
  }).join('');
  dust.innerHTML = Array.from({ length: 28 }, () =>
    `<i style="left:${R(0,100)}%;top:${R(20,100)}%;--t:${R(8,18)}s;--dx:${R(-40,40)}px;animation-delay:-${R(0,18)}s"></i>`
  ).join('');
  const layers = [...hero.querySelectorAll('.cine-L[data-d]')];
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    layers.forEach((l) => { const d = +l.dataset.d; l.style.transform = `translate(${-x * d}px,${-y * d * .5}px)`; });
  });
  hero.addEventListener('pointerleave', () => layers.forEach((l) => { l.style.transform = ''; }));

  // scroll progress 0..1 across the tall hero drives the separation
  let ticking = false;
  const update = () => {
    const r = (document.getElementById('heroTrack') || hero).getBoundingClientRect();
    const span = Math.max(1, r.height - window.innerHeight);
    const p = Math.min(1, Math.max(0, -r.top / span));
    hero.style.setProperty('--p', p.toFixed(3));
    ticking = false;
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
