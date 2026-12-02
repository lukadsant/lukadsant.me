<script setup lang="ts">
const experiences = [
  {
    role: 'Desenvolvedor Full Stack (Pleno)',
    company: 'ENGECONSULT Consultores Técnicos',
    period: '08/2025 – Atual',
    highlights: [
      'Arquitetura e desenvolvimento solo do SIG (SaaS B2B em Go, React e PostgreSQL) em produção para dezenas de clientes e contratos ativos, com modelo multi-tenant e instâncias dedicadas.',
      'Intranet corporativa modular (Go/Gin, Vue 3, MySQL, Redis, Casbin) unificando 3 setores (DP/RH, Comercial e Financeiro) em operação simultânea.',
      'Automações críticas: holerites via Microsoft Graph API + goroutines (2 dias → ~30 s/lote de 100) e relatórios Civil3D em .NET/C# (2h → 2min, ~98%).',
      'Agente de IA (RAG) híbrido (Ollama local para dados sensíveis + Gemini API), ETL em Prefect e reestruturação multi-servidor.',
    ],
  },
  {
    role: 'Desenvolvedor Backend (Júnior)',
    company: 'Faculdade Pernambucana de Saúde (FPS)',
    period: '04/2022 – 07/2025',
    highlights: [
      'Desenvolvimento e manutenção de sistemas backend em Python/Django e Node.js para apoio à pesquisa acadêmica e gestão de estágios hospitalares.',
      'Modelagem de dados relacionais, APIs REST e automações para equipes acadêmicas e administrativas.',
    ],
  },
]

const education = [
  {
    title: 'Bacharelado em Ciência da Computação',
    org: 'Uniamérica Centro Universitário',
    meta: '2023 – 2026 (conclusão prevista: dez/2026)',
  },
  {
    title: 'FAST — Engenharia de Plataforma & DevOps',
    org: 'CESAR School',
    meta: '80h · 09–11/2025 · Cloud, Containers, IaC, CI/CD e Observabilidade',
  },
  {
    title: 'Bootcamp Java com IA',
    org: 'Itaú + DIO',
    meta: '45h · POO, Spring Boot, Data JPA, Security, Cloud e Spring AI',
  },
  {
    title: 'Trilha de Redes & Cibersegurança',
    org: 'Cisco Networking Academy',
    meta: '13ª Maratona Fundamentos de Redes (CCST, 2026) · 11ª Onda CCNA 1 & Cybersecurity · Segurança Digital',
  },
  {
    title: 'Formação em CGI, Animação 2D/3D, VFX e Composição',
    org: 'Escola SAGA',
    meta: '2021 – 2023',
  },
]

const productionStack = [
  {
    label: 'Backend & APIs',
    items: ['Go (Gin, GORM)', 'Python (FastAPI, Django)', 'Node.js', 'APIs REST', 'Casbin RBAC'],
  },
  {
    label: 'Frontend',
    items: ['TypeScript', 'React', 'Vue 3 (Pinia)', 'Tailwind CSS'],
  },
  {
    label: 'Dados & Infraestrutura',
    items: ['PostgreSQL', 'MySQL', 'Redis', 'Docker', 'Git / CI-CD', 'Linux', 'Microsoft Graph API'],
  },
]

const projectStack = [
  'Java 21 / Spring Boot (JPA, Security, JUnit 5/Mockito)',
  'C# / .NET (Automação Civil 3D)',
  'Next.js',
  'RAG Híbrido · Ollama · Gemini API · pgvector',
  'Prefect ETL',
  'Wails · Playwright',
  'TCP/IP · Modelo OSI · UDP P2P · Cloudflare Zero Trust',
]
</script>

<template>
  <section id="credentials" class="mb-10 px-6">
    <div class="mb-8">
      <h2 class="text-white font-outfit font-semibold text-2xl flex items-center gap-2 mb-2">
        Trajetória, Formação & Stack
      </h2>
      <p class="text-white/70 font-inter text-sm md:text-base leading-relaxed max-w-2xl">
        Experiência prática em produção, formações concluídas e separação transparente entre o que uso no dia a dia e o que apliquei em projetos e estudos.
      </p>
    </div>

    <!-- Experiência + Formação -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      <!-- Experiência -->
      <div class="bg-neutral-soft border border-neutral-light rounded-3xl p-6 shadow-sm">
        <h3 class="font-outfit font-bold text-blue-dark text-lg flex items-center gap-2 mb-5">
          <div class="i-lucide-briefcase w-5 h-5 text-green-dark" />
          Experiência Profissional
        </h3>
        <div class="space-y-6">
          <div
            v-for="exp in experiences"
            :key="exp.company"
            class="border-l-2 border-green-vibrant pl-4"
          >
            <div class="flex flex-wrap items-baseline justify-between gap-2 mb-1">
              <h4 class="font-outfit font-bold text-blue-dark text-base">
                {{ exp.role }}
              </h4>
              <span class="text-[11px] font-inter font-bold uppercase tracking-wider text-green-dark bg-green-vibrant/15 px-2 py-0.5 rounded-md">
                {{ exp.period }}
              </span>
            </div>
            <p class="font-inter text-xs font-semibold text-blue-dark/60 mb-2">
              {{ exp.company }}
            </p>
            <ul class="space-y-1.5">
              <li
                v-for="h in exp.highlights"
                :key="h"
                class="flex items-start gap-2 font-inter text-xs text-blue-dark/80 leading-relaxed"
              >
                <span class="text-green-dark font-bold shrink-0">→</span>
                <span>{{ h }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Formação & Bootcamps -->
      <div class="bg-neutral-soft border border-neutral-light rounded-3xl p-6 shadow-sm">
        <h3 class="font-outfit font-bold text-blue-dark text-lg flex items-center gap-2 mb-5">
          <div class="i-lucide-graduation-cap w-5 h-5 text-green-dark" />
          Formação & Certificações
        </h3>
        <div class="space-y-4">
          <div
            v-for="edu in education"
            :key="edu.title"
            class="bg-white/70 border border-neutral-light/70 rounded-2xl p-4"
          >
            <h4 class="font-outfit font-bold text-blue-dark text-sm">
              {{ edu.title }}
            </h4>
            <p class="font-inter text-xs font-semibold text-green-dark mt-0.5">
              {{ edu.org }}
            </p>
            <p class="font-inter text-xs text-blue-dark/65 mt-1">
              {{ edu.meta }}
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Stack Técnica em 2 Camadas -->
    <div class="bg-neutral-soft border border-neutral-light rounded-3xl p-6 shadow-sm space-y-6">
      <div>
        <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 class="font-outfit font-bold text-blue-dark text-lg flex items-center gap-2">
            <div class="i-lucide-layers w-5 h-5 text-green-dark" />
            Uso em Produção (Dia a dia)
          </h3>
          <span class="text-[10px] font-inter font-bold uppercase tracking-widest text-green-dark bg-green-vibrant/20 px-2.5 py-1 rounded-lg">
            Stack Principal
          </span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            v-for="group in productionStack"
            :key="group.label"
            class="bg-white/80 border border-neutral-light/70 rounded-2xl p-4"
          >
            <p class="font-outfit font-bold text-xs uppercase tracking-widest text-blue-dark/60 mb-3">
              {{ group.label }}
            </p>
            <div class="flex flex-wrap gap-1.5">
              <span
                v-for="skill in group.items"
                :key="skill"
                class="px-2.5 py-1 bg-blue-dark/5 text-blue-dark border border-neutral-light/60 rounded-lg text-[11px] font-inter font-semibold"
              >
                {{ skill }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div class="pt-5 border-t border-neutral-light/70">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h4 class="font-outfit font-bold text-blue-dark/80 text-sm uppercase tracking-wider">
            Projetos, Automações & Estudos
          </h4>
          <span class="text-[11px] font-inter text-blue-dark/55">
            Aplicado em TCC, automações pontuais ou laboratórios práticos
          </span>
        </div>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="item in projectStack"
            :key="item"
            class="px-3 py-1.5 bg-white/60 text-blue-dark/80 border border-neutral-light/80 rounded-xl text-xs font-inter font-medium"
          >
            {{ item }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>
