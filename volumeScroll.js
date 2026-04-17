(function volumeScrollPureSnapping() {
  const STEPS = { normal: 0.05, shift: 0.10, ctrl: 0.01 };
  const VOLUME_AREA_SELECTOR = '.VolumeBar, [class*="VolumeBar"], .volume-bar, [class*="volume-bar"]';

  const label = document.createElement("div");
  Object.assign(label.style, {
    position: "fixed",
    bottom: "100px",
    left: "50%",
    transform: "translateX(-50%)",
    background: "#1db954",
    color: "#000",
    padding: "6px 16px",
    borderRadius: "25px",
    fontSize: "14px",
    fontWeight: "900",
    zIndex: "10000",
    opacity: "0",
    pointerEvents: "none",
    boxShadow: "0 6px 15px rgba(0,0,0,0.4)",
    transition: "opacity 0.2s ease",
    display: "block"
  });
  document.body.appendChild(label);

  let hideTimer;
  const showLabel = (vol) => {
    clearTimeout(hideTimer);
    label.textContent = `${Math.round(vol * 100)}% Volume`;
    label.style.opacity = "1";
    hideTimer = setTimeout(() => { label.style.opacity = "0"; }, 1500); 
  };

  window.addEventListener("wheel", (e) => {
    // 1. Check for the element directly
    let inArea = e.target.closest(VOLUME_AREA_SELECTOR);

    // 2. BACKUP: Coordinate Check
    // If we didn't find the element, check if the cursor is in the bottom-right quad
    // where the volume bar usually lives (roughly the last 300px of the screen)
    if (!inArea) {
        const volumeBarEl = document.querySelector(VOLUME_AREA_SELECTOR);
        if (volumeBarEl) {
            const rect = volumeBarEl.getBoundingClientRect();
            const padding = 30; // 30px "invisible" buffer in all directions
            
            if (e.clientX >= rect.left - padding && 
                e.clientX <= rect.right + padding &&
                e.clientY >= rect.top - padding && 
                e.clientY <= rect.bottom + padding) {
                inArea = true;
            }
        }
    }

    if (!inArea) return;

    // --- INTERCEPT ---
    e.stopImmediatePropagation();
    e.preventDefault();

    const current = Spicetify.Player.getVolume();
    const step = e.shiftKey ? STEPS.shift : (e.ctrlKey ? STEPS.ctrl : STEPS.normal);
    const dir = e.deltaY < 0 ? 1 : -1;
    
    let next = current + (dir * step);

    // Precision Rounding
    next = Math.round(next / step) * step;

    if (next < 0.01) next = 0;
    if (next > 0.99) next = 1;

    next = Math.min(1, Math.max(0, next));
    
    Spicetify.Player.setVolume(next);
    showLabel(next);
  }, { passive: false, capture: true });

  document.addEventListener("mouseover", (e) => {
    if (e.target.closest(VOLUME_AREA_SELECTOR)) {
        showLabel(Spicetify.Player.getVolume());
    }
  });

  const init = () => {
    if (!window.Spicetify?.Player?.setVolume) {
      setTimeout(init, 500);
      return;
    }
    console.log("VolumeScroll: Coordinate-Aware Active");
  };

  init();
})();