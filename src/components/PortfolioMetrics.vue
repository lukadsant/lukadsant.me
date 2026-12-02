<script setup lang="ts">
const metrics = [
  {
    value: 'SaaS B2B solo',
    label: 'Em produção para dezenas de clientes e contratos ativos',
    detail: 'Go · React · PostgreSQL (multi-tenant + instâncias dedicadas)',
    icon: 'i-lucide-building-2',
  },
  {
    value: '2 dias → ~30 s',
    label: 'Envio automatizado de holerites em lote',
    detail: 'Microsoft Graph API · goroutines · validação cruzada',
    icon: 'i-lucide-zap',
  },
  {
    value: '~98% menos tempo',
    label: 'Relatórios topográficos de 2h para 2min',
    detail: 'Automação .NET/C# integrada ao Civil 3D',
    icon: 'i-lucide-trending-down',
  },
]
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
        <p class="font-inter text-[11px] text-blue-dark/55 mt-1.5">
          {{ item.detail }}
        </p>
      </div>
    </div>
  </section>
</template>
