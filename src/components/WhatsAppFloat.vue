<template>
  <a
    class="wa-float"
    :href="whatsappUrl"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Abrir conversa no WhatsApp"
  >
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path
        d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.9.5 3.67 1.38 5.22L2 22l5.12-1.48a10 10 0 0 0 4.92 1.3h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.75 13.95c-.24.68-1.4 1.25-1.95 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.26-4.79-4.2-4.93-4.4-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.09 1-2.37.24-.26.54-.33.72-.33h.52c.17 0 .4-.06.62.47.24.58.8 2 .87 2.15.07.14.12.31.02.5-.1.19-.14.31-.28.48-.14.17-.3.38-.42.51-.14.14-.29.29-.12.56.17.28.74 1.22 1.59 1.98 1.1.97 2.02 1.28 2.3 1.42.29.14.45.12.62-.07.17-.19.72-.84.91-1.13.19-.28.38-.24.64-.14.26.1 1.65.78 1.93.92.28.14.47.21.54.33.07.12.07.68-.17 1.36z"
      />
    </svg>
  </a>
</template>

<script>
import { buildWhatsAppUrl } from '../config'

export default {
  name: 'WhatsAppFloat',
  data() {
    return {
      whatsappUrl: buildWhatsAppUrl(),
    }
  },
}
</script>

<style scoped>
.wa-float {
  position: fixed;
  right: 1.25rem;
  bottom: 1.25rem;
  z-index: 50;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 3.4rem;
  height: 3.4rem;
  border-radius: 14px;
  color: #fff;
  background: #25d366;
  box-shadow: 0 12px 28px rgba(18, 140, 70, 0.35);
  transition: transform 180ms ease, box-shadow 180ms ease;
  animation: pulse-in 700ms ease both 1.1s;
}

.wa-float:hover {
  transform: translateY(-3px) scale(1.03);
  box-shadow: 0 16px 32px rgba(18, 140, 70, 0.42);
}

@keyframes pulse-in {
  from {
    opacity: 0;
    transform: translateY(12px) scale(0.92);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@media (max-width: 520px) {
  .wa-float {
    right: 1rem;
    bottom: 1rem;
  }
}
</style>
