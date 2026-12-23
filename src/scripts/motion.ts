/* Scroll bar, reveal, count-up, typing word, process line, booking bar */
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export function motion() {
  const root = document.documentElement;
  const progress = document.querySelector<HTMLElement>('.progress');
  const lines = [...document.querySelectorAll<HTMLElement>('[data-line]')];
  let waiting = false;
  const onScroll = () => {
    waiting = false;
    const max = root.scrollHeight - innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
    lines.forEach((line) => {
      const r = line.parentElement!.getBoundingClientRect();
      const done = calm() ? 1 : Math.max(0, Math.min(1, (innerHeight * 0.65 - r.top) / r.height));
      line.style.transform = `scaleY(${done})`;
      line.parentElement!.querySelectorAll('[data-step]').forEach((s, i, all) => s.classList.toggle('is-on', done >= i / all.length + 0.02));
    });
  };
  addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  // Booking bar: shows after the top part, hides near a form or the footer button
  const bar = document.querySelector<HTMLElement>('[data-bar]');
  const top = document.querySelector('#main > *');
  if (bar && top && 'IntersectionObserver' in window) {
    const state = new Map<Element, boolean>();
    const seen = new IntersectionObserver((list) => {
      list.forEach((e) => state.set(e.target, e.isIntersecting));
      const up = ![...state.values()].some(Boolean);
      bar.classList.toggle('is-up', up);
      bar.inert = !up;
    });
    [top, ...document.querySelectorAll('form[data-enquiry], .foot__end, .pickbar')].forEach((el) => seen.observe(el));
  }
  // The WhatsApp button steps aside while someone fills in a form on a small screen
  const wa = document.querySelector('[data-wa]');
  document.querySelectorAll('form[data-enquiry]').forEach((form) => {
    new IntersectionObserver(([e]) => wa?.classList.toggle('is-away', e.isIntersecting && innerWidth < 1024), { threshold: 0.12 }).observe(form);
  });

  if (!root.classList.contains('motion')) return;

  const show = new IntersectionObserver((list) => list.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); show.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
  document.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
    const group = [...el.parentElement!.children].filter((c) => c.classList.contains('reveal'));
    el.style.setProperty('--delay', `${Math.min(group.indexOf(el) * 80, 320)}ms`);
    show.observe(el);
  });

  const count = new IntersectionObserver((list) => list.forEach((e) => {
    if (!e.isIntersecting) return;
    count.unobserve(e.target);
    const el = e.target as HTMLElement;
    const text = el.dataset.count!;
    const end = Number(text.replace(/[^\d]/g, ''));
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.max(0, Math.min(1, (now - start) / 1400));
      const n = Math.round(end * (1 - (1 - t) ** 3));
      el.textContent = t < 1 ? text.replace(/[\d,]+/, n.toLocaleString('en')) : text;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach((el) => count.observe(el));

  const word = document.querySelector<HTMLElement>('[data-typing]');
  if (word) {
    const words: string[] = JSON.parse(word.dataset.typing!);
    let w = 0, n = words[0].length, deleting = true;
    const step = () => {
      if (document.hidden) return void setTimeout(step, 500);
      n += deleting ? -1 : 1;
      word.textContent = words[w].slice(0, n) || '\u200b';
      let wait = deleting ? 60 : 110;
      if (deleting && n === 0) { deleting = false; w = (w + 1) % words.length; wait = 250; }
      else if (!deleting && n === words[w].length) { deleting = true; wait = 2000; }
      setTimeout(step, wait);
    };
    setTimeout(step, 2000);
  }
}
