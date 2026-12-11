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
    co: 'Decision Inc.', cl: 'Itaú Unibanco', when: { pt: 'mai 2026 — atual', en: 'May 2026 — now' }, dur: { pt: '8 meses', en: '8 months' }, now: true, m: '-25%',
    ml: { pt: 'latência de consultas', en: 'query latency' },
    sum: {
      pt: 'International Cash Management: pagamentos internacionais e operações transfronteiriças. Frontend Angular/React sobre microsserviços .NET na AWS, com LLMs, RAG e AI Agents.',
      en: 'International Cash Management: cross-border payments. Angular/React frontends over .NET microservices on AWS, with LLMs, RAG and AI Agents.',
    },
    b: {
      pt: ['Fluxos de cadastro, consulta, edição, aprovação e exclusão de beneficiários com Angular Standalone, TypeScript e RxJS, com autorização e compliance em cada etapa.', 'Interfaces de ordens de pagamento internacionais nos canais SWIFT, Clearing e Account.', 'RAG com LLMs via OpenAI API e Redis como banco vetorial, ligando recuperação de contexto aos fluxos.', 'Orquestração de AI Agents integrados ao RAG e aos microsserviços .NET na AWS.', 'Integração com APIs REST via Caronte/HATEOAS, organizada em Services, Adapters e DTOs.', 'Spec-Driven Development e testes com Jest e Cypress nos fluxos críticos.'],
      en: ['Beneficiary create, search, edit, approve and delete flows with Angular Standalone, TypeScript and RxJS, with authorization and compliance at every step.', 'International payment order UIs across SWIFT, Clearing and Account channels.', 'RAG with LLMs via the OpenAI API and Redis as a vector database, wiring context retrieval into the flows.', 'AI Agent orchestration integrated with RAG and .NET microservices on AWS.', 'REST API integration via Caronte/HATEOAS, organized into Services, Adapters and DTOs.', 'Spec-Driven Development and Jest/Cypress tests on critical flows.'],
    },
    st: ['Angular', 'React', 'C#/.NET', 'AWS', 'OpenAI API', 'RAG', 'Redis Vector', 'AI Agents', 'Jest', 'Cypress'],
  },
  {
    co: 'Zup Innovation', cl: 'Itaú Unibanco', when: { pt: 'jul 2025 — mai 2026', en: 'Jul 2025 — May 2026' }, dur: { pt: '11 meses', en: '11 months' }, m: '-40%',
    ml: { pt: 'tempo de resposta do frontend', en: 'frontend response time' },
    sum: {
      pt: 'Sustentação e modernização de sistemas corporativos financeiros: migração de legados para Angular e microsserviços .NET na AWS.',
      en: 'Maintaining and modernizing corporate financial systems: migrating legacy apps to Angular and .NET microservices on AWS.',
    },
    b: {
      pt: ['Microsserviços C#/.NET na AWS com BFF em Node.js e mensageria com Kafka e RabbitMQ.', 'Frontend em Angular, React, AngularJS, TypeScript e RxJS integrado a APIs backend.', 'APIs REST conectando aplicações modernas a sistemas legados; serviços WCF e SOAP.', 'SQL Server e Entity Framework Core em persistência e integração de dados.', 'Análise de gargalos e melhorias de performance, estabilidade e manutenibilidade.', 'Mentoria de devs em Angular, arquitetura de componentes, RxJS e code review.'],
      en: ['C#/.NET microservices on AWS with a Node.js BFF and Kafka/RabbitMQ messaging.', 'Frontend in Angular, React, AngularJS, TypeScript and RxJS integrated with backend APIs.', 'REST APIs bridging modern apps and legacy systems; WCF and SOAP services.', 'SQL Server and Entity Framework Core for persistence and data integration.', 'Bottleneck analysis and performance, stability and maintainability improvements.', 'Mentored developers on Angular, component architecture, RxJS and code review.'],
    },
    st: ['.NET', 'ASP.NET', 'Angular', 'React', 'Node.js BFF', 'Kafka', 'RabbitMQ', 'SQL Server', 'WCF/SOAP'],
  },
  {
    co: 'CI&T', cl: 'Bradesco · Open Finance', when: { pt: 'fev 2025 — jul 2025', en: 'Feb 2025 — Jul 2025' }, dur: { pt: '6 meses', en: '6 months' }, m: '-15%',
    ml: { pt: 'incidentes pós-deploy', en: 'post-deploy incidents' },
    sum: {
      pt: 'Open Banking e Open Finance em ambiente regulado, onde segurança e integração entre sistemas são requisitos centrais.',
      en: 'Open Banking and Open Finance in a regulated environment where security and system integration are core requirements.',
    },
    b: {
      pt: ['APIs e serviços backend em C# e .NET na AWS com regras de negócio e validações financeiras.', 'Fluxos de consentimento para autorização e compartilhamento de dados financeiros, conforme a regulação.', 'Transição de componentes monolíticos para microsserviços na AWS via APIs REST.', 'Funcionalidades de pagamentos e integrações entre sistemas bancários.', 'Frontend em Angular, React e TypeScript integrado às APIs.'],
      en: ['Backend APIs and services in C# and .NET on AWS with financial business rules and validation.', 'Consent flows for authorizing and sharing financial data, per regulatory requirements.', 'Moved monolithic components to microservices on AWS via REST APIs.', 'Payment features and integrations between banking systems.', 'Frontend in Angular, React and TypeScript integrated with the APIs.'],
    },
    st: ['C#/.NET', 'AWS', 'Angular', 'React', 'TypeScript', 'Open Finance', 'Microservices'],
  },
  {
    co: 'IBM', cl: 'Banco do Brasil · setor financeiro', when: { pt: 'fev 2021 — fev 2025', en: 'Feb 2021 — Feb 2025' }, dur: { pt: '4 anos 1 mês', en: '4 yrs 1 mo' }, m: '+35%',
    ml: { pt: 'performance de banco e backend', en: 'database & backend performance' },
    sum: {
      pt: 'Modernização, sustentação e integração de tecnologias legadas em sistemas corporativos do setor financeiro.',
      en: 'Modernization, maintenance and integration of legacy technology in corporate financial systems.',
    },
    b: {
      pt: ['Aplicações em C#, .NET Framework, ASP.NET Core e Web Forms.', 'Migração de sistemas legados para Angular e arquiteturas frontend modernas.', 'APIs REST em .NET na AWS conectando aplicações modernas a legados.', 'Serviços WCF e SOAP para comunicação entre sistemas corporativos.', 'SQL Server e Entity Framework Core em persistência e consultas.', 'Mentoria em Angular, RxJS e code review; CI/CD e testes automatizados.'],
      en: ['Applications in C#, .NET Framework, ASP.NET Core and Web Forms.', 'Migrated legacy systems to Angular and modern frontend architecture.', '.NET REST APIs on AWS bridging modern apps and legacy systems.', 'WCF and SOAP services for corporate system communication.', 'SQL Server and Entity Framework Core for persistence and queries.', 'Mentored on Angular, RxJS and code review; CI/CD and automated testing.'],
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
  pt: ['Software Engineer · .NET + AWS', 'AI Engineer · LLMs, RAG, MCP e Agents', 'Full Stack · Angular + React', '~5 anos em sistemas financeiros'],
  en: ['Software Engineer · .NET + AWS', 'AI Engineer · LLMs, RAG, MCP & Agents', 'Full Stack · Angular + React', '~5 years in financial systems'],
};

export const QA: Record<Lang, [string, string][]> = {
  pt: [
    ['Qual a stack principal do Samyr?', 'C# / .NET + AWS no backend, Angular e React no front, e LLMs com RAG, MCP e AI Agents por cima. Tudo em produção bancária.'],
    ['Ele já trabalhou com IA de verdade?', 'Sim: RAG com OpenAI API + Redis vetorial e orquestração de AI Agents no International Cash Management do Itaú.'],
    ['Por que contratar?', '~5 anos em sistemas financeiros críticos, métricas reais (-40% resposta, -25% latência) e visão de arquitetura ponta a ponta.'],
  ],
  en: [
    ["What's Samyr's main stack?", 'C# / .NET + AWS on the backend, Angular and React on the front, with LLMs, RAG, MCP and AI Agents on top. All in banking production.'],
    ['Has he shipped real AI?', 'Yes: RAG with the OpenAI API + Redis vectors and AI Agent orchestration on Itaú International Cash Management.'],
    ['Why hire him?', '~5 years on critical financial systems, real metrics (-40% response time, -25% latency) and end-to-end architecture thinking.'],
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
