import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { I18n } from '../shared/i18n';
import { ThemeService } from '../shared/theme';
import { CV, Lang } from '../data';

interface Line { kind: 'in' | 'out' | 'sys'; text: string; }

interface Intent {
  id: string;
  /** Testado contra a pergunta sem acentos e em minúsculas. */
  match: RegExp;
  answer: (lang: Lang) => string;
  action?: () => void;
}

const SUGGESTIONS: Record<Lang, string[]> = {
  pt: ['qual sua formação?', 'quando você se forma?', 'qual sua stack?', 'onde você trabalha?', 'projetos', 'baixar cv', 'help'],
  en: ['what is your education?', 'when do you graduate?', "what's your stack?", 'where do you work?', 'projects', 'download cv', 'help'],
};

/**
 * Terminal interativo: o visitante digita perguntas em linguagem natural
 * (PT ou EN) e o "shell" responde. Não usa IA de verdade: é um roteador de
 * intenções por expressões regulares sobre o texto normalizado, rápido e
 * previsível, que roda 100% no navegador.
 */
@Component({
  selector: 'app-terminal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <div class="term" (click)="focus()">
    <div class="term-bar">
      <i></i><i></i><i></i>
      <span>samyr&#64;portfolio: ~</span>
      <em>{{ lang() === 'pt' ? 'digite uma pergunta' : 'type a question' }}</em>
    </div>
    <div class="term-body" #body>
      @for (l of lines(); track $index) {
        @if (l.kind === 'in') {
          <div class="ln in"><b>samyr&#64;portfolio</b>:<u>~</u>$ {{ l.text }}</div>
        } @else {
          <div class="ln" [class.sys]="l.kind === 'sys'">{{ l.text }}</div>
        }
      }
      <form class="ln prompt" (submit)="submit($event)">
        <label for="term-input"><b>samyr&#64;portfolio</b>:<u>~</u>$</label>
        <input id="term-input" #input autocomplete="off" spellcheck="false" [value]="draft()"
               (input)="draft.set(input.value)" (keydown)="onKey($event)"
               [attr.aria-label]="lang() === 'pt' ? 'Pergunta para o terminal' : 'Question for the terminal'">
      </form>
    </div>
    <div class="term-sugg">
      @for (s of suggestions(); track s) {
        <button type="button" (click)="run(s); $event.stopPropagation()">{{ s }}</button>
      }
    </div>
  </div>
  `,
})
export class Terminal {
  private readonly i18n = inject(I18n);
  private readonly theme = inject(ThemeService);
  private readonly body = viewChild.required<ElementRef<HTMLDivElement>>('body');
  private readonly input = viewChild.required<ElementRef<HTMLInputElement>>('input');

  protected readonly lang = this.i18n.lang;
  protected readonly lines = signal<Line[]>([]);
  protected readonly draft = signal('');
  protected readonly suggestions = () => SUGGESTIONS[this.lang()];

  private history: string[] = [];
  private cursor = -1;
  private typing?: ReturnType<typeof setInterval>;

  private readonly intents: Intent[] = [
    { id: 'clear', match: /^(clear|cls|limpar|limpa)$/, answer: () => '', action: () => this.lines.set([]) },
    {
      id: 'help', match: /^(help|ajuda|\?|comandos|commands|ls)$|ajuda|help/,
      answer: l => l === 'pt'
        ? 'Pergunte do seu jeito. Exemplos: "qual sua formação?", "quando você se forma?", "stack", "experiência", "onde você trabalha?", "projetos", "IA", "contato", "baixar cv", "tema", "english", "clear".'
        : 'Ask in your own words. Examples: "education", "when do you graduate?", "stack", "experience", "where do you work?", "projects", "AI", "contact", "download cv", "theme", "portugues", "clear".',
    },
    {
      id: 'graduate', match: /quando.*(forma|termina|conclu)|se forma|formatura|previsao|conclus|when.*(graduat|finish)|graduat(e|ion) date|graduate\b/,
      answer: l => l === 'pt'
        ? 'Previsão de conclusão da graduação em Análise e Desenvolvimento de Sistemas (Descomplica): 2027. Em paralelo, faço pós-graduação em Engenharia de IA Aplicada na UNIPDS, iniciada em 2026.'
        : 'Expected graduation from my undergraduate degree in Systems Analysis and Development (Descomplica): 2027. In parallel I am doing a postgraduate degree in Applied AI Engineering at UNIPDS, started in 2026.',
    },
    {
      id: 'postgrad', match: /\bpos\b|pos-?gradua|unipds|especializa|postgrad|master|mba/,
      answer: l => l === 'pt'
        ? 'Pós-graduação em Engenharia de IA Aplicada (UNIPDS), desde 2026: IA generativa, LLMs, AI Agents, pipelines RAG, engenharia de prompts e arquitetura com segurança e governança.'
        : 'Postgraduate degree in Applied AI Engineering (UNIPDS), since 2026: generative AI, LLMs, AI Agents, RAG pipelines, prompt engineering and secure, governed architecture.',
    },
    {
      id: 'education', match: /forma(cao|do)|faculdade|gradua|estud|educa|curso|universid|education|degree|college|universit|study|studies/,
      answer: l => l === 'pt'
        ? 'Graduação em Análise e Desenvolvimento de Sistemas pela Descomplica (2022 a 2027) e pós-graduação em Engenharia de IA Aplicada pela UNIPDS (desde 2026).'
        : 'Undergraduate degree in Systems Analysis and Development at Descomplica (2022 to 2027) and a postgraduate degree in Applied AI Engineering at UNIPDS (since 2026).',
    },
    {
      id: 'ai', match: /\bia\b|\bai\b|llm|rag|agente|agents?|mcp|inteligencia|openai|langchain|langgraph|vetor|vector|embedding/,
      answer: l => l === 'pt'
        ? 'Trabalho com IA em produção: um agente para tesoureiros (ordens só por ferramentas tipadas), RAG que cita a fonte ou recusa, triagem de sanções com zero falso negativo e evals de LLM no CI. Stack: OpenAI, Anthropic Claude, LangGraph, MCP, pgvector e Redis.'
        : 'I ship AI in production: a treasurer agent (orders through typed tools only), RAG that cites its source or refuses, sanctions screening with zero false negatives, and LLM evals in CI. Stack: OpenAI, Anthropic Claude, LangGraph, MCP, pgvector and Redis.',
    },
    {
      id: 'stack', match: /stack|tecnolog|skills?|habilidade|linguag|ferrament|tech|framework|\.net|c#|angular|react|aws/,
      answer: l => l === 'pt'
        ? 'IA: LLMs, RAG, AI Agents, MCP, LangGraph, OpenAI, Anthropic Claude, pgvector, Redis. Backend: C#, .NET, Python, FastAPI, microsserviços na AWS. Frontend: Angular, React, TypeScript. Infra: Docker, Kubernetes, Kafka, RabbitMQ.'
        : 'AI: LLMs, RAG, AI Agents, MCP, LangGraph, OpenAI, Anthropic Claude, pgvector, Redis. Backend: C#, .NET, Python, FastAPI, microservices on AWS. Frontend: Angular, React, TypeScript. Infra: Docker, Kubernetes, Kafka, RabbitMQ.',
    },
    {
      id: 'current', match: /onde (voce )?trabalha|trabalha (onde|hoje)|emprego atual|atualmente|where.*work|current(ly)?|empresa atual/,
      answer: l => l === 'pt'
        ? 'Hoje sou AI Engineer e engenheiro full stack na Decision Inc., alocado no International Cash Management do Itaú Unibanco (pagamentos internacionais).'
        : "Today I'm an AI Engineer and full stack engineer at Decision Inc., embedded in Itaú Unibanco's International Cash Management (cross-border payments).",
    },
    {
      id: 'experience', match: /experien|trabalh|empresa|carreira|historico|anos|work|job|career|companies|years/,
      answer: l => l === 'pt'
        ? 'Cerca de 5 anos em sistemas financeiros: Decision Inc. → Itaú (2026–hoje), Zup → Itaú (2025–2026), CI&T → Bradesco Open Finance (2024–2025) e IBM → Banco do Brasil (2021–2024). Resultados: -25% de latência, -40% no tempo de resposta do front e +35% em banco e backend.'
        : 'About 5 years in financial systems: Decision Inc. → Itaú (2026–now), Zup → Itaú (2025–2026), CI&T → Bradesco Open Finance (2024–2025) and IBM → Banco do Brasil (2021–2024). Results: -25% latency, -40% frontend response time and +35% database and backend performance.',
    },
    {
      id: 'projects', match: /projet|project|aegis|atlas|github|portfolio|repo/,
      answer: l => l === 'pt'
        ? 'Aegis: pagamentos internacionais com agente de compliance por IA (.NET, RabbitMQ, Outbox, RAG, Angular). Atlas: copiloto de engenharia com servidor MCP, Kafka e pgvector (React). Demos e código na seção "Cartas na manga" e em github.com/Samyrtenorio.'
        : 'Aegis: cross-border payments with an AI compliance agent (.NET, RabbitMQ, Outbox, RAG, Angular). Atlas: engineering copilot with an MCP server, Kafka and pgvector (React). Demos and code in "Aces up my sleeve" and at github.com/Samyrtenorio.',
    },
    {
      id: 'cv', match: /\bcv\b|curriculo|resume|baixar|download/,
      answer: l => l === 'pt' ? 'Baixando o currículo em português (PDF)…' : 'Downloading the resume in English (PDF)…',
      action: () => this.download(),
    },
    {
      id: 'contact', match: /contato|e-?mail|contact|falar|linkedin|telefone|whats|reach/,
      answer: l => l === 'pt'
        ? 'E-mail: samyrcavalcanti@gmail.com · LinkedIn: linkedin.com/in/samyrakin-dotnet · GitHub: github.com/Samyrtenorio'
        : 'Email: samyrcavalcanti@gmail.com · LinkedIn: linkedin.com/in/samyrakin-dotnet · GitHub: github.com/Samyrtenorio',
    },
    {
      id: 'hire', match: /vaga|remot|disponiv|contrat|aberto|hire|hiring|open to|available|job offer/,
      answer: l => l === 'pt'
        ? 'Sim! Procuro vagas de AI Engineer e Software Engineer com LLMs, RAG, AI Agents, .NET e AWS, no Brasil ou remoto para fora. Digite "contato".'
        : 'Yes! Looking for AI Engineer and Software Engineer roles with LLMs, RAG, AI Agents, .NET and AWS, in Brazil or remote worldwide. Type "contact".',
    },
    {
      id: 'where', match: /onde (voce )?mora|cidade|localiza|recife|sao paulo|where.*(live|based)|location/,
      answer: l => l === 'pt' ? 'Recife, Brasil. Trabalho remoto.' : 'Recife, Brazil. Working remotely.',
    },
    {
      id: 'who', match: /quem|whoami|sobre voce|apresenta|about|who are|yourself|nome|name/,
      answer: l => l === 'pt'
        ? 'Samyr Akin Cavalcanti, AI Engineer e engenheiro de software full stack. Levo IA para produção dentro de fluxos financeiros regulados, com .NET, AWS, Angular e React por baixo.'
        : 'Samyr Akin Cavalcanti, AI Engineer and full stack software engineer. I take AI into production inside regulated financial flows, with .NET, AWS, Angular and React underneath.',
    },
    {
      id: 'theme', match: /tema|theme|dark|light|claro|escuro/,
      answer: l => l === 'pt' ? 'Tema alternado.' : 'Theme switched.',
      action: () => this.theme.toggle(),
    },
    {
      id: 'en', match: /^(english|ingles|en)$/,
      answer: () => 'Switched to English. Type "help".',
      action: () => this.i18n.lang.set('en'),
    },
    {
      id: 'pt', match: /^(portugues|portuguese|pt)$/,
      answer: () => 'Agora em português. Digite "ajuda".',
      action: () => this.i18n.lang.set('pt'),
    },
    {
      id: 'sudo', match: /^sudo/,
      answer: l => l === 'pt' ? 'Permissão concedida: sudo contratar-samyr ✓ Digite "contato" para o próximo passo.' : 'Permission granted: sudo hire-samyr ✓ Type "contact" for the next step.',
    },
  ];

  constructor() {
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => clearInterval(this.typing));
    this.lines.set([{
      kind: 'sys',
      text: this.lang() === 'pt'
        ? 'Bem-vindo! Faça uma pergunta sobre mim (ex.: "qual sua formação?") ou digite "ajuda".'
        : 'Welcome! Ask me something (e.g. "what is your education?") or type "help".',
    }]);
  }

  protected focus(): void {
    this.input().nativeElement.focus({ preventScroll: true });
  }

  protected submit(e: Event): void {
    e.preventDefault();
    this.run(this.draft());
  }

  protected onKey(e: KeyboardEvent): void {
    if (e.key === 'ArrowUp' && this.history.length) {
      e.preventDefault();
      this.cursor = Math.min(this.cursor + 1, this.history.length - 1);
      this.draft.set(this.history[this.history.length - 1 - this.cursor]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      this.cursor = Math.max(this.cursor - 1, -1);
      this.draft.set(this.cursor === -1 ? '' : this.history[this.history.length - 1 - this.cursor]);
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault();
      this.lines.set([]);
    }
  }

  protected run(raw: string): void {
    const text = raw.trim();
    this.draft.set('');
    this.cursor = -1;
    if (!text) return;
    this.history.push(text);

    const q = text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[?!.]+$/, '').trim();
    const intent = this.intents.find(i => i.match.test(q));
    const lang = this.lang();

    this.lines.update(l => [...l, { kind: 'in', text }]);
    intent?.action?.();
    if (intent?.id === 'clear') return;

    const answer = intent
      ? intent.answer(this.lang())
      : lang === 'pt'
        ? `Ainda não sei responder "${text}". Tente "help" para ver o que posso responder.`
        : `I can't answer "${text}" yet. Try "help" to see what I know.`;
    this.type(answer);
  }

  /** Efeito de digitação na resposta, como um LLM respondendo em streaming. */
  private type(text: string): void {
    clearInterval(this.typing);
    this.lines.update(l => [...l, { kind: 'out', text: '' }]);
    let i = 0;
    this.typing = setInterval(() => {
      i = Math.min(text.length, i + 3);
      this.lines.update(l => [...l.slice(0, -1), { kind: 'out', text: text.slice(0, i) }]);
      this.scroll();
      if (i >= text.length) clearInterval(this.typing);
    }, 12);
    this.scroll();
  }

  private scroll(): void {
    queueMicrotask(() => {
      const el = this.body().nativeElement;
      el.scrollTop = el.scrollHeight;
    });
  }

  private download(): void {
    const a = document.createElement('a');
    a.href = CV[this.lang()];
    a.download = CV[this.lang()].split('/').pop()!;
    a.click();
  }
}
