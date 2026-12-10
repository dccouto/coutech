<template>
  <section id="servicos" class="section services">
    <div class="container">
      <div class="intro reveal">
        <p class="section-kicker">Serviços</p>
        <h2 class="section-title">Apps sob demanda e outsourcing de TI</h2>
        <p class="section-lead">
          Do produto digital ao reforço do seu time: montamos a solução certa
          para o momento do seu negócio.
        </p>
      </div>

      <ul class="service-list">
        <li
          v-for="(service, index) in services"
          :key="service.title"
          class="service-item reveal"
          :style="{ transitionDelay: `${index * 90}ms` }"
        >
          <span class="service-index">0{{ index + 1 }}</span>
          <div>
            <h3>{{ service.title }}</h3>
            <p>{{ service.description }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<script>
export default {
  name: 'ServicesSection',
  data() {
    return {
      services: [
        {
          title: 'Construção de apps sob demanda',
          description:
            'Criamos aplicativos e sistemas sob medida, do briefing à publicação, alinhados ao objetivo do seu negócio.',
        },
        {
          title: 'Outsourcing de TI',
          description:
            'Disponibilizamos profissionais e squads para acelerar projetos, reduzir gargalos e manter a operação em dia.',
        },
        {
          title: 'Evolução de produtos digitais',
          description:
            'Melhoramos o que você já tem: novas funcionalidades, performance, experiência e estabilidade contínua.',
        },
        {
          title: 'Parceria e suporte contínuo',
          description:
            'Acompanhamos o produto depois da entrega, com manutenção, ajustes e roadmap de crescimento.',
        },
      ],
    }
  },
}
</script>

<style scoped>
.intro {
  margin-bottom: 2.75rem;
}

.service-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0;
  border-top: 1px solid var(--line);
}

.service-item {
  display: grid;
  grid-template-columns: 4.5rem 1fr;
  gap: 1.25rem;
  padding: 1.6rem 0;
  border-bottom: 1px solid var(--line);
}

.service-index {
  color: var(--cyan);
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.service-item h3 {
  margin: 0;
  color: var(--navy);
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.service-item p {
  margin: 0.45rem 0 0;
  max-width: 56ch;
  color: var(--muted);
  line-height: 1.6;
}

@media (max-width: 640px) {
  .service-item {
    grid-template-columns: 3rem 1fr;
    gap: 0.85rem;
  }
}
</style>
