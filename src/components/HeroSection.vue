<template>
  <section id="topo" class="hero">
    <div class="hero-media" aria-hidden="true">
      <img
        class="hero-photo"
        src="/brand/coutech-cover.jpg"
        alt=""
        width="1128"
        height="191"
      />
      <div class="hero-shade"></div>
      <div class="circuit-line line-a"></div>
      <div class="circuit-line line-b"></div>
      <div class="float-orb orb-a"></div>
      <div class="float-orb orb-b"></div>
    </div>

    <div class="container hero-content">
      <img class="brand-hero-logo" src="/brand/coutech-logo-on-dark.png" alt="Coutech" width="320" height="94" />
      <p class="name-origin">Couto + Tech</p>
      <h1 class="headline">Construção de apps sob demanda e outsourcing de TI.</h1>
      <p class="support">
        A Coutech entrega produtos digitais e times especializados para empresas
        que precisam evoluir com velocidade, qualidade e parceria de longo prazo.
      </p>
      <div class="cta-row">
        <a class="btn btn-primary" :href="whatsappUrl" target="_blank" rel="noopener noreferrer">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.9.5 3.67 1.38 5.22L2 22l5.12-1.48a10 10 0 0 0 4.92 1.3h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.75 13.95c-.24.68-1.4 1.25-1.95 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.79-4.2-4.93-4.4-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.09 1-2.37.24-.26.54-.33.72-.33h.52c.17 0 .4-.06.62.47.24.58.8 2 .87 2.15.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.3.38-.42.51-.14.14-.29.29-.12.56.17.28.74 1.22 1.59 1.98 1.1.97 2.02 1.28 2.3 1.42.29.14.45.12.62-.07.17-.19.72-.84.91-1.13.19-.28.38-.24.64-.14.26.1 1.65.78 1.93.92.28.14.47.21.54.33.07.12.07.68-.17 1.36z"
            />
          </svg>
          Quero um orçamento
        </a>
        <a class="btn btn-ghost" href="#servicos">Ver serviços</a>
      </div>
    </div>
  </section>
</template>

<script>
import { buildWhatsAppUrl } from '../config'

export default {
  name: 'HeroSection',
  data() {
    return {
      whatsappUrl: buildWhatsAppUrl(
        'Olá, Coutech! Quero um orçamento de app sob demanda ou outsourcing de TI.',
      ),
    }
  },
}
</script>

<style scoped>
.hero {
  position: relative;
  min-height: calc(100vh - var(--header-h));
  display: grid;
  align-items: end;
  overflow: hidden;
  color: var(--white);
  background: var(--navy-deep);
}

.hero-media {
  position: absolute;
  inset: 0;
}

.hero-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transform: scale(1.08);
  filter: saturate(1.15) contrast(1.05);
  animation: hero-zoom 14s ease-out forwards;
}

.hero-shade {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(105deg, rgba(0, 24, 36, 0.92) 0%, rgba(0, 48, 72, 0.78) 46%, rgba(0, 24, 36, 0.55) 100%),
    linear-gradient(180deg, rgba(0, 24, 36, 0.2) 0%, rgba(0, 24, 36, 0.82) 100%);
}

.circuit-line {
  position: absolute;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--cyan-soft), transparent);
  opacity: 0.45;
  animation: circuit-flow 4.5s ease-in-out infinite;
}

.line-a {
  width: 42%;
  top: 28%;
  right: 8%;
}

.line-b {
  width: 28%;
  top: 58%;
  right: 18%;
  animation-delay: -1.6s;
}

.float-orb {
  position: absolute;
  border-radius: 999px;
  filter: blur(2px);
  opacity: 0.45;
  animation: drift 9s ease-in-out infinite alternate;
}

.orb-a {
  width: 180px;
  height: 180px;
  right: 10%;
  top: 16%;
  background: rgba(24, 156, 192, 0.28);
}

.orb-b {
  width: 110px;
  height: 110px;
  right: 26%;
  bottom: 20%;
  background: rgba(111, 197, 219, 0.18);
  animation-duration: 11s;
  animation-delay: -2s;
}

.hero-content {
  position: relative;
  z-index: 1;
  padding: 5.5rem 0 4.5rem;
  max-width: 760px;
  animation: rise-in 900ms ease both;
}

.brand-hero-logo {
  width: min(320px, 78vw);
  height: auto;
  margin-bottom: 0.85rem;
  filter: drop-shadow(0 8px 24px rgba(0, 0, 0, 0.35));
}

.name-origin {
  margin: 0 0 1rem;
  color: var(--cyan-soft);
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.headline {
  margin: 0;
  max-width: 16ch;
  font-family: var(--font-display);
  font-size: clamp(1.7rem, 3.8vw, 2.55rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.03em;
}

.support {
  margin: 1.15rem 0 0;
  max-width: 40ch;
  color: rgba(232, 246, 250, 0.86);
  font-size: 1.05rem;
  line-height: 1.65;
}

.cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
  margin-top: 1.85rem;
}

@keyframes hero-zoom {
  from {
    transform: scale(1.14);
  }
  to {
    transform: scale(1.02);
  }
}

@keyframes drift {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(18px);
  }
}

@keyframes circuit-flow {
  0%,
  100% {
    opacity: 0.2;
    transform: translateX(0);
  }
  50% {
    opacity: 0.7;
    transform: translateX(12px);
  }
}

@keyframes rise-in {
  from {
    opacity: 0;
    transform: translateY(24px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 720px) {
  .hero {
    min-height: calc(100svh - var(--header-h));
  }

  .hero-content {
    padding: 4rem 0 3.25rem;
  }

  .cta-row .btn {
    width: 100%;
  }
}
</style>
