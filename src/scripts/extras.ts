/* WhatsApp bubble and click counting */
export const track = (event: string, data: Record<string, string> = {}) => {
  const w = window as any;
  if (w.dataLayer) w.dataLayer.push({ event, ...data });
};
export function extras() {
  const bubble = document.querySelector<HTMLElement>('[data-wa-bubble]');
  const store = { get: () => { try { return sessionStorage.getItem('wa'); } catch { return '1'; } }, set: () => { try { sessionStorage.setItem('wa', '1'); } catch {} } };
  if (bubble && !store.get() && !location.pathname.startsWith('/book')) {
    // Show only when the visitor starts to scroll, never before.
    const show = () => {
      bubble.hidden = false;
      window.removeEventListener('scroll', onScroll);
    };
    const onScroll = () => {
      if (window.scrollY > 40) show();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    bubble.querySelector('button')!.addEventListener('click', () => { bubble.hidden = true; store.set(); window.removeEventListener('scroll', onScroll); });
  }
  document.addEventListener('click', (e) => {
    const el = (e.target as Element).closest<HTMLElement>('[data-track]');
    if (el) track(el.dataset.track!, { place: el.dataset.place || '' });
  });
}
