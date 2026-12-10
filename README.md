# samyr.dev — Portfólio

Portfólio pessoal de **Samyr Akin Cavalcanti**, Software Engineer & AI Engineer.

**Stack:** Angular 20 (standalone, **zoneless**, Signals, novo control flow `@if`/`@for`), TypeScript strict, CSS puro (sem biblioteca de UI), Canvas 2D e SVG animado. Deploy na Vercel.

## Destaques técnicos

- **Zoneless + Signals:** sem `zone.js`; cada componente usa `ChangeDetectionStrategy.OnPush` e re-renderiza só quando um signal muda.
- **i18n PT/EN sem biblioteca:** um `I18n` service com `signal` + `effect` que sincroniza `<html data-lang>` e `localStorage`. Textos estáticos trocam via CSS; listas dinâmicas leem `lang()`.
- **Diretiva `reveal`:** um único `IntersectionObserver` compartilhado para as animações de entrada e contadores.
- **Animações fora do Angular:** canvas de partículas e loops em `afterNextRender` com limpeza no `DestroyRef`, sem custo de change detection.
- **Conteúdo centralizado** em `src/app/data.ts`: para atualizar o site, normalmente basta editar esse arquivo.
- Respeita `prefers-reduced-motion`.

## Rodando

```bash
npm install
npm start          # http://localhost:4200
npm run build      # dist/samyr-portfolio/browser
```

## Projetos em destaque

- [Aegis Payments](https://github.com/Samyrtenorio/aegis-payments): pagamentos internacionais com agente de compliance (RAG, tool calling), Outbox, Idempotency-Key, RabbitMQ e Angular.
- [Atlas MCP](https://github.com/Samyrtenorio/atlas-mcp): copiloto de engenharia com servidor MCP em .NET, Kafka, pgvector e React.
