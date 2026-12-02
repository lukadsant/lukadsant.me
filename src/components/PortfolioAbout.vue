<template>
  <section class="mb-10 px-6">
    <div class="max-w-5xl">
      <h2 class="text-white font-outfit font-semibold text-2xl flex items-center gap-2 mb-8">
        Sobre mim
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <p class="text-white/85 font-inter text-sm md:text-base leading-relaxed">
            Sou desenvolvedor Full Stack Pleno (graduando em Ciência da Computação na Uniamérica) com formação complementar em design e produção visual (Escola SAGA — CGI, animação e VFX) e Engenharia de Plataforma (CESAR School).
          </p>

          <p class="text-white/65 font-inter text-sm leading-relaxed mt-5">
            Essa combinação significa que:
          </p>
          <ul class="mt-2 space-y-2">
            <li class="flex items-start gap-2 font-inter text-sm text-white/65 leading-relaxed">
              <span class="text-green-vibrant font-bold mt-0.5">-</span>
              <span>Atuo ponta a ponta em engenharia de software (Go, Python e TypeScript em produção; Java/Spring e protocolos de rede em projetos).</span>
            </li>
            <li class="flex items-start gap-2 font-inter text-sm text-white/65 leading-relaxed">
              <span class="text-green-vibrant font-bold mt-0.5">-</span>
              <span>Entendo de usuário (design não é cosmético, é arquitetura de experiência).</span>
            </li>
            <li class="flex items-start gap-2 font-inter text-sm text-white/65 leading-relaxed">
              <span class="text-green-vibrant font-bold mt-0.5">-</span>
              <span>Entendo de negócio (experiência em produção na ENGECONSULT e 3+ anos no setor de saúde/educação na FPS).</span>
            </li>
          </ul>

          <p class="text-white/65 font-inter text-sm leading-relaxed mt-5">
            Trabalho com SaaS multi-tenant, sistemas de IA aplicada (RAG híbrido, agentes com tool calling), automação de processos críticos (ETL, APIs) e infraestrutura resiliente.
          </p>

          <p class="text-white/65 font-inter text-sm leading-relaxed mt-5">
            Passo meu tempo pensando em decisões arquiteturais, tradeoffs de tecnologia e como transformar requisitos complexos em sistemas sustentáveis.
          </p>

          <p class="text-white/65 font-inter text-sm leading-relaxed mt-5 italic border-l-2 border-white/20 pl-4 py-1">
            No meu tempo livre: exploro história de early gaming, hardware e protocolos binários de baixo nível (como o Bitmon Protocol em 64 bytes) para entender sistemas interativos desde os primeiros princípios.
          </p>

          <div class="flex flex-wrap items-center gap-6 mt-8">
            <RouterLink
              to="/projects"
              class="inline-flex items-center gap-2 text-green-vibrant font-outfit font-bold text-sm uppercase tracking-wide hover:text-white transition-colors"
            >
              Ver catálogo de projetos
              <div class="i-lucide-arrow-right w-4 h-4" />
            </RouterLink>
            <RouterLink
              to="/posts"
              class="inline-flex items-center gap-2 text-white/70 font-outfit font-bold text-sm uppercase tracking-wide hover:text-white transition-colors"
            >
              Ler artigos no Blog
              <div class="i-lucide-book-open w-4 h-4" />
            </RouterLink>
          </div>
        </div>

        <div class="relative flex justify-center items-end h-80">
          <div class="relative w-64 h-64">
            <div class="absolute -inset-2 bg-gradient-to-br from-green-vibrant/20 to-blue-light/20 rounded-3xl blur-lg opacity-60" />
            <div class="relative z-0 w-full h-full bg-gradient-to-br from-blue-light/30 to-green-vibrant/10 border-4 border-neutral-light rounded-3xl p-2 shadow-2xl">
              <img
                src="/avatar.png"
                alt="Luka D'Sant"
                class="relative z-10 w-[19rem] h-[19rem] rounded-2xl object-cover translate-x-[-0.5rem] translate-y-[-3.9rem] transform"
              >
            </div>

            <!-- Ícone decorativo - CPU -->
            <div class="absolute -top-4 -left-4 w-12 h-12 bg-green-vibrant rounded-2xl border-3 border-blue-dark p-2 flex items-center justify-center shadow-lg z-20">
              <div class="i-lucide-cpu w-6 h-6 text-blue-dark" />
            </div>

            <!-- Ícone decorativo - código -->
            <div class="absolute -bottom-4 -right-4 w-12 h-12 bg-blue-light rounded-full border-3 border-blue-dark p-2 flex items-center justify-center shadow-lg z-20">
              <div class="i-lucide-code w-6 h-6 text-blue-dark" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
