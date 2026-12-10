<template>
  <section id="sobre" class="section about">
    <div class="container about-grid">
      <div class="about-copy reveal">
        <p class="section-kicker">Sobre a Coutech</p>
        <h2 class="section-title">Tecnologia com foco em negócio, não em jargão</h2>
        <p class="section-lead">
          A Coutech nasceu para ajudar empresas a terem uma presença digital que
          trabalha de verdade: atrai, explica e conduz o cliente até o contato.
        </p>
        <p class="about-text">
          Trabalhamos com Vue.js, design limpo e mensagens claras. Cada projeto
          é feito sob medida — do site institucional à landing que vende.
        </p>
      </div>

      <aside class="about-panel reveal" aria-label="Diferenciais">
        <div v-for="item in highlights" :key="item.label" class="highlight">
          <strong>{{ item.value }}</strong>
          <span>{{ item.label }}</span>
        </div>
      </aside>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutSection',
  data() {
    return {
      highlights: [
        { value: 'Vue 3', label: 'Stack moderna e estável' },
        { value: 'WhatsApp', label: 'Contato direto com o cliente' },
        { value: 'Sob medida', label: 'Sem template genérico' },
      ],
    }
  },
}
</script>

<style scoped>
.about-grid {
  display: grid;
  grid-template-columns: 1.3fr 0.9fr;
  gap: 2.5rem;
  align-items: end;
}

.about-text {
  margin: 1.1rem 0 0;
  max-width: 48ch;
  color: var(--text);
  line-height: 1.7;
}

.about-panel {
  display: grid;
  gap: 1rem;
}

.highlight {
  display: grid;
  gap: 0.25rem;
  padding: 1.15rem 1.2rem;
  border-left: 3px solid var(--aqua);
  background: rgba(10, 37, 64, 0.04);
}

.highlight strong {
  color: var(--ink);
  font-family: var(--font-display);
  font-size: 1.45rem;
  letter-spacing: -0.03em;
}

.highlight span {
  color: var(--muted);
  font-size: 0.95rem;
}

@media (max-width: 860px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>
