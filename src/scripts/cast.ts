/** A fighting-game style line-up: one card is always open. */
export function initCast() {
  const root = document.querySelector<HTMLElement>('[data-cast]')!;
  const cards = [...root.querySelectorAll<HTMLElement>('.cast__card')];
  const open = (card: HTMLElement) => {
    for (const c of cards) {
      const on = c === card;
      c.classList.toggle('cast__card--open', on);
      c.querySelector('button')!.setAttribute('aria-expanded', String(on));
    }
  };
  for (const card of cards) {
    const button = card.querySelector('button')!;
    button.addEventListener('click', () => open(card));
    button.addEventListener('focus', () => button.matches(':focus-visible') && open(card));
    if (matchMedia('(hover: hover) and (min-width: 861px)').matches) {
      // A short pause, so sweeping across the row doesn't flap every card
      let timer = 0;
      card.addEventListener('pointerenter', () => (timer = window.setTimeout(() => open(card), 90)));
      card.addEventListener('pointerleave', () => clearTimeout(timer));
    }
  }
}
