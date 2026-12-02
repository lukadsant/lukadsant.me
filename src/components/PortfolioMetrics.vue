<script setup lang="ts">
import { metrics } from '~/data/portfolio'
</script>

<template>
  <section id="metrics" class="mb-10 px-6">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div
        v-for="item in metrics"
        :key="item.value"
        class="bg-neutral-soft border border-neutral-light rounded-2xl p-5 shadow-sm flex flex-col justify-between"
      >
        <div class="flex items-center justify-between gap-3 mb-3">
          <span class="font-outfit font-black text-2xl md:text-[26px] tracking-tight text-blue-dark leading-none">
            {{ item.value }}
          </span>
          <div class="w-9 h-9 rounded-xl bg-green-vibrant/20 border border-green-vibrant/30 flex items-center justify-center shrink-0">
            <div :class="item.icon" class="w-4 h-4 text-green-dark" />
          </div>
        </div>
        <p class="font-inter font-semibold text-sm text-blue-dark/85 leading-snug">
          {{ item.label }}
        </p>
        <p class="font-inter text-xs md:text-[13px] font-medium text-blue-dark/80 leading-relaxed mt-2">
          {{ item.detail }}
        </p>
      </div>
    </div>
  </section>
</template>
