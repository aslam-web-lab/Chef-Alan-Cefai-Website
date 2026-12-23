/* Review slider. Moves by itself every 5 seconds until someone touches it. */
import { calm } from './motion';
export function reviews() {
  document.querySelectorAll<HTMLElement>('[data-slider]').forEach((box) => {
    const track = box.querySelector<HTMLElement>('[data-track-list]')!;
    const nav = box.querySelector<HTMLElement>('[data-slider-nav]')!;
    const fits = () => track.scrollWidth <= track.clientWidth + 4;
    const move = (dir: number) => {
      const step = (track.children[0] as HTMLElement).offsetWidth + 20;
      const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
      const start = track.scrollLeft <= 8;
      const left = dir > 0 && end ? 0 : dir < 0 && start ? track.scrollWidth : track.scrollLeft + dir * step;
      track.scrollTo({ left, behavior: calm() ? 'auto' : 'smooth' });
    };
    let stopped = calm(), hover = false, visible = false;
    const stop = () => { stopped = true; };
    nav.querySelector('[data-prev]')!.addEventListener('click', () => { stop(); move(-1); });
    nav.querySelector('[data-next]')!.addEventListener('click', () => { stop(); move(1); });
    ['pointerdown', 'wheel', 'keydown', 'focusin'].forEach((e) => track.addEventListener(e, stop, { passive: true }));
    box.addEventListener('mouseenter', () => { hover = true; });
    box.addEventListener('mouseleave', () => { hover = false; });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.4 }).observe(box);
    const size = () => { nav.hidden = fits(); };
    size(); addEventListener('resize', size);
    setInterval(() => { if (!stopped && !hover && visible && !document.hidden && !fits()) move(1); }, 5000);
  });
}
