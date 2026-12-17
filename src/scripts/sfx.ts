import gsap from 'gsap';
import { prefersStill } from '../lib/motion/preference';
import { speedLines } from '../lib/scribble';

const LEAN = [-16, -9, 8, -12];
let turn = 0;

/** Draws a sound word on screen at a point, then clears it away. Silent by design. */
export function shout(word: string, x: number, y: number, size = 1) {
  // Clips the word to the screen, so it can't widen the page on phones
  const layer = document.createElement('div');
  layer.className = 'sfx-layer';
  layer.setAttribute('aria-hidden', 'true');
  const el = document.createElement('div');
  el.className = 'sfx';
  el.innerHTML = `<svg class="sfx__burst" viewBox="-100 -100 200 200" fill="#111013"><path d="${speedLines(turn + 1, 0, 0, 22, 62, 98)}"/></svg>`;
  const letters = [...word].map((c, i) => {
    const s = document.createElement('span');
    s.className = 'sfx__letter';
    s.style.fontSize = `${1 + i * 0.1}em`;
    s.textContent = c;
    el.append(s);
    return s;
  });
  // Inside a dialog, so it draws above the top layer
  layer.append(el);
  (document.querySelector('dialog[open]') ?? document.body).append(layer);
  el.style.fontSize = `${Math.min(innerWidth * 0.085, 54) * size}px`;

  const { width: w, height: h } = el.getBoundingClientRect();
  const fit = Math.min(1, (innerWidth - 32) / w);
  const left = gsap.utils.clamp(16, Math.max(16, innerWidth - w * fit - 16), x - w / 2);
  const top = gsap.utils.clamp(40, innerHeight - h - 40, y - h - 14);
  gsap.set(el, { x: left, y: top, scale: fit, transformOrigin: '0 50%' });

  const done = () => layer.remove();
  if (prefersStill()) {
    gsap.to(el, { autoAlpha: 0, delay: 0.9, duration: 0.2, onComplete: done });
    return;
  }
  const lean = LEAN[turn++ % LEAN.length];
  gsap
    .timeline({ onComplete: done })
    .set(el, { rotation: lean, transformOrigin: '50% 50%' })
    .from(letters, { scale: 0, y: 24, rotation: () => gsap.utils.random(-40, 40), duration: 0.28, ease: 'back.out(3)', stagger: 0.022 })
    .from(el.querySelector('.sfx__burst'), { scale: 0.3, duration: 0.22, ease: 'power3.out' }, 0)
    .to(el, { x: '+=5', duration: 0.04, repeat: 7, yoyo: true, ease: 'none' }, 0.2)
    .to(el, { scale: fit * 1.25, autoAlpha: 0, duration: 0.2, ease: 'power2.in' }, '+=0.32');
}

/** Anything with data-sfx shouts when pressed, by mouse, touch or keyboard. */
export function initSfx() {
  document.addEventListener('click', (e) => {
    const el = (e.target as Element).closest<HTMLElement>('[data-sfx]');
    if (!el || el.matches(':disabled') || el.dataset.sfxHold !== undefined) return;
    const r = el.getBoundingClientRect();
    const byPointer = e.detail > 0;
    shout(el.dataset.sfx!, byPointer ? e.clientX : r.left + r.width / 2, byPointer ? e.clientY : r.top);
  });
}
