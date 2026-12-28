/* Smooth wheel scrolling, the way award sites glide. It eases the real page
   scroll position, so the fixed header, sticky panels, progress bar, reveal
   effects and every scroll feature keep working. Touch devices, reduced
   motion and areas that scroll inside themselves stay native. */

export function smooth() {
  const root = document.documentElement;
  // The .motion class only exists when JavaScript motion is allowed and the
  // visitor has not asked for reduced motion. The glide needs a wheel or a
  // trackpad, so it stays off on touch screens.
  if (!root.classList.contains('motion') || !matchMedia('(pointer: fine)').matches) return;

  let target = scrollY, current = scrollY, raf = 0, last = 0;

  const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };
  const clamp = (v: number) => Math.max(0, Math.min(root.scrollHeight - innerHeight, v));

  const loop = (now: number) => {
    const dt = Math.min(now - last, 64) || 16;
    last = now;
    current += (target - current) * (1 - Math.exp(-dt * 0.0075));
    scrollTo({ top: current, behavior: 'instant' as ScrollBehavior });
    if (Math.abs(target - current) < 0.5) { current = target; scrollTo({ top: current, behavior: 'instant' as ScrollBehavior }); stop(); return; }
    raf = requestAnimationFrame(loop);
  };
  const glide = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } };

  addEventListener('wheel', (e) => {
    if (e.defaultPrevented || e.ctrlKey) return; // let pinch zoom and handled events pass
    const d = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
    if (!d) return;
    // Horizontal gestures drive the dish and review carousels natively.
    if (Math.abs(e.deltaX) > Math.abs(d)) return;
    // Anything that scrolls inside itself (textareas, the mobile menu) keeps native wheel.
    let n = e.target as Element | null;
    for (; n instanceof Element && n !== root; n = n.parentElement) {
      const s = getComputedStyle(n);
      if (/(auto|scroll)/.test(s.overflowY) && n.scrollHeight > n.clientHeight) return;
    }
    e.preventDefault();
    target = clamp(target + d);
    glide();
  }, { passive: false });

  // Keyboard, anchor jumps, form steps and scrollbar drags move the page
  // without wheel events: stop the glide and follow them, never fight them.
  const keys = new Set(['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']);
  addEventListener('keydown', (e) => {
    if (keys.has(e.key) && !e.ctrlKey && !e.altKey && !e.metaKey) { stop(); target = current = scrollY; }
  });
  addEventListener('scroll', () => {
    if (raf) return; // our own glide frames
    target = current = scrollY;
  }, { passive: true });
}
