<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const activeExp = ref(0)

// Ferramentas para o badge dinâmico no topo direito da foto
const heroTools = [
  { name: 'IBM SPSS', icon: '/IBM SPSS Statistics.svg', desc: 'Análise Estatística' },
  { name: 'Power BI', icon: '/New_Power_BI_Logo.svg', desc: 'Dashboards & BI' },
  { name: 'Excel Avançado', icon: '/Microsoft_Office_Excel_(2019–2025).svg', desc: 'Modelagem de Dados' },
  { name: 'Epi Info', icon: '/EpiInfoIcon.png', desc: 'Epidemiologia & Dados' },
]
const currentToolIndex = ref(0)
let toolInterval = null

// Composable reutilizável para o efeito Typewriter
function useTypewriter(words, typeSpeed = 70, deleteSpeed = 35, pauseEnd = 2000, pauseStart = 400) {
  const text = ref('')
  let timer = null

  onMounted(() => {
    let wordIndex = 0
    let isDeleting = false
    let charIndex = 0

    function step() {
      const current = words[wordIndex]
      if (isDeleting) {
        text.value = current.substring(0, charIndex - 1)
        charIndex--
      }
      else {
        text.value = current.substring(0, charIndex + 1)
        charIndex++
      }

      let speed = isDeleting ? deleteSpeed : typeSpeed

      if (!isDeleting && charIndex === current.length) {
        speed = pauseEnd
        isDeleting = true
      }
      else if (isDeleting && charIndex === 0) {
        isDeleting = false
        wordIndex = (wordIndex + 1) % words.length
        speed = pauseStart
      }

      timer = setTimeout(step, speed)
    }

    step()
  })

  onUnmounted(() => {
    if (timer)
      clearTimeout(timer)
  })

  return text
}

const heroWords = [
  'pesquisa aplicada.',
  'análise de dados.',
  'insights etnográficos.',
  'estratégia e decisão.',
  'inteligência de impacto.',
]
const currentHeroWord = useTypewriter(heroWords, 75, 40, 2200, 350)

const contactWords = [
  'pesquisas de campo e diagnósticos etnográficos.',
  'análise estatística e modelagem em SPSS.',
  'dashboards e relatórios analíticos no Power BI.',
  'consultoria em projetos sociais e políticas públicas.',
]
const currentContactWord = useTypewriter(contactWords, 65, 30, 2400, 400)

onMounted(() => {
  toolInterval = setInterval(() => {
    currentToolIndex.value = (currentToolIndex.value + 1) % heroTools.length
  }, 2800)
})

onUnmounted(() => {
  if (toolInterval)
    clearInterval(toolInterval)
})

const tools = [
  { name: 'IBM SPSS', category: 'Estatística' },
  { name: 'Power BI', category: 'Visualização' },
  { name: 'Excel Avançado', category: 'Análise' },
  { name: 'Epi Info', category: 'Epidemiologia & Dados' },
  { name: 'Pesquisa Qualitativa', category: 'Metodologia' },
  { name: 'Pesquisa Quantitativa', category: 'Metodologia' },
]

const pillars = [
  {
    title: 'Pesquisa Qualitativa & Etnografia',
    desc: 'Desenho de coleta de campo, entrevistas em profundidade, grupos focais, escuta qualificada e rigor teórico-metodológico.',
    icon: 'i-carbon-microscope',
    tags: ['Coleta de Campo', 'Entrevistas', 'Etnografia', 'Análise de Conteúdo'],
  },
  {
    title: 'Estatística & Modelagem de Dados',
    desc: 'Tratamento de bases brutas, cruzamento de variáveis, estatística descritiva e análise inferencial com rigor analítico.',
    icon: 'i-carbon-chart-combo',
    tags: ['IBM SPSS', 'Epi Info', 'Excel Avançado', 'Limpeza de Dados'],
  },
  {
    title: 'Visualização & Relatórios Estratégicos',
    desc: 'Tradução de dados complexos em dashboards, relatórios de impacto executivo e inteligência para subsidiar tomadas de decisão.',
    icon: 'i-carbon-dashboard',
    tags: ['Power BI', 'Dashboards', 'Redação Técnica', 'Insights de Negócio'],
  },
  {
    title: 'Gestão de Projetos & Políticas Públicas',
    desc: 'Planejamento de cronogramas, articulação institucional, gestão de eventos temáticos e monitoramento de indicadores operacionais.',
    icon: 'i-carbon-network-4',
    tags: ['FUNDAJ', 'Planejamento', 'Indicadores', 'Coordenação'],
  },
]

const experiences = [
  {
    title: 'Assistente Administrativo',
    company: 'Constância Promo',
    period: 'mar 2026 – mai 2026',
    roleType: 'Operações & Gestão',
    desc1: 'Planejou e acompanhou eventos e ações promocionais ponta a ponta, com controle rigoroso de cronogramas, escalas e logística de insumos.',
    desc2: 'Elaborou relatórios de desempenho e planilhas de acompanhamento de indicadores operacionais, coordenando equipes de campo e interface com clientes estratégicos.',
    skills: ['Gestão de Escalas', 'Relatórios Operacionais', 'Logística', 'Coordenação de Equipe'],
  },
  {
    title: 'Coordenadora de Fórum',
    company: 'DEVIR - PPGA/UFPE',
    period: 'ago 2025 – abr 2026',
    roleType: 'Acadêmico & Institucional',
    desc1: 'Organizou e coordenou fóruns temáticos: desenho de formulários de coleta, gerenciamento de dados de congressistas e controle de prazos institucionais.',
    desc2: 'Realizou atendimento qualificado ao público acadêmico e palestrantes, garantindo comunicação precisa e mediação de demandas ao longo dos eventos.',
    skills: ['Gestão de Dados', 'Comunicação Institucional', 'Produção de Fóruns', 'Atendimento'],
  },
  {
    title: 'Assistente de Pesquisa',
    company: 'UFPE',
    period: 'set 2024 – ago 2025',
    roleType: 'Pesquisa & Ciência de Dados',
    desc1: 'Conduziu análises quantitativas e qualitativas utilizando IBM SPSS e Excel para identificação de correlações e padrões em grandes bases empíricas.',
    desc2: 'Estruturou instrumentos de coleta, digitalizou acervos físicos e apoiou a elaboração de relatórios analíticos em Power BI para subsidiar publicações acadêmicas.',
    skills: ['IBM SPSS', 'Excel Avançado', 'Power BI', 'Metodologia Científica'],
  },
  {
    title: 'Assistente Administrativa',
    company: 'UFPE',
    period: 'out 2023 – mar 2024',
    roleType: 'Administrativo & Bancos de Dados',
    desc1: 'Responsável pela integridade e atualização contínua de bancos de dados institucionais, com responsabilidade direta pelo cumprimento de prazos.',
    desc2: 'Elaborou relatórios de controle interno, conferência documental e implementação de padronizações em arquivos físicos e virtuais.',
    skills: ['Bancos de Dados', 'Auditoria Documental', 'Padronização', 'Relatórios Internos'],
  },
]

const formations = [
  {
    title: 'Antropologia',
    level: 'Mestrado Acadêmico',
    institution: 'Universidade Federal de Pernambuco (PPGA/UFPE)',
    badge: 'PPGA',
    year: '2026 – presente',
    desc: 'Pesquisa avançada com foco em antropologia social e urbana, dinâmicas socioculturais, metodologias etnográficas e análise de dados sociais.',
    status: 'Em andamento',
    featured: true,
  },
  {
    title: 'Ciências Sociais',
    level: 'Bacharelado',
    institution: 'Universidade Federal de Pernambuco (UFPE)',
    badge: 'UFPE',
    year: '2021 – 2026',
    desc: 'Formação sólida em teoria social, métodos qualitativos e quantitativos, antropologia, sociologia política e desenho de pesquisa empírica.',
    status: 'Graduada',
    featured: false,
  },
  {
    title: 'Gestão de Projetos no Serviço Público',
    level: 'Formação Complementar',
    institution: 'Fundação Joaquim Nabuco (FUNDAJ)',
    badge: 'FUNDAJ',
    year: 'out – nov 2025',
    desc: 'Planejamento estratégico, monitoramento de metas, matriz de indicadores e avaliação de impacto em programas e entregas públicas.',
    status: 'Concluído',
    featured: false,
  },
]
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-[#070707] text-gray-800 dark:text-gray-200 font-sans transition-colors duration-300">
    <!-- 1. HERO SECTION -->
    <section class="max-w-6xl mx-auto px-6 pt-8 pb-20 md:pt-16 md:pb-28">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <!-- Coluna de Texto e Identidade -->
        <div class="lg:col-span-7 flex flex-col items-start text-left">
          <!-- Badge de Qualificação -->
          <div class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-semibold tracking-wide border border-emerald-200/80 dark:border-emerald-800/60 mb-6 shadow-sm">
            <span class="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-pulse" />
            <span>Cientista Social • Mestranda em Antropologia (UFPE)</span>
          </div>

          <!-- Nome Proeminente -->
          <h1 class="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-gray-950 dark:text-white leading-[1.06] mb-6">
            Acácia Tavares
          </h1>

          <!-- Proposta de Valor com Typewriter -->
          <p class="text-xl sm:text-2xl text-gray-700 dark:text-gray-200 font-medium leading-relaxed mb-4 min-h-[4rem] sm:min-h-[2.8rem]">
            Traduzindo a complexidade social e humana em
            <span class="inline-block text-emerald-600 dark:text-emerald-400 font-bold border-r-2 border-emerald-600 dark:border-emerald-400 pr-1 animate-blink">
              {{ currentHeroWord }}
            </span>
          </p>

          <p class="text-base sm:text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-8 max-w-2xl font-normal">
            Pesquisa social aplicada com sólida bagagem metodológica, integrando imersão de campo, tratamento estatístico em SPSS e visualização estratégica em Power BI.
          </p>

          <!-- Botões de Ação Imediata -->
          <div class="flex flex-wrap items-center gap-3.5 mb-10 w-full sm:w-auto">
            <a
              href="#contato"
              class="w-full sm:w-auto px-6 py-3 rounded-xl bg-gray-900 hover:bg-gray-800 text-white dark:bg-white dark:hover:bg-gray-100 dark:text-gray-950 font-semibold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <div class="i-ri-mail-line text-base" />
              <span>Entrar em Contato</span>
            </a>

            <a
              href="http://lattes.cnpq.br/6059128932814842"
              target="_blank"
              rel="noopener noreferrer"
              class="w-full sm:w-auto px-5 py-3 rounded-xl bg-gray-100 hover:bg-gray-200/80 dark:bg-gray-800/80 dark:hover:bg-gray-700/80 text-gray-800 dark:text-gray-200 font-semibold text-sm border border-gray-200/80 dark:border-gray-700/80 transition-all flex items-center justify-center gap-2"
            >
              <div class="i-simple-icons-discourse text-emerald-600 dark:text-emerald-400 text-sm" />
              <span>Currículo Lattes</span>
            </a>

            <a
              href="#experiencia"
              class="w-full sm:w-auto px-5 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800/60 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white font-semibold text-sm transition-all flex items-center justify-center gap-1.5"
            >
              <span>Ver Trajetória</span>
              <div class="i-ri-arrow-down-line text-sm" />
            </a>
          </div>

          <!-- Faixa de Ferramentas & Métodos -->
          <div class="pt-6 border-t border-gray-200 dark:border-gray-800 w-full">
            <span class="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-3">
              Ferramentas & Métodos de Atuação
            </span>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tool in tools"
                :key="tool.name"
                class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gray-50 dark:bg-gray-900/90 text-gray-700 dark:text-gray-300 text-xs font-medium border border-gray-200 dark:border-gray-800"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {{ tool.name }}
              </span>
            </div>
          </div>
        </div>

        <!-- Coluna de Imagem / Perfil Profissional -->
        <div class="lg:col-span-5 flex justify-center lg:justify-end">
          <div class="relative group">
            <!-- Efeito de brilho sutil no fundo -->
            <div class="absolute -inset-2 bg-gradient-to-tr from-emerald-500/20 via-teal-500/10 to-transparent rounded-[2.5rem] blur-xl opacity-70 group-hover:opacity-100 transition duration-500" />

            <!-- Container da Foto -->
            <div class="relative w-72 h-88 sm:w-80 sm:h-98 rounded-[2rem] overflow-hidden border-4 border-white dark:border-gray-800/90 shadow-2xl bg-gray-100 dark:bg-gray-900">
              <img
                src="/avatar.png"
                alt="Acácia Tavares"
                class="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
              >

              <!-- Overlay inferior com tag de identificação -->
              <div class="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-gray-950/90 via-gray-950/60 to-transparent text-white">
                <p class="font-bold text-lg leading-tight">
                  Acácia Tavares
                </p>
                <p class="text-xs text-emerald-300 font-medium mt-0.5">
                  UFPE • Recife / Olinda, PE
                </p>
              </div>
            </div>

            <!-- Badge Flutuante de Ferramentas (Superior Direito) -->
            <div class="absolute -top-4 -right-3 sm:-top-5 sm:-right-5 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md p-2.5 sm:p-3 rounded-2xl border border-gray-200 dark:border-gray-700/80 shadow-xl flex items-center gap-3 z-20 transition-all duration-300">
              <div class="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gray-50 dark:bg-gray-800 p-2 flex items-center justify-center border border-gray-100 dark:border-gray-700 shadow-inner">
                <img
                  :src="heroTools[currentToolIndex].icon"
                  :alt="heroTools[currentToolIndex].name"
                  class="w-full h-full object-contain transition-all duration-500 transform hover:scale-110"
                >
              </div>
              <div class="text-left pr-1 sm:pr-2">
                <div class="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Ferramenta
                </div>
                <div class="text-xs font-bold text-gray-900 dark:text-white whitespace-nowrap">
                  {{ heroTools[currentToolIndex].name }}
                </div>
              </div>
            </div>

            <!-- Card Flutuante de Credencial (Inferior Esquerdo) -->
            <div class="absolute -bottom-5 -left-4 sm:-left-8 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md p-3.5 rounded-2xl border border-gray-200 dark:border-gray-700/80 shadow-xl flex items-center gap-3 z-20">
              <div class="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-black text-sm border border-emerald-100 dark:border-emerald-900/60">
                PPGA
              </div>
              <div class="text-left pr-2">
                <div class="text-[11px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                  Pós-Graduação UFPE
                </div>
                <div class="text-xs font-bold text-gray-900 dark:text-white">
                  Mestranda em Antropologia
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. SOBRE MIM & POSICIONAMENTO -->
    <section id="sobre" class="py-20 bg-gray-50/70 dark:bg-gray-950/60 border-y border-gray-100 dark:border-gray-800/70 transition-colors duration-300">
      <div class="max-w-6xl mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-7">
            <span class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2 block">
              Apresentação Profissional
            </span>
            <h2 class="text-3xl sm:text-4xl font-extrabold text-gray-950 dark:text-white mb-6 tracking-tight">
              A interseção entre método científico, escuta atenta e análise empírica.
            </h2>
            <div class="space-y-4 text-base sm:text-lg text-gray-600 dark:text-gray-300 leading-relaxed font-normal">
              <p>
                Graduada em Ciências Sociais e mestranda em Antropologia pelo <strong>Programa de Pós-Graduação em Antropologia da Universidade Federal de Pernambuco (PPGA/UFPE)</strong>, minha atuação une a profundidade investigativa das ciências humanas ao rigor estatístico aplicado à resolução de problemas contemporâneos.
              </p>
              <p>
                Possuo experiência sólida em coleta, tratamento e análise de dados com <strong>IBM SPSS</strong>, <strong>Power BI</strong> e <strong>Excel Avançado</strong>, atuando tanto em pesquisas de campo quantitativas e etnográficas quanto na gestão de indicadores, logística e articulação em fóruns e eventos institucionais.
              </p>
              <p>
                Meu foco é investigar tendências, compreender dinâmicas socioculturais e comportamentos humanos para embasar decisões estratégicas de negócios, políticas públicas e iniciativas de impacto.
              </p>
            </div>
          </div>

          <!-- Pilares de Valor / Destaques -->
          <div class="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div class="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-sm">
              <div class="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-lg mb-3">
                <div class="i-carbon-microscope" />
              </div>
              <h3 class="font-bold text-gray-900 dark:text-white text-base mb-1">
                Rigor Metodológico
              </h3>
              <p class="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                Desenho de instrumentos precisos de coleta, imersão etnográfica e análise ética de dados sociais.
              </p>
            </div>

            <div class="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-sm">
              <div class="w-9 h-9 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center text-lg mb-3">
                <div class="i-carbon-chart-combo" />
              </div>
              <h3 class="font-bold text-gray-900 dark:text-white text-base mb-1">
                Análise Quantitativa & Quali
              </h3>
              <p class="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                Integração entre testes estatísticos paramétricos/não paramétricos e entrevistas em profundidade.
              </p>
            </div>

            <div class="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200/80 dark:border-gray-800 shadow-sm sm:col-span-2 lg:col-span-1">
              <div class="w-9 h-9 rounded-xl bg-green-50 dark:bg-green-950/60 text-green-600 dark:text-green-400 flex items-center justify-center text-lg mb-3">
                <div class="i-carbon-presentation-file" />
              </div>
              <h3 class="font-bold text-gray-900 dark:text-white text-base mb-1">
                Orientação a Decisões
              </h3>
              <p class="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                Transformação de dados brutos em diagnósticos acionáveis, relatórios executivos e apresentações de impacto.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 3. HABILIDADES & COMPETÊNCIAS -->
    <section id="habilidades" class="py-24 max-w-6xl mx-auto px-6">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <span class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2 block">
          Domínio Técnico & Metodológico
        </span>
        <h2 class="text-3xl sm:text-5xl font-black text-gray-950 dark:text-white mb-4 tracking-tight">
          Competências & Especialidades
        </h2>
        <p class="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
          Conjunto de ferramentas e práticas consolidadas para investigação, modelagem e suporte à tomada de decisões.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          v-for="(pillar, i) in pillars"
          :key="i"
          class="p-8 rounded-3xl bg-white dark:bg-gray-900/80 border border-gray-200/80 dark:border-gray-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
        >
          <div>
            <div class="w-14 h-14 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6 text-2xl border border-emerald-100/80 dark:border-emerald-900/50 shadow-inner">
              <div :class="pillar.icon" />
            </div>
            <h3 class="text-xl font-bold text-gray-950 dark:text-white mb-3">
              {{ pillar.title }}
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6 font-normal">
              {{ pillar.desc }}
            </p>
          </div>

          <!-- Tags de Especialidade -->
          <div class="flex flex-wrap gap-2 pt-4 border-t border-gray-100 dark:border-gray-800">
            <span
              v-for="tag in pillar.tags"
              :key="tag"
              class="px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-800/80 text-gray-700 dark:text-gray-300 text-xs font-medium"
            >
              {{ tag }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. EXPERIÊNCIA PROFISSIONAL -->
    <section id="experiencia" class="py-24 bg-gray-50/70 dark:bg-gray-950/60 border-y border-gray-100 dark:border-gray-800/70 transition-colors duration-300">
      <div class="max-w-6xl mx-auto px-6">
        <div class="text-center max-w-3xl mx-auto mb-16">
          <span class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2 block">
            Trajetória Prática
          </span>
          <h2 class="text-3xl sm:text-5xl font-black text-gray-950 dark:text-white mb-4 tracking-tight">
            Experiência Profissional
          </h2>
          <p class="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            Atuação consistente em gestão de eventos, coordenação de fóruns acadêmicos e assistência de pesquisa e dados.
          </p>
        </div>

        <div class="flex flex-col lg:flex-row gap-8 items-start">
          <!-- Coluna Seletora de Cargos -->
          <div class="w-full lg:w-5/12 flex flex-col gap-3">
            <button
              v-for="(exp, i) in experiences"
              :key="i"
              class="text-left p-5 rounded-2xl transition-all duration-200 border-2 flex flex-col justify-between"
              :class="activeExp === i
                ? 'bg-gray-950 text-white border-gray-950 dark:bg-white dark:text-gray-950 dark:border-white shadow-lg scale-[1.01]'
                : 'bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 border-gray-200/80 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'"
              @click="activeExp = i"
            >
              <div class="flex items-center justify-between gap-2 mb-1">
                <span class="text-xs font-bold uppercase tracking-wider" :class="activeExp === i ? 'text-emerald-300 dark:text-emerald-600' : 'text-emerald-600 dark:text-emerald-400'">
                  {{ exp.company }}
                </span>
                <span class="text-xs font-semibold" :class="activeExp === i ? 'text-gray-300 dark:text-gray-700' : 'text-gray-500 dark:text-gray-400'">
                  {{ exp.period }}
                </span>
              </div>
              <h3 class="font-bold text-lg leading-snug" :class="activeExp === i ? 'text-white dark:text-gray-950' : 'text-gray-950 dark:text-white'">
                {{ exp.title }}
              </h3>
            </button>
          </div>

          <!-- Painel Detalhado de Responsabilidades e Resultados -->
          <div class="w-full lg:w-7/12 bg-white dark:bg-gray-900 rounded-3xl p-8 lg:p-10 border border-gray-200/80 dark:border-gray-800 shadow-xl flex flex-col justify-between min-h-[380px]">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-3 mb-6 pb-6 border-b border-gray-100 dark:border-gray-800">
                <div>
                  <span class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
                    {{ experiences[activeExp].roleType }}
                  </span>
                  <h3 class="text-2xl sm:text-3xl font-black text-gray-950 dark:text-white leading-tight">
                    {{ experiences[activeExp].title }}
                  </h3>
                  <p class="text-base text-gray-500 dark:text-gray-400 font-medium mt-1">
                    {{ experiences[activeExp].company }}
                  </p>
                </div>

                <span class="px-3.5 py-1.5 rounded-full bg-gray-100 dark:bg-gray-800 text-xs font-bold text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                  {{ experiences[activeExp].period }}
                </span>
              </div>

              <!-- Descrição de Responsabilidades -->
              <div class="space-y-4 text-base text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
                <div class="flex items-start gap-3.5">
                  <span class="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 mt-2 flex-shrink-0" />
                  <span>{{ experiences[activeExp].desc1 }}</span>
                </div>
                <div class="flex items-start gap-3.5">
                  <span class="w-2 h-2 rounded-full bg-emerald-600 dark:bg-emerald-400 mt-2 flex-shrink-0" />
                  <span>{{ experiences[activeExp].desc2 }}</span>
                </div>
              </div>
            </div>

            <!-- Tags de Habilidades Usadas -->
            <div class="pt-6 border-t border-gray-100 dark:border-gray-800">
              <span class="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 block mb-2.5">
                Competências Mobilizadas
              </span>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="skill in experiences[activeExp].skills"
                  :key="skill"
                  class="px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 text-xs font-medium border border-gray-200/60 dark:border-gray-700/60"
                >
                  {{ skill }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 5. FORMAÇÃO ACADÊMICA -->
    <section id="formacao" class="py-24 max-w-6xl mx-auto px-6">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <span class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2 block">
          Base Teórica & Qualificações
        </span>
        <h2 class="text-3xl sm:text-5xl font-black text-gray-950 dark:text-white mb-4 tracking-tight">
          Formação Acadêmica
        </h2>
        <p class="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
          Linha de formação continuada com ênfase em rigor científico, teoria social e gestão pública.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="(form, i) in formations"
          :key="i"
          class="rounded-3xl p-8 border flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5"
          :class="form.featured
            ? 'bg-gradient-to-b from-emerald-50/70 to-white dark:from-emerald-950/20 dark:to-gray-900 border-emerald-200 dark:border-emerald-900/60 shadow-lg'
            : 'bg-white dark:bg-gray-900 border-gray-200/80 dark:border-gray-800 shadow-sm'"
        >
          <div>
            <!-- Header do Card -->
            <div class="flex items-center justify-between mb-4">
              <span class="px-2.5 py-1 rounded-lg text-xs font-black tracking-wider" :class="form.featured ? 'bg-emerald-600 text-white' : 'bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-950'">
                {{ form.badge }}
              </span>
              <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700">
                {{ form.year }}
              </span>
            </div>

            <div class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
              {{ form.level }}
            </div>

            <h3 class="text-xl font-bold text-gray-950 dark:text-white mb-3 leading-snug">
              {{ form.title }}
            </h3>

            <p class="text-xs font-medium text-gray-500 dark:text-gray-400 mb-4">
              {{ form.institution }}
            </p>

            <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
              {{ form.desc }}
            </p>
          </div>

          <div class="mt-8 pt-4 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between text-xs font-semibold">
            <span class="inline-flex items-center gap-1.5 text-gray-700 dark:text-gray-300">
              <span class="w-2 h-2 rounded-full" :class="form.featured ? 'bg-emerald-500 animate-pulse' : 'bg-emerald-500'" />
              {{ form.status }}
            </span>
          </div>
        </div>
      </div>

      <!-- CTA Lattes de Encerramento Acadêmico -->
      <div class="mt-12 text-center">
        <a
          href="http://lattes.cnpq.br/6059128932814842"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
        >
          <div class="i-simple-icons-discourse" />
          <span>Consultar histórico completo de produções e projetos no Currículo Lattes</span>
          <div class="i-ri-arrow-right-line" />
        </a>
      </div>
    </section>

    <!-- 6. CONTATO & REDES (SEÇÃO FINAL) -->
    <footer id="contato" class="py-24 bg-gray-50/80 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800/80 transition-colors duration-300 no-copyright">
      <div class="max-w-4xl mx-auto px-6 text-center">
        <span class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2 block">
          Vamos Conversar?
        </span>
        <h2 class="text-3xl sm:text-5xl font-black text-gray-950 dark:text-white mb-4 tracking-tight">
          Pronta para novas pesquisas e desafios analíticos.
        </h2>
        <p class="text-gray-600 dark:text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed min-h-[3rem]">
          Disponível para
          <span class="inline-block font-semibold text-emerald-600 dark:text-emerald-400 border-r-2 border-emerald-600 dark:border-emerald-400 pr-1 animate-blink">
            {{ currentContactWord }}
          </span>
        </p>

        <!-- Informações de Contato Direto -->
        <div class="inline-flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-gray-700 dark:text-gray-300 mb-10 bg-white dark:bg-gray-900 px-6 py-3.5 rounded-2xl border border-gray-200/80 dark:border-gray-800 shadow-sm">
          <div class="flex items-center gap-2">
            <div class="i-ri-map-pin-line text-emerald-600 dark:text-emerald-400" />
            <span>Recife / Olinda, Pernambuco</span>
          </div>
          <span class="hidden sm:inline text-gray-300 dark:text-gray-700">•</span>
          <a href="tel:+5581987960654" class="flex items-center gap-2 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
            <div class="i-ri-phone-line text-emerald-600 dark:text-emerald-400" />
            <span>(81) 9 8796-0654</span>
          </a>
        </div>

        <!-- Botões de Conexão -->
        <div class="flex flex-wrap justify-center gap-3.5 mb-16">
          <a
            href="mailto:acaciatavares003@gmail.com"
            class="px-6 py-3.5 bg-gray-950 hover:bg-gray-800 text-white dark:bg-white dark:hover:bg-gray-100 dark:text-gray-950 rounded-xl transition shadow-md font-semibold text-sm inline-flex items-center gap-2"
          >
            <div class="i-ri-mail-line text-base" />
            <span>Enviar E-mail</span>
          </a>

          <a
            href="https://www.linkedin.com/in/acaciatavares/"
            target="_blank"
            rel="noopener noreferrer"
            class="px-6 py-3.5 bg-[#0077B5] hover:opacity-90 text-white rounded-xl transition shadow-md font-semibold text-sm inline-flex items-center gap-2"
          >
            <div class="i-ri-linkedin-box-fill text-base" />
            <span>LinkedIn</span>
          </a>

          <a
            href="http://lattes.cnpq.br/6059128932814842"
            target="_blank"
            rel="noopener noreferrer"
            class="px-6 py-3.5 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl transition shadow-sm font-semibold text-sm inline-flex items-center gap-2"
          >
            <div class="i-simple-icons-discourse text-emerald-600 dark:text-emerald-400 text-base" />
            <span>Lattes</span>
          </a>

          <a
            href="https://www.instagram.com/tavar.es"
            target="_blank"
            rel="noopener noreferrer"
            class="px-6 py-3.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 text-white rounded-xl transition shadow-md font-semibold text-sm inline-flex items-center gap-2"
          >
            <div class="i-simple-icons-instagram text-base" />
            <span>Instagram</span>
          </a>
        </div>

        <p class="text-gray-400 text-xs font-medium">
          © 2026 Acácia Tavares • Cientista Social & Pesquisadora
        </p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.animate-blink {
  animation: blink-caret 0.8s step-end infinite;
}

@keyframes blink-caret {
  from,
  to {
    border-color: transparent;
  }
  50% {
    border-color: currentColor;
  }
}
</style>
