import { OBJETIVO_LABEL, type LeadInput } from "./lead-schema";

const fmtMoeda = (v?: number) =>
  typeof v === "number" ? `${v.toLocaleString("pt-PT")} €` : "—";

function orcamento(lead: LeadInput): string {
  const { orcamentoMin, orcamentoMax } = lead;
  if (orcamentoMin && orcamentoMax) return `${fmtMoeda(orcamentoMin)} a ${fmtMoeda(orcamentoMax)}`;
  if (orcamentoMax) return `até ${fmtMoeda(orcamentoMax)}`;
  if (orcamentoMin) return `a partir de ${fmtMoeda(orcamentoMin)}`;
  return "—";
}

/** Versão em texto simples — usada no WhatsApp e como fallback do email. */
export function leadToText(lead: LeadInput): string {
  const linhas = [
    "🏠 NOVA INSCRIÇÃO — Site Bárbara Moraes",
    "",
    `👤 Nome: ${lead.nome}`,
    `📧 Email: ${lead.email}`,
    `📱 Telefone: ${lead.telefone}`,
    "",
    `🎯 Objetivo: ${OBJETIVO_LABEL[lead.objetivo]}`,
    `🏢 Tipo de imóvel: ${lead.tipoImovel}`,
    lead.tipologia ? `🛏️ Tipologia: ${lead.tipologia}` : null,
    `📍 Localização: ${lead.localizacao}`,
    `💰 Orçamento: ${orcamento(lead)}`,
    lead.prazo ? `⏱️ Prazo: ${lead.prazo}` : null,
    "",
    lead.caracteristicas.length
      ? `⭐ Valoriza: ${lead.caracteristicas.join(", ")}`
      : null,
    lead.mensagem ? `\n💬 Mensagem:\n${lead.mensagem}` : null,
  ].filter(Boolean);

  return linhas.join("\n");
}

/** Versão HTML — usada no corpo do email. */
export function leadToHtml(lead: LeadInput): string {
  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:8px 16px;background:#F4EFE6;font-weight:600;color:#2C2C2C;width:180px;border-bottom:1px solid #fff;">${label}</td>
      <td style="padding:8px 16px;color:#1A1A1A;border-bottom:1px solid #E8DFCE;">${value || "—"}</td>
    </tr>`;

  const chips = lead.caracteristicas.length
    ? lead.caracteristicas
        .map(
          (c) =>
            `<span style="display:inline-block;background:#BEAF87;color:#1A1A1A;border-radius:999px;padding:4px 12px;margin:2px;font-size:13px;">${c}</span>`,
        )
        .join(" ")
    : "—";

  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;border:1px solid #E8DFCE;border-radius:12px;overflow:hidden;">
    <div style="background:#1A1A1A;padding:24px 32px;">
      <div style="color:#BEAF87;font-size:13px;letter-spacing:2px;text-transform:uppercase;">Bárbara Moraes · Century 21</div>
      <h1 style="color:#fff;font-size:22px;margin:6px 0 0;">Nova inscrição recebida</h1>
    </div>
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      ${row("Nome", lead.nome)}
      ${row("Email", `<a href="mailto:${lead.email}" style="color:#A38E5D;">${lead.email}</a>`)}
      ${row("Telefone", `<a href="tel:${lead.telefone}" style="color:#A38E5D;">${lead.telefone}</a>`)}
      ${row("Objetivo", OBJETIVO_LABEL[lead.objetivo])}
      ${row("Tipo de imóvel", lead.tipoImovel)}
      ${row("Tipologia", lead.tipologia ?? "—")}
      ${row("Localização", lead.localizacao)}
      ${row("Orçamento", orcamento(lead))}
      ${row("Prazo", lead.prazo ?? "—")}
      ${row("Valoriza", chips)}
      ${row("Mensagem", lead.mensagem ? lead.mensagem.replace(/\n/g, "<br>") : "—")}
    </table>
    <div style="background:#F4EFE6;padding:16px 32px;color:#3D3D3D;font-size:12px;">
      Enviado automaticamente pelo site de captação de leads.
    </div>
  </div>`;
}
