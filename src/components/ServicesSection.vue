<template>
  <section id="servicos" class="section services">
    <div class="container">
      <div class="intro reveal">
        <p class="section-kicker">Serviços</p>
        <h2 class="section-title">O que a Coutech entrega para o seu negócio</h2>
        <p class="section-lead">
          Do primeiro contato ao fechamento: páginas e sistemas pensados para
          gerar confiança e conversão.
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
          title: 'Sites institucionais',
          description:
            'Presença digital limpa e profissional para apresentar sua empresa e captar leads com clareza.',
        },
        {
          title: 'Landing pages de conversão',
          description:
            'Páginas focadas em uma oferta, com mensagem direta e chamada para ação via WhatsApp.',
        },
        {
          title: 'Sistemas sob medida',
          description:
            'Fluxos internos, painéis e automações que organizam operação e reduzem trabalho manual.',
        },
        {
          title: 'Manutenção e evolução',
          description:
            'Ajustes, melhorias e suporte contínuo para o site acompanhar o crescimento do negócio.',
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
  color: var(--aqua-deep);
  font-family: var(--font-display);
  font-size: 1.1rem;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.service-item h3 {
  margin: 0;
  color: var(--ink);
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
