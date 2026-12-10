import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { I18n } from '../shared/i18n';
import { JOBS } from '../data';

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <div class="xp">
    @for (j of jobs; track j.co; let i = $index) {
      <div class="job rv in" [class.open]="open().has(i)" (click)="toggle(i)">
        <div class="when">
          <b>{{ j.when[lang()] }}</b>{{ j.dur[lang()] }}
          @if (j.now) { <br><span class="now">{{ lang() === 'pt' ? 'ATUAL' : 'CURRENT' }}</span> }
        </div>
        <div>
          <h3>{{ j.co }}<small>{{ j.cl }}</small></h3>
          <p class="sum">{{ j.sum[lang()] }}</p>
          <div class="more"><div>
            <ul>@for (b of j.b[lang()]; track $index) { <li>{{ b }}</li> }</ul>
            <div class="stack">@for (s of j.st; track s) { <span class="chip">{{ s }}</span> }</div>
          </div></div>
          <span class="toggle"><i>+</i> {{ lang() === 'pt' ? 'detalhes' : 'details' }}</span>
        </div>
        <div class="metric"><b>{{ j.m }}</b><span>{{ j.ml[lang()] }}</span></div>
      </div>
    }
  </div>
  `,
})
export class Experience {
  protected readonly lang = inject(I18n).lang;
  protected readonly jobs = JOBS;
  protected readonly open = signal(new Set<number>([0]));

  protected toggle(i: number): void {
    this.open.update(s => {
      const next = new Set(s);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  }
}
