import { endpoints } from '../services/api/endpoints';
import { isConnected, sendSignUp } from '../services/sign-up.service';
import { shout } from './sfx';

const MEMORY = 'ops-reckoning:signed';

const rules: Record<string, (v: string) => string> = {
  name: (v) => (v ? '' : 'Enter your name.'),
  email: (v) =>
    !v ? 'Enter your email address.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Check the email address. It should look like name@example.com.',
  phone: (v) => (!v || /^\+?[\d\s()-]{7,24}$/.test(v) ? '' : 'Use digits only, for example +234 800 000 0000.'),
};

const remember = {
  get: () => {
    try {
      return localStorage.getItem(MEMORY) === 'yes';
    } catch {
      return false;
    }
  },
  set: () => {
    try {
      localStorage.setItem(MEMORY, 'yes');
    } catch {
      /* Private mode: they just sign again next time */
    }
  },
};

/** Puts the links on the page. This is the only place they are ever written. */
function unlock(returning: boolean) {
  const done = document.getElementById('sign-done')!;
  let any = false;
  for (const [id, url] of [['read-link', endpoints.read], ['download-link', endpoints.download]] as const) {
    const a = document.getElementById(id) as HTMLAnchorElement;
    a.hidden = !url;
    if (!url) continue;
    any = true;
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
  }
  done.querySelector('[data-done-title]')!.textContent = returning ? 'Back for more.' : 'You’re in.';
  done.querySelector('[data-done-text]')!.textContent = any
    ? 'Both volumes are yours. Find somewhere quiet. It won’t stay that way.'
    : 'You’re on the list. We’ll write the moment both volumes are out.';
  done.querySelector<HTMLElement>('[data-done-links]')!.hidden = !any;
  document.querySelector<HTMLElement>('[data-sign-form]')!.hidden = true;
  done.hidden = false;
  return done;
}

export function initSignUp() {
  if (remember.get()) unlock(true);

  const form = document.getElementById('sign-form') as HTMLFormElement;
  const button = document.getElementById('sign-submit') as HTMLButtonElement;
  const status = document.getElementById('sign-status')!;
  const field = (n: string) => form.elements.namedItem(n) as HTMLInputElement;

  const check = (n: string) => {
    const input = field(n);
    const note = document.getElementById(`${n}-error`)!;
    const message = rules[n](input.value.trim());
    note.textContent = message;
    note.hidden = !message;
    input.setAttribute('aria-invalid', String(!!message));
    if (message) input.setAttribute('aria-describedby', note.id);
    else input.removeAttribute('aria-describedby');
    return !message;
  };
  for (const n in rules) field(n).addEventListener('input', () => field(n).getAttribute('aria-invalid') === 'true' && check(n));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (button.getAttribute('aria-busy') === 'true') return;
    const bad = Object.keys(rules).filter((n) => !check(n));
    if (bad.length) return field(bad[0]).focus();
    if (!isConnected) {
      status.textContent = 'Sign-up isn’t connected yet, so nothing was sent. Please try again later.';
      console.warn('Set PUBLIC_NOTIFY_ENDPOINT in .env (see README).');
      return;
    }
    button.setAttribute('aria-busy', 'true');
    status.textContent = 'Sending…';
    try {
      await sendSignUp(form);
      remember.set();
      status.textContent = '';
      const done = unlock(false);
      done.focus({ preventScroll: true });
      done.scrollIntoView({ block: 'center' });
      shout('KABOOM!!!', innerWidth / 2, innerHeight * 0.42, 1.9);
    } catch {
      status.textContent = 'That didn’t go through. Check your connection and try again.';
    } finally {
      button.removeAttribute('aria-busy');
    }
  });
}
