import { Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/** Um único IntersectionObserver para a página inteira (mais barato que um por elemento). */
let observer: IntersectionObserver | null = null;

function animateCounters(root: HTMLElement): void {
  root.querySelectorAll<HTMLElement>('[data-count]').forEach(n => {
    const to = Number(n.dataset['count']);
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1400);
      n.innerHTML = Math.round(to * (1 - Math.pow(1 - p, 3))) + '<sup>%</sup>';
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  root.querySelectorAll<HTMLElement>('.bar i[data-w]').forEach(b => (b.style.width = b.dataset['w']!));
}

function getObserver(): IntersectionObserver {
  return (observer ??= new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      el.classList.add('in');
      animateCounters(el);
      observer!.unobserve(el);
    }
  }, { threshold: 0.15 }));
}

/** Uso: <div reveal>…</div> → entra com fade/slide quando aparece na tela. */
@Directive({ selector: '[reveal]', host: { class: 'rv' } })
export class Reveal {
  constructor() {
    const el = inject(ElementRef).nativeElement as HTMLElement;
    afterNextRender(() => getObserver().observe(el));
  }
}
