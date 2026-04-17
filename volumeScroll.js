(function volumeScrollPureSnapping() {
  const STEPS = { normal: 0.05, shift: 0.10, ctrl: 0.01 };
  const VOLUME_AREA_SELECTOR = '.VolumeBar, [class*="VolumeBar"], .volume-bar, [class*="volume-bar"]';

  const label = document.createElement("div");
  label.id = "vol-indicator-snapping";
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
    let inArea = e.target.closest(VOLUME_AREA_SELECTOR);

    if (!inArea) {
        const volumeBarEl = document.querySelector(VOLUME_AREA_SELECTOR);
        if (volumeBarEl) {
            const rect = volumeBarEl.getBoundingClientRect();
            
            // --- THE RIGHT-SIDE FIX ---
            // sidePaddingLeft: catch the icon to the left
            // sidePaddingRight: very large to catch the entire right corner of the app
            const sidePaddingLeft = 40; 
            const sidePaddingRight = 500; 
            const topPadding = 30;
            
            const horizontalMatch = e.clientX >= (rect.left - sidePaddingLeft) && e.clientX <= (rect.right + sidePaddingRight);
            const verticalMatch = e.clientY >= (rect.top - topPadding);

            if (horizontalMatch && verticalMatch) {
                inArea = true;
            }
        }
    }

    if (!inArea) return;

    e.stopImmediatePropagation();
    e.preventDefault();

    const current = Spicetify.Player.getVolume();
    const step = e.shiftKey ? STEPS.shift : (e.ctrlKey ? STEPS.ctrl : STEPS.normal);
    const dir = e.deltaY < 0 ? 1 : -1;
    
    let next = current + (dir * step);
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
    console.log("VolumeScroll: Right-Heavy Hitbox Active");
  };

  init();
})();