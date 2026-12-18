import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { I18n } from './shared/i18n';
import { Reveal } from './shared/reveal';
import { Background } from './shared/background';
import { Hero } from './sections/hero';
import { Pipeline } from './sections/pipeline';
import { Experience } from './sections/experience';
import { Featured } from './sections/featured';
import { AiLab } from './sections/ai-lab';
import { Projects } from './sections/projects';
import { Terminal } from './sections/terminal';
import { ThemeService } from './shared/theme';
import { CV, Lang, MARQUEE } from './data';

/**
 * Página única do portfólio. Seções interativas são componentes próprios;
 * seções de conteúdo estático ficam neste template.
 * Angular 20: standalone, zoneless, Signals e o novo control flow (@if / @for).
 */
@Component({
  selector: 'app-root',
  imports: [Reveal, Background, Hero, Pipeline, Experience, Featured, AiLab, Projects, Terminal],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
<app-background />

<nav class="nav">
  <span class="logo">samyr.dev</span>
  <a class="l" href="#ai">AI</a>
  <a class="l" href="#destaques"><span lang="pt">projetos</span><span lang="en">projects</span></a>
  <a class="l" href="#experiencia"><span lang="pt">experiência</span><span lang="en">experience</span></a>
  <a class="l" href="#sobre"><span lang="pt">sobre</span><span lang="en">about</span></a>
  <a class="l" href="#contato"><span lang="pt">contato</span><span lang="en">contact</span></a>
  <a class="l cv" [href]="cv()" download>CV ↓</a>
  <button type="button" class="theme-btn" (click)="theme.toggle()"
          [attr.aria-label]="theme.theme() === 'dark' ? (lang() === 'pt' ? 'Mudar para tema claro' : 'Switch to light theme') : (lang() === 'pt' ? 'Mudar para tema escuro' : 'Switch to dark theme')">
    @if (theme.theme() === 'dark') {
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
    } @else {
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>
    }
  </button>
  <div class="lang">
    @for (l of langs; track l) {
      <button type="button" [attr.data-l]="l" (click)="setLang(l)">{{ l.toUpperCase() }}</button>
    }
  </div>
</nav>

<app-hero />

<div class="marq"><div class="t">
  @for (m of marquee; track $index) { <span>{{ m }}</span> }
</div></div>

<main>
<!-- AI -->
<section id="ai" class="ai-sec">
  <div class="wrap">
    <div class="tag">AI Engineering</div>
    <h2 reveal><span lang="pt">LLMs em <em>produção</em>,<br>não em demo.</span><span lang="en">LLMs in <em>production</em>,<br>not in demos.</span></h2>
    <p class="lead" reveal><span lang="pt">IA generativa só vale quando é rápida, segura, observável e útil. Gerar código ficou fácil; projetar sistemas resilientes continua exigindo engenharia.</span><span lang="en">Generative AI only matters when it is fast, secure, observable and useful. Generating code got easy; designing resilient systems still takes engineering.</span></p>
    <app-ai-lab />
  </div>
</section>

<!-- FEATURED -->
<section id="destaques">
  <div class="wrap">
    <div class="tag"><span lang="pt">Projetos autorais</span><span lang="en">Flagship projects</span></div>
    <h2 reveal><span lang="pt">Cartas na <em>manga</em>.</span><span lang="en">Aces up my <em>sleeve</em>.</span></h2>
    <p class="lead" reveal>
      <span lang="pt">Dois sistemas completos, do banco de dados à interface, com cada decisão técnica documentada no README: idempotência, outbox, mensageria, RAG, agentes e MCP.</span>
      <span lang="en">Two complete systems, from database to UI, with every technical decision documented in the README: idempotency, outbox, messaging, RAG, agents and MCP.</span>
    </p>
    <app-featured />
  </div>
</section>

<!-- EXPERIENCE -->
<section id="experiencia">
  <div class="wrap">
    <div class="tag"><span lang="pt">Experiência</span><span lang="en">Experience</span></div>
    <h2 reveal><span lang="pt">Onde já <em>deployei</em>.</span><span lang="en">Where I've <em>shipped</em>.</span></h2>
    <p class="lead" reveal><span lang="pt">Clique em cada empresa para ver as entregas.</span><span lang="en">Click a company to see what I delivered.</span></p>
    <app-experience />
  </div>
</section>

<!-- NUMBERS -->
<section style="padding-bottom:40px">
  <div class="wrap">
    <div class="tag"><span lang="pt">Impacto medido</span><span lang="en">Measured impact</span></div>
    <h2 reveal><span lang="pt">Código que <em>move</em> ponteiros.</span><span lang="en">Code that <em>moves</em> the needle.</span></h2>
    <div class="nums" reveal>
      <div class="num"><b data-count="40">0<sup>%</sup></b><p lang="pt">menos tempo de resposta no frontend</p><p lang="en">faster frontend response time</p><small>Zup · Itaú</small></div>
      <div class="num"><b data-count="35">0<sup>%</sup></b><p lang="pt">mais performance em banco e backend</p><p lang="en">better database & backend performance</p><small>IBM</small></div>
      <div class="num"><b data-count="25">0<sup>%</sup></b><p lang="pt">menos latência de consultas</p><p lang="en">lower query latency</p><small>Decision · Itaú</small></div>
      <div class="num"><b data-count="15">0<sup>%</sup></b><p lang="pt">menos incidentes pós-deploy</p><p lang="en">fewer post-deploy incidents</p><small>CI&amp;T · Open Finance</small></div>
    </div>
  </div>
</section>

<!-- ABOUT -->
<section id="sobre">
  <div class="wrap about-grid">
    <div class="about-text">
      <div class="tag"><span lang="pt">Sobre</span><span lang="en">About</span></div>
      <h2 reveal><span lang="pt">Levo IA para <em>produção</em>.</span><span lang="en">Taking AI to <em>production</em>.</span></h2>
      <div lang="pt">
        <p reveal>Sou <strong>AI Engineer</strong> e engenheiro de software full stack, com cerca de <strong>5 anos em sistemas financeiros</strong>. Levo <strong>LLMs, RAG e AI Agents</strong> para produção dentro de fluxos bancários regulados, com limites, auditoria e evals no CI.</p>
        <p reveal>Antes da IA, construí microsserviços <strong>C#/.NET na AWS</strong> e frontends em Angular e React para Itaú, Bradesco e Banco do Brasil: modernização de legado, Open Banking e pagamentos. Cuido das entregas de ponta a ponta, do system design às evals.</p>
        <p reveal>Pós-graduação em <strong>Engenharia de IA Aplicada</strong> (UNIPDS) e graduação em Análise e Desenvolvimento de Sistemas (Descomplica, previsão 2027).</p>
      </div>
      <div lang="en">
        <p reveal>I'm an <strong>AI Engineer</strong> and full stack software engineer with about <strong>5 years in financial systems</strong>. I take <strong>LLMs, RAG and AI Agents</strong> into production inside regulated banking flows, with limits, audit trails and evals in CI.</p>
        <p reveal>Before AI, I built <strong>C#/.NET microservices on AWS</strong> and Angular/React frontends for Itaú, Bradesco and Banco do Brasil: legacy modernization, Open Banking and payments. I own work end to end, from system design to evals.</p>
        <p reveal>Postgraduate degree in <strong>Applied AI Engineering</strong> (UNIPDS) and an undergraduate degree in Systems Analysis and Development (Descomplica, expected 2027).</p>
      </div>
      <div class="banks" reveal>
        <div class="bank"><b>Itaú Unibanco</b><span>Cash Mgmt · AI</span></div>
        <div class="bank"><b>Bradesco</b><span>Open Finance</span></div>
        <div class="bank"><b>Banco do Brasil</b><span lang="pt">Modernização</span><span lang="en">Modernization</span></div>
      </div>
    </div>
    <app-pipeline reveal />
  </div>
</section>

<!-- TERMINAL -->
<section id="terminal">
  <div class="wrap">
    <div class="tag">Terminal</div>
    <h2 reveal><span lang="pt">Pergunte <em>direto</em>.</span><span lang="en">Just <em>ask</em>.</span></h2>
    <p class="lead" reveal><span lang="pt">Um terminal de verdade: digite perguntas como "qual sua formação?" ou "quando você se forma?" e ele responde.</span><span lang="en">A real terminal: type questions like "what is your education?" or "when do you graduate?" and it answers.</span></p>
    <app-terminal reveal />
  </div>
</section>

<!-- STACK -->
<section id="stack">
  <div class="wrap">
    <div class="tag">Stack</div>
    <h2 reveal><span lang="pt">Caixa de <em>ferramentas</em>.</span><span lang="en">The <em>toolbox</em>.</span></h2>
    <div class="stack-grid">
      <div class="sg" reveal><h5>AI Engineering <span>01</span></h5><ul><li>LLMs · OpenAI · Claude<span>gen</span></li><li>RAG · pgvector · Redis<span>ctx</span></li><li>LangGraph · LangChain<span>agents</span></li><li>MCP · tool calling<span>tools</span></li><li>Evals · Langfuse<span>quality</span></li><li>LightGBM · scikit-learn<span>ml</span></li></ul></div>
      <div class="sg" reveal><h5>Backend <span>02</span></h5><ul><li>C# · .NET · ASP.NET Core<span>core</span></li><li>Python · FastAPI<span>ai svc</span></li><li>Entity Framework Core<span>orm</span></li><li>Node.js · BFF<span>edge</span></li><li>Kafka · RabbitMQ<span>events</span></li><li>SQL Server · PostgreSQL<span>db</span></li></ul></div>
      <div class="sg" reveal><h5>Frontend <span>03</span></h5><ul><li>Angular<span>signals</span></li><li>React<span>hooks</span></li><li>TypeScript<span>strict</span></li><li>RxJS<span>streams</span></li><li>Design Systems<span>ui</span></li><li>Next.js<span>ssr</span></li></ul></div>
      <div class="sg" reveal><h5>Cloud · Quality <span>04</span></h5><ul><li>AWS Lambda · ECS<span>compute</span></li><li>Aurora · SQS/SNS<span>data</span></li><li>CloudWatch · OpenTelemetry<span>obs</span></li><li>Docker · Kubernetes<span>ship</span></li><li>Terraform · CI/CD<span>infra</span></li><li>xUnit · Jest · Playwright<span>tests</span></li></ul></div>
    </div>
  </div>
</section>

<!-- PROJECTS -->
<section id="projetos">
  <div class="wrap">
    <div class="tag"><span lang="pt">Mais no GitHub</span><span lang="en">More on GitHub</span></div>
    <h2 reveal><span lang="pt">Laboratório <em>aberto</em>.</span><span lang="en">The <em>open</em> lab.</span></h2>
    <p class="lead" reveal><span lang="pt">Estudos e experimentos que construí em público ao longo do caminho.</span><span lang="en">Studies and experiments I've built in public along the way.</span></p>
    <app-projects />
    <div class="gh-strip" reveal>
      <span><b>38+</b> <span lang="pt">repositórios públicos · desde 2022</span><span lang="en">public repositories · since 2022</span></span>
      <a class="btn g" href="https://github.com/Samyrtenorio?tab=repositories" target="_blank" rel="noopener"><span lang="pt">Ver todos no GitHub ↗</span><span lang="en">See all on GitHub ↗</span></a>
    </div>
  </div>
</section>

<!-- WRITING -->
<section id="escrita">
  <div class="wrap">
    <div class="tag"><span lang="pt">Escrevo sobre</span><span lang="en">I write about</span></div>
    <h2 reveal><span lang="pt">Ideias, <em>em público</em>.</span><span lang="en">Ideas, <em>in public</em>.</span></h2>
    <p class="lead" reveal><span lang="pt">Posts técnicos bilíngues no LinkedIn para mais de 5 mil seguidores.</span><span lang="en">Bilingual technical posts on LinkedIn for 5,000+ followers.</span></p>
    <div class="posts">
      <a class="post" reveal [href]="linkedinActivity" target="_blank" rel="noopener"><div><span class="k">ANGULAR × C#</span><h4 lang="pt">Angular e C# têm mais em comum do que parece</h4><h4 lang="en">Angular and C# have more in common than you'd think</h4></div><div class="imp"><b>16.3k</b><span lang="pt">impressões</span><span lang="en">impressions</span></div></a>
      <a class="post" reveal [href]="linkedinActivity" target="_blank" rel="noopener"><div><span class="k">.NET + ANGULAR</span><h4 lang="pt">O back fala JSON, o front espera um contrato</h4><h4 lang="en">The back-end speaks JSON, the front-end expects a contract</h4></div><div class="imp"><b>8.4k</b><span lang="pt">impressões</span><span lang="en">impressions</span></div></a>
      <a class="post" reveal [href]="linkedinActivity" target="_blank" rel="noopener"><div><span class="k">DISTRIBUTED SYSTEMS</span><h4 lang="pt">Idempotência: quando a API acerta e o cliente acha que falhou</h4><h4 lang="en">Idempotency: when the API succeeds but the client thinks it failed</h4></div><div class="imp"><b>R$500</b><span lang="pt">× 2 nunca mais</span><span lang="en">× 2 never again</span></div></a>
      <a class="post" reveal [href]="linkedinActivity" target="_blank" rel="noopener"><div><span class="k">AI ENGINEERING</span><h4 lang="pt">AI Engineering com Angular vai além de um chatbot</h4><h4 lang="en">AI Engineering with Angular is more than a chatbot</h4></div><div class="imp"><b>BFF</b><span>→ LLM → RAG</span></div></a>
    </div>
  </div>
</section>

<!-- EDUCATION -->
<section id="formacao">
  <div class="wrap">
    <div class="tag"><span lang="pt">Formação</span><span lang="en">Education</span></div>
    <h2 reveal><span lang="pt">Sempre <em>compilando</em>.</span><span lang="en">Always <em>compiling</em>.</span></h2>
    <div class="edu">
      <div class="ed" reveal><span class="y">2026 → <span lang="pt">atual</span><span lang="en">now</span></span><h4>UNIPDS</h4><div class="s"><span lang="pt">Pós-graduação · Engenharia de IA Aplicada</span><span lang="en">Postgraduate · Applied AI Engineering</span></div>
        <p lang="pt">IA generativa, LLMs, agentes autônomos, pipelines RAG, engenharia de prompts e arquitetura escalável com segurança e governança.</p>
        <p lang="en">Generative AI, LLMs, autonomous agents, RAG pipelines, prompt engineering and scalable architecture with security and governance.</p>
        <div class="bar"><i data-w="20%"></i></div></div>
      <div class="ed" reveal><span class="y">2022 → 2027</span><h4>Descomplica</h4><div class="s"><span lang="pt">Graduação · Análise e Desenvolvimento de Sistemas</span><span lang="en">Undergraduate · Systems Analysis and Development</span></div>
        <p lang="pt">C#, .NET, Angular, Docker, microsserviços, SQL e o ciclo de vida completo do software, aplicado na prática em plataformas financeiras.</p>
        <p lang="en">C#, .NET, Angular, Docker, microservices, SQL and the full software lifecycle, applied hands-on in financial platforms.</p>
        <div class="bar"><i data-w="80%"></i></div></div>
    </div>
  </div>
</section>

<!-- CONTACT -->
<section class="contact" id="contato">
  <div class="wrap">
    <div class="tag" style="justify-content:center"><span lang="pt">Contato</span><span lang="en">Contact</span></div>
    <h2 reveal><span lang="pt">Bora construir<br><em>algo grande?</em></span><span lang="en">Let's build<br><em>something big?</em></span></h2>
    <p class="lead" reveal style="margin:0 auto"><span lang="pt">Procuro vagas de AI Engineer e Software Engineer com LLMs, RAG, AI Agents, .NET e AWS, no Brasil ou remoto para fora.</span><span lang="en">Looking for AI Engineer and Software Engineer roles with LLMs, RAG, AI Agents, .NET and AWS, in Brazil or remote worldwide.</span></p>
    <div class="mail" reveal (click)="copyEmail()">{{ email }} <small>{{ copied() ? (lang() === 'pt' ? 'copiado ✓' : 'copied ✓') : (lang() === 'pt' ? 'clique para copiar' : 'click to copy') }}</small></div>
    <div class="socials" reveal>
      <a class="btn p" [href]="'mailto:' + email">Email</a>
      <a class="btn g" [href]="cv()" download><span lang="pt">Baixar currículo (PDF)</span><span lang="en">Download resume (PDF)</span> ↓</a>
      <a class="btn g" href="https://www.linkedin.com/in/samyrakin-dotnet/" target="_blank" rel="noopener">LinkedIn ↗</a>
      <a class="btn g" href="https://github.com/Samyrtenorio" target="_blank" rel="noopener">GitHub ↗</a>
    </div>
  </div>
</section>

</main>

<footer><div class="wrap">
  <span>© 2026 Samyr Akin Cavalcanti</span>
  <span>Angular 20 · zoneless · Signals — <span lang="pt">feito à mão, sem biblioteca de UI</span><span lang="en">hand-built, no UI library</span></span>
</div></footer>
  `,
})
export class App {
  private readonly i18n = inject(I18n);
  protected readonly lang = this.i18n.lang;
  protected readonly langs: Lang[] = ['pt', 'en'];
  protected readonly marquee = [...MARQUEE, ...MARQUEE]; // duplicado para o loop infinito do CSS
  protected readonly email = 'samyrcavalcanti' + '@' + 'gmail.com';
  protected readonly linkedinActivity = 'https://www.linkedin.com/in/samyrakin-dotnet/recent-activity/all/';
  protected readonly copied = signal(false);
  protected readonly theme = inject(ThemeService);
  protected readonly cv = computed(() => CV[this.lang()]);

  protected setLang(l: Lang): void {
    this.i18n.lang.set(l);
  }

  protected copyEmail(): void {
    navigator.clipboard?.writeText(this.email);
    this.copied.set(true);
  }
}
