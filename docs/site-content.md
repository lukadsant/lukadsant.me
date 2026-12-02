# Conteúdo Completo do Site `lukadsant.dev` (`lukadsant.me`) — Snapshot Estruturado para Análise por IA

> **Finalidade deste documento:** espelhar integralmente a estrutura, a hierarquia de seções, os textos literais, os links, os metadados de SEO, as **abas interativas ocultas em HTML estático** (4 dos 5 Estudos de Caso + aba Design com 21 peças) e a **transcrição dos 5 diagramas SVG de arquitetura** de todas as rotas ativas de `https://lukadsant.dev` (commit `78625bb`, Dezembro/2026).

---

## 0. Metadados Globais, SEO & Navegação (`index.html`, `pages/index.md`, `NavBar.vue`, `scripts/rss.ts`)

- **Domínio:** `https://lukadsant.dev`
- **Idioma (`index.html`):** `pt-BR`
- **Autor (`<meta name="author">`):** `Luka D'Sant`
- **`<title>` / `og:title` / `twitter:title`:** `Luka D'Sant — Desenvolvedor Full Stack Pleno`
- **`meta description` / `og:description` / `twitter:description`:** `Desenvolvedor Full Stack Pleno em Recife. Construo SaaS multi-tenant, automações de processos críticos e sistemas de IA aplicada em produção (Go, React, Java/Spring, PostgreSQL).`
- **`twitter:card`:** `summary_large_image`
- **Feed RSS (`/feed.xml`, `/feed.atom`, `/feed.json`):** `Luka D'Sant — Blog` (`https://lukadsant.dev/feed.xml`) — 8 artigos em português.
- **NavBar (exibida em `/posts` e páginas de artigos; oculta em `/`, `/projects` e `/freelancer`):**
  - Links: `Portfólio (/)` · `Blog (/posts)` · `Projetos (/projects)` · `LinkedIn (https://linkedin.com/in/lukadsant)` · `GitHub (https://github.com/lukadsant)` · `RSS (/feed.xml)` · `ToggleTheme`
- **Currículo PDF publicado:** `/curriculo_luka_2026.pdf`

---

## 1. Rota `/` — Home (Modo `DEVELOPMENT` — Padrão)

> Ordem exata de renderização em `pages/index.md` → `PortfolioHero` → `PortfolioContent` (`PortfolioMetrics` → `PortfolioCaseStudies` → `PortfolioCredentials` → `PortfolioArchitecture` → `PortfolioAbout` → `PortfolioBottomBar`) → `PortfolioFooter`.

### 1.1. Hero (`PortfolioHero.vue`)

- **Elementos visuais de fundo:** mascote ilustrado (`/mypng.png`: Duke/Java, baleia Docker, Tux, Chibi Luka, Go Gopher) com fundo dinâmico ao passar o mouse nos botões de modo (`/gdan.png` no hover de `DEVELOPMENT`, `/gojira.png` no hover de `DESIGN`) + animação canvas interativa ao clicar.
- **Título (`<h1>`):** `lukadsant.`
- **Subtítulo principal:** `Desenvolvedor Full Stack Pleno.`
- **Subtítulo secundário:** `Construo SaaS, automações e sistemas de IA aplicada em produção (Go, React, Java).`
- **Alternador de Modo (Abas Principais da Home):**
  - `[DEVELOPMENT]` _(ativo por padrão — exibe seções 1.2 a 1.7)_
  - `[DESIGN]` _(alterna o conteúdo da Home para a Seção 2 — Portfólio Visual)_
- **Botões de Ação no Hero:**
  - **GitHub:** `https://github.com/lukadsant`
  - **LinkedIn:** `https://linkedin.com/in/lukadsant`
  - **Email:** `mailto:contato@lukadsant.dev`
  - **Estudos de Caso:** `#cases`
  - **Projetos:** `/projects` (Catálogo Completo de Projetos)
  - **CV:** `/curriculo_luka_2026.pdf` (Baixar Currículo PDF)

---

### 1.2. Faixa de Métricas (`PortfolioMetrics.vue` — `#metrics`)

Exibida em grade de 3 colunas imediatamente abaixo do Hero:

1. **`SaaS B2B solo`**
   - _Descrição:_ Em produção para dezenas de clientes e contratos ativos
   - _Detalhe:_ `Go · React · PostgreSQL (multi-tenant + instâncias dedicadas)`
2. **`2 dias → ~30 s`**
   - _Descrição:_ Envio automatizado de holerites em lote
   - _Detalhe:_ `Microsoft Graph API · goroutines · validação cruzada`
3. **`~98% menos tempo`**
   - _Descrição:_ Relatórios topográficos de 2h para 2min
   - _Detalhe:_ `Automação .NET/C# integrada ao Civil 3D`

---

### 1.3. Estudos de Caso (`PortfolioCaseStudies.vue` + `PortfolioCaseDiagram.vue` — `#cases`)

- **Título da seção:** `Estudos de Caso`
- **Subtítulo:** `Mais do que código que funciona, foco no "porquê" de cada decisão técnica e no impacto real para o negócio.`
- **Interface:** Layout em 2 colunas (lista de 5 abas à esquerda + painel detalhado à direita). _Nota: na extração via HTML estático, apenas a Aba 1 fica visível no DOM inicial; abaixo estão todas as 5 abas completas na ordem exata do site._

---

#### Case 1 — `SIG — SaaS B2B de Gestão de Obras`

- **Selo de escopo:** `Produção`
- **Categoria:** `SaaS Multi-Tenant & Produto`
- **Stack (badges):** `Go` · `React` · `PostgreSQL` · `Multi-Tenant` · `Docker`
- **O Problema:**
  A consultoria de engenharia dependia de uma solução terceirizada de baixo padrão arquitetural para acompanhar contratos, orçamentos, aditivos, planejamento e qualidade de grandes obras públicas e privadas.
- **Diagrama SVG de Arquitetura (`sig` — anonimizado):**
  ```text
  [Web App React]                  [Tenant Router]
  Contratos · Orçamento   ───────► Subdomínio / Contexto
  Aditivos · Qualidade                 │
                                       ├──► [Cluster Multi-Tenant: API Go (mesma base) / Isolamento por tenant_id] ──► [PostgreSQL: Schema Multi-Tenant]
                                       └──► [Instância Dedicada: API Go Isolada / Compliance Cliente B2B]          ──► [PostgreSQL: Banco Dedicado]
  ```
- **A Solução:**
  - Arquitetura e desenvolvimento solo ponta a ponta de uma plataforma SaaS 100% web em Go, React e PostgreSQL.
  - Modelo híbrido de isolamento suportando operação multi-tenant e instâncias dedicadas para clientes com requisitos específicos.
  - Módulos integrados para gestão de contratos, medições, aditivos, cronogramas e fiscalização de obras.
  - Substituição completa da solução terceirizada sem interrupção operacional.
- **Decisões Técnicas (Tradeoffs):**
  - _Multi-tenant compartilhado vs Instância dedicada?_
    - A arquitetura multi-tenant reduz custo de manutenção e simplifica deploys para a maioria dos clientes.
    - Suportar instâncias dedicadas no mesmo código atende clientes enterprise com políticas estritas de isolamento.
  - _Go no backend vs stack interpretada?_
    - Binário único, baixo consumo de memória e performance previsível para consultas pesadas de orçamento e contratos.
    - Tipagem estática e concorrência nativa facilitam a manutenção solo com alta confiabilidade.
- **Resultados (ROI):**
  - Em produção atendendo dezenas de clientes corporativos e contratos ativos de engenharia.
  - Substituição integral da solução terceirizada por produto proprietário.
  - Centralização de cronogramas, orçamentos e qualidade em uma única plataforma.
- **Learnings:**
  _"Construir e sustentar um SaaS B2B sozinho reforçou que clareza de modelagem relacional e fronteiras limpas de domínio valem mais do que complexidade prematura."_

---

#### Case 2 — `Intranet Modular, Holerites & IA Híbrida`

- **Selo de escopo:** `Produção`
- **Categoria:** `Automação & IA Corporativa`
- **Stack (badges):** `Go (Gin)` · `Vue 3` · `MySQL` · `Redis` · `Casbin` · `Microsoft Graph` · `Ollama (Mistral)` · `Gemini API`
- **O Problema:**
  Processos críticos de DP/RH, Comercial e Financeiro eram fragmentados em planilhas, papel e e-mail. O envio quinzenal de holerites consumia 2 dias manuais sujeitos a erro humano, e consultas com IA precisavam evitar exposição de dados sensíveis.
- **Diagrama SVG de Arquitetura (`intranet` — anonimizado):**
  ```text
  [Intranet Modular]                 ├──► [Worker Holerites (Go): Validação cruzada + Rate Limit / 2 dias → ~30 s/lote de 100] ──► [Microsoft Graph API: Envio seguro sem throttling]
  Go (Gin) · Vue 3                   │
  Casbin RBAC · Redis       ─────────┤
  DP/RH · Comercial · Fin.           └──► [Roteador RAG Híbrido: Classifica sensibilidade / Privacidade vs. Latência]
                                               ├──► [Dados sensíveis → Ollama (Mistral local)]
                                               └──► [Consultas gerais → Gemini API (nuvem)]
  ```
- **A Solução:**
  - Intranet corporativa modular (Go/Gin, Vue 3, MySQL, Redis, Casbin RBAC) centralizando recrutamento Kanban (RecrutaEnge), acompanhamento contratual (CATS), formulários e due diligence.
  - Automação de holerites integrada à Microsoft Graph API com validação cruzada de dados e controle de rate limit via goroutines.
  - Assistente virtual corporativo (RAG) com roteamento híbrido: consultas sensíveis processadas localmente via Ollama (Mistral) e consultas gerais via Gemini API.
  - Orquestração de pipelines ETL com Prefect e reestruturação de infraestrutura multi-servidor (aplicação, IA/vetores, data warehouse, ETL).
- **Decisões Técnicas (Tradeoffs):**
  - _Roteamento híbrido (Ollama local + Gemini) vs 100% nuvem?_
    - Dados sensíveis corporativos permanecem na infraestrutura interna sem exposição externa.
    - Consultas gerais aproveitam menor latência e maior capacidade na nuvem, validando na prática o trade-off custo/privacidade/latência em hardware CPU-only.
  - _Goroutines com controle de rate limit vs envio sequencial?_
    - Evita bloqueios de throttling da Microsoft Graph API enquanto reduz drasticamente o tempo total do lote.
    - A validação cruzada pré-envio elimina falhas de endereçamento de documentos confidenciais.
- **Resultados (ROI):**
  - Envio de holerites reduzido de 2 dias manuais para ~30 segundos por lote de 100 documentos (CLT/PJ).
  - Intranet ativa em 3 setores corporativos (DP/RH, Comercial, Financeiro) atendendo dezenas de usuários simultâneos.
  - Automação complementar Civil3D em .NET/C# reduziu relatórios topográficos de 2 horas para 2 minutos (~98% de redução).
- **Learnings:**
  _"Em ambientes corporativos reais, governança de dados, validação cruzada e tratamento de rate limits são tão críticos quanto a funcionalidade principal."_

---

#### Case 3 — `FieldOps — SaaS de Despacho de Equipes em Campo`

- **Selo de escopo:** `TCC · Produção`
- **Categoria:** `Full Stack Java & Spring Boot`
- **Links:** Demo ao Vivo: `https://fieldopss.up.railway.app/` · Repositório: `https://github.com/SaaS-FullStack-2026/saas-backend`
- **Stack (badges):** `Java 21` · `Spring Boot` · `JPA / Security` · `React 19` · `PostgreSQL` · `OpenAPI / JWT`
- **O Problema:**
  Equipes técnicas de campo (refrigeração, telecom, manutenção predial) sofrem com gargalos entre o despacho central e o técnico em rota, falta de rastreabilidade de SLA e ausência de transparência para o cliente final.
- **Diagrama SVG de Arquitetura (`fieldops`):**

  ```text
  Máquina de Estados SLA:
  [ABERTA] ──► [ATRIBUÍDA] ──► [DESLOCAMENTO] ──► [ATENDIMENTO] ──► [CONCLUÍDA]

  Blocos Core:
  [Motor de Despacho (Haversine): Proximidade + fila + SLA]
  [Java 21 · Spring Boot API: JWT · JPA · OpenAPI/Swagger]
  [PostgreSQL + Trilha Imutável: Auditoria por transição + CSAT]
  ```

- **A Solução:**
  - Backend RESTful em Java 21 + Spring Boot (Spring Data JPA, Spring Security com JWT Bearer) e documentação interativa OpenAPI/Swagger.
  - Despacho inteligente por proximidade geográfica utilizando fórmula de Haversine para sugerir o técnico mais adequado.
  - Máquina de estados finita estrita (`ABERTA → ATRIBUÍDA → EM_DESLOCAMENTO → EM_ATENDIMENTO → CONCLUÍDA`) com trilha imutável de auditoria.
  - Cockpit web em React 19 (mapa em tempo real, Gantt, visão mobile para técnico e rota pública de rastreio com avaliação CSAT).
- **Decisões Técnicas (Tradeoffs):**
  - _Máquina de estados estrita vs status livre no banco?_
    - Impede transições inválidas de SLA (ex.: concluir OS sem check-in de atendimento).
    - Garante conformidade contratual com histórico imutável de quem alterou, quando e por qual motivo.
  - _Haversine local vs API paga de roteamento a cada cálculo?_
    - Cálculo imediato em memória com custo zero para pré-filtrar e ranquear técnicos próximos.
    - Mantém latência baixa mesmo com múltiplos despachos simultâneos.
- **Resultados (ROI):**
  - Projeto de Conclusão de Curso (TCC) publicado e operacional em produção no Railway (Frontend + API + Swagger).
  - Arquitetura desacoplada com autenticação JWT, controle de perfis (Gestor, Técnico, Cliente) e healthcheck automatizado.
- **Learnings:**
  _"Documentar contratos desde o início com OpenAPI/Swagger e projetar estados finitos no domínio evita retrabalho constante entre backend e frontend."_

---

#### Case 4 — `Bitmon Protocol — Protocolo Binário 64B & Rede P2P`

- **Selo de escopo:** `Laboratório`
- **Categoria:** `Protocolos, Redes & Multi-Linguagem`
- **Link:** Repositório: `https://github.com/lukadsant/bitmon`
- **Stack (badges):** `Go` · `Big-Endian / CRC32` · `UDP P2P LAN` · `Cloud Relay` · `Rust (Win32)` · `Kotlin (Android)`
- **O Problema:**
  Aplicar na prática os fundamentos de redes (Modelo OSI, TCP/IP, integridade de pacotes e descoberta em LAN) criando um protocolo aberto e portátil de criaturas digitais sem dependência de servidor central ou DRM.
- **Diagrama SVG de Arquitetura (`bitmon`):**

  ```text
  WIRE FORMAT — 64 BYTES FIXOS (BIG-ENDIAN):
  | Magic "BM" (0x00..0x03) | Nome UTF-8 16B (0x04..0x13) | XP · Nível · Stats · BranchID · Timestamps (0x14..0x31) | Genesis DNA 80b (0x32..0x3B) | CRC32 IEEE (0x3C..0x3F) |

  TRANSPORTE DUAL:
  [Clientes Nativos: Go CLI · Rust Win32 · Android Kotlin · Python]
       ├──► [LAN P2P: UDP Broadcast (9999)]         ──► [Outro Nó / Mídia: Valida CRC32 + Mitose / HTTP Portal · QR · Arquivo]
       └──► [Cross-NAT: Cloud Relay (6 dígitos)]    ──► [Outro Nó / Mídia]
  ```

- **A Solução:**
  - Especificação binária fixa de 64 bytes (512 bits) em Big-Endian (Network Byte Order) com Magic Bytes, DNA imutável de 80 bits e checksum IEEE 802.3 CRC32.
  - Implementação de referência e CLI em Go com testes unitários cobrindo serialização binária, descoberta UDP, portal HTTP/QR, relay e transporte.
  - Descoberta P2P em rede local via UDP Broadcast/Multicast (porta 9999) + servidor Cloud Relay com códigos temporários de 6 dígitos para atravessar NAT.
  - Ecossistema interoperável com cliente Desktop nativo em Rust/Win32 (~450 KB, ~2.5 MB RAM), cliente Android em Kotlin (`DatagramSocket`/`MulticastLock`) e gerador em Python.
- **Decisões Técnicas (Tradeoffs):**
  - _Formato binário fixo de 64 bytes vs JSON?_
    - Cabe integralmente em tags RFID/NFC simples, QR Codes compactos e datagramas mínimos sem overhead de parser.
    - Garante determinismo byte-a-byte entre Go, Rust, Kotlin e Python com validação CRC32 imediata.
  - _UDP Broadcast na LAN + Cloud Relay vs apenas servidor central?_
    - Na rede local, dispositivos descobrem uns aos outros em P2P puro sem internet.
    - Quando em redes distintas (atrás de NAT), o Cloud Relay atua apenas como ponte temporária sem reter estado permanente.
- **Resultados (ROI):**
  - Protocolo aberto versionado no GitHub com especificação formal (`SPEC.md`) e guias aplicados do Modelo OSI/TCP-IP.
  - Suíte de testes automatizados em Go validando integridade CRC32, decaimento temporal, mitose (`BranchID`), discovery UDP e relay.
  - Cliente desktop Windows em Rust com executável único de ~450 KB e 0% de CPU em repouso.
- **Learnings:**
  _"Projetar um protocolo binário do zero e implementá-lo em múltiplas linguagens cristalizou na prática conceitos de endianness, checksums, sockets UDP e camadas OSI."_

---

#### Case 5 — `Bleach Poems (Poetry-as-a-Service)`

- **Selo de escopo:** `Laboratório`
- **Categoria:** `High Performance & Architecture`
- **Stack (badges):** `Go` · `React` · `PostgreSQL` · `Redis Streams` · `SSE` · `Docker`
- **O Problema:**
  Em aplicações tradicionais, usar `ORDER BY RANDOM()` no PostgreSQL causa exaustão de CPU, atualizar contadores de visualização gera contenção de locks transacionais em picos e short-polling para tempo real satura o servidor.
- **Diagrama SVG de Arquitetura (`bleach`):**
  ```text
  [API Go: Goroutines · SSE · SSR Open Graph]
       ├──► [Write Model: PostgreSQL (Fonte da Verdade — CQRS)]
       └──► [Read Model: Redis (Cache O(1) + Redis Streams / Evento PoemViewed sem lock)] ──► [Worker Go + Broker SSE: Ranking real-time / Push HTTP unidirecional → React]
  ```
- **A Solução:**
  - Arquitetura CQRS separando escrita (PostgreSQL como Fonte da Verdade) e leitura (Redis como cache em memória).
  - Event-Driven Architecture (EDA) assíncrona via Redis Streams para processamento de analytics em background.
  - Comunicação real-time via Server-Sent Events (SSE) com broker em Go.
  - Renderização de metadados Open Graph dinâmicos no backend para melhorar indexação por crawlers.
- **Decisões Técnicas (Tradeoffs):**
  - _Server-Sent Events (SSE) vs WebSockets?_
    - O fluxo de atualizações em tempo real é estritamente unidirecional (Servidor → Cliente).
    - SSE roda nativamente sobre HTTP, com menor overhead e reconexão automática.
  - _Event-Driven com Redis Streams vs UPDATE direto no DB?_
    - Em vez de travar linhas no PostgreSQL a cada visualização, o evento leve é publicado no stream e a resposta retorna imediatamente.
    - Workers em Go consomem o stream assincronamente para atualizar rankings sem pressionar disco.
- **Resultados (ROI):**
  - Separação limpa entre caminho de leitura, escrita e analytics assíncrono em Go.
  - Baixo consumo de recursos com concorrência nativa (goroutines + channels) e deploy containerizado em Docker/Railway.
- **Learnings:**
  _"Começar projetos com foco em SEO direto em um framework com SSR nativo (como Next.js) poupa construir roteamento customizado para metadados no backend."_

- **Link ao rodapé da seção:** `Ver catálogo completo de projetos →` (`/projects`)

---

### 1.4. Trajetória, Formação & Stack (`PortfolioCredentials.vue` — `#credentials`)

- **Título da seção:** `Trajetória, Formação & Stack`
- **Subtítulo:** `Experiência prática em produção, formações concluídas e separação transparente entre o que uso no dia a dia e o que apliquei em projetos e estudos.`

#### Experiência Profissional

1. **Desenvolvedor Full Stack (Pleno)** — `ENGECONSULT Consultores Técnicos` (`08/2025 – Atual`)
   - Arquitetura e desenvolvimento solo do SIG (SaaS B2B em Go, React e PostgreSQL) em produção para dezenas de clientes e contratos ativos, com modelo multi-tenant e instâncias dedicadas.
   - Intranet corporativa modular (Go/Gin, Vue 3, MySQL, Redis, Casbin) unificando 3 setores (DP/RH, Comercial e Financeiro) em operação simultânea.
   - Automações críticas: holerites via Microsoft Graph API + goroutines (2 dias → ~30 s/lote de 100) e relatórios Civil3D em .NET/C# (2h → 2min, ~98%).
   - Agente de IA (RAG) híbrido (Ollama local para dados sensíveis + Gemini API), ETL em Prefect e reestruturação multi-servidor.
2. **Desenvolvedor Backend (Júnior)** — `Faculdade Pernambucana de Saúde (FPS)` (`04/2022 – 07/2025`)
   - Desenvolvimento e manutenção de sistemas backend em Python/Django e Node.js para apoio à pesquisa acadêmica e gestão de estágios hospitalares.
   - Modelagem de dados relacionais, APIs REST e automações para equipes acadêmicas e administrativas.

#### Formação & Certificações

1. **Bacharelado em Ciência da Computação** — `Uniamérica Centro Universitário` — `2023 – 2026 (conclusão prevista: dez/2026)`
2. **FAST — Engenharia de Plataforma & DevOps** — `CESAR School` — `80h · 09–11/2025 · Cloud, Containers, IaC, CI/CD e Observabilidade`
3. **Bootcamp Java com IA** — `Itaú + DIO` — `45h · POO, Spring Boot, Data JPA, Security, Cloud e Spring AI`
4. **Trilha de Redes & Cibersegurança** — `Cisco Networking Academy` — `13ª Maratona Fundamentos de Redes (CCST, 2026) · 11ª Onda CCNA 1 & Cybersecurity · Segurança Digital`
5. **Formação em CGI, Animação 2D/3D, VFX e Composição** — `Escola SAGA` — `2021 – 2023`

#### Competências Técnicas (em 2 Camadas)

- **Uso em Produção (Dia a dia) — Stack Principal:**
  - _Backend & APIs:_ `Go (Gin, GORM)` · `Python (FastAPI, Django)` · `Node.js` · `APIs REST` · `Casbin RBAC`
  - _Frontend:_ `TypeScript` · `React` · `Vue 3 (Pinia)` · `Tailwind CSS`
  - _Dados & Infraestrutura:_ `PostgreSQL` · `MySQL` · `Redis` · `Docker` · `Git / CI-CD` · `Linux` · `Microsoft Graph API`
- **Projetos, Automações & Estudos** _(Aplicado em TCC, automações pontuais ou laboratórios práticos)_:
  - `Java 21 / Spring Boot (JPA, Security, JUnit 5/Mockito)`
  - `C# / .NET (Automação Civil 3D)`
  - `Next.js`
  - `RAG Híbrido · Ollama · Gemini API · pgvector`
  - `Prefect ETL`
  - `Wails · Playwright`
  - `TCP/IP · Modelo OSI · UDP P2P · Cloudflare Zero Trust`

---

### 1.5. Como Penso Sobre Arquitetura (`PortfolioArchitecture.vue` — `#architecture`)

- **Título da seção:** `Como penso sobre arquitetura`
- **Subtítulo:** `Antes de escrever a primeira linha de código, sempre parto de 3 perguntas fundamentais. Toda decisão técnica tem um tradeoff, e o meu trabalho é deixá-lo claro.`
- **As 3 Perguntas:**
  1. **01 — Como o sistema vai crescer?** — Escala horizontal vs vertical. Design de banco de dados para evitar gargalos.
  2. **02 — Qual é o ponto crítico?** — Onde focar performance e otimização para garantir a melhor experiência.
  3. **03 — Quanto custa errar aqui?** — Que camadas de segurança e tolerância a falhas precisam estar no lugar.
- **Link de transição:** `Veja esses tradeoffs aplicados nos estudos de caso acima ↑` (`#cases`)

---

### 1.6. Sobre Mim (`PortfolioAbout.vue`)

- **Título da seção:** `Sobre mim`
- **Visual:** Foto recortada de Luka D'Sant (`/avatar.png`) com efeito 3D pop-out acima da borda superior da moldura (`z-10`) e ícones decorativos de CPU e código nos cantos (`z-20`).
- **Texto literal:**
  > Sou desenvolvedor Full Stack Pleno (graduando em Ciência da Computação na Uniamérica) com formação complementar em design e produção visual (Escola SAGA — CGI, animação e VFX) e Engenharia de Plataforma (CESAR School).
  >
  > Essa combinação significa que:
  >
  > - Atuo ponta a ponta em engenharia de software (Go, Java/Spring Boot, Python, TypeScript, sistemas distribuídos e protocolos de rede).
  > - Entendo de usuário (design não é cosmético, é arquitetura de experiência).
  > - Entendo de negócio (experiência em produção na ENGECONSULT e 3+ anos no setor de saúde/educação na FPS).
  >
  > Trabalho com SaaS multi-tenant, sistemas de IA aplicada (RAG híbrido, agentes com tool calling), automação de processos críticos (ETL, APIs) e infraestrutura resiliente.
  >
  > Passo meu tempo pensando em decisões arquiteturais, tradeoffs de tecnologia e como transformar requisitos complexos em sistemas sustentáveis.
  >
  > _No meu tempo livre: exploro história de early gaming, hardware e protocolos binários de baixo nível (como o Bitmon Protocol em 64 bytes) para entender sistemas interativos desde os primeiros princípios._
- **CTAs:**
  - `Vamos conversar →` (`mailto:contato@lukadsant.dev`)
  - `Ler artigos no Blog` (`/posts`)

---

### 1.7. CTA Final & Rodapé (`PortfolioBottomBar.vue` + `PortfolioFooter.vue`)

- **Título (`PortfolioBottomBar.vue`):** `Vamos conversar?`
- **Subtítulo:** `Disponível para:`
  1. `→ Vagas Full-time (Desenvolvedor Full Stack Pleno)` _(destaque principal)_
  2. `→ Consultoria técnica (arquitetura e automação de processos)`
  3. `→ Freelance sob demanda (sistemas internos e IA aplicada)`
- **Botões:** `Enviar Email` (`mailto:contato@lukadsant.dev`) · `LinkedIn` (`https://linkedin.com/in/lukadsant`)
- **Footer (`PortfolioFooter.vue`):** ícones `LinkedIn` (`https://linkedin.com/in/lukadsant`) e `GitHub` (`https://github.com/lukadsant`) · `© 2026 Code by Luka D'Sant.`

---

## 2. Rota `/` — Home (Modo `DESIGN` — `PortfolioDesignShowcase.vue`)

> _Invisível em extração de HTML estático porque só monta no DOM quando o visitante clica no botão `DESIGN` do Hero. Contém galeria com 7 categorias (21 peças) e modal lightbox:_

1. **Ilustração Digital**
   - `Munch` (`/design-portfolio/munch.png`): Nesse projeto foi proposto a criação de personagem da série de pokemon utilizando a técnica de aquarela.
   - `Roserade` (`/design-portfolio/roserade.png`): Nesse projeto foi proposto a criação de personagem da série de pokemon utilizando a técnica de aquarela.
   - `Arca` (`/design-portfolio/arca.png`): Nesse projeto foi proposto a criação de personagem da série de pokemon utilizando a técnica de aquarela.
2. **Character Design**
   - `Character Design 1` (`/design-portfolio/charde1.png`): Nesse projeto foi proposto a criação de personagem utilizando simbologias e a teoria de formas.
   - `Character Design 2` (`/design-portfolio/charde2.png`): Nesse projeto foi proposto a criação de um personagem de jogo de luta representando um animal da india e também utilizando simbologias e a teoria de formas.
   - `Character Design 3` (`/design-portfolio/post3.jpg`): Nesse projeto foi proposto a criação de personagem para um cordel junto com um poema.
3. **Composição de Imagem**
   - `Composição 1` (`/design-portfolio/comp1.png`): Nesse projeto foi proposto a montagem de uma imagem que reflitisse o interior de uma pessoa.
   - `Composição 2` (`/design-portfolio/comp2.png`): Nesse projeto foi proposto a montagem de um pôster de filme utilizando vários elementos.
   - `Composição 3` (`/design-portfolio/comp3.png`): Nesse projeto foi proposto a montagem de imagem visando a iluminação.
4. **Logotipagem**
   - `Logo 4` (`/design-portfolio/logo4.jpg`): Nesse projeto foi proposto a criação de uma logo com a fusão de uma caveira e uma lâmpada.
   - `Logo 2` (`/design-portfolio/logo2.jpg`): Nesse projeto foi proposto a criação de uma logo para uma marca que tem o gorila como mascote.
   - `Logo 3` (`/design-portfolio/logo3.jpg`): Nesse projeto foi proposto a criação de uma logo para um jogo de um morcego.
5. **Social Media**
   - `Post 4` (`/design-portfolio/post4.jpg`): Nesse projeto foi proposto a criação de banner para divulgar um evento.
   - `Post 1` (`/design-portfolio/post1.jpg`): Nesse projeto foi proposto a criação de banner motivacional.
   - `Post 2` (`/design-portfolio/post2.png`): Nesse projeto foi proposto uma melhoria para o anúncio de um petshop.
6. **Animação**
   - `Animação 1` (`/design-portfolio/anim1.gif`): Nesse projeto foi proposto uma animação de um gato viajante.
   - `Animação 2` (`/design-portfolio/anim2.gif`): Nesse projeto foi proposto uma animação de um slime deslizando.
   - `Animação 3` (`/design-portfolio/anim3.gif`): Nesse projeto foi proposto uma animação de algo sendo abduzido.
7. **Pintura Digital**
   - `Pintura 1` (`/design-portfolio/pin1.png`): Nesse projeto foi proposto a pintura de um personagem utilizando grayscale.
   - `Pintura 2` (`/design-portfolio/pin3.png`): Nesse projeto foi proposto a pintura de objetos de madeira e metais utilizando grayscale.
   - `Pintura 3` (`/design-portfolio/pin2.png`): Nesse projeto foi proposto a pintura de cenário utilizando grayscale.

---

## 3. Rota `/projects` — Catálogo Completo de Projetos (`ProjectsHero.vue` + `pages/projects.md` + `ProfileProjects.vue`)

### 3.1. Hero (`/projects` — `ProjectsHero.vue`)

- **Navegação:** `Voltar ao Portfólio (/)` · `GitHub (https://github.com/lukadsant)` · `CV (/curriculo_luka_2026.pdf)`
- **Título (`<h1>`):** `projetos.`
- **Subtítulo:** `Catálogo completo de produtos SaaS em produção, protocolos de rede, agentes de IA aplicada, pipelines de dados e automações corporativas.`
- **Tags:** `SaaS & Produtos` · `Protocolos & Redes` · `IA Aplicada & Dados` · `Sistemas & Automação`

### 3.2. Catálogo de 15 Projetos (`pages/projects.md`)

#### SaaS & Produtos

1. **SIG — Gestão de Obras (SaaS B2B)** (`2025–2026`) — Selo: `Em produção (multi-tenant)` · Stack: `Go · React · PostgreSQL`
   - SaaS B2B arquitetado e desenvolvido solo em Go, React e PostgreSQL para contratos, orçamento, aditivos, planejamento e qualidade de obras, atendendo dezenas de clientes e contratos ativos.
2. **FieldOps — Gestão de Equipes em Campo (TCC)** (`2026`) — Link: `https://fieldopss.up.railway.app/` · Selo: `Em produção (Railway)` · Stack: `Java 21 · Spring Boot · React`
   - SaaS B2B em Java 21, Spring Boot, JPA/Security (JWT), React 19 e PostgreSQL. Despacho por proximidade (Haversine), máquina de estados com auditoria e Swagger/OpenAPI.
3. **Turbo Dados — Inteligência B2B** (`2026`) — Selo: `70M+ registros` · Stack: `Next.js · FastAPI · PostgreSQL`
   - Plataforma de prospecção e consulta cadastral em tempo real sobre base PostgreSQL com mais de 70 milhões de registros, planos Free/Pro/MAX, exportação e API Key.

#### Protocolos, Redes & Segurança

4. **Bitmon Protocol (64 Bytes + P2P)** (`2026`) — Link: `https://github.com/lukadsant/bitmon` · Selo: `Open Spec · Go / Rust / Kotlin` · Stack: `Go · UDP P2P · Rust · Kotlin`
   - Especificação binária aberta de 64 bytes (Big-Endian, CRC32) com implementação e testes em Go, descoberta P2P via UDP Broadcast/Multicast, Cloud Relay e clientes nativos em Rust/Win32 e Android/Kotlin.
5. **LukaRedes — Lab Prático OSI (L1–L4)** (`2026`) — Selo: `Cisco CCST Networking` · Stack: `TCP/IP · OSI · tcpdump · nmap`
   - Laboratório prático de redes locais em WSL2 mirrored/Windows cobrindo nmap, arp-scan, análise de tabela ARP, anatomia MAC (OUI/NIC, bits I/G e U/L), PAM-5/PHY e dissecação de pacotes com tcpdump.
6. **RemoteControl — Zero Trust WSL2** (`2026`) — Selo: `Zero Port Forwarding` · Stack: `Cloudflare Zero Trust · SSH · Bash`
   - Acesso remoto seguro ao ambiente WSL2 sem abertura de portas no roteador: Cloudflare Zero Trust Tunnel (cloudflared), OpenSSH em porta customizada (2224), Web Terminal (ttyd) e healthcheck em Bash.

#### IA Aplicada & Engenharia de Dados

7. **Sunflower Core (Agente Pessoal IA)** (`2026`) — Selo: `Local-First + Tool Calling` · Stack: `Ollama · pgvector · ChromaDB`
   - Plataforma e agente pessoal autônomo (evolução do Life-RAG) com arquitetura híbrida local-first: Ollama, PostgreSQL 16 + pgvector, ChromaDB e perfis isolados.
8. **Engenius / ECAI — RAG Corporativo Híbrido** (`2025–2026`) — Selo: `Privacidade Local + Nuvem` · Stack: `RAG · Ollama · Gemini API`
   - Assistente corporativo com roteamento híbrido: consultas sensíveis processadas localmente via Ollama (Mistral) e consultas gerais via Gemini API, equilibrando privacidade, custo e latência.
9. **Spring AI — API de Orçamento por Voz** (`2026`) — Selo: `JUnit 5 · Mockito` · Stack: `Java · Spring AI · JUnit 5`
   - Projeto final do bootcamp Itaú + DIO em Java/Spring Boot com arquitetura em camadas (Domain, Application, Infrastructure), transcrição/resposta em áudio, tool calling e testes automatizados.
10. **Orquestrador ETL (Prefect + Graph API)** (`2025–2026`) — Selo: `Infra Multi-Servidor` · Stack: `Python · Prefect · PostgreSQL`
    - Pipelines de ETL orquestrados com Prefect em Python para extração e normalização de dados corporativos integrados à Microsoft Graph API e data warehouse interno.

#### Sistemas Internos & Automações

11. **Intranet Corporativa Modular** (`2025–2026`) — Selo: `3 setores em operação simultânea` · Stack: `Go · Vue 3 · MySQL · Redis`
    - Plataforma Go (Gin/GORM/Casbin) + Vue 3 + MySQL + Redis com módulos de recrutamento Kanban (RecrutaEnge), acompanhamento contratual (CATS), formulários e due diligence.
12. **Automação de Holerites (Microsoft Graph)** (`2025–2026`) — Selo: `2 dias → ~30 s / lote de 100` · Stack: `Go · Goroutines · Graph API`
    - Automação quinzenal CLT/PJ com validação cruzada de dados e controle de rate limit via goroutines integradas à Microsoft Graph API.
13. **TimeTracker_EC (Desktop + RPA)** (`2026`) — Selo: `Go/Wails + Playwright` · Stack: `Go · Wails · SQLite · Playwright`
    - Ecossistema de apontamento de horas combinando aplicativo desktop em Go + Wails 2 + SQLite e robô Python/Playwright que sincroniza lançamentos com a intranet corporativa.
14. **Bleach Poems (CQRS + Redis Streams)** (`2025–2026`) — Selo: `Event-Driven + SSE` · Stack: `Go · CQRS · Redis · SSE`
    - Laboratório de arquitetura distribuída em Go + React separando PostgreSQL (write model) e Redis (read model + Redis Streams) com notificações real-time via Server-Sent Events.
15. **Automação Civil3D (Inovaenge)** (`2025`) — Selo: `2h → 2min (~98% redução)` · Stack: `C# · .NET · Civil 3D`
    - Automação em C#/.NET integrada ao AutoCAD Civil 3D para geração padronizada de relatórios topográficos a cada 10 pontos notáveis.

---

## 4. Rota `/freelancer` — Página de Serviços Freelancer (`pages/freelancer.md` + `Profile*.vue`)

> Página separada voltada a clientes finais/pequenos negócios (não linkada diretamente na Home de recrutamento).

- **Hero (`ProfileHero.vue`):**
  - Título: `Luka D'Sant.dev`
  - Subtítulo 1: `Crio sites e sistemas simples para organizar seu negócio e economizar tempo.`
  - Subtítulo 2: `De páginas profissionais a automações, transformo tarefas confusas em soluções claras e fáceis de usar.`
  - Botões: `COMEÇAR MEU PROJETO` · `VER COMO FUNCIONA` · WhatsApp (`wa.me/5581994880289`) · Email (`contato@lukadsant.dev`) · `#projects`
- **Ofertas (`ProfileOffers.vue` — "Como posso te ajudar"):**
  1. **Site simples** (`Ideal para começar` · _A partir de R$500 ou orçamento personalizado_): Página profissional, portfólio ou site institucional. Inclui: Até 5 páginas, design profissional, responsivo, 2 rodadas de revisão, entrega em 2-3 semanas, suporte após entrega.
  2. **Sistema simples** (`Mais popular` · _A partir de R$1.500 ou orçamento personalizado_): Painel administrativo, gestão de dados e relatórios. Inclui: Fluxo principal mapeado, painel administrativo, cadastro e edição de dados, 2 rodadas de revisão, entrega em 3-5 semanas, suporte após entrega.
  3. **Automação** (`Maior impacto` · _A partir de R$2.000 ou orçamento personalizado_): Conectar sistemas para trabalharem sozinhos (mensagens, e-mails, organização e sincronização de dados). Inclui: Mapeamento do processo, integração entre ferramentas, automação da tarefa principal, 2 rodadas de ajuste, entrega em 2-4 semanas, suporte após entrega.
- **Processo (`ProfileProcess.vue`):**
  - _Como começamos:_ (1) Você me conta sua ideia → (2) Conversamos sobre o que você realmente precisa → (3) Você recebe uma proposta clara → (4) Começamos o projeto.
  - _Como finalizamos:_ (1) Projeto pronto e testado → (2) Revisões necessárias → (3) Tudo documentado e funcionando → (4) Pronto para usar e crescer.
- **Projetos em destaque (`pages/freelancer.md`):**
  - `Site profissional para consultório` (`Site simples` · `Mais contatos`)
  - `Sistema interno para organizar pedidos` (`Sistema simples` · `Menos retrabalho`)
  - `Automação de tarefas repetitivas` (`Automação` · `-20h/mês`)
  - `Landing page para serviço local` (`Landing page` · `Mais pedidos`)
- **Confiança (`ProfileTrust.vue` — "O que você pode esperar"):** Atendimento simples e direto · Explicação de forma clara · Entregas rápidas · Suporte após a entrega · Processo descomplicado.
- **Sobre mim (`ProfileAbout.vue`):** Versão simplificada voltada a clientes não-técnicos com CTA para WhatsApp (`wa.me/5581994880289`) + foto recortada com efeito pop-out.
- **Status (`ProfileBottomBar.vue`):** `ATENDIMENTO ABERTO` — _Chamadas começam na semana que vem_.
- **Soluções que entrego (`ProfileStack.vue`):** Sites e Landing Pages · Automação de Processos · Painel de Gestão · Manutenção e Suporte.
- **Footer (`ProfileFooter.vue`):** `"Tem uma ideia ou precisa de um site?"` · `COMEÇAR PELO WHATSAPP` · `contato@lukadsant.dev` · `Brasil • Atendimento remoto`.

---

## 5. Rota `/posts` — Blog Técnico (`pages/posts/`)

Blog limpo contendo exclusivamente a série autoral de 8 artigos em português (posts herdados do template arquivados fora das rotas em `docs/antfu-posts-archive/`):

1. **Resumo lúdico do Python for Everybody** (`/posts/resumo-ludico-python-for-everybody` · `20/04/2026` · `5min`) — Introdução didática com analogia do esquilo (processador) e soldado romano (interpretador Python).
2. **Cap 1 — A primeira lição** (`/posts/resumo-ludico-python-for-everybody-cap-1` · `20/04/2026` · `8min`) — Mudando o pensamento sobre o que é um computador.
3. **Cap 2 — Instruções e comandos** (`/posts/resumo-ludico-python-for-everybody-cap-2` · `20/04/2026` · `10min`) — O interpretador e como dar instruções precisas.
4. **Cap 3 — Valores, tipos e variáveis** (`/posts/resumo-ludico-python-for-everybody-cap-3` · `20/04/2026` · `10min`) — Guardar e manipular dados em memória.
5. **Cap 4 — Condições e decisões** (`/posts/resumo-ludico-python-for-everybody-cap-4` · `20/04/2026` · `12min`) — Fluxo condicional e tomada de decisão.
6. **Cap 5 — Loops e repetição** (`/posts/resumo-ludico-python-for-everybody-cap-5` · `20/04/2026` · `14min`) — Automatizando repetições com laços.
7. **Cap 6 — Funções e modularização** (`/posts/resumo-ludico-python-for-everybody-cap-6` · `20/04/2026` · `16min`) — Reutilização e organização de código em funções.
8. **Cap 7 — Listas** (`/posts/resumo-ludico-python-for-everybody-cap-7` · `20/04/2026` · `18min`) — Coleções e manipulação de múltiplos registros.
