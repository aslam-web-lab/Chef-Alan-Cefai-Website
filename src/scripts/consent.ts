/* Cookie consent: a small banner asks on the first visit, the settings box (three choices) opens from it, and Google Tag Manager loads only when analytics is allowed. */
type Choice = { analytics: boolean; marketing: boolean };

const KEY = 'cookies';
const GTM = import.meta.env.PUBLIC_GTM_ID as string | undefined;

/* Saved choices are JSON. The old single "yes" / "no" answer still works. */
const read = (): Choice | null => {
  let raw: string | null = null;
  try { raw = localStorage.getItem(KEY); } catch {}
  if (!raw) return null;
  if (raw === 'yes') return { analytics: true, marketing: false };
  if (raw === 'no') return { analytics: false, marketing: false };
  try {
    const value = JSON.parse(raw);
    return { analytics: !!value?.analytics, marketing: !!value?.marketing };
  } catch { return null; }
};
const save = (choice: Choice) => { try { localStorage.setItem(KEY, JSON.stringify(choice)); } catch {} };

export function consent() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-consent]');
  const banner = document.querySelector<HTMLElement>('[data-consent-banner]');
  const button = document.querySelector<HTMLElement>('[data-consent-open]');
  if (!dialog) return;
  const analytics = dialog.querySelector<HTMLInputElement>('[data-consent-analytics]')!;
  const marketing = dialog.querySelector<HTMLInputElement>('[data-consent-marketing]')!;
  let loaded = false;

  /* Google Tag Manager loads only after analytics is allowed. */
  const load = () => {
    if (loaded || !GTM) return;
    loaded = true;
    const w = window as any;
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM}`;
    document.head.append(s);
  };
  const tell = (choice: Choice) => {
    const w = window as any;
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event: 'cookie_choice', analytics: choice.analytics, marketing: choice.marketing });
  };
  const lock = (on: boolean) => document.documentElement.classList.toggle('is-locked', on);
  const open = () => {
    if (dialog.open) return;
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
    lock(true);
  };
  const showBanner = () => banner?.removeAttribute('hidden');
  const hideBanner = () => banner?.setAttribute('hidden', '');
  const showButton = () => button?.removeAttribute('hidden');
  const hideButton = () => button?.setAttribute('hidden', '');
  const showSaved = () => {
    const saved = read();
    if (saved) { analytics.checked = saved.analytics; marketing.checked = saved.marketing; }
  };
  const finish = (choice: Choice) => {
    save(choice);
    tell(choice);
    dialog.close();
    lock(false);
    hideBanner();
    showButton();
    if (choice.analytics) load();
  };
  const reject = () => { analytics.checked = false; marketing.checked = false; finish({ analytics: false, marketing: false }); };

  dialog.querySelector<HTMLElement>('[data-consent-save]')!.addEventListener('click', () => finish({ analytics: analytics.checked, marketing: marketing.checked }));
  dialog.querySelector<HTMLElement>('[data-consent-reject]')!.addEventListener('click', reject);
  dialog.querySelector<HTMLElement>('[data-consent-close]')!.addEventListener('click', reject);
  /* Esc closes the box too: that means "necessary only". */
  dialog.addEventListener('cancel', (e) => { e.preventDefault(); reject(); });
  dialog.addEventListener('close', () => lock(false));

  banner?.querySelector<HTMLElement>('[data-consent-accept]')?.addEventListener('click', () => finish({ analytics: true, marketing: true }));
  banner?.querySelector<HTMLElement>('[data-consent-reject]')?.addEventListener('click', reject);
  banner?.querySelector<HTMLElement>('[data-consent-settings]')?.addEventListener('click', () => { showSaved(); open(); });

  button?.addEventListener('click', () => { showSaved(); open(); });
  document.querySelectorAll<HTMLElement>('[data-cookie-reset]').forEach((el) => el.addEventListener('click', () => { showSaved(); open(); }));

  const saved = read();
  if (saved) {
    showSaved();
    hideBanner();
    showButton();
    if (saved.analytics) load();
  } else {
    hideButton();
    showBanner();
  }
}