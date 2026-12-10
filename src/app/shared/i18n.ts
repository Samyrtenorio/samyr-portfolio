import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, signal } from '@angular/core';
import { Lang } from '../data';

/**
 * Idioma do site como Signal.
 * - Textos estáticos: cada elemento tem as duas versões (lang="pt" / lang="en") e o CSS
 *   esconde a que não está ativa a partir do atributo data-lang do <html>.
 * - Textos dinâmicos (listas): os componentes leem lang() e o Angular re-renderiza sozinho.
 */
@Injectable({ providedIn: 'root' })
export class I18n {
  private readonly doc = inject(DOCUMENT);
  readonly lang = signal<Lang>(this.initial());

  constructor() {
    effect(() => {
      const l = this.lang();
      this.doc.documentElement.dataset['lang'] = l;
      this.doc.documentElement.lang = l === 'pt' ? 'pt-BR' : 'en';
      try { localStorage.setItem('lang', l); } catch { /* modo privado */ }
    });
  }

  private initial(): Lang {
    try {
      const saved = localStorage.getItem('lang');
      if (saved === 'pt' || saved === 'en') return saved;
      return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
    } catch {
      return 'pt';
    }
  }
}
