/* Header: services dropdown, phone menu, light and dark switch */
export function nav() {
  const drop = document.querySelector<HTMLButtonElement>('[data-drop]');
  if (drop) {
    const box = drop.parentElement!;
    const set = (open: boolean) => drop.setAttribute('aria-expanded', String(open));
    const isOpen = () => drop.getAttribute('aria-expanded') === 'true';
    let timer = 0;
    let hovered = false;
    const mouse = matchMedia('(hover: hover)').matches;
    drop.addEventListener('click', () => { if (!hovered) set(!isOpen()); hovered = false; });
    if (mouse) {
      box.addEventListener('mouseenter', () => { clearTimeout(timer); hovered = !isOpen(); set(true); });
      box.addEventListener('mouseleave', () => { hovered = false; timer = window.setTimeout(() => set(false), 150); });
    }
    box.addEventListener('focusout', (e) => { if (!box.contains(e.relatedTarget as Node)) set(false); });
    box.addEventListener('keydown', (e) => { hovered = false; if (e.key === 'Escape' && isOpen()) { set(false); drop.focus(); } });
    document.addEventListener('click', (e) => { if (!box.contains(e.target as Node)) set(false); });
  }

  const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
  const menu = document.getElementById('mobile-menu');
  if (burger && menu) {
    const others = [document.getElementById('main'), document.querySelector('footer')];
    const set = (open: boolean) => {
      menu.hidden = !open;
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
      others.forEach((el) => { if (el) el.inert = open; });
      document.querySelector('[data-wa]')?.classList.toggle('is-away', open);
    };
    burger.addEventListener('click', () => set(menu.hidden));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { set(false); burger.focus(); } });
    matchMedia('(min-width: 1024px)').addEventListener('change', (e) => { if (e.matches) set(false); });
  }

  document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
    const dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
  });
}
