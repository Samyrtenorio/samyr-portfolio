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
      <p lang="pt">RAG híbrido com OpenAI API, pgvector e Redis: a resposta cita a fonte ou recusa. Nada de inventar norma de pagamento.</p>
      <p lang="en">Hybrid RAG with the OpenAI API, pgvector and Redis: answers cite their source or refuse. No invented payment rules.</p>
      <div class="vec">@for (o of vec(); track $index) { <i [style.opacity]="o"></i> }</div>
    </div>
    <div class="cell c2" reveal>
      <span class="ic">02 · AGENTS + MCP</span>
      <h4><span lang="pt">Agentes e MCP</span><span lang="en">Agents & MCP</span></h4>
      <p lang="pt">Agentes com LangGraph e tool calling: o modelo nunca vê conta nem aprova nada. O código aplica limite, corte e dupla aprovação.</p>
      <p lang="en">LangGraph agents with tool calling: the model never sees an account or approves anything. Code enforces limits, cut-offs and four-eyes approval.</p>
    </div>
    <div class="cell c2" reveal>
      <span class="ic">03 · EVALS + SAFETY</span>
      <h4><span lang="pt">Evals e guardrails</span><span lang="en">Evals & guardrails</span></h4>
      <p lang="pt">LLM evals no CI contra gabarito e linha de base sem LLM, defesa contra prompt injection e mascaramento de dados (LGPD).</p>
      <p lang="en">LLM evals in CI against a golden set and a non-LLM baseline, prompt-injection defense and PII masking (LGPD).</p>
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
