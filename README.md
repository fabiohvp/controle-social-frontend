# Controle Social — Frontend

🇧🇷 Português | [🇺🇸 English](README.en.md)

**Aplicação:** https://controle-social-frontend.vercel.app/

## Meu objetivo

Recriar o **Painel de Controle** do Tribunal de Contas do Estado do Espírito Santo (TCE-ES) utilizando Next.js, mantendo o mesmo conteúdo e as mesmas regras de negócio do site original ([paineldecontrole.tcees.tc.br](https://paineldecontrole.tcees.tc.br)).

## Objetivo do painel

O Painel de Controle consolida os dados enviados pelos órgãos jurisdicionados por meio da plataforma CidadES e, complementarmente, dados de outras entidades (IBGE, INEP, PNUD, TSE).

Seu objetivo é dar transparência à gestão pública capixaba e apoiar o **controle social**: qualquer cidadão pode consultar, por ano, como o Estado e os 78 municípios arrecadam, gastam e cumprem os limites legais. Principais áreas:

- **Município e Estado** — visão geral, gestão fiscal (LRF, endividamento, saúde, educação, FUNDEB), gestão orçamentária e previdência (RPPS).
- **Execução orçamentária** — receitas, despesas e relatórios.
- **Folha de pagamento** — vínculos, vantagens/descontos, afastamentos, ingressos e desligamentos.
- **Áreas temáticas** — saúde, educação, assistência social, saneamento, contratações públicas, emendas parlamentares, entre outras.
- **Fiscalização, rankings e indicadores consolidados** — IEGM, IEGE, comparações entre municípios.
- **Prestação de contas e obrigações de envio** — remessas e monitoramento de deliberações.
- **Boletins, obras, projeções e "Prefeito por um dia"**.

## Tecnologias

| Área | Tecnologia |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router, Turbopack) + React 19 |
| Linguagem | TypeScript |
| Estilo | Tailwind CSS 3, `clsx`, `tailwind-merge` |
| Gráficos | Apache ECharts 6 |
| Estado no cliente | Jotai + React Context |
| Mapas | Google Maps (geocodificação via rota de API) |
| UI | `react-icons`, `react-tooltip`, `react-responsive-carousel` |
| Testes | Vitest |
| Qualidade | ESLint (`eslint-config-next`) + Prettier |
| Deploy | Vercel |

Os dados vêm da API do Painel de Controle do TCE-ES.

## Padrões e convenções

### Arquitetura

- **App Router com Server Components por padrão.** Os dados são buscados no servidor; componentes interativos são marcados com `"use client"`.
- **Rotas em kebab-case**, em português (`/municipio/[ano]/[municipio]/gestao-fiscal/...`). URLs do site legado são redirecionadas em `next.config.js`.
- **Registro de páginas por seção (`routes.ts`).** Cada seção declara todas as páginas do site oficial. A flag `implementado` controla se o item aparece na sidebar e nos breadcrumbs. Detalhes em [docs/ARQUITETURA-MUNICIPIO-ESTADO.md](docs/ARQUITETURA-MUNICIPIO-ESTADO.md).
- **Layouts por seção** montam `DashboardLayout`, sidebar e breadcrumb. A página retorna só o conteúdo.
- **Pastas privadas `_components/`** guardam componentes de uso exclusivo da rota.
- **Fetch seguro** com `fetchJson` (`src/shared/api.ts`): usa `cache` do React e retorna `null` em erro, 204 ou JSON inválido, sem quebrar o SSR.

## Estrutura

```
src/
├── app/          rotas (App Router) e rotas de API (src/app/api)
├── components/   componentes globais (charts, sidebar, breadcrumb, layout…)
├── shared/       utilitários, acesso à API, estado global, registro de páginas
├── providers/    contextos React
├── hooks/        hooks reutilizáveis
├── formatters/   formatação de números e textos
├── theme/        paleta de cores (sincronizada com o Tailwind)
└── types/        tipos compartilhados
docs/             arquitetura, rankings, indicadores, comparação com o legado
scripts/          validação de valores e comparação com o site legado
```

## Como rodar

Requisitos: Node.js 20+.

```bash
npm install
npm run dev
```

Crie um `.env.local` com as variáveis `API_PROTOCOL`, `API_URL`, `API_VERSION`, `API_GOOGLE_MAPS_KEY`, `VERCEL_PROTOCOL` e `VERCEL_URL`.

| Script | Descrição |
| --- | --- |
| `npm run dev` | servidor de desenvolvimento |
| `npm run build` / `npm start` | build e servidor de produção |
| `npm run lint` | ESLint |
| `npm test` | testes com Vitest |
| `npm run analyze` | análise do tamanho do bundle |
| `npm run validate:values` | compara valores e limites legais com a API do TCE-ES (Python) |

## Bibliotecas utilizadas

- [Next.js](https://nextjs.org/) — framework React (App Router, SSR, rotas de API)
- [React](https://react.dev/) — biblioteca de UI
- [TypeScript](https://www.typescriptlang.org/) — tipagem estática
- [Apache ECharts](https://echarts.apache.org/) — gráficos
- [Tailwind CSS](https://tailwindcss.com/) — estilização
- [Jotai](https://jotai.org/) — estado no cliente
- [React Icons](https://react-icons.github.io/react-icons/) — ícones
- [React Tooltip](https://react-tooltip.com/) — tooltips
- [Vitest](https://vitest.dev/) — testes
