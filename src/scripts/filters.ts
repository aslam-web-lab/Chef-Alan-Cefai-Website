/* Filter buttons for dishes and photos, plus "Add to my menu" */
const KEY = 'menu-picks';
export const getPicks = (): string[] => { try { return JSON.parse(sessionStorage.getItem(KEY) || '[]'); } catch { return []; } };
export const setPicks = (list: string[]) => { try { sessionStorage.setItem(KEY, JSON.stringify(list)); } catch {} };

export function filters() {
  document.querySelectorAll<HTMLElement>('[data-filter]').forEach((box) => {
    const buttons = [...box.querySelectorAll<HTMLButtonElement>('[data-show]')];
    const items = [...box.querySelectorAll<HTMLElement>('[data-cat]')];
    const status = box.querySelector('[data-count-text]');
    const limit = Number(box.dataset.limit) || Infinity;
    const noun = box.dataset.noun || 'dishes';
    const apply = (cat: string, save = true) => {
      let shown = 0;
      const total = items.filter((i) => cat === 'all' || i.dataset.cat === cat).length;
      items.forEach((i) => {
        const ok = (cat === 'all' || i.dataset.cat === cat) && shown < limit;
        i.hidden = !ok;
        if (ok) shown++;
      });
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.show === cat)));
      if (status) status.textContent = `Showing ${shown} of ${total} ${noun}.`;
      if (save && box.hasAttribute('data-url')) {
        const url = new URL(location.href);
        cat === 'all' ? url.searchParams.delete('category') : url.searchParams.set('category', cat);
        history.replaceState(null, '', url);
      }
    };
    buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.show!)));
    const wanted = new URLSearchParams(location.search).get('category');
    if (wanted && buttons.some((b) => b.dataset.show === wanted)) apply(wanted, false);
  });

  const boxes = [...document.querySelectorAll<HTMLInputElement>('[data-pick]')];
  const bar = document.querySelector<HTMLElement>('[data-pickbar]');
  if (!boxes.length || !bar) return;
  const draw = () => {
    const picks = getPicks();
    boxes.forEach((b) => { b.checked = picks.includes(b.value); });
    bar.hidden = !picks.length;
    bar.querySelector('[data-pick-count]')!.textContent = `${picks.length} ${picks.length === 1 ? 'dish' : 'dishes'} on your menu`;
  };
  boxes.forEach((b) => b.addEventListener('change', () => {
    setPicks(b.checked ? [...new Set([...getPicks(), b.value])] : getPicks().filter((p) => p !== b.value));
    draw();
  }));
  bar.querySelector('[data-pick-clear]')!.addEventListener('click', () => { setPicks([]); draw(); });
  draw();
  addEventListener('pageshow', draw);
}
