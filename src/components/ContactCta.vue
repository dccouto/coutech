<template>
  <section id="contato" class="section cta">
    <div class="container">
      <div class="cta-panel reveal">
        <div>
          <p class="section-kicker light">Próximo passo</p>
          <h2>Vamos construir seu app ou reforçar seu time de TI?</h2>
          <p>
            Fale com a Coutech no WhatsApp. Em poucos minutos alinhamos o
            melhor caminho: projeto sob demanda ou outsourcing.
          </p>
        </div>
        <a class="btn btn-primary" :href="whatsappUrl" target="_blank" rel="noopener noreferrer">
          Chamar no WhatsApp
        </a>
      </div>
    </div>
  </section>
</template>

<script>
import { buildWhatsAppUrl } from '../config'

export default {
  name: 'ContactCta',
  data() {
    return {
      whatsappUrl: buildWhatsAppUrl(
        'Olá, Coutech! Quero falar sobre apps sob demanda ou outsourcing de TI.',
      ),
    }
  },
}
</script>

<style scoped>
.cta-panel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  padding: 2.5rem;
  border-radius: var(--radius);
  color: var(--white);
  background:
    radial-gradient(600px 220px at 90% 10%, rgba(24, 156, 192, 0.35), transparent 55%),
    linear-gradient(135deg, #001824 0%, #003048 55%, #0a4a5c 100%);
}

.section-kicker.light {
  color: var(--cyan-soft);
}

.cta-panel h2 {
  margin: 0;
  max-width: 18ch;
  font-family: var(--font-display);
  font-size: clamp(1.7rem, 3.5vw, 2.4rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.cta-panel p {
  margin: 0.9rem 0 0;
  max-width: 42ch;
  color: rgba(232, 246, 250, 0.78);
  line-height: 1.6;
}

.cta-panel .btn-primary {
  flex-shrink: 0;
}

@media (max-width: 800px) {
  .cta-panel {
    flex-direction: column;
    align-items: flex-start;
    padding: 1.75rem;
  }

  .cta-panel .btn {
    width: 100%;
  }
}
</style>
