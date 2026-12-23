/* WhatsApp bubble, click counting, cookie choice */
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

  const box = document.querySelector<HTMLElement>('[data-consent]');
  if (!box) return;
  const load = () => {
    const w = window as any;
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${box.dataset.consent}`;
    document.head.append(s);
  };
  let choice: string | null = null;
  try { choice = localStorage.getItem('cookies'); } catch {}
  if (choice === 'yes') load(); else if (!choice) box.hidden = false;
  box.querySelectorAll<HTMLElement>('[data-choice]').forEach((b) => b.addEventListener('click', () => {
    try { localStorage.setItem('cookies', b.dataset.choice!); } catch {}
    box.hidden = true;
    if (b.dataset.choice === 'yes') load();
  }));
  document.querySelector('[data-cookie-reset]')?.addEventListener('click', () => { box.hidden = false; });
}
