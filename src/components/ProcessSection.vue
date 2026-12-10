<template>
  <section id="processo" class="section process">
    <div class="container">
      <div class="intro reveal">
        <p class="section-kicker">Como funciona</p>
        <h2 class="section-title">Do briefing ao WhatsApp do cliente</h2>
        <p class="section-lead">
          Um processo curto e transparente, pensado para empresas que precisam
          de resultado sem burocracia.
        </p>
      </div>

      <ol class="steps">
        <li
          v-for="(step, index) in steps"
          :key="step.title"
          class="step reveal"
          :style="{ transitionDelay: `${index * 100}ms` }"
        >
          <span class="step-num">{{ index + 1 }}</span>
          <h3>{{ step.title }}</h3>
          <p>{{ step.description }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ProcessSection',
  data() {
    return {
      steps: [
        {
          title: 'Conversa rápida',
          description:
            'Você conta o objetivo no WhatsApp. Entendemos o negócio, o público e a prioridade.',
        },
        {
          title: 'Proposta objetiva',
          description:
            'Montamos escopo, prazo e investimento com clareza — sem pacotes genéricos.',
        },
        {
          title: 'Construção e revisão',
          description:
            'Entregamos em etapas curtas para você validar texto, visual e fluxo de contato.',
        },
        {
          title: 'Publicação e captação',
          description:
            'O site sobe pronto para receber clientes, com WhatsApp integrado e mensagens certas.',
        },
      ],
    }
  },
}
</script>

<style scoped>
.process {
  background:
    linear-gradient(180deg, rgba(31, 168, 160, 0.06), transparent 40%),
    rgba(255, 255, 255, 0.55);
}

.intro {
  margin-bottom: 2.75rem;
}

.steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
}

.step {
  padding: 1.35rem 1.2rem 1.45rem;
  border-top: 3px solid var(--aqua);
  background: rgba(255, 255, 255, 0.72);
}

.step-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  margin-bottom: 1rem;
  border-radius: 8px;
  background: rgba(31, 168, 160, 0.12);
  color: var(--aqua-deep);
  font-family: var(--font-display);
  font-weight: 800;
}

.step h3 {
  margin: 0;
  color: var(--ink);
  font-family: var(--font-display);
  font-size: 1.2rem;
  letter-spacing: -0.02em;
}

.step p {
  margin: 0.55rem 0 0;
  color: var(--muted);
  font-size: 0.98rem;
  line-height: 1.55;
}

@media (max-width: 960px) {
  .steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .steps {
    grid-template-columns: 1fr;
  }
}
</style>
