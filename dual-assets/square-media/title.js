(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const SKINS = ['aluminum', 'emerald', 'walnut', 'jade', 'ivory', 'cobalt', 'graphite'];

  document.querySelectorAll('.square-name').forEach(heading => {
    const tiles = [...heading.querySelectorAll('.square-tile')];
    if (!tiles.length) return;
    let played = false;
    let timers = [];

    const clearTimers = () => {
      timers.forEach(id => clearTimeout(id));
      timers = [];
    };

    const settle = () => {
      clearTimers();
      heading.classList.remove('is-sweeping');
      tiles.forEach(tile => {
        tile.classList.remove('is-swapping');
        if (tile.dataset.finalSkin) tile.dataset.skin = tile.dataset.finalSkin;
      });
    };

    const play = () => {
      clearTimers();
      heading.classList.remove('is-sweeping');
      if (reduce.matches) {
        settle();
        return;
      }
      const stepsPerTile = 4;
      const stepMs = 150;
      const staggerMs = 95;
      let maxEnd = 0;

      tiles.forEach((tile, idx) => {
        const finalSkin = tile.dataset.finalSkin || SKINS[idx % SKINS.length];
        const pool = SKINS.filter(s => s !== finalSkin);
        const seq = [];
        for (let i = 0; i < stepsPerTile; i++) {
          seq.push(pool[(idx * 2 + i) % pool.length]);
        }
        seq.push(finalSkin);

        seq.forEach((skin, stepIdx) => {
          const delay = idx * staggerMs + stepIdx * stepMs;
          const id = setTimeout(() => {
            tile.dataset.skin = skin;
            tile.classList.remove('is-swapping');
            void tile.offsetWidth;
            tile.classList.add('is-swapping');
            if (stepIdx === seq.length - 1) {
              const doneId = setTimeout(() => tile.classList.remove('is-swapping'), 260);
              timers.push(doneId);
            }
          }, delay);
          timers.push(id);
          if (delay > maxEnd) maxEnd = delay;
        });
      });

      // After all tiles lock into their final Square Clock material, sweep the vermilion analog hand
      const sweepId = setTimeout(() => {
        heading.classList.add('is-sweeping');
        const endSweep = setTimeout(() => heading.classList.remove('is-sweeping'), 1450);
        timers.push(endSweep);
      }, maxEnd + 160);
      timers.push(sweepId);
    };

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        const entry = entries[0];
        if (!entry.isIntersecting) {
          played = false;
          settle();
          return;
        }
        if (entry.intersectionRatio >= 0.45 && !played) {
          played = true;
          play();
        }
      }, { threshold: [0, 0.45] }).observe(heading);
    } else {
      play();
    }

    // Allow visitors to click the Square Clock title to replay the face-swap + hand sweep
    heading.addEventListener('click', () => play());
    reduce.addEventListener('change', () => { if (reduce.matches) settle(); });
  });
})();
