<template>
  <header class="header" :class="{ 'is-scrolled': scrolled }">
    <div class="container header-inner">
      <a class="brand" href="#topo" aria-label="Coutech — início">
        <img class="brand-logo" src="/brand/coutech-logo.png" alt="Coutech" width="148" height="40" />
      </a>

      <nav class="nav" aria-label="Principal">
        <a href="#servicos">Serviços</a>
        <a href="#processo">Como funciona</a>
        <a href="#sobre">Sobre</a>
        <a :href="linkedinUrl" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </nav>

      <a class="btn btn-primary header-cta" :href="whatsappUrl" target="_blank" rel="noopener noreferrer">
        Falar no WhatsApp
      </a>
    </div>
  </header>
</template>

<script>
import { buildWhatsAppUrl, siteConfig } from '../config'

export default {
  name: 'SiteHeader',
  data() {
    return {
      scrolled: false,
      whatsappUrl: buildWhatsAppUrl(),
      linkedinUrl: siteConfig.linkedinUrl,
    }
  },
  mounted() {
    this.onScroll()
    window.addEventListener('scroll', this.onScroll, { passive: true })
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.onScroll)
  },
  methods: {
    onScroll() {
      this.scrolled = window.scrollY > 12
    },
  },
}
</script>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 40;
  height: var(--header-h);
  border-bottom: 1px solid transparent;
  transition:
    background-color 200ms ease,
    border-color 200ms ease,
    box-shadow 200ms ease;
}

.header.is-scrolled {
  background: rgba(247, 251, 253, 0.92);
  border-bottom-color: var(--line);
  backdrop-filter: blur(12px);
  box-shadow: 0 8px 24px rgba(0, 48, 72, 0.06);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  gap: 1rem;
}

.brand {
  display: inline-flex;
  align-items: center;
}

.brand-logo {
  height: 40px;
  width: auto;
}

.nav {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.nav a {
  color: var(--muted);
  font-size: 0.95rem;
  font-weight: 600;
  transition: color 160ms ease;
}

.nav a:hover {
  color: var(--navy);
}

.header-cta {
  min-height: 2.6rem;
  padding-inline: 1.1rem;
  font-size: 0.92rem;
}

@media (max-width: 900px) {
  .nav {
    display: none;
  }
}

@media (max-width: 520px) {
  .brand-logo {
    height: 34px;
  }

  .header-cta {
    padding-inline: 0.85rem;
    font-size: 0.85rem;
  }
}
</style>
