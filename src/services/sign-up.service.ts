import { endpoints } from './api/endpoints';

export const isConnected = Boolean(endpoints.signUp);

/**
 * Posts to the Google Apps Script shared with the first Ops Reckoning site.
 * FormData keeps it a simple request, because Apps Script can't answer a preflight.
 */
export async function sendSignUp(form: HTMLFormElement) {
  const res = await fetch(endpoints.signUp!, { method: 'POST', body: new FormData(form) });
  const out = (await res.json()) as { ok?: boolean };
  if (!res.ok || !out.ok) throw new Error('Sign-up was rejected');
}
