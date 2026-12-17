import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersStill } from '../lib/motion/preference';
import { shout } from './sfx';

export function initScrapbook() {
  gsap.registerPlugin(Draggable, ScrollTrigger);
  const board = document.querySelector<HTMLElement>('[data-scrapbook]')!;
  const items = [...board.querySelectorAll<HTMLElement>('[data-snippet]')];
  let top = items.length;

  const raise = (item: HTMLElement) => gsap.set(item, { zIndex: ++top });
  const hold = (item: HTMLElement) => {
    const on = !item.classList.contains('snippet--held');
    for (const i of items) i.classList.toggle('snippet--held', on && i === item);
    raise(item);
  };

  for (const item of items) {
    item.querySelector('button')!.addEventListener('click', () => hold(item));
  }

  // Dragging is for a mouse. On touch it would fight with scrolling.
  if (matchMedia('(hover: hover) and (pointer: fine) and (min-width: 861px)').matches) {
    for (const item of items) {
      const button = item.querySelector<HTMLElement>('button')!;
      Draggable.create(item, {
        type: 'x,y',
        bounds: board.closest('section'),
        edgeResistance: 0.8,
        dragClickables: true,
        allowContextMenu: true,
        minimumMovement: 5,
        zIndexBoost: false,
        onPress: () => raise(item),
        onDragEnd(this: Draggable) {
          shout(button.dataset.sfx!, this.pointerX - scrollX, this.pointerY - scrollY, 0.8);
        },
      });
    }
  }

  if (prefersStill()) return;
  // Tossed onto the board one after another
  gsap.from(items, {
    y: -140,
    rotation: () => gsap.utils.random(-28, 28),
    scale: 1.25,
    autoAlpha: 0,
    duration: 0.5,
    ease: 'back.out(1.5)',
    stagger: 0.07,
    scrollTrigger: { trigger: board, start: 'top 72%', once: true },
  });
}
