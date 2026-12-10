<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div class="footer-brand-block">
        <img class="footer-logo" src="/brand/coutech-logo.png" alt="Coutech" width="156" height="46" />
        <p class="footer-copy">{{ tagline }}</p>
      </div>
      <div class="footer-links">
        <a :href="whatsappUrl" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a :href="linkedinUrl" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="/brand-kit/coutech-brand-kit.zip" download>Baixar identidade visual</a>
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
      linkedinUrl: siteConfig.linkedinUrl,
      whatsappUrl: buildWhatsAppUrl(),
    }
  },
}
</script>

<style scoped>
.footer {
  padding: 2.5rem 0 2rem;
  border-top: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.5);
}

.footer-inner {
  display: grid;
  gap: 1.25rem;
}

.footer-brand-block {
  display: grid;
  gap: 0.55rem;
}

.footer-logo {
  height: 38px;
  width: auto;
}

.footer-copy {
  margin: 0;
  color: var(--muted);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 1.5rem;
}

.footer-links a {
  color: var(--navy-mid);
  font-weight: 600;
}

.footer-links a:hover {
  color: var(--cyan);
}

.footer-meta {
  margin: 0.5rem 0 0;
  color: var(--muted);
  font-size: 0.9rem;
}
</style>
