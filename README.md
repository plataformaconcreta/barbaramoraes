# Bárbara Moraes · Century 21 — Landing Page

Landing page de captação de leads para a consultora imobiliária **Bárbara Moraes** (Century 21).
As pessoas inscrevem-se, indicam que tipo de casa querem comprar/arrendar e o que valorizam.
Cada inscrição é enviada por **email (SMTP)** e **WhatsApp (API própria)**.

> Um **CRM interno** será desenvolvido numa fase seguinte sobre esta mesma base.

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (paleta Century 21)
- **Nodemailer** (envio SMTP)
- **Zod** (validação partilhada cliente/servidor)

## Arranque

```bash
npm install
cp .env.example .env.local   # preencher as credenciais
npm run dev                  # http://localhost:3000
```

## Configuração (.env.local)

Ver [`.env.example`](.env.example). Resumo:

| Variável | Para quê |
| --- | --- |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM` | Servidor SMTP de envio |
| `LEADS_TO_EMAIL` | Email(s) que recebem as inscrições (separar por vírgula) |
| `WHATSAPP_API_URL`, `WHATSAPP_API_TOKEN`, `WHATSAPP_TO` | API de WhatsApp própria (ligar depois) |

Sem SMTP configurado, a submissão devolve erro 502. Sem WhatsApp configurado, a notificação
é apenas registada no log (não bloqueia a inscrição).

## Estrutura

```
src/
  app/
    layout.tsx            # fontes + metadata
    page.tsx              # composição da landing page
    globals.css           # estilos base + componentes Tailwind
    api/leads/route.ts    # recebe inscrição → valida → email + whatsapp
  components/
    Navbar, Hero, HowItWorks, About, Footer
    LeadForm.tsx          # formulário multi-secção (cliente)
  lib/
    lead-schema.ts        # schema Zod + listas (tipos, características…)
    format-lead.ts        # formatação do lead em HTML/texto
    email.ts              # envio via Nodemailer/SMTP
    whatsapp.ts           # envio via API própria (configurável)
```

## Integração WhatsApp

Em [`src/lib/whatsapp.ts`](src/lib/whatsapp.ts) é feito um `POST` genérico para
`WHATSAPP_API_URL` com `{ to, message }` e header `Authorization: Bearer <token>`.
Ajustar o payload quando a API da Bárbara estiver definida.

## Próximos passos

- [ ] Configurar credenciais SMTP reais
- [ ] Ligar a API de WhatsApp própria
- [ ] Substituir imagens de placeholder (Unsplash) por fotos reais da Bárbara/imóveis
- [ ] Persistir leads em base de dados (base do CRM)
- [ ] Desenvolver o CRM interno

## Nota de segurança

O Next está fixado em `14.2.33` (corrige o aviso crítico de Dez/2025). Restam avisos
DoS-class do Next que só são totalmente resolvidos no Next 16 (requer React 19) — migração
a planear no futuro.
