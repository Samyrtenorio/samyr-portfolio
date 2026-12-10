import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, effect, inject, signal } from '@angular/core';
import { I18n } from '../shared/i18n';
import { Reveal } from '../shared/reveal';
import { QA } from '../data';

@Component({
  selector: 'app-ai-lab',
  imports: [Reveal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <div class="bento">
    <div class="cell c4" reveal>
      <span class="ic">01 · RAG</span>
      <h4>Retrieval-Augmented Generation</h4>
      <p lang="pt">Pipelines RAG com OpenAI API e bancos vetoriais (Redis, pgvector), conectando recuperação de contexto a fluxos financeiros reais.</p>
      <p lang="en">RAG pipelines with the OpenAI API and vector databases (Redis, pgvector), wiring context retrieval into real financial flows.</p>
      <div class="vec">@for (o of vec(); track $index) { <i [style.opacity]="o"></i> }</div>
    </div>
    <div class="cell c2" reveal>
      <span class="ic">02 · AGENTS + MCP</span>
      <h4><span lang="pt">Agentes e MCP</span><span lang="en">Agents & MCP</span></h4>
      <p lang="pt">AI Agents com tool calling e servidores MCP em .NET, integrados a microsserviços na AWS, com guardrails determinísticos.</p>
      <p lang="en">Tool-calling AI Agents and .NET MCP servers integrated with AWS microservices, with deterministic guardrails.</p>
    </div>
    <div class="cell c2" reveal>
      <span class="ic">03 · STREAMING UI</span>
      <h4><span lang="pt">Front que conversa</span><span lang="en">Frontends that talk</span></h4>
      <p lang="pt">Angular com Signals e React para respostas em streaming, estado de conversa e trace de tools.</p>
      <p lang="en">Angular Signals and React for streaming responses, conversation state and tool traces.</p>
    </div>
    <div class="cell c4" reveal>
      <span class="ic">04 · LIVE</span>
      <h4><span lang="pt">Pergunte ao meu "agente"</span><span lang="en">Ask my "agent"</span></h4>
      <div class="chat">
        <div class="bubble u">{{ question() }}</div>
        <div class="bubble a">{{ answer() }}</div>
      </div>
    </div>
  </div>
  `,
})
export class AiLab {
  private readonly lang = inject(I18n).lang;
  protected readonly vec = signal<number[]>(Array(64).fill(0.15));
  protected readonly question = signal('');
  protected readonly answer = signal('');
  private timer?: ReturnType<typeof setTimeout>;
  private qi = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);
    effect(() => this.chat(this.lang()));
    afterNextRender(() => {
      const id = setInterval(() => this.vec.set(this.vec().map(() => +(Math.random() ** 3 * 0.95 + 0.08).toFixed(2))), 900);
      destroyRef.onDestroy(() => { clearInterval(id); clearTimeout(this.timer); });
    });
  }

  /** Simula a resposta de um LLM chegando em streaming, caractere a caractere. */
  private chat(lang: 'pt' | 'en'): void {
    clearTimeout(this.timer);
    const [q, a] = QA[lang][this.qi % QA[lang].length];
    this.question.set(q);
    let c = 0;
    const step = () => {
      this.answer.set(a.slice(0, c) + (c < a.length ? '▍' : ''));
      c += 2;
      if (c <= a.length + 1) this.timer = setTimeout(step, 22);
      else { this.qi++; this.timer = setTimeout(() => this.chat(this.lang()), 3200); }
    };
    step();
  }
}
