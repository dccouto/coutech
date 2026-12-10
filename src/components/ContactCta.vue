<template>
  <section id="contato" class="section cta">
    <div class="container">
      <div class="cta-panel reveal">
        <div>
          <p class="section-kicker light">Próximo passo</p>
          <h2>Pronto para captar mais clientes com a Coutech?</h2>
          <p>
            Fale agora no WhatsApp. Em poucos minutos alinhamos objetivo,
            prazo e a melhor abordagem para o seu negócio.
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
        'Olá, Coutech! Quero começar um projeto para captar mais clientes.',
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
    radial-gradient(600px 220px at 90% 10%, rgba(31, 168, 160, 0.35), transparent 55%),
    linear-gradient(135deg, #0a2540 0%, #123550 55%, #0f3d45 100%);
}

.section-kicker.light {
  color: #8fdad4;
}

.cta-panel h2 {
  margin: 0;
  max-width: 16ch;
  font-family: var(--font-display);
  font-size: clamp(1.7rem, 3.5vw, 2.4rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.cta-panel p {
  margin: 0.9rem 0 0;
  max-width: 42ch;
  color: rgba(255, 255, 255, 0.78);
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
