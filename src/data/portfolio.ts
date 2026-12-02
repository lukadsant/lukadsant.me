export interface MetricItem {
  value: string
  label: string
  detail: string
  icon: string
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  highlights: string[]
}

export interface EducationItem {
  title: string
  org: string
  meta: string
}

export interface SkillGroup {
  label: string
  items: string[]
}

export const metrics: MetricItem[] = [
  {
    value: 'SaaS B2B · 5 módulos',
    label: 'Arquitetado solo em produção (substituiu solução terceirizada sem parada)',
    detail: 'Contratos · Fiscalização/RDO · Entregáveis · BI · Qualidade (Go · React · PostgreSQL)',
    icon: 'i-lucide-building-2',
  },
  {
    value: '2 dias → ~30 s',
    label: 'Envio automatizado de holerites em lote',
    detail: 'Microsoft Graph API · goroutines · validação cruzada (ENGECONSULT)',
    icon: 'i-lucide-zap',
  },
  {
    value: '~98% menos tempo',
    label: 'Relatórios topográficos de 2h para 2min',
    detail: 'Automação .NET/C# no Civil 3D — Inovaenge (programa interno de automação BIM da ENGECONSULT)',
    icon: 'i-lucide-trending-down',
  },
]

export const experiences: ExperienceItem[] = [
  {
    role: 'Desenvolvedor Full Stack (Pleno)',
    company: 'ENGECONSULT Consultores Técnicos',
    period: '08/2025 – Atual',
    highlights: [
      'Arquitetura e desenvolvimento solo do SIG (SaaS B2B em 5 módulos com Go, React e PostgreSQL), com isolamento multi-tenant e instâncias dedicadas, substituindo solução terceirizada sem parada.',
      'Intranet corporativa modular (Go/Gin, Vue 3, MySQL, Redis, Casbin) unificando 3 setores (DP/RH, Comercial e Financeiro) em operação simultânea.',
      'Automações críticas: holerites via Microsoft Graph API + goroutines (2 dias → ~30 s/lote de 100) e relatórios Civil 3D em .NET/C# pelo Inovaenge — programa interno de automação BIM da ENGECONSULT (2h → 2min, ~98%).',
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

export const education: EducationItem[] = [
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
    title: 'Cursos Preparatórios de Redes & Cibersegurança',
    org: 'Cisco Networking Academy',
    meta: 'Trilhas de estudo (preparação): CCST Networking (2026) · CCNA 1 (Introduction to Networks) · Fundamentos de Cibersegurança · Segurança Digital',
  },
  {
    title: 'Formação em CGI, Animação 2D/3D, VFX e Composição',
    org: 'Escola SAGA',
    meta: '2021 – 2023',
  },
]

export const productionStack: SkillGroup[] = [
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

export const projectStack: string[] = [
  'Java 21 / Spring Boot (JPA, Security, JUnit 5/Mockito)',
  'C# / .NET (Civil 3D — Inovaenge, programa interno BIM da ENGECONSULT)',
  'Next.js',
  'RAG Híbrido · Ollama · Gemini API · pgvector',
  'Prefect ETL',
  'Wails · Playwright',
  'TCP/IP · Modelo OSI · UDP P2P · Cloudflare Zero Trust',
]
