---
title: "Luka D'Sant — Desenvolvedor Full Stack Pleno"
display: ''
description: "Desenvolvedor Full Stack Pleno em Recife. Construo SaaS multi-tenant, automações de processos críticos e IA aplicada em produção (Go, React, Python, PostgreSQL; Java/Spring em projetos)."
cases:
  - name: 'SIG — SaaS B2B de Gestão de Obras'
    scope: 'Produção'
    diagram: 'sig'
    category: 'SaaS Multi-Tenant & Produto'
    icon: 'i-lucide-building-2'
    headlineResult: '5 módulos integrados em produção desenvolvidos solo, substituindo solução terceirizada sem interrupção operacional.'
    stack: ['Go', 'React', 'PostgreSQL', 'Multi-Tenant', 'Docker']
    problem: 'A consultoria de engenharia dependia de uma solução terceirizada de baixo padrão arquitetural para acompanhar contratos, orçamentos, aditivos, planejamento e qualidade de grandes obras públicas e privadas.'
    solution:
      - 'Arquitetura e desenvolvimento solo ponta a ponta de uma plataforma SaaS 100% web em Go, React e PostgreSQL.'
      - 'Modelo híbrido de isolamento suportando operação multi-tenant e instâncias dedicadas para clientes com requisitos específicos.'
      - 'Módulos integrados para gestão de contratos, medições, aditivos, cronogramas e fiscalização de obras.'
      - 'Substituição completa da solução terceirizada sem interrupção operacional.'
    tradeoffs:
      - question: 'Multi-tenant compartilhado vs Instância dedicada?'
        reasons:
          - 'A arquitetura multi-tenant reduz custo de manutenção e simplifica deploys para a maioria dos clientes.'
          - 'Suportar instâncias dedicadas no mesmo código atende clientes enterprise com políticas estritas de isolamento.'
      - question: 'Go no backend vs stack interpretada?'
        reasons:
          - 'Binário único, baixo consumo de memória e performance previsível para consultas pesadas de orçamento e contratos.'
          - 'Tipagem estática e concorrência nativa facilitam a manutenção solo com alta confiabilidade.'
    results:
      - '5 módulos integrados em produção (Contratos, Fiscalização/RDO, Entregáveis, BI e Qualidade) atendendo dezenas de clientes e contratos ativos.'
      - 'Substituição integral da solução terceirizada sem interrupção operacional.'
      - 'Arquitetura híbrida suportando clientes multi-tenant e instâncias dedicadas a partir da mesma base de código.'
    learnings: 'Construir e sustentar um SaaS B2B sozinho reforçou que clareza de modelagem relacional e fronteiras limpas de domínio valem mais do que complexidade prematura.'

  - name: 'Intranet Modular, Holerites & IA Híbrida'
    scope: 'Produção'
    diagram: 'intranet'
    category: 'Automação & IA Corporativa'
    icon: 'i-carbon-network-4'
    headlineResult: 'Envio de holerites reduzido de 2 dias para ~30 s por lote de 100 e 3 setores unificados em uma única intranet modular.'
    stack: ['Go (Gin)', 'Vue 3', 'MySQL', 'Redis', 'Casbin', 'Microsoft Graph', 'Ollama (Mistral)', 'Gemini API']
    problem: 'Processos críticos de DP/RH, Comercial e Financeiro eram fragmentados em planilhas, papel e e-mail. O envio quinzenal de holerites consumia 2 dias manuais sujeitos a erro humano, e consultas com IA precisavam evitar exposição de dados sensíveis.'
    solution:
      - 'Intranet corporativa modular (Go/Gin, Vue 3, MySQL, Redis, Casbin RBAC) centralizando recrutamento Kanban (RecrutaEnge), acompanhamento contratual (CATS), formulários e due diligence.'
      - 'Automação de holerites integrada à Microsoft Graph API com validação cruzada de dados e controle de rate limit via goroutines.'
      - 'Assistente virtual corporativo (RAG) com roteamento híbrido: consultas sensíveis processadas localmente via Ollama (Mistral) e consultas gerais via Gemini API.'
      - 'Orquestração de pipelines ETL com Prefect e reestruturação de infraestrutura multi-servidor (aplicação, IA/vetores, data warehouse, ETL).'
    tradeoffs:
      - question: 'Roteamento híbrido (Ollama local + Gemini) vs 100% nuvem?'
        reasons:
          - 'Dados sensíveis corporativos permanecem na infraestrutura interna sem exposição externa.'
          - 'Consultas gerais aproveitam menor latência e maior capacidade na nuvem, validando na prática o trade-off custo/privacidade/latência em hardware CPU-only.'
      - question: 'Goroutines com controle de rate limit vs envio sequencial?'
        reasons:
          - 'Evita bloqueios de throttling da Microsoft Graph API enquanto reduz drasticamente o tempo total do lote.'
          - 'A validação cruzada pré-envio evita falhas de endereçamento de documentos confidenciais.'
    results:
      - 'Envio de holerites reduzido de 2 dias manuais para ~30 segundos por lote de 100 documentos (CLT/PJ).'
      - 'Intranet ativa em 3 setores corporativos (DP/RH, Comercial, Financeiro) atendendo dezenas de usuários simultâneos.'
      - 'Assistente RAG híbrido operando com dados sensíveis isolados localmente (Ollama) e consultas gerais na nuvem (Gemini API).'
    learnings: 'Em ambientes corporativos reais, governança de dados, validação cruzada e tratamento de rate limits são tão críticos quanto a funcionalidade principal.'

  - name: 'FieldOps — SaaS de Despacho de Equipes em Campo'
    scope: 'TCC · Demo pública'
    diagram: 'fieldops'
    category: 'Full Stack Java & Spring Boot'
    icon: 'i-lucide-map-pin'
    headlineResult: 'TCC publicado como demo pública funcional no Railway com API REST OpenAPI/Swagger, autenticação JWT e máquina de estados auditável.'
    demo: 'https://fieldopss.up.railway.app/'
    repo: 'https://github.com/SaaS-FullStack-2026/saas-backend'
    stack: ['Java 21', 'Spring Boot', 'JPA / Security', 'React 19', 'PostgreSQL', 'OpenAPI / JWT']
    problem: 'Equipes técnicas de campo (refrigeração, telecom, manutenção predial) sofrem com gargalos entre o despacho central e o técnico em rota, falta de rastreabilidade de SLA e ausência de transparência para o cliente final.'
    solution:
      - 'Backend RESTful em Java 21 + Spring Boot (Spring Data JPA, Spring Security com JWT Bearer) e documentação interativa OpenAPI/Swagger.'
      - 'Despacho inteligente por proximidade geográfica utilizando fórmula de Haversine para sugerir o técnico mais adequado.'
      - 'Máquina de estados finita estrita (ABERTA → ATRIBUÍDA → EM_DESLOCAMENTO → EM_ATENDIMENTO → CONCLUÍDA) com trilha imutável de auditoria.'
      - 'Cockpit web em React 19 (mapa em tempo real, Gantt, visão mobile para técnico e rota pública de rastreio com avaliação CSAT).'
    tradeoffs:
      - question: 'Máquina de estados estrita vs status livre no banco?'
        reasons:
          - 'Impede transições inválidas de SLA (ex.: concluir OS sem check-in de atendimento).'
          - 'Garante conformidade contratual com histórico imutável de quem alterou, quando e por qual motivo.'
      - question: 'Haversine local vs API paga de roteamento a cada cálculo?'
        reasons:
          - 'Cálculo imediato em memória com custo zero para pré-filtrar e ranquear técnicos próximos.'
          - 'Mantém latência baixa mesmo com múltiplos despachos simultâneos.'
    results:
      - 'Projeto de Conclusão de Curso (TCC) publicado como demo pública funcional no Railway (Frontend + API + Swagger).'
      - 'Arquitetura desacoplada com autenticação JWT, controle de perfis (Gestor, Técnico, Cliente) e healthcheck automatizado.'
    learnings: 'Documentar contratos desde o início com OpenAPI/Swagger e projetar estados finitos no domínio evita retrabalho constante entre backend e frontend.'

  - name: 'Bitmon Protocol — Protocolo Binário 64B & Rede P2P'
    scope: 'Laboratório'
    diagram: 'bitmon'
    category: 'Protocolos, Redes & Multi-Linguagem'
    icon: 'i-lucide-cpu'
    headlineResult: 'Protocolo binário de 64 bytes com CRC32, descoberta P2P UDP em LAN, Cloud Relay e clientes nativos interoperáveis em Go, Rust e Kotlin.'
    repo: 'https://github.com/lukadsant/bitmon'
    stack: ['Go', 'Big-Endian / CRC32', 'UDP P2P LAN', 'Cloud Relay', 'Rust (Win32)', 'Kotlin (Android)']
    problem: 'Aplicar na prática os fundamentos de redes (Modelo OSI, TCP/IP, integridade de pacotes e descoberta em LAN) criando um protocolo aberto e portátil de criaturas digitais sem dependência de servidor central ou DRM.'
    solution:
      - 'Especificação binária fixa de 64 bytes (512 bits) em Big-Endian (Network Byte Order) com Magic Bytes, DNA imutável de 80 bits e checksum IEEE 802.3 CRC32.'
      - 'Implementação de referência e CLI em Go com testes unitários cobrindo serialização binária, descoberta UDP, portal HTTP/QR, relay e transporte.'
      - 'Descoberta P2P em rede local via UDP Broadcast/Multicast (porta 9999) + servidor Cloud Relay com códigos temporários de 6 dígitos para atravessar NAT.'
      - 'Ecossistema interoperável com cliente Desktop nativo em Rust/Win32 (~450 KB, ~2.5 MB RAM), cliente Android em Kotlin (DatagramSocket/MulticastLock) e gerador em Python.'
    tradeoffs:
      - question: 'Formato binário fixo de 64 bytes vs JSON?'
        reasons:
          - 'Cabe integralmente em tags RFID/NFC simples, QR Codes compactos e datagramas mínimos sem overhead de parser.'
          - 'Garante determinismo byte-a-byte entre Go, Rust, Kotlin e Python com validação CRC32 imediata.'
      - question: 'UDP Broadcast na LAN + Cloud Relay vs apenas servidor central?'
        reasons:
          - 'Na rede local, dispositivos descobrem uns aos outros em P2P puro sem internet.'
          - 'Quando em redes distintas (atrás de NAT), o Cloud Relay atua apenas como ponte temporária sem reter estado permanente.'
    results:
      - 'Protocolo aberto versionado no GitHub com especificação formal (SPEC.md) e guias aplicados do Modelo OSI/TCP-IP.'
      - 'Suíte de testes automatizados em Go validando integridade CRC32, decaimento temporal, mitose (BranchID), discovery UDP e relay.'
      - 'Cliente desktop Windows em Rust com executável único de ~450 KB e ~0% de CPU em repouso.'
    learnings: 'Projetar um protocolo binário do zero e implementá-lo em múltiplas linguagens cristalizou na prática conceitos de endianness, checksums, sockets UDP e camadas OSI.'

  - name: 'Bleach Poems (Poetry-as-a-Service)'
    scope: 'Laboratório'
    diagram: 'bleach'
    category: 'High Performance & Architecture'
    icon: 'i-carbon-flash'
    headlineResult: 'Arquitetura CQRS + Event-Driven com PostgreSQL, Redis Streams e SSE em Go, eliminando contenção de locks no caminho de leitura.'
    stack: ['Go', 'React', 'PostgreSQL', 'Redis Streams', 'SSE', 'Docker']
    problem: 'Em aplicações tradicionais, usar ORDER BY RANDOM() no PostgreSQL causa exaustão de CPU, atualizar contadores de visualização gera contenção de locks transacionais em picos e short-polling para tempo real satura o servidor.'
    solution:
      - 'Arquitetura CQRS separando escrita (PostgreSQL como Fonte da Verdade) e leitura (Redis como cache em memória).'
      - 'Event-Driven Architecture (EDA) assíncrona via Redis Streams para processamento de analytics em background.'
      - 'Comunicação real-time via Server-Sent Events (SSE) com broker em Go.'
      - 'Renderização de metadados Open Graph dinâmicos no backend para melhorar indexação por crawlers.'
    tradeoffs:
      - question: 'Server-Sent Events (SSE) vs WebSockets?'
        reasons:
          - 'O fluxo de atualizações em tempo real é estritamente unidirecional (Servidor → Cliente).'
          - 'SSE roda nativamente sobre HTTP, com menor overhead e reconexão automática.'
      - question: 'Event-Driven com Redis Streams vs UPDATE direto no DB?'
        reasons:
          - 'Em vez de travar linhas no PostgreSQL a cada visualização, o evento leve é publicado no stream e a resposta retorna imediatamente.'
          - 'Workers em Go consomem o stream assincronamente para atualizar rankings sem pressionar disco.'
    results:
      - 'Separação limpa entre caminho de leitura, escrita e analytics assíncrono em Go.'
      - 'Baixo consumo de recursos com concorrência nativa (goroutines + channels) e deploy containerizado em Docker/Railway.'
    learnings: 'Começar projetos com foco em SEO direto em um framework com SSR nativo (como Next.js) poupa construir roteamento customizado para metadados no backend.'
---

<!-- @layout-full-width -->

<div class="min-h-screen w-full bg-blue-dark text-white font-inter relative pb-10">
  <PortfolioHero />
  <PortfolioContent :cases="frontmatter.cases" />
  <PortfolioFooter />
</div>
