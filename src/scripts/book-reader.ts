import gsap from 'gsap';
import { prefersStill } from '../lib/motion/preference';

const single = matchMedia('(max-width: 760px), (max-aspect-ratio: 1/1)');

class BookReader {
  private book: HTMLElement;
  private pages: HTMLElement[];
  private leaves: HTMLElement[] = [];
  private left: HTMLElement;
  private at = 0;
  private back: HTMLButtonElement;
  private next: HTMLButtonElement;
  private place: HTMLElement;

  constructor(readonly dialog: HTMLDialogElement) {
    const $ = <T extends HTMLElement>(s: string) => dialog.querySelector<T>(s)!;
    this.book = $('.reader__book');
    this.pages = [...this.book.querySelectorAll<HTMLElement>('[data-page]')];
    this.back = $('[data-reader-back]');
    this.next = $('[data-reader-next]');
    this.place = $('[data-reader-place]');
    this.left = this.edge('left');
    this.edge('right');

    this.bind();
    single.addEventListener('change', () => this.bind());
    this.back.addEventListener('click', () => this.go(this.at - 1));
    this.next.addEventListener('click', () => this.go(this.at + 1));
    dialog.querySelectorAll('[data-reader-close]').forEach((b) => b.addEventListener('click', () => dialog.close()));
    dialog.addEventListener('close', () => document.documentElement.style.removeProperty('overflow'));
    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') this.go(this.at + 1);
      if (e.key === 'ArrowLeft') this.go(this.at - 1);
    });
    this.swipe();
  }

  private edge(side: 'left' | 'right') {
    const el = document.createElement('div');
    el.className = `reader__edge reader__edge--${side}`;
    this.book.prepend(el);
    return el;
  }

  /** Two pages to a leaf on wide screens, one on narrow ones. */
  private bind() {
    const each = single.matches ? 1 : 2;
    // The plain inside cover only makes sense as the back of something
    const pages = this.pages.filter((p) => each === 2 || p.dataset.inside === undefined);
    this.leaves.forEach((l) => l.remove());
    this.leaves = [];
    for (let i = 0; i < pages.length; i += each) {
      const leaf = document.createElement('div');
      leaf.className = 'reader__leaf';
      leaf.append(...pages.slice(i, i + each));
      this.book.append(leaf);
      this.leaves.push(leaf);
    }
    this.at = Math.min(this.at, this.leaves.length - 1);
    this.settle();
  }

  private shift(at: number) {
    return single.matches || at > 0 ? 0 : -25;
  }

  private settle() {
    const n = this.leaves.length;
    this.leaves.forEach((leaf, i) => {
      const turned = i < this.at;
      gsap.set(leaf, { rotationY: turned ? -180 : 0, zIndex: turned ? i + 1 : n - i, autoAlpha: turned && single.matches ? 0 : 1 });
      // Keep hidden pages away from the keyboard and screen readers
      [...leaf.children].forEach((page, side) => {
        const showing = side === 0 ? i === this.at : i === this.at - 1;
        (page as HTMLElement).inert = !showing;
      });
    });
    gsap.set(this.book, { xPercent: this.shift(this.at) });
    gsap.set(this.left, { opacity: this.at > 0 ? 1 : 0 });
    this.back.disabled = this.at === 0;
    this.next.disabled = this.at === n - 1;
    this.place.textContent = this.at === 0 ? 'Cover' : this.at === n - 1 ? 'Last page' : `${this.at} of ${n - 1}`;
  }

  go(to: number) {
    if (to < 0 || to >= this.leaves.length || to === this.at) return;
    const forward = to > this.at;
    const leaf = this.leaves[forward ? this.at : to];
    // Finish any turn still in the air
    gsap.killTweensOf([this.book, this.left, ...this.leaves]);
    this.settle();
    this.at = to;
    if (prefersStill()) return this.settle();
    gsap
      .timeline({ onComplete: () => this.settle() })
      .set(leaf, { zIndex: 60, autoAlpha: 1 })
      .to(leaf, { rotationY: forward ? -180 : 0, duration: 0.75, ease: 'power2.inOut' })
      .to(leaf, { autoAlpha: single.matches && forward ? 0 : 1, duration: 0.25 }, single.matches ? 0.35 : 0)
      .to(this.book, { xPercent: this.shift(to), duration: 0.75, ease: 'power2.inOut' }, 0)
      .set(this.left, { opacity: to > 0 ? 1 : 0 }, forward ? 0.7 : 0.05);
    this.back.disabled = to === 0;
    this.next.disabled = to === this.leaves.length - 1;
  }

  private swipe() {
    let from: { x: number; y: number } | null = null;
    this.book.addEventListener('pointerdown', (e) => (from = { x: e.clientX, y: e.clientY }));
    this.book.addEventListener('pointerup', (e) => {
      if (!from || (e.target as Element).closest('a, button')) return;
      const dx = e.clientX - from.x;
      const dy = e.clientY - from.y;
      from = null;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) return this.go(this.at + (dx < 0 ? 1 : -1));
      if (Math.abs(dx) + Math.abs(dy) > 10) return;
      const r = this.book.getBoundingClientRect();
      this.go(this.at + (e.clientX > r.left + r.width * (single.matches ? 0.3 : 0.5) || this.at === 0 ? 1 : -1));
    });
  }

  open() {
    this.at = 0;
    this.settle();
    this.dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    this.next.focus({ preventScroll: true });
    if (prefersStill()) return;
    gsap.from(this.book, {
      y: -innerHeight * 0.8,
      rotation: -14,
      duration: 0.6,
      ease: 'back.out(1.2)',
      onComplete: () => void gsap.delayedCall(0.25, () => this.dialog.open && this.at === 0 && this.go(1)),
    });
  }
}

export function initBookReaders() {
  const readers = new Map([...document.querySelectorAll<HTMLDialogElement>('.reader')].map((d) => [d.id, new BookReader(d)]));
  document.querySelectorAll<HTMLElement>('[data-open-reader]').forEach((b) =>
    b.addEventListener('click', () => readers.get(`reader-${b.dataset.openReader}`)?.open()),
  );
}
