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
  bokeh.innerHTML = Array.from({ length: 22 }, () => {
    const s = R(6, 38);
    return `<i style="left:${R(0,100)}%;top:${R(35,98)}%;width:${s}px;height:${s}px;--b:${R(2,8)}px;--o:${R(.25,.8)};--c:${cols[Math.floor(R(0,4))]};--t:${R(2,6)}s"></i>`;
  }).join('');
  dust.innerHTML = Array.from({ length: 14 }, () =>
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

// Floating robot buddy: follows the mouse with a soft lag; on touch screens it glides down the right side
(() => {
  const buddy = document.getElementById('buddy');
  const track = document.getElementById('heroTrack');
  if (!buddy) return;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(pointer: fine)').matches;
  let mx = null, my = null, lastMove = 0;
  if (fine) window.addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; lastMove = performance.now(); }, { passive: true });
  let x = innerWidth - 130, y = innerHeight * 0.3, vx = 0, vy = 0, tilt = 0, face = 1;
  const frame = () => {
    const w = buddy.offsetWidth || 96;
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const heroEnd = track ? track.offsetTop + track.offsetHeight - innerHeight * 1.1 : 0;
    const on = window.scrollY > heroEnd;
    buddy.classList.toggle('on', on);
    document.body.classList.toggle('buddy-on', on);
    const following = fine && mx !== null && performance.now() - lastMove < 4000;
    buddy.classList.toggle('follow', following);
    // target: just beside the cursor, or the right edge gliding with the page
    let tx, ty;
    if (following) {
      const side = mx > innerWidth - w - 140 ? -1 : 1;
      tx = mx + (side > 0 ? 36 : -w - 36); ty = my - w * 0.55;
    } else {
      tx = innerWidth - w - innerWidth * 0.025; ty = innerHeight * (0.18 + (window.scrollY / max) * 0.5);
    }
    tx = Math.max(8, Math.min(innerWidth - w - 8, tx)); ty = Math.max(70, Math.min(innerHeight - w - 8, ty));
    if (calm) { x = tx; y = ty; vx = vy = 0; }
    else { vx = (vx + (tx - x) * 0.05) * 0.8; vy = (vy + (ty - y) * 0.05) * 0.8; x += vx; y += vy; }
    if (Math.abs(vx) > 0.6) face = vx > 0 ? -1 : 1; // the robot points left by default
    tilt += (Math.max(-16, Math.min(16, vx * 1.2)) - tilt) * 0.12;
    buddy.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${tilt.toFixed(1)}deg)`;
    buddy.querySelector('img').style.scale = `${face} 1`;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();

// cue:cast illustration: voice waveform bars
(() => {
  const w = document.getElementById('ccWave');
  if (!w) return;
  w.innerHTML = Array.from({ length: 28 }, (_, i) =>
    `<i style="height:${20 + Math.round(Math.abs(Math.sin(i * 1.7)) * 80)}%;animation-delay:-${(i % 7) * 0.15}s"></i>`).join('');
})();

// Contact form: send without leaving the page
(() => {
  const f = document.getElementById('contactForm');
  const st = document.getElementById('formStatus');
  if (!f || !st) return;
  const q = new URLSearchParams(location.search).get('sent');
  if (q) { st.textContent = q === '1' ? 'Transmission complete. Our humans will reply within one business day. Beep boop, bot out.' : 'Error: signal lost in the circuits. Please email hello@humansandbotz.com.'; st.className = 'form-status ' + (q === '1' ? 'ok' : 'err'); }
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const btn = f.querySelector('button');
    btn.disabled = true; btn.textContent = 'Transmitting…'; st.className = 'form-status busy'; st.textContent = 'Beep boop. Processing your message and beaming it to our humans';
    try {
      const r = await fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
      const d = await r.json();
      st.textContent = d.message; st.className = 'form-status ' + (d.ok ? 'ok' : 'err');
      if (d.ok) f.reset();
    } catch (err) {
      st.textContent = 'Error: signal lost in the circuits. Please email hello@humansandbotz.com or call 786.447.7084.'; st.className = 'form-status err';
    }
    btn.disabled = false; btn.textContent = 'Request my call';
  });
})();
