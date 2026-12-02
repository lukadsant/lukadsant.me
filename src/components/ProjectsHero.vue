<script setup lang="ts">
const highlights = [
  'SaaS & Produtos',
  'Protocolos & Redes',
  'IA Aplicada & Dados',
  'Sistemas & Automação',
]
</script>

<template>
  <header class="bg-blue-main relative z-10 pt-10 pb-12 px-6 md:pt-14 md:pb-16 rounded-b-[2.5rem] md:rounded-b-[4rem] overflow-hidden flex justify-center">
    <div class="w-full max-w-6xl relative z-20">
      <div class="flex flex-wrap items-center justify-between gap-4 mb-8">
        <RouterLink
          to="/"
          class="inline-flex items-center gap-3 group text-white/90 hover:text-white transition-colors"
        >
          <div class="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
            <div class="i-lucide-chevron-left w-5 h-5" />
          </div>
          <span class="font-outfit font-bold text-xs md:text-sm uppercase tracking-wider">Voltar ao Portfólio</span>
        </RouterLink>

        <div class="flex items-center gap-2">
          <a
            href="https://github.com/lukadsant"
            target="_blank"
            rel="noopener noreferrer"
            class="h-10 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-outfit font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
          >
            <div class="i-lucide-github w-4 h-4" />
            GitHub
          </a>
          <a
            href="/curriculo_luka_2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            class="h-10 px-4 rounded-xl bg-green-vibrant hover:bg-green-vibrant/90 text-blue-dark text-xs font-outfit font-black uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
          >
            <div class="i-lucide-file-text w-4 h-4" />
            CV
          </a>
        </div>
      </div>

      <h1 class="font-outfit font-black text-4xl md:text-7xl text-white tracking-tighter leading-[0.95] lowercase">
        projetos.
      </h1>
      <p class="text-white/85 font-inter font-medium mt-3 md:mt-5 text-sm md:text-lg max-w-2xl leading-relaxed">
        Catálogo completo de produtos SaaS em produção, protocolos de rede, agentes de IA aplicada, pipelines de dados e automações corporativas.
      </p>

      <div class="flex flex-wrap gap-2 mt-6">
        <span
          v-for="tag in highlights"
          :key="tag"
          class="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-white/90 font-inter text-xs font-semibold tracking-wide"
        >
          {{ tag }}
        </span>
      </div>
    </div>
  </header>
</template>
