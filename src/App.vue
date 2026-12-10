<template>
  <div class="app-shell">
    <SiteHeader />
    <main>
      <HeroSection />
      <ServicesSection />
      <ProcessSection />
      <AboutSection />
      <ContactCta />
    </main>
    <SiteFooter />
    <WhatsAppFloat />
  </div>
</template>

<script>
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import ProcessSection from './components/ProcessSection.vue'
import AboutSection from './components/AboutSection.vue'
import ContactCta from './components/ContactCta.vue'
import SiteFooter from './components/SiteFooter.vue'
import WhatsAppFloat from './components/WhatsAppFloat.vue'

export default {
  name: 'App',
  components: {
    SiteHeader,
    HeroSection,
    ServicesSection,
    ProcessSection,
    AboutSection,
    ContactCta,
    SiteFooter,
    WhatsAppFloat,
  },
  mounted() {
    this.setupRevealObserver()
  },
  beforeUnmount() {
    if (this._revealObserver) {
      this._revealObserver.disconnect()
    }
  },
  methods: {
    setupRevealObserver() {
      const nodes = this.$el.querySelectorAll('.reveal')
      if (!('IntersectionObserver' in window)) {
        nodes.forEach((node) => node.classList.add('is-visible'))
        return
      }

      this._revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible')
              this._revealObserver.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.16, rootMargin: '0px 0px -40px 0px' },
      )

      nodes.forEach((node) => this._revealObserver.observe(node))
    },
  },
}
</script>

<style scoped>
.app-shell {
  overflow-x: hidden;
}
</style>
