---
description: Serviços de desenvolvimento web, sistemas sob medida e automações por Luka D'Sant
projects:
  Exemplos de entregas:
    - name: 'Site profissional para consultório'
      link: '#'
      desc: 'Exemplo de página clara e acolhedora para apresentar serviços e facilitar o contato direto pelo WhatsApp.'
      type: 'Site simples'
      icon: 'i-lucide-heart-handshake'
    - name: 'Sistema interno para organizar pedidos'
      link: '#'
      desc: 'Exemplo de painel administrativo para cadastrar, acompanhar e atualizar pedidos sem depender de planilhas soltas.'
      type: 'Sistema simples'
      icon: 'i-lucide-clipboard-list'
    - name: 'Automação de tarefas repetitivas'
      link: '#'
      desc: 'Exemplo de fluxo que integra ferramentas, coleta dados e gera relatórios automaticamente.'
      type: 'Automação'
      icon: 'i-lucide-bot'
    - name: 'Landing page para serviço local'
      link: '#'
      desc: 'Exemplo de página objetiva para apresentar uma oferta clara e direcionar visitantes para atendimento.'
      type: 'Landing page'
      icon: 'i-lucide-monitor-smartphone'
---

<!-- @layout-full-width -->

<div class="min-h-screen w-full bg-blue-dark text-white font-inter relative pb-10">
  <ProfileHero />
  <div class="max-w-6xl mx-auto w-full pt-10 relative z-0">
    <ProfileOffers />
    <div class="mx-6 border-t border-white/8 mb-10" />
    <ProfileProcess />
    <div class="mx-6 border-t border-white/8 mb-10" />
    <ProfileProjects :projects="frontmatter.projects" />
    <div class="mx-6 border-t border-white/8 mb-10" />
    <ProfileTrust />
    <div class="mx-6 border-t border-white/8 mb-10" />
    <ProfileAbout />
    <ProfileBottomBar />
    <div class="mx-6 border-t border-white/8 mb-10" />
    <ProfileStack />
    <div class="mx-6 border-t border-white/8 mb-10" />
  </div>
  <ProfileFooter />
</div>
