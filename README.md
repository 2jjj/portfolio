# Pedro Sakamoto — Portfólio

![CI](https://img.shields.io/github/actions/workflow/status/2jjj/portfolio/ci.yml?branch=main&label=CI)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?logo=typescript)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-22-339933?logo=node.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql)

Portfólio de dev back-end que também é um sistema: conteúdo dinâmico servido por uma API Express + PostgreSQL, painel administrativo próprio e currículo versionado com auditoria ATS. Os dados que chegam até aqui por baixo dos panos — currículo em PDF, dados em JSON — entram por um sync local do StartANewDay, sem nenhuma interface de integração no site.

O site é o projeto. Os cases são sistemas que rodaram de verdade — bot vendido para uma loja, SaaS com checkout, bot de Discord, extensão de Chrome, jogo publicado no Roblox. Cada um tem screenshot, decisões e o que eu faria diferente.

**Produção:** [www.pedrosakamoto.site](https://www.pedrosakamoto.site)

---

## Capturas

| Kamikaze Bot | FinTrack |
| --- | --- |
| <img src="public/projetos/kamikaze/catalogo.png" width="420" alt="Catálogo do Kamikaze Bot"> | <img src="public/projetos/fintrack/dashboard.png" width="420" alt="Dashboard do FinTrack"> |
| **GoPrices** | **Arquivo (Pokémon)** |
| <img src="public/projetos/goprices/discord.png" width="420" alt="GoPrices no Discord"> | <img src="public/projetos/arquivo/acervo.jpg" width="420" alt="Acervo de cartas do Arquivo"> |
| **Colheita Estelar (Roblox)** | **Colheita Estelar — mutações** |
| <img src="public/projetos/colheita-estelar/thumb_1_titulo.jpg" width="420" alt="Tela de título do Colheita Estelar"> | <img src="public/projetos/colheita-estelar/thumb_2_mutacoes.jpg" width="420" alt="Frutos com mutação de clima no Colheita Estelar"> |

---

## Rotas

| Rota | O que é |
| --- | --- |
| `/` | Home: hero, sobre, stack, projetos, open source, contato |
| `/projetos/:slug` | Case study com arquitetura, decisões, resultados e galeria |
| `/curriculo` | Currículo público (PT) — `?lang=en` para a versão em inglês |
| `/servicos` | Serviços para freela, com preço fechado e FAQ |
| `/arquitetura` | Diagrama e trade-offs da stack |
| `/admin` | Painel: projetos, skills, conteúdo, carreira e currículo |

Currículos prontos para envio: [`public/curriculo/curriculo-pedro-sakamoto.pdf`](public/curriculo/curriculo-pedro-sakamoto.pdf) e [`public/curriculo/resume-pedro-sakamoto-en.pdf`](public/curriculo/resume-pedro-sakamoto-en.pdf) - duas páginas cada, geradas a partir da página pública.

---

## Stack

**Frontend** — React 18, TypeScript, Vite, React Router, TanStack Query, Tailwind + CSS próprio, Lenis, Lucide.

**Backend** — Node.js 22, Express 5, PostgreSQL (Supabase), JWT, Zod, Helmet, rate limiting, Pino.

**Infra** — Vercel (SPA + serverless functions), Supabase, GitHub Actions (lint, typecheck, testes, build), PWA via `vite-plugin-pwa`.

---

## Estrutura

```
portfolio/
├── src/
│   ├── components/          # UI pública e blocos compartilhados
│   ├── pages/
│   │   ├── Admin/           # Painel (projetos, skills, currículo, carreira)
│   │   ├── Index.tsx        # Home
│   │   ├── ProjectDetail.tsx
│   │   ├── Curriculo.tsx
│   ├── lib/                 # API client, dados do currículo, motor ATS, cases
│   ├── hooks/               # React Query para API pública e admin
│   ├── editorial.css        # Camada de acabamento e motion (após index.css)
│   └── index.css            # Tokens, layout e estilos base
├── server/
│   ├── routes/              # projects, site, skills, auth, maintenance
│   ├── middleware/          # Auth e validação
│   └── db.js                # Pool e schema
├── migrations/              # 001 → 010, idempotentes
├── api/                     # Entry point das serverless functions
└── public/
    ├── curriculo/           # PDFs PT/EN
    ├── projetos/            # capas, galerias e screenshots dos cases

```

Os cases fixos ficam em [`src/lib/featured.ts`](src/lib/featured.ts) — entram no topo da listagem mesmo quando a API não devolve nada. Alguns são de código fechado, e o campo `context` existe para deixar isso explícito (o Kamikaze, por exemplo, é projeto vendido).

---

## Currículo como modelo de dados

O currículo não é uma página estática: é um registro em `site_info` (`resume_data`, `resume_data_en`) editado em `/admin/curriculo`.

- `src/lib/resume-data.ts` — modelo canônico PT/EN (experiência, formação na Unaerp, skills, projetos, idiomas).
- `src/lib/resume-audit.ts` — auditoria determinística com 10 verificações ponderadas (contato, resumo, formação, bullets com resultado, verbos de ação, palavras-chave ATS, links), sugestões acionáveis, export em texto puro e um prompt pronto para reescrita com IA.
- `/admin/curriculo` — três abas: **Conteúdo**, **Análise & IA**, **Exportar**. A análise roda no navegador, sem chamada externa.
- `/curriculo` — renderiza o modelo salvo (com fallback para o padrão), alterna PT/EN por querystring e imprime em A4.

Sempre que o modelo muda, os PDFs de `public/curriculo/` são regerados a partir da própria página.

---

## Integração com o StartANewDay (por baixo dos panos)

O [StartANewDay](https://github.com/2jjj/startanewday) é um projeto separado, que roda 100% na minha máquina: busca vaga, pontua aderência ao perfil, monta rascunho, acompanha candidatura e gera os PDFs do currículo. Ele é o lar de toda a máquina de vagas — este repositório não tem módulo de vagas, nem página, nem admin.

A única integração deste lado é um sync de arquivos estáticos para `public/curriculo` (os PDFs/PNGs PT/EN). Não há `jobs.json` aqui dentro — o workflow de colheita e o `harvest.mjs` saíram deste repositório. Nada disso tem interface no site: não há página de vagas, não há link para o app, nenhuma automação fica exposta.

---

## Projetos em destaque

| Projeto | O que é | Stack |
| --- | --- | --- |
| [Kamikaze Bot](https://www.pedrosakamoto.site/projetos/kamikaze-bot) | **Projeto vendido** para a Kamikaze Sports: bot de WhatsApp com catálogo real, estoque, pedido e painel de operação na loja. Não é projeto pessoal. | TypeScript, Baileys, Hono, SQLite, Playwright |
| [ImportFlow](https://www.pedrosakamoto.site/projetos/importflow) | SaaS de importação com checkout (cartão, Pix, boleto), webhook assinado e admin. Código abre em breve. | React, Supabase, Stripe, Edge Functions |
| [StartANewDay](https://www.pedrosakamoto.site/projetos/startanewday) | **Projeto próprio** — não é parte deste site. Painel local que busca vaga, calcula match, monta rascunho e acompanha candidatura; integração com o portfólio só por arquivos estáticos. | Node.js, Express, Playwright, React |
| [Arquivo](https://www.pedrosakamoto.site/projetos/arquivo-pokemon) | Vitrine de 25 cartas Pokémon com estado, preço e comparação com a Liga; painel local e anúncio na OLX/Facebook. A Mewtwo-EX 163/162 saiu por R$ 550. | HTML, CSS, JavaScript, Node.js, CDP |
| [FinTrack](https://www.pedrosakamoto.site/projetos/fintrack) | Finanças pessoais com leitura de extrato por OCR, categorização e orçamento. Roda no docker-compose. | Java, Spring Boot, Next.js, PostgreSQL |
| [Detox Digital](https://www.pedrosakamoto.site/projetos/detoxdigital) | Back-end Spring Boot + extensão Chrome que mede tempo em site de distração e avisa no limite. | Java, Spring Boot, Chrome MV3, Thymeleaf |
| [GoPrices](https://www.pedrosakamoto.site/projetos/goprices) | Bot de Discord em Go que acompanha preço, guarda histórico, desenha gráfico e alerta quando cai. | Go, discordgo, colly, SQLite |
| [badgesPlus](https://www.pedrosakamoto.site/projetos/badgesplus) | Plugin Vencord que mostra a badge do perfil no chat e na lista de membros, com busca por badge. | TypeScript, React, Vencord |
| [Treino Seguro 60+](https://www.pedrosakamoto.site/projetos/treino-seguro-60) | Produto digital para 60+: ebook, página de venda, marca, criativos e campanha no Meta Ads. | HTML, CSS, Design, Copy, Cakto |
| [Colheita Estelar](https://www.pedrosakamoto.site/projetos/colheita-estelar) | **Projeto solo**, publicado no [Roblox](https://www.roblox.com/games/75121239006552): simulador de fazenda com clima que muta a colheita (x2 a x50), loja igual em todos os servidores, compras com `ProcessReceipt` idempotente, passe de temporada e presentes offline. Repositório privado. | Luau, Rojo, DataStore, MarketplaceService, Blender |

---

## Rodando local

```bash
git clone https://github.com/2jjj/portfolio.git
cd portfolio
npm install
cp .env.example .env        # preencha as variáveis
npm run dev:server          # API em http://localhost:3001
npm run dev                 # front em http://localhost:8080
```

### Variáveis de ambiente

| Variável | Descrição | Obrigatória |
| --- | --- | --- |
| `DATABASE_URL` | Conexão PostgreSQL | Sim |
| `JWT_SECRET` | Assinatura dos tokens do admin | Sim |
| `ADMIN_PASSWORD` | Senha inicial do painel | Sim |
| `MAINTENANCE_TOKEN` | Habilita migrations em produção | Não |
| `GITHUB_USERNAME` | Importação de repositórios | Não |
| `VITE_API_URL` | URL da API (vazio = mesma origem) | Não |
| `VITE_FORMSPREE_URL` | Endpoint do formulário de contato | Não |

### Scripts

```bash
npm run dev          # Vite (8080, proxy /api → 3001)
npm run dev:server   # Express (3001)
npm run build        # tsc -b + vite build
npm run start        # servidor em produção
npm run test         # Vitest
npm run test:watch
npm run test:coverage
npm run typecheck
npm run lint
```

---

## Qualidade

- `npx tsc --noEmit` e `npm run lint` sem avisos.
- Vitest com testes de componentes, validação e motor ATS.
- `prefers-reduced-motion` respeitado em toda a camada de animação.
- Acessibilidade: skip link, foco visível, landmarks, `aria-label` em ícones, contraste testado nos dois temas (escuro/claro).

---

## Deploy

O deploy de produção é feito na Vercel (`vercel --prod`). Push em `main` dispara o CI; o deploy automático por push está desativado para evitar builds duplicados.

Migrations rodam automaticamente apenas em ambiente local. Em produção, defina `MAINTENANCE_TOKEN` e chame:

```bash
curl -X POST https://www.pedrosakamoto.site/api/maintenance/migrate \
  -H "Authorization: Bearer $MAINTENANCE_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{}"
```

---

## Licença

MIT — veja [LICENSE](LICENSE). Use como referência, fork ou base; só mantenha o aviso de copyright.

**Contato** — [pedrosakamoto27@gmail.com](mailto:pedrosakamoto27@gmail.com) · [LinkedIn](https://www.linkedin.com/in/pedro-sakamoto-3b94091a1/) · [GitHub](https://github.com/2jjj)
