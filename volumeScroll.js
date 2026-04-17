(function volumeScrollRefactored() {
  /**
   * CONFIGURATION & SELECTORS
   */
  const STEPS = { normal: 0.05, shift: 0.10, ctrl: 0.01 };
  
  // Broadening the selector to catch the entire volume control area
  const VOLUME_AREA_SELECTOR = '.VolumeBar, [data-testid="volume-bar"], .volume-bar';
  const TARGET_CONTAINER = '.main-nowPlayingBar-right'; 
  const INDICATOR_ID = 'vol-indicator-refined';

  // 1. INJECT STYLES
  const style = document.createElement("style");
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
      z-index: 10000;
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

  // 2. CREATE INDICATOR
  const label = document.createElement("div");
  label.id = INDICATOR_ID;
  document.body.appendChild(label);

  let hideTimer;
  let isHovering = false;
  
  const showLabel = (vol, persist = false) => {
    clearTimeout(hideTimer);
    label.textContent = `${Math.round(vol * 100)}% Volume`;
    label.classList.add('is-visible');
    
    if (!persist && !isHovering) {
      hideTimer = setTimeout(() => label.classList.remove('is-visible'), 1200);
    }
  };

  // 3. CORE LOGIC
  const handleScroll = (e) => {
    if (!e.target.closest(TARGET_CONTAINER)) return;

    e.preventDefault();
    e.stopImmediatePropagation();

    const currentVol = Spicetify.Player.getVolume();
    const step = e.shiftKey ? STEPS.shift : (e.ctrlKey ? STEPS.ctrl : STEPS.normal);
    const direction = e.deltaY < 0 ? 1 : -1;

    let nextVol = Math.round((currentVol + direction * step) / step) * step;
    nextVol = Math.max(0, Math.min(1, nextVol));

    Spicetify.Player.setVolume(nextVol);
    showLabel(nextVol);
  };

  const handleHover = (e) => {
    const target = e.target.closest(VOLUME_AREA_SELECTOR);
    
    if (target) {
      isHovering = (e.type === 'mouseover' || e.type === 'mouseenter');
      if (isHovering) {
        showLabel(Spicetify.Player.getVolume(), true);
      } else {
        hideTimer = setTimeout(() => label.classList.remove('is-visible'), 800);
      }
    }
  };

  // 4. INITIALIZATION
  const init = () => {
    if (!window.Spicetify?.Player?.setVolume) {
      setTimeout(init, 300);
      return;
    }

    // Scroll Listener
    window.addEventListener("wheel", handleScroll, { passive: false, capture: true });
    
    // Hover Listeners
    document.addEventListener("mouseover", handleHover, true);
    document.addEventListener("mouseout", handleHover, true);

    // Dynamic Update: If volume changes by any other means (clicks), show the label
    Spicetify.Player.addEventListener("volumechange", () => {
      showLabel(Spicetify.Player.getVolume());
    });
    
    console.log("VolumeScroll: Enhanced Hover & Global Volume Listener active.");
  };

  init();
})();