// Todo o conteúdo dinâmico do portfólio num lugar só.
// Para atualizar o site, normalmente basta editar este arquivo.

export type Lang = 'pt' | 'en';
export type T = Record<Lang, string>;

export interface Job {
  co: string; cl: string; when: T; dur: T; now?: boolean; m: string; ml: T; sum: T;
  b: Record<Lang, string[]>; st: string[];
}

export const JOBS: Job[] = [
  {
    co: 'Decision Inc.', cl: 'Itaú Unibanco', when: { pt: 'mai 2026 — atual', en: 'May 2026 — now' }, dur: { pt: '7 meses', en: '7 months' }, now: true, m: '-25%',
    ml: { pt: 'latência de consultas', en: 'query latency' },
    sum: {
      pt: 'AI Engineer e full stack no International Cash Management do Itaú: pagamentos internacionais e agentes de IA em produção bancária.',
      en: "AI Engineer and full stack on Itaú's International Cash Management: cross-border payments and AI agents in banking production.",
    },
    b: {
      pt: ['Agente de IA para tesoureiros: pedido ou fatura em PDF vira ordem de pagamento só por ferramentas tipadas, e o código confere limite, horário de corte, cotação e dupla aprovação.', 'RAG híbrido sobre manuais de pagamento (pgvector HNSW + full-text, merge por RRF) que cita a fonte ou recusa a resposta.', 'Triagem de sanções e PEP com zero falso negativo como gate de CI; o LLM só explica o alerta, com citações conferidas em código.', 'Evals de LLM no CI contra gabarito gerado por código e linha de base sem LLM, com guardrails contra prompt injection e mascaramento de dados (LGPD).', 'Frontend em Angular e React sobre microsserviços C#/.NET na AWS, com LangGraph e MCP na orquestração dos agentes.'],
      en: ["Treasurer AI agent: a request or invoice PDF becomes a payment order through typed tools only, while code checks limits, cut-off time, FX quote and four-eyes approval.", 'Hybrid RAG over the payments manual (pgvector HNSW + full-text, merged with RRF) that cites its source or refuses to answer.', 'Sanctions and PEP screening with zero false negatives as a CI gate; the LLM only explains each alert, with citations checked in code.', 'LLM evals in CI against a code-generated golden set and a non-LLM baseline, with prompt-injection guardrails and PII masking (LGPD).', 'Angular and React frontends over C#/.NET microservices on AWS, with LangGraph and MCP orchestrating the agents.'],
    },
    st: ['Python', 'FastAPI', 'C#/.NET', 'Angular', 'React', 'LangGraph', 'RAG', 'OpenAI API', 'Anthropic Claude', 'pgvector', 'Redis', 'AWS'],
  },
  {
    co: 'Zup Innovation', cl: 'Itaú Unibanco', when: { pt: 'mai 2025 — mai 2026', en: 'May 2025 — May 2026' }, dur: { pt: '1 ano', en: '1 year' }, m: '-40%',
    ml: { pt: 'tempo de resposta do frontend', en: 'frontend response time' },
    sum: {
      pt: 'Software engineer full stack: modernização de sistemas financeiros e o primeiro uso de IA generativa em produção no time.',
      en: "Full stack software engineer: modernizing financial systems and the team's first production use of generative AI.",
    },
    b: {
      pt: ['Migração de aplicações legadas para Angular e microsserviços C#/.NET na AWS, com BFF em Node.js e mensageria com Kafka e RabbitMQ.', 'Análise de código Web Forms e WCF com LLMs (OpenAI API e Anthropic Claude) e RAG sobre o código legado, para mapear regras de negócio antes de cada migração.', 'Agente com LangChain e LangGraph para tarefas de migração: tool calling, servidor MCP com a documentação e nada entra sem testes verdes e revisão humana.', 'Análise de gargalos com CloudWatch e melhorias de performance, latência e estabilidade; mentoria em Angular e RxJS.'],
      en: ['Migrated legacy applications to Angular and C#/.NET microservices on AWS, with a Node.js BFF and Kafka/RabbitMQ messaging.', 'LLM-assisted analysis of legacy Web Forms and WCF code (OpenAI API and Anthropic Claude) with RAG over the codebase, mapping business rules before each migration.', 'LangChain and LangGraph agent for migration tasks: tool calling, an MCP server for the docs, and nothing merges without green tests and human review.', 'Bottleneck analysis with CloudWatch and performance, latency and stability improvements; mentored on Angular and RxJS.'],
    },
    st: ['C#/.NET', 'Angular', 'React', 'Node.js BFF', 'Kafka', 'RabbitMQ', 'LangChain', 'LangGraph', 'MCP', 'WCF/SOAP'],
  },
  {
    co: 'CI&T', cl: 'Bradesco · Open Finance', when: { pt: 'mai 2024 — mai 2025', en: 'May 2024 — May 2025' }, dur: { pt: '1 ano', en: '1 year' }, m: '-15%',
    ml: { pt: 'incidentes pós-deploy', en: 'post-deploy incidents' },
    sum: {
      pt: 'Open Banking e Open Finance em ambiente regulado, onde segurança e integração entre sistemas são requisitos centrais.',
      en: 'Open Banking and Open Finance in a regulated environment, where security and system integration are core requirements.',
    },
    b: {
      pt: ['APIs e serviços backend em C# e .NET na AWS, com regras de negócio e validações financeiras.', 'Fluxos de consentimento para autorização e compartilhamento de dados (Open Finance), com OAuth 2.0 e trilha de auditoria.', 'Transição de componentes monolíticos para microsserviços na AWS via APIs REST, com testes em xUnit e Jest e pipelines de CI/CD.', 'Primeiros protótipos com a OpenAI API para resumir logs de erro e uso de assistentes de código com LLM.'],
      en: ['Backend APIs and services in C# and .NET on AWS, with financial business rules and validation.', 'Consent flows for authorizing and sharing financial data (Open Finance), with OAuth 2.0 and audit trails.', 'Moved monolithic components to AWS microservices via REST APIs, with xUnit and Jest tests and CI/CD pipelines.', 'First OpenAI API prototypes summarizing API error logs, and LLM coding assistants in daily work.'],
    },
    st: ['C#/.NET', 'AWS', 'Angular', 'React', 'TypeScript', 'OAuth 2.0', 'Open Finance', 'Microservices'],
  },
  {
    co: 'IBM', cl: 'Banco do Brasil · Bradesco', when: { pt: 'fev 2021 — mai 2024', en: 'Feb 2021 — May 2024' }, dur: { pt: '3 anos e 3 meses', en: '3 years 3 months' }, m: '+35%',
    ml: { pt: 'performance de banco e backend', en: 'database & backend performance' },
    sum: {
      pt: 'Modernização, sustentação e integração de sistemas corporativos do setor financeiro, com foco em tecnologias legadas.',
      en: 'Modernization, maintenance and integration of corporate financial systems, focused on legacy technology.',
    },
    b: {
      pt: ['Aplicações em C#, .NET Framework, ASP.NET Core e Web Forms, com migração para Angular e arquiteturas frontend modernas.', 'APIs REST em .NET na AWS conectando aplicações modernas a sistemas legados; serviços WCF e SOAP.', 'SQL Server e Entity Framework Core com otimização de consultas e persistência de dados.', 'Mentoria em Angular, RxJS e code review; Agile e Enterprise Design Thinking com as áreas de negócio.'],
      en: ['Applications in C#, .NET Framework, ASP.NET Core and Web Forms, migrated to Angular and modern frontend architecture.', 'REST APIs in .NET on AWS bridging modern apps and legacy systems; WCF and SOAP services.', 'SQL Server and Entity Framework Core with query optimization and data persistence.', 'Mentored on Angular, RxJS and code review; Agile and Enterprise Design Thinking with business stakeholders.'],
    },
    st: ['C#', '.NET Framework', 'ASP.NET Core', 'Angular', 'AngularJS', 'WCF/SOAP', 'SQL Server', 'EF Core'],
  },
];

export interface Featured {
  slug: string; name: string; demo: string; tagline: T; kicker: T; desc: T; images: string[]; url: string;
  glow: string; highlights: Record<Lang, string[]>; stack: string[]; ai: string[];
}

export const FEATURED: Featured[] = [
  {
    slug: 'aegis-payments', name: 'Aegis', demo: 'https://aegis-payments-lime.vercel.app', url: 'https://github.com/Samyrtenorio/aegis-payments', glow: 'rgba(200,255,61,.35)',
    kicker: { pt: 'Pagamentos internacionais · IA aplicada', en: 'Cross-border payments · Applied AI' },
    tagline: { pt: 'pagamentos com agente de compliance', en: 'payments with an AI compliance agent' },
    desc: {
      pt: 'Plataforma orientada a eventos onde cada ordem SWIFT/Clearing é analisada por um agente de IA com RAG. O LLM recomenda, as regras decidem.',
      en: 'Event-driven platform where every SWIFT/Clearing order is reviewed by a RAG-powered AI agent. The LLM recommends, the rules decide.',
    },
    images: ['img/aegis-1.jpg', 'img/aegis-2.jpg'],
    highlights: {
      pt: ['<b>Idempotency-Key atômica</b>: chave, ordem e evento gravados numa única transação, com tratamento de concorrência', '<b>Transactional Outbox</b> com <code>FOR UPDATE SKIP LOCKED</code> publicando no RabbitMQ', '<b>Agente com tool calling</b>, RAG no Redis vetorial, guardrails determinísticos e fail-safe', '<b>Angular 20 zoneless</b> com Signals, mostrando o raciocínio do agente ao vivo via SSE'],
      en: ['<b>Atomic Idempotency-Key</b>: key, order and event written in a single transaction, race-safe', '<b>Transactional Outbox</b> with <code>FOR UPDATE SKIP LOCKED</code> publishing to RabbitMQ', '<b>Tool-calling agent</b>, RAG on Redis vectors, deterministic guardrails and fail-safe', '<b>Zoneless Angular 20</b> with Signals, streaming the agent\'s reasoning live via SSE'],
    },
    stack: ['.NET 10', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'RabbitMQ', 'MassTransit', 'Angular 20', 'Docker'],
    ai: ['RAG', 'Redis Vector', 'Tool calling', 'Guardrails'],
  },
  {
    slug: 'atlas-mcp', name: 'Atlas', demo: 'https://atlas-mcp-beta.vercel.app', url: 'https://github.com/Samyrtenorio/atlas-mcp', glow: 'rgba(61,224,255,.35)',
    kicker: { pt: 'Model Context Protocol · RAG', en: 'Model Context Protocol · RAG' },
    tagline: { pt: 'copiloto de engenharia com MCP', en: 'engineering copilot over MCP' },
    desc: {
      pt: 'Um servidor MCP em .NET transforma ADRs e runbooks em tools que o Claude, o Cursor e o próprio app consomem. Ingestão assíncrona via Kafka e busca vetorial no pgvector.',
      en: 'A .NET MCP server turns ADRs and runbooks into tools consumed by Claude, Cursor and the app itself. Async ingestion over Kafka and vector search on pgvector.',
    },
    images: ['img/atlas-1.jpg', 'img/atlas-3.jpg', 'img/atlas-2.jpg'],
    highlights: {
      pt: ['<b>Servidor MCP</b> com o SDK oficial em C#, rodando em stdio e Streamable HTTP', '<b>Agente cliente MCP</b>: descobre as tools em tempo de execução e mostra o trace de cada chamada', '<b>Kafka</b> com 3 partições, commit manual, retry, DLQ e consumer idempotente', '<b>pgvector + HNSW</b>, chunking recursivo, <code>COPY</code> binário e UI em React 19'],
      en: ['<b>MCP server</b> on the official C# SDK, over stdio and Streamable HTTP', '<b>MCP-client agent</b>: discovers tools at runtime and traces every call', '<b>Kafka</b> with 3 partitions, manual commits, retries, DLQ and an idempotent consumer', '<b>pgvector + HNSW</b>, recursive chunking, binary <code>COPY</code> and a React 19 UI'],
    },
    stack: ['.NET 10', 'MCP C# SDK', 'Kafka', 'PostgreSQL', 'pgvector', 'React 19', 'Vite', 'Docker'],
    ai: ['MCP', 'RAG', 'Agents', 'Embeddings'],
  },
];

export const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178c6', JavaScript: '#f1e05a', HTML: '#e34c26', CSS: '#8f7bff', Go: '#00add8', 'C#': '#68217a',
};

export const PROJECTS: { n: string; l: string; d: T; live?: string; feat?: boolean }[] = [
  { n: 'mock-api-dashboard', l: 'CSS', feat: true, live: 'https://mock-api-dashboard-pink.vercel.app', d: { pt: 'Dashboard que consome uma API mockada: cards, tabelas e estados de carregamento. Publicado na Vercel.', en: 'A dashboard consuming a mocked API: cards, tables and loading states. Deployed on Vercel.' } },
  { n: 'api-dotnet', l: 'C#', d: { pt: 'Estudos de API REST com .NET.', en: 'REST API studies with .NET.' } },
  { n: 'next.js', l: 'TypeScript', live: 'https://next-js-iota-three-79.vercel.app', d: { pt: 'Experimentos com Next.js, publicados na Vercel.', en: 'Next.js experiments, deployed on Vercel.' } },
  { n: 'go_project', l: 'Go', d: { pt: 'Explorando Go como segunda linguagem de backend.', en: 'Exploring Go as a second backend language.' } },
  { n: 'my-crud', l: 'TypeScript', d: { pt: 'CRUD em TypeScript.', en: 'A CRUD app in TypeScript.' } },
  { n: 'Attus-project', l: 'HTML', d: { pt: 'Projeto em destaque no perfil do GitHub.', en: 'Pinned project on GitHub.' } },
  { n: 'my-place', l: 'JavaScript', d: { pt: 'Aplicativo com React.', en: 'An app built with React.' } },
  { n: 'convert-money', l: 'HTML', d: { pt: 'Conversor de moedas com HTML, CSS e JavaScript.', en: 'Currency converter in HTML, CSS and JavaScript.' } },
];

export const ROLES: Record<Lang, string[]> = {
  pt: ['AI Engineer · LLMs, RAG, Agents e MCP', 'Engenheiro de Software Full Stack · .NET + AWS', 'Angular · React · TypeScript', '~5 anos em fintech e pagamentos'],
  en: ['AI Engineer · LLMs, RAG, Agents & MCP', 'Full Stack Software Engineer · .NET + AWS', 'Angular · React · TypeScript', '~5 years in fintech & payments'],
};

export const QA: Record<Lang, [string, string][]> = {
  pt: [
    ['Qual a stack principal do Samyr?', 'AI Engineering com LLMs, RAG, AI Agents e MCP, sobre um backend C#/.NET na AWS e frontends em Angular e React. Tudo em produção bancária.'],
    ['Ele já colocou IA em produção?', 'Sim: um agente de IA para tesoureiros no Itaú, RAG que cita a fonte ou recusa, triagem de sanções e evals de LLM rodando no CI.'],
    ['Por que contratar?', 'Cerca de 5 anos em sistemas financeiros, métricas reais (-25% de latência, -40% de resposta no frontend) e a disciplina de medir IA contra linhas de base simples.'],
  ],
  en: [
    ["What's Samyr's main stack?", 'AI Engineering with LLMs, RAG, AI Agents and MCP, on a C#/.NET backend on AWS with Angular and React frontends. All in banking production.'],
    ['Has he shipped real AI?', 'Yes: a treasurer AI agent at Itaú, RAG that cites its source or refuses, sanctions screening and LLM evals running in CI.'],
    ['Why hire him?', '~5 years on critical financial systems, real metrics (-25% latency, -40% frontend response time) and the discipline of measuring AI against simple baselines.'],
  ],
};

export const MARQUEE = ['C#', '.NET', 'AWS', 'Angular', 'React', 'LLMs', 'RAG', 'MCP', 'AI Agents', 'TypeScript', 'Kafka', 'RabbitMQ', 'LangGraph', 'Docker', 'Redis', 'pgvector'];

export const TRACE = {
  points: [[80, 45], [220, 45], [220, 125], [360, 125], [360, 205], [220, 205], [220, 285], [80, 285]] as [number, number][],
  logs: [
    ['c', 'GET /payments/international → angular'], ['', 'BFF: jwt ok · rate-limit 12/100'],
    ['', 'POST /api/beneficiaries · Idempotency-Key: 7f3a…'], ['ai', 'redis.vector.knn(k=5) · 4 chunks · 11ms'],
    ['ai', 'llm.generate(context=rag) · tokens 412'], ['ai', 'agent.plan → tool:compliance.check ✓'],
    ['', 'sqs.publish(payment.created) · ecs task ok'], ['ok', '200 OK · streamed to client'],
  ] as [string, string][],
};

/** Currículos em PDF (gerados a partir do LinkedIn), servidos de /public/cv. */
export const CV: Record<Lang, string> = {
  pt: 'cv/Samyr-Akin-Cavalcanti-CV-PT.pdf',
  en: 'cv/Samyr-Akin-Cavalcanti-Resume-EN.pdf',
};
