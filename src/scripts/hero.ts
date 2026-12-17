import gsap from 'gsap';
import { wrapWords } from '../lib/motion/text-splitting';

export function initHero() {
  const root = document.querySelector<HTMLElement>('.hero')!;
  const q = gsap.utils.selector(root);
  const man = q('.hero__sergeant')[0];
  const words = wrapWords(q('.hero__shout')[0] as HTMLElement);

  gsap
    .timeline({ defaults: { ease: 'back.out(1.6)' } })
    .from(q('.hero__lines path'), { scale: 0.4, svgOrigin: '1130 430', duration: 0.7, ease: 'power3.out' })
    .from(man, { scale: 0.35, yPercent: 24, rotation: 10, duration: 0.75, transformOrigin: '60% 60%' }, 0.05)
    .from(q('.hero__ops'), { yPercent: -70, rotation: -5, autoAlpha: 0, duration: 0.5 }, 0.2)
    .from(q('.hero__reckoning'), { xPercent: -30, autoAlpha: 0, duration: 0.45 }, 0.35)
    .from(q('.hero__kaboom .sfx__letter'), { scale: 0, rotation: () => gsap.utils.random(-50, 50), duration: 0.4, stagger: 0.035, ease: 'back.out(3)' }, 0.5)
    .from(words, { yPercent: 110, duration: 0.4, stagger: 0.05, ease: 'power3.out' }, 0.6)
    .from(q('.hero__text, .hero__actions'), { y: 18, autoAlpha: 0, duration: 0.4, stagger: 0.08, ease: 'power2.out' }, 0.8);

  // The reaching hand leans after the pointer
  if (matchMedia('(hover: hover)').matches) {
    const img = man.querySelector('img');
    const x = gsap.quickTo(img, 'x', { duration: 0.9, ease: 'power3' });
    const y = gsap.quickTo(img, 'y', { duration: 0.9, ease: 'power3' });
    root.addEventListener('pointermove', (e) => {
      x((e.clientX / innerWidth - 0.5) * -34);
      y((e.clientY / innerHeight - 0.5) * -22);
    });
  }
}
