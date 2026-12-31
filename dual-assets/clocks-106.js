(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  function bindScrollAndClick(selector, playFn, settleFn) {
    document.querySelectorAll(selector).forEach(heading => {
      let played = false;
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(entries => {
          const entry = entries[0];
          if (!entry.isIntersecting) {
            played = false;
            settleFn(heading);
            return;
          }
          if (entry.intersectionRatio >= 0.45 && !played) {
            played = true;
            playFn(heading);
          }
        }, { threshold: [0, 0.45] }).observe(heading);
      } else {
        playFn(heading);
      }
      heading.addEventListener('click', () => playFn(heading));
      reduce.addEventListener('change', () => { if (reduce.matches) settleFn(heading); });
    });
  }

  // Clock No. 04 — Audio Deck: sequential mechanical tape-key press + orange EJECT click
  const deckTimers = new WeakMap();
  const settleDeck = h => {
    (deckTimers.get(h) || []).forEach(clearTimeout);
    deckTimers.set(h, []);
    h.classList.remove('is-playing');
    h.querySelectorAll('.deck-key').forEach(k => k.classList.remove('is-pressing'));
  };
  const playDeck = h => {
    settleDeck(h);
    if (reduce.matches) return;
    const keys = [...h.querySelectorAll('.deck-key')];
    const ids = [];
    h.classList.add('is-playing');
    keys.forEach((k, idx) => {
      ids.push(setTimeout(() => {
        k.classList.add('is-pressing');
        ids.push(setTimeout(() => k.classList.remove('is-pressing'), 210));
      }, idx * 85));
    });
    ids.push(setTimeout(() => h.classList.remove('is-playing'), keys.length * 85 + 1200));
    deckTimers.set(h, ids);
  };
  bindScrollAndClick('.deck-name', playDeck, settleDeck);

  // Clock No. 05 — Roller Clock: vertical odometer drum roll + detent snap
  const rollerTimers = new WeakMap();
  const POOL_EN = ['0', '2', '5', '8', '9'];
  const POOL_ZH = ['01', '08', '16', '38'];
  const settleRoller = h => {
    (rollerTimers.get(h) || []).forEach(clearTimeout);
    rollerTimers.set(h, []);
    h.querySelectorAll('.roller-drum').forEach(d => {
      d.classList.remove('is-rolling');
      const ch = d.querySelector('.roller-drum-char');
      if (ch && d.dataset.finalChar) ch.textContent = d.dataset.finalChar;
    });
  };
  const playRoller = h => {
    settleRoller(h);
    if (reduce.matches) return;
    const isZh = h.classList.contains('roller-name-zh');
    const drums = [...h.querySelectorAll('.roller-drum')];
    const ids = [];
    drums.forEach((drum, idx) => {
      const ch = drum.querySelector('.roller-drum-char');
      if (!ch) return;
      const finalChar = drum.dataset.finalChar || ch.textContent;
      drum.dataset.finalChar = finalChar;
      const steps = 3;
      for (let s = 0; s <= steps; s++) {
        ids.push(setTimeout(() => {
          ch.textContent = s === steps
            ? finalChar
            : (isZh ? POOL_ZH[(idx + s) % POOL_ZH.length][0] : POOL_EN[(idx * 2 + s) % POOL_EN.length]);
          drum.classList.remove('is-rolling');
          void drum.offsetWidth;
          drum.classList.add('is-rolling');
          if (s === steps) {
            ids.push(setTimeout(() => drum.classList.remove('is-rolling'), 300));
          }
        }, idx * 80 + s * 115));
      }
    });
    rollerTimers.set(h, ids);
  };
  bindScrollAndClick('.roller-name', playRoller, settleRoller);

  // Clock No. 06 — Tide Clock: rising harbor waterline + golden lighthouse beacon glow
  const tideTimers = new WeakMap();
  const settleTide = h => {
    (tideTimers.get(h) || []).forEach(clearTimeout);
    tideTimers.set(h, []);
    h.classList.remove('is-rising');
  };
  const playTide = h => {
    settleTide(h);
    if (reduce.matches) return;
    const ids = [
      setTimeout(() => h.classList.add('is-rising'), 60),
      setTimeout(() => h.classList.remove('is-rising'), 2400)
    ];
    tideTimers.set(h, ids);
  };
  bindScrollAndClick('.tide-name', playTide, settleTide);

  // Lazy below-the-fold <video data-poster="..."> hydration to avoid eager first-screen poster downloads
  const hydratePoster = v => {
    if (v && v.dataset.poster) {
      v.poster = v.dataset.poster;
      delete v.dataset.poster;
    }
  };
  const lazyVideos = [...document.querySelectorAll('video[data-poster]')];
  if (lazyVideos.length) {
    if ('IntersectionObserver' in window) {
      const posterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          hydratePoster(entry.target);
          posterObserver.unobserve(entry.target);
        });
      }, { rootMargin: '300px' });
      lazyVideos.forEach(v => posterObserver.observe(v));
    } else {
      lazyVideos.forEach(hydratePoster);
    }
    lazyVideos.forEach(v => {
      const trigger = v.closest('.editor-modal-trigger') || v.parentElement;
      if (!trigger) return;
      ['pointerenter', 'pointerdown', 'focus', 'click'].forEach(evt => {
        trigger.addEventListener(evt, () => hydratePoster(v), { capture: true, passive: true, once: true });
      });
    });
  }
})();
