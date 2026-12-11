import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, computed, effect, inject, signal, viewChild } from '@angular/core';
import { I18n } from '../shared/i18n';
import { CV, ROLES } from '../data';

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <header class="hero">
    <div class="wrap hero-grid">
      <div>
        <div class="status"><i></i><span lang="pt">Aberto a oportunidades · Brasil | Remoto</span><span lang="en">Open to opportunities · Brazil | Remote</span></div>
        <h1 class="split" [class.in]="ready()">
          <span class="w"><span>Samyr</span></span><br>
          <span class="w"><span class="stroke">Akin</span></span> <span class="w"><span><em>Cavalcanti</em></span></span>
        </h1>
        <div class="role"><span style="color:var(--lime)">$&nbsp;</span><b>{{ typed() }}</b><span class="caret"></span></div>
        <div class="cta">
          <a class="btn p" href="#contato"><span lang="pt">Vamos conversar</span><span lang="en">Let's talk</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
          <a class="btn g" href="#destaques"><span lang="pt">Ver projetos</span><span lang="en">See projects</span> ↓</a>
          <a class="btn g" [href]="cv()" download><span lang="pt">Baixar CV</span><span lang="en">Download CV</span> ↓</a>
          <a class="btn g" href="https://www.linkedin.com/in/samyrakin-dotnet/" target="_blank" rel="noopener">LinkedIn ↗</a>
          <a class="btn g" href="https://github.com/Samyrtenorio" target="_blank" rel="noopener">GitHub ↗</a>
        </div>
      </div>

      <div #card class="idcard in rv" (mousemove)="tilt($event)" (mouseleave)="untilt()">
        <div class="idtop"><span>ENGINEER_ID // 0x5A</span><span>{{ clock() }} BRT</span></div>
        <div class="idphoto">
          <img class="avatar" src="img/avatar.jpg" alt="Samyr Akin Cavalcanti" width="120" height="120">
          <div>
            <h3>Samyr Akin<br>Cavalcanti</h3>
            <p>Software Engineer · AI Engineering</p>
          </div>
        </div>
        <div class="kv">
          <div><span lang="pt">base</span><span lang="en">based in</span><span>São Paulo, BR</span></div>
          <div><span lang="pt">atual</span><span lang="en">current</span><span>Decision Inc. → Itaú Unibanco</span></div>
          <div><span lang="pt">domínio</span><span lang="en">domain</span><span><span lang="pt">Sistemas financeiros</span><span lang="en">Financial systems</span></span></div>
          <div><span lang="pt">experiência</span><span lang="en">experience</span><span>~5 <span lang="pt">anos</span><span lang="en">years</span></span></div>
          <div><span>uptime</span><span style="color:var(--lime)">● 99.99%</span></div>
        </div>
        <div class="chips">
          <span class="chip">C# / .NET</span><span class="chip">AWS</span><span class="chip">Angular</span><span class="chip">React</span>
          <span class="chip ai">LLMs</span><span class="chip ai">RAG</span><span class="chip ai">MCP</span><span class="chip ai">AI Agents</span>
        </div>
      </div>
    </div>
  </header>
  `,
})
export class Hero {
  private readonly i18n = inject(I18n);
  private readonly card = viewChild.required<ElementRef<HTMLElement>>('card');

  protected readonly typed = signal('');
  protected readonly clock = signal('--:--:--');
  protected readonly ready = signal(false);
  protected readonly cv = computed(() => CV[this.i18n.lang()]);

  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    const destroyRef = inject(DestroyRef);

    // Recomeça a digitação sempre que o idioma muda.
    effect(() => this.type(ROLES[this.i18n.lang()]));

    afterNextRender(() => {
      const tickClock = () => this.clock.set(new Date().toLocaleTimeString('pt-BR', { timeZone: 'America/Sao_Paulo' }));
      tickClock();
      const id = setInterval(tickClock, 1000);
      document.fonts?.ready.then(() => setTimeout(() => this.ready.set(true), 100));
      destroyRef.onDestroy(() => { clearInterval(id); clearTimeout(this.timer); });
    });
  }

  private type(words: string[]): void {
    clearTimeout(this.timer);
    let i = 0, c = 0, deleting = false;
    const tick = () => {
      const word = words[i];
      c += deleting ? -1 : 1;
      this.typed.set(word.slice(0, c));
      let delay = deleting ? 28 : 55;
      if (!deleting && c === word.length) { deleting = true; delay = 1800; }
      else if (deleting && c === 0) { deleting = false; i = (i + 1) % words.length; delay = 300; }
      this.timer = setTimeout(tick, delay);
    };
    tick();
  }

  protected tilt(e: MouseEvent): void {
    const el = this.card().nativeElement;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  }

  protected untilt(): void {
    this.card().nativeElement.style.transform = '';
  }
}
