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

// Floating robot buddy: follows the reader down the page with a soft lag
(() => {
  const buddy = document.getElementById('buddy');
  const track = document.getElementById('heroTrack');
  if (!buddy) return;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let y = 0, vy = 0, lastScroll = window.scrollY, tilt = 0;
  const frame = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const page = window.scrollY / max;
    const heroEnd = track ? track.offsetTop + track.offsetHeight - innerHeight * 1.1 : 0;
    const on = window.scrollY > heroEnd;
    buddy.classList.toggle('on', on);
    document.body.classList.toggle('buddy-on', on);
    // target: glides from 18% to 68% of the screen height as you read
    const target = innerHeight * (0.18 + page * 0.5);
    if (calm) { y = target; } else { vy += (target - y) * 0.04; vy *= 0.82; y += vy; }
    const speed = window.scrollY - lastScroll; lastScroll = window.scrollY;
    tilt += ((Math.max(-18, Math.min(18, speed * 0.6))) - tilt) * 0.1;
    buddy.style.transform = `translateY(${y.toFixed(1)}px) rotate(${(-tilt).toFixed(1)}deg)`;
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
  if (q) { st.textContent = q === '1' ? 'Thanks! Your request is in.' : 'Sorry, that did not send. Please email hello@humansandbotz.com.'; st.className = 'form-status ' + (q === '1' ? 'ok' : 'err'); }
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const btn = f.querySelector('button');
    btn.disabled = true; st.className = 'form-status'; st.textContent = 'Sending…';
    try {
      const r = await fetch(f.action, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
      const d = await r.json();
      st.textContent = d.message; st.className = 'form-status ' + (d.ok ? 'ok' : 'err');
      if (d.ok) f.reset();
    } catch (err) {
      st.textContent = 'Sorry, that did not send. Please email hello@humansandbotz.com or call 786.447.7084.'; st.className = 'form-status err';
    }
    btn.disabled = false;
  });
})();
