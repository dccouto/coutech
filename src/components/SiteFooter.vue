<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div>
        <p class="footer-brand">Coutech</p>
        <p class="footer-copy">{{ tagline }}</p>
      </div>
      <div class="footer-links">
        <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a :href="`mailto:${email}`">{{ email }}</a>
      </div>
      <p class="footer-meta">© {{ year }} Coutech. Todos os direitos reservados.</p>
    </div>
  </footer>
</template>

<script>
import { buildWhatsAppUrl, siteConfig } from '../config'

export default {
  name: 'SiteFooter',
  data() {
    return {
      year: new Date().getFullYear(),
      tagline: siteConfig.tagline,
      email: siteConfig.email,
      whatsappUrl: buildWhatsAppUrl(),
    }
  },
}
</script>

<style scoped>
.footer {
  padding: 2.5rem 0 2rem;
  border-top: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.45);
}

.footer-inner {
  display: grid;
  gap: 1.25rem;
}

.footer-brand {
  margin: 0;
  color: var(--ink);
  font-family: var(--font-display);
  font-size: 1.35rem;
  font-weight: 800;
  letter-spacing: -0.04em;
}

.footer-copy {
  margin: 0.35rem 0 0;
  color: var(--muted);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 1.5rem;
}

.footer-links a {
  color: var(--ink-soft);
  font-weight: 600;
}

.footer-links a:hover {
  color: var(--aqua-deep);
}

.footer-meta {
  margin: 0.5rem 0 0;
  color: var(--muted);
  font-size: 0.9rem;
}
</style>
