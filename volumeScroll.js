(function volumeScroll() {
  const STEPS = { normal: 0.05, shift: 0.10, ctrl: 0.01 };

  // Broad on purpose: Spotify renames classes often, data-testid/aria-label tend to survive longer
  const TARGET_CONTAINER = [
    '.main-nowPlayingBar-right',
    '[data-testid="now-playing-bar"] [data-testid="volume-bar"]',
    '[data-testid="volume-bar"]',
    '[aria-label="Volume and devices"]',
    '[aria-label="Change volume"]',
    '.main-nowPlayingBar-volumeBar',
    '.VolumeBar',
  ].join(', ');
  const VOLUME_AREA_SELECTOR = [
    '[data-testid="volume-bar"]',
    '[aria-label="Change volume"]',
    '.main-nowPlayingBar-volumeBar',
    '.VolumeBar',
  ].join(', ');
  const INDICATOR_ID = 'vol-indicator-refined';

  // Clean up previous instance (hot reload / re-run)
  if (window.__volumeScrollCleanup) {
    try { window.__volumeScrollCleanup(); } catch {}
  }
  document.getElementById(INDICATOR_ID)?.remove();
  document.getElementById(INDICATOR_ID + '-style')?.remove();

  const style = document.createElement('style');
  style.id = INDICATOR_ID + '-style';
  style.textContent = `
    #${INDICATOR_ID} {
      position: fixed;
      bottom: 100px;
      left: 50%;
      transform: translateX(-50%) translateY(10px);
      background: #1db954;
      color: #000;
      padding: 8px 20px;
      border-radius: 30px;
      font-size: 14px;
      font-weight: 800;
      z-index: 2147483647;
      opacity: 0;
      pointer-events: none;
      box-shadow: 0 8px 20px rgba(0,0,0,0.4);
      transition: opacity 0.2s ease, transform 0.2s ease;
    }
    #${INDICATOR_ID}.is-visible {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
  `;
  document.head.appendChild(style);

  const label = document.createElement('div');
  label.id = INDICATOR_ID;
  document.body.appendChild(label);

  let hideTimer;
  let isHovering = false;

  const asElement = (t) => (t instanceof Element ? t : t?.parentElement ?? null);

  const getVolume = () => {
    try {
      const v = Spicetify.Player.getVolume();
      if (typeof v === 'number' && !Number.isNaN(v)) return v;
    } catch {}
    try {
      const v = Spicetify.Platform.PlaybackAPI.getVolume();
      if (typeof v === 'number' && !Number.isNaN(v)) return v;
    } catch {}
    return 0;
  };

  const setVolume = (v) => {
    try {
      Spicetify.Player.setVolume(v);
    } catch {
      Spicetify.Platform?.PlaybackAPI?.setVolume?.(v);
    }
  };

  const showLabel = (vol, persist = false) => {
    clearTimeout(hideTimer);
    label.textContent = `${Math.round(vol * 100)}% Volume`;
    label.classList.add('is-visible');
    if (!persist && !isHovering) {
      hideTimer = setTimeout(() => label.classList.remove('is-visible'), 1200);
    }
  };

  const handleScroll = (e) => {
    const el = asElement(e.target);
    if (!el || !el.closest(TARGET_CONTAINER)) return;

    e.preventDefault();
    e.stopImmediatePropagation();

    const step = e.shiftKey ? STEPS.shift : e.ctrlKey ? STEPS.ctrl : STEPS.normal;
    const direction = e.deltaY < 0 ? 1 : -1;

    let next = Math.round((getVolume() + direction * step) / step) * step;
    next = Math.round(Math.max(0, Math.min(1, next)) * 1000) / 1000; // kill float drift

    setVolume(next);
    showLabel(next);
  };

  const handleHover = (e) => {
    const area = asElement(e.target)?.closest(VOLUME_AREA_SELECTOR);
    if (!area) return;

    // Ignore movement between children of the same area (prevents flicker)
    const other = asElement(e.relatedTarget)?.closest(VOLUME_AREA_SELECTOR);
    if (other === area) return;

    if (e.type === 'mouseover') {
      isHovering = true;
      showLabel(getVolume(), true);
    } else {
      isHovering = false;
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => label.classList.remove('is-visible'), 800);
    }
  };

  let volumeListenerCleanup = () => {};

  const attachVolumeListener = () => {
    const onVolume = (e) => {
      const v = e?.data?.volume;
      if (typeof v === 'number') showLabel(v);
    };
    // Spotify has moved these around between versions; try each, never throw
    const candidates = [
      Spicetify.Platform?.PlaybackAPI,
      Spicetify.Platform?.PlayerAPI,
    ];
    for (const api of candidates) {
      try {
        const events = api?.getEvents?.() ?? api?._events;
        if (events?.addListener) {
          events.addListener('volume', onVolume);
          volumeListenerCleanup = () => {
            try { events.removeListener?.('volume', onVolume); } catch {}
          };
          return true;
        }
      } catch {}
    }
    return false;
  };

  let initTimer;
  const init = () => {
    if (!window.Spicetify?.Player || !window.Spicetify?.Platform) {
      initTimer = setTimeout(init, 300);
      return;
    }

    window.addEventListener('wheel', handleScroll, { passive: false, capture: true });
    document.addEventListener('mouseover', handleHover, true);
    document.addEventListener('mouseout', handleHover, true);

    const ok = attachVolumeListener();
    console.log(`VolumeScroll: active (volume event listener: ${ok ? 'on' : 'unavailable'})`);
  };

  window.__volumeScrollCleanup = () => {
    clearTimeout(initTimer);
    clearTimeout(hideTimer);
    window.removeEventListener('wheel', handleScroll, true);
    document.removeEventListener('mouseover', handleHover, true);
    document.removeEventListener('mouseout', handleHover, true);
    volumeListenerCleanup();
    label.remove();
    style.remove();
  };

  init();
})();