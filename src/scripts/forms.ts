/* Enquiry forms (Book page, Contact page, contact blocks).
   With a Web3Forms key the form sends an email. WhatsApp and email always work. */
import { site } from '../data/site';
import { getPicks, setPicks } from './filters';
import { track } from './extras';

const order: [string, string][] = [
  ['date', 'Date'], ['time', 'Time'], ['guests', 'Guests'], ['location', 'Location'], ['place', 'Place'],
  ['service', 'Service'], ['occasion', 'Occasion'], ['dishes', 'Dishes I like'], ['diet', 'Dietary needs'],
  ['name', 'Name'], ['email', 'Email'], ['phone', 'Phone'], ['contact', 'Best way to reply'], ['message', 'Message'],
];

export function forms() {
  document.querySelectorAll<HTMLFormElement>('form[data-enquiry]').forEach((form) => {
    const steps = [...form.querySelectorAll<HTMLFieldSetElement>('[data-form-step]')];
    const status = form.querySelector<HTMLElement>('[data-status]')!;
    const key = form.dataset.key;
    const q = new URLSearchParams(location.search);
    const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | null;
    let at = 0;

    const date = field('date') as HTMLInputElement | null;
    if (date) { const d = new Date(); date.min = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
    const service = field('service') as HTMLSelectElement | null;
    const wanted = q.get('service');
    const option = service && wanted && [...service.options].find((o) => o.dataset.slug === wanted);
    if (option) service!.value = option.value;
    const dishes = field('dishes');
    if (dishes) dishes.value = [...new Set([...getPicks(), ...q.getAll('dish')])].join(', ').slice(0, 400);

    const problem = (el: HTMLInputElement) => {
      const v = el.validity;
      if (v.valueMissing) return el.dataset.need || 'Please fill this in.';
      if (v.typeMismatch) return 'Please check this email address, for example name@mail.com.';
      if (v.rangeUnderflow) return el.type === 'date' ? 'Please choose a date that has not passed.' : 'Please enter at least 1 guest.';
      return v.valid ? '' : 'Please check this answer.';
    };
    const check = (el: HTMLInputElement) => {
      if (!el.name || el.name === 'botcheck') return true;
      const text = problem(el);
      const out = form.querySelector<HTMLElement>(`#${CSS.escape(el.id)}-error`);
      if (out) out.textContent = text;
      el.toggleAttribute('aria-invalid', false);
      if (text) el.setAttribute('aria-invalid', 'true');
      return !text;
    };
    const controls = (box: Element) => [...box.querySelectorAll<HTMLInputElement>('input, select, textarea')];
    const validate = (box: Element) => {
      const bad = controls(box).filter((el) => !check(el));
      bad[0]?.focus();
      return !bad.length;
    };
    form.addEventListener('focusout', (e) => { const el = e.target as HTMLInputElement; if (el.name && el.value && !(e.relatedTarget as HTMLElement | null)?.closest('button')) check(el); });
    form.addEventListener('input', (e) => { const el = e.target as HTMLInputElement; if (el.hasAttribute('aria-invalid')) check(el); });

    const go = (i: number, focus = true) => {
      at = i;
      steps.forEach((s, n) => { s.hidden = n !== i; });
      form.querySelectorAll('[data-dot]').forEach((d, n) => { d.classList.toggle('is-on', n <= i); n === i ? d.setAttribute('aria-current', 'step') : d.removeAttribute('aria-current'); });
      if (focus) { steps[i].querySelector<HTMLElement>('legend')!.focus({ preventScroll: true }); form.scrollIntoView({ block: 'start' }); }
    };
    if (steps.length) {
      form.classList.add('is-stepped');
      go(0, false);
      form.querySelectorAll('[data-next-step]').forEach((b) => b.addEventListener('click', () => { if (validate(steps[at])) go(at + 1); }));
      form.querySelectorAll('[data-prev-step]').forEach((b) => b.addEventListener('click', () => go(at - 1)));
      form.addEventListener('keydown', (e) => {
        const el = e.target as HTMLElement;
        if (e.key === 'Enter' && el.tagName === 'INPUT' && at < steps.length - 1) { e.preventDefault(); if (validate(steps[at])) go(at + 1); }
      });
    }

    const summary = () => {
      const data = new FormData(form);
      const rows = order.map(([k, label]) => [label, String(data.get(k) || '').trim()]).filter(([, v]) => v);
      const day = rows.find(([l]) => l === 'Date');
      if (day) day[1] = new Date(`${day[1]}T12:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      return { rows, text: `Hi Chef Alan, I would like to ask about a booking.\n\n${rows.map(([l, v]) => `${l}: ${v}`).join('\n')}` };
    };
    const say = (text: string, type = '') => { status.textContent = text; status.dataset.type = type; status.hidden = false; };
    const ready = () => {
      for (let i = 0; i < steps.length; i++) if (controls(steps[i]).some((el) => el.name && !el.validity.valid)) { go(i); return validate(steps[i]); }
      return validate(form);
    };
    form.querySelectorAll<HTMLButtonElement>('[data-send]').forEach((b) => b.addEventListener('click', () => {
      if (!ready()) return;
      const { text } = summary();
      if (b.dataset.send === 'whatsapp') {
        window.open(`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
        track('whatsapp_click', { place: 'form' });
        say('WhatsApp opens with your details filled in. Press send there and Chef Alan will get your message.');
      } else {
        location.href = `mailto:${site.email}?subject=${encodeURIComponent('Private chef enquiry')}&body=${encodeURIComponent(text)}`;
        track('email_click', { place: 'form' });
        say(`Your email app opens with your details filled in. If nothing opens, write to ${site.email}.`);
      }
    }));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!key) { form.querySelector<HTMLButtonElement>('[data-send="whatsapp"]')?.click(); return; }
      if (!ready()) return;
      const button = form.querySelector<HTMLButtonElement>('[type="submit"]')!;
      button.disabled = true;
      say('Sending your enquiry…');
      const { rows } = summary();
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ access_key: key, subject: 'New enquiry from the website', from_name: site.name, replyto: field('email')?.value, botcheck: (field('botcheck') as HTMLInputElement | null)?.checked || '', ...Object.fromEntries(rows) }),
        });
        const out = await res.json();
        if (!res.ok || !out.success) throw new Error();
        setPicks([]);
        form.reset();
        if (steps.length) go(0, false);
        say('Thank you. Your enquiry is with Chef Alan. This is a request, not a confirmed booking.', 'ok');
        status.focus();
        track('enquiry_submit');
      } catch {
        say('Your enquiry did not go through. Please use the WhatsApp or email button below. Your answers are still here.', 'bad');
      }
      button.disabled = false;
    });
  });
}
