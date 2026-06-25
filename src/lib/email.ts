import nodemailer from "nodemailer";
import { OBJETIVO_LABEL, type LeadInput } from "./lead-schema";
import { leadToHtml, leadToText } from "./format-lead";

/**
 * Envio de email via SMTP interno (Nodemailer).
 * Configurado por variáveis de ambiente — ver .env.example.
 */

function getTransport() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;

  if (!host || !user || !pass) {
    throw new Error(
      "SMTP não configurado. Definir SMTP_HOST, SMTP_USER e SMTP_PASSWORD.",
    );
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    auth: { user, pass },
  });
}

export async function enviarEmailLead(lead: LeadInput): Promise<void> {
  const transport = getTransport();
  const to = process.env.LEADS_TO_EMAIL;

  if (!to) throw new Error("LEADS_TO_EMAIL não está definido.");

  await transport.sendMail({
    from: process.env.SMTP_FROM ?? process.env.SMTP_USER,
    to: to.split(",").map((e) => e.trim()),
    replyTo: `${lead.nome} <${lead.email}>`,
    subject: `Nova inscrição: ${lead.nome} — ${OBJETIVO_LABEL[lead.objetivo]} ${lead.tipoImovel}`,
    text: leadToText(lead),
    html: leadToHtml(lead),
  });
}
