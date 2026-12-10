/**
 * Altere o número abaixo para o WhatsApp comercial da Coutech.
 * Formato internacional, só dígitos. Ex.: 5511999887766
 */
export const siteConfig = {
  brand: 'Coutech',
  tagline: 'Tecnologia que aproxima clientes',
  whatsappNumber: '5511999999999',
  whatsappMessage:
    'Olá, Coutech! Quero conversar sobre um projeto para o meu negócio.',
  email: 'contato@coutech.com.br',
  city: 'Brasil',
}

export function buildWhatsAppUrl(customMessage) {
  const message = encodeURIComponent(customMessage || siteConfig.whatsappMessage)
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${message}`
}
