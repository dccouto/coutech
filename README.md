# Coutech

Site institucional da **Coutech** para captar clientes — feito em **Vue.js 3** com **Options API** (padrão Vue 2) e contato direto via **WhatsApp**.

## O que tem no site

- Hero com marca em destaque e CTA de orçamento
- Serviços, processo e diferenciais
- Botões e botão flutuante que abrem o WhatsApp com mensagem pronta

## Como rodar

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
npm run preview
```

## Configurar o WhatsApp

Edite `src/config.js`:

```js
whatsappNumber: '5511999999999', // DDI + DDD + número, só dígitos
whatsappMessage: 'Olá, Coutech! Quero conversar sobre um projeto.',
```

Troque também o e-mail em `siteConfig.email` se quiser.
