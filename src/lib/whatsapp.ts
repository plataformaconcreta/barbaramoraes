import type { LeadInput } from "./lead-schema";
import { leadToText } from "./format-lead";

/**
 * Notificação por WhatsApp via API própria.
 *
 * A integração final depende da API da Bárbara. Por agora, fazemos um POST
 * genérico para WHATSAPP_API_URL com { to, message }. Ajustar o payload
 * quando a API estiver definida.
 *
 * Se WHATSAPP_API_URL não estiver definido, apenas faz log (não falha).
 */
export async function enviarWhatsAppLead(lead: LeadInput): Promise<void> {
  const url = process.env.WHATSAPP_API_URL;
  const to = process.env.WHATSAPP_TO;

  const message = leadToText(lead);

  if (!url || !to) {
    console.info("[whatsapp] API não configurada — notificação ignorada.\n", message);
    return;
  }

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.WHATSAPP_API_TOKEN
        ? { Authorization: `Bearer ${process.env.WHATSAPP_API_TOKEN}` }
        : {}),
    },
    body: JSON.stringify({ to, message }),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`WhatsApp API respondeu ${res.status}: ${body}`);
  }
}
