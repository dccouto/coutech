<template>
  <section id="processo" class="section process">
    <div class="container">
      <div class="intro reveal">
        <p class="section-kicker">Como funciona</p>
        <h2 class="section-title">Do diagnóstico à entrega em produção</h2>
        <p class="section-lead">
          Um fluxo direto para você entender prazo, escopo e valor — sem
          surpresas no meio do caminho.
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
          title: 'Entendimento',
          description:
            'Você conta a necessidade no WhatsApp. Mapeamos objetivo, prazo e o modelo ideal: app sob demanda ou outsourcing.',
        },
        {
          title: 'Proposta clara',
          description:
            'Apresentamos escopo, investimento e forma de trabalho com transparência — alinhada ao resultado esperado.',
        },
        {
          title: 'Construção conjunta',
          description:
            'Entregamos em ciclos curtos, com validação contínua, para o produto evoluir no ritmo do negócio.',
        },
        {
          title: 'Operação e escala',
          description:
            'Publicamos, acompanhamos e seguimos próximos para manutenção, melhorias e crescimento.',
        },
      ],
    }
  },
}
</script>

<style scoped>
.process {
  background:
    linear-gradient(180deg, rgba(24, 156, 192, 0.07), transparent 42%),
    rgba(255, 255, 255, 0.58);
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
  border-top: 3px solid var(--cyan);
  background: rgba(255, 255, 255, 0.78);
}

.step-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  margin-bottom: 1rem;
  border-radius: 8px;
  background: rgba(24, 156, 192, 0.12);
  color: var(--cyan);
  font-family: var(--font-display);
  font-weight: 800;
}

.step h3 {
  margin: 0;
  color: var(--navy);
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
