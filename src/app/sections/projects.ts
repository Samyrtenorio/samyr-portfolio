import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { I18n } from '../shared/i18n';
import { LANG_COLORS, PROJECTS } from '../data';

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <div class="proj-grid">
    @for (p of projects; track p.n) {
      <div class="proj rv in" [class.feat]="p.feat" [style.--glow]="color(p.l) + '33'">
        <div class="top">
          <span class="lng"><i [style.background]="color(p.l)"></i>{{ p.l }}</span>
          <span>{{ p.live ? '● live' : 'repo' }}</span>
        </div>
        <h4>{{ p.n }}</h4>
        <p>{{ p.d[lang()] }}</p>
        <div class="links">
          <a [href]="'https://github.com/Samyrtenorio/' + p.n" target="_blank" rel="noopener">code ↗</a>
          @if (p.live) { <a [href]="p.live" target="_blank" rel="noopener">demo ↗</a> }
        </div>
      </div>
    }
  </div>
  `,
})
export class Projects {
  protected readonly lang = inject(I18n).lang;
  protected readonly projects = PROJECTS;
  protected color(l: string): string { return LANG_COLORS[l] ?? '#8b919c'; }
}
