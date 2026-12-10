# Coutech

Site institucional da **Coutech** — construção de apps sob demanda e outsourcing de TI. Feito em Vue.js 3 com Options API e contato via WhatsApp.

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

## GitHub Pages

O site publica automaticamente em:

**https://dccouto.github.io/coutech/**

via o workflow `.github/workflows/deploy-pages.yml` a cada push na `main`.

## Configuração

Edite `src/config.js` para ajustar WhatsApp, e-mail e LinkedIn:

- `whatsappNumber` — DDI + DDD + número, só dígitos
- `linkedinUrl` — página da empresa
- `email` — contato comercial
