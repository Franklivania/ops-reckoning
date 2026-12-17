import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersStill } from '../lib/motion/preference';
import { initBookReaders } from './book-reader';
import { initCast } from './cast';
import { initHero } from './hero';
import { initScrapbook } from './scrapbook';
import { initSfx } from './sfx';
import { initSignUp } from './sign-up';

gsap.registerPlugin(ScrollTrigger);

initSfx();
initSignUp();
initBookReaders();
initCast();
initScrapbook();

if (!prefersStill()) {
  initHero();
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) =>
    gsap.from(el, {
      y: 56,
      rotation: 2.5,
      autoAlpha: 0,
      duration: 0.55,
      ease: 'back.out(1.6)',
      scrollTrigger: { trigger: el, start: 'top 86%', once: true },
    }),
  );
}
