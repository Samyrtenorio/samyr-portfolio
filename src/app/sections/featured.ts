import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { I18n } from '../shared/i18n';
import { Reveal } from '../shared/reveal';
import { FEATURED } from '../data';

/** "Cartas na manga": os projetos autorais em destaque, com screenshots das telas. */
@Component({
  selector: 'app-featured',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <div class="feat-list">
    @for (p of projects; track p.slug; let i = $index) {
      <article class="feat" reveal [class.rev]="i % 2 === 1" [style.--glow]="p.glow">
        <span class="badge-new">{{ lang() === 'pt' ? 'NOVO' : 'NEW' }}</span>
        <div class="shot">
          <div class="browser">
            <div class="bar-top"><i></i><i></i><i></i><span>{{ p.demo.replace('https://', '') }}</span></div>
            <img [src]="p.images[active()[i]]" [alt]="p.name + ' — ' + p.tagline[lang()]" loading="lazy" width="1600" height="920">
          </div>
          <div class="thumbs">
            @for (img of p.images; track img; let k = $index) {
              <button type="button" [class.on]="active()[i] === k" (click)="show(i, k)" [attr.aria-label]="'screenshot ' + (k + 1)"></button>
            }
          </div>
        </div>
        <div class="info">
          <span class="kicker">{{ p.kicker[lang()] }}</span>
          <h3>{{ p.name }}<em>{{ p.tagline[lang()] }}</em></h3>
          <p class="desc">{{ p.desc[lang()] }}</p>
          <ul>@for (h of p.highlights[lang()]; track $index) { <li [innerHTML]="h"></li> }</ul>
          <div class="chips">
            @for (s of p.stack; track s) { <span class="chip">{{ s }}</span> }
            @for (s of p.ai; track s) { <span class="chip ai">{{ s }}</span> }
          </div>
          <div class="acts">
            <a class="btn p" [href]="p.demo" target="_blank" rel="noopener">{{ lang() === 'pt' ? 'Demo ao vivo' : 'Live demo' }} ↗</a>
            <a class="btn g" [href]="p.url" target="_blank" rel="noopener">GitHub ↗</a>
            <a class="btn g" [href]="p.url + '#readme'" target="_blank" rel="noopener">
              {{ lang() === 'pt' ? 'Decisões técnicas (README)' : 'Technical decisions (README)' }}
            </a>
          </div>
        </div>
      </article>
    }
  </div>
  `,
})
export class Featured {
  protected readonly lang = inject(I18n).lang;
  protected readonly projects = FEATURED;
  protected readonly active = signal<number[]>(FEATURED.map(() => 0));

  protected show(project: number, image: number): void {
    this.active.update(a => a.map((v, i) => (i === project ? image : v)));
  }
}
