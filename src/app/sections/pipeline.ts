import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { TRACE } from '../data';

/** Diagrama SVG animado: uma requisição atravessando a arquitetura, com log ao vivo. */
@Component({
  selector: 'app-pipeline',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <div class="pipe">
    <div class="pipe-head"><span>live_trace.request</span><b>{{ latency() }}ms</b></div>
    <svg viewBox="0 0 440 330">
      <path class="edge" d="M80 45 H220"/><path class="edge" d="M220 45 V125"/><path class="edge" d="M220 125 H360"/>
      <path class="edge" d="M360 125 V205"/><path class="edge" d="M360 205 H220"/><path class="edge" d="M220 205 V285"/>
      <path class="edge" d="M220 285 H80"/>
      @for (n of nodes; track n.label; let i = $index) {
        <svg:g class="node" [class.on]="step() === i">
          <svg:rect [attr.x]="n.x" [attr.y]="n.y" width="120" height="46" rx="10"/>
          <svg:text [attr.x]="n.x + 60" [attr.y]="n.y + 20" text-anchor="middle">{{ n.label }}</svg:text>
          <svg:text class="sub" [attr.x]="n.x + 60" [attr.y]="n.y + 35" text-anchor="middle">{{ n.sub }}</svg:text>
        </svg:g>
      }
      <circle class="packet" r="5" [attr.cx]="packet()[0]" [attr.cy]="packet()[1]"
              style="transition: cx .7s cubic-bezier(.6,0,.2,1), cy .7s cubic-bezier(.6,0,.2,1)"/>
    </svg>
    <div class="log">
      @for (l of log(); track $index) { <div [class]="l[0]">› {{ l[1] }}</div> }
    </div>
  </div>
  `,
})
export class Pipeline {
  protected readonly nodes = [
    { x: 20, y: 22, label: 'Angular · React', sub: 'signals / rxjs' },
    { x: 160, y: 22, label: 'BFF Node.js', sub: 'auth · rate-limit' },
    { x: 160, y: 102, label: 'ASP.NET Core', sub: 'idempotency-key' },
    { x: 300, y: 102, label: 'Redis Vector', sub: 'top-k retrieval' },
    { x: 300, y: 182, label: 'LLM · OpenAI', sub: 'RAG context' },
    { x: 160, y: 182, label: 'AI Agents', sub: 'MCP tools' },
    { x: 160, y: 262, label: 'AWS · SQS/ECS', sub: 'Aurora · Lambda' },
    { x: 20, y: 262, label: '200 OK', sub: 'streamed' },
  ];

  protected readonly step = signal(0);
  protected readonly packet = signal<[number, number]>(TRACE.points[0]);
  protected readonly log = signal<[string, string][]>([]);
  protected readonly latency = signal(0);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      let s = 0, t0 = performance.now(), timer: ReturnType<typeof setTimeout>;
      const run = () => {
        if (s === 0) { this.log.set([]); t0 = performance.now(); }
        this.step.set(s);
        this.packet.set(TRACE.points[s]);
        this.log.update(l => [...l, TRACE.logs[s]].slice(-6));
        this.latency.set(Math.round((performance.now() - t0) / 9.5));
        s = (s + 1) % TRACE.points.length;
        timer = setTimeout(run, s === 0 ? 2200 : 850);
      };
      run();
      destroyRef.onDestroy(() => clearTimeout(timer));
    });
  }
}
