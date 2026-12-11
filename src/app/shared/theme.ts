import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

/**
 * Tema claro/escuro como Signal.
 * O CSS troca as variáveis de cor a partir de <html data-theme="...">,
 * então nenhum componente precisa saber o tema, exceto o canvas do fundo.
 * Começa pela preferência do sistema operacional e lembra a escolha do visitante.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly doc = inject(DOCUMENT);
  readonly theme = signal<Theme>(this.initial());

  constructor() {
    effect(() => {
      const t = this.theme();
      this.doc.documentElement.dataset['theme'] = t;
      this.doc.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'dark' ? '#08090b' : '#f5f6f8');
      try { localStorage.setItem('theme', t); } catch { /* modo privado */ }
    });
  }

  toggle(): void {
    this.theme.update(t => (t === 'dark' ? 'light' : 'dark'));
  }

  private initial(): Theme {
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'dark' || saved === 'light') return saved;
      return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  }
}
