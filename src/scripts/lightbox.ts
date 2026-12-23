/* Full-screen photos on the Gallery page */
export function lightbox() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox]');
  if (!dialog) return;
  const img = dialog.querySelector('img')!;
  const cap = dialog.querySelector('[data-caption]')!;
  let list: HTMLElement[] = [], at = 0;
  const show = (i: number) => {
    at = (i + list.length) % list.length;
    img.src = list[at].dataset.full!;
    img.alt = list[at].dataset.alt!;
    cap.textContent = `${list[at].dataset.alt} (${at + 1} of ${list.length})`;
  };
  document.querySelectorAll<HTMLElement>('[data-full]').forEach((b) => b.addEventListener('click', () => {
    list = [...document.querySelectorAll<HTMLElement>('[data-full]')].filter((x) => !x.closest('[hidden]'));
    show(list.indexOf(b));
    dialog.showModal();
  }));
  dialog.querySelector('[data-prev]')!.addEventListener('click', () => show(at - 1));
  dialog.querySelector('[data-next]')!.addEventListener('click', () => show(at + 1));
  dialog.querySelector('[data-close]')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => list[at]?.focus());
  dialog.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(at - 1); if (e.key === 'ArrowRight') show(at + 1); });
  let x = 0;
  dialog.addEventListener('touchstart', (e) => { x = e.touches[0].clientX; }, { passive: true });
  dialog.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - x; if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1)); });
}
