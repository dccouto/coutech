<template>
  <section id="sobre" class="section about">
    <div class="container about-grid">
      <div class="about-copy reveal">
        <p class="section-kicker">Sobre a Coutech</p>
        <h2 class="section-title">Parceira de tecnologia para empresas que precisam executar</h2>
        <p class="section-lead">
          Somos uma empresa de construção de apps sob demanda e outsourcing de
          TI. Atuamos com foco em resultado: produto no ar, time alinhado e
          comunicação direta.
        </p>
        <p class="about-text">
          O nome Coutech une Couto e Tech: a origem familiar com o foco em
          tecnologia. Trabalhamos com o que cada projeto exige — o importante é
          entregar o app certo e o time certo para o seu desafio.
        </p>
        <div class="about-actions">
          <a
            class="linkedin-link"
            :href="linkedinUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver a Coutech no LinkedIn
          </a>
          <a class="brand-kit-link" href="/brand-kit/coutech-brand-kit.zip" download>
            Baixar pacote da identidade visual
          </a>
        </div>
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
import { siteConfig } from '../config'

export default {
  name: 'AboutSection',
  data() {
    return {
      linkedinUrl: siteConfig.linkedinUrl,
      highlights: [
        { value: 'Apps sob demanda', label: 'Do briefing à publicação' },
        { value: 'Outsourcing', label: 'Times e especialistas sob medida' },
        { value: 'Parceria', label: 'Acompanhamento contínuo' },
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

.about-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 1.5rem;
  margin-top: 1.4rem;
}

.linkedin-link,
.brand-kit-link {
  display: inline-flex;
  color: var(--cyan);
  font-weight: 700;
  border-bottom: 1px solid rgba(31, 168, 212, 0.35);
  transition: color 160ms ease, border-color 160ms ease;
}

.linkedin-link:hover,
.brand-kit-link:hover {
  color: var(--navy);
  border-bottom-color: var(--navy);
}

.about-panel {
  display: grid;
  gap: 1rem;
}

.highlight {
  display: grid;
  gap: 0.25rem;
  padding: 1.15rem 1.2rem;
  border-left: 3px solid var(--cyan);
  background: rgba(0, 48, 72, 0.04);
}

.highlight strong {
  color: var(--navy);
  font-family: var(--font-display);
  font-size: 1.35rem;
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
