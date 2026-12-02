<script setup lang="ts">
import { education, experiences, productionStack, projectStack } from '~/data/portfolio'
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
