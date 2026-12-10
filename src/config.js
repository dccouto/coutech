/**
 * Altere o número abaixo para o WhatsApp comercial da Coutech.
 * Formato internacional, só dígitos. Ex.: 5511999887766
 */
export const siteConfig = {
  brand: 'Coutech',
  tagline: 'Couto + Tech · Apps sob demanda e outsourcing de TI',
  whatsappNumber: '5524992590286',
  whatsappMessage:
    'Olá, Coutech! Quero conversar sobre apps sob demanda ou outsourcing de TI.',
  email: 'contato@coutech.com.br',
  linkedinUrl: 'https://www.linkedin.com/company/coutech',
  brandKitUrl: '/brand-kit/coutech-brand-kit.zip',
  city: 'Petrópolis, RJ',
}

export function buildWhatsAppUrl(customMessage) {
  const message = encodeURIComponent(customMessage || siteConfig.whatsappMessage)
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`
}
