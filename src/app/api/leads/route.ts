import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/lead-schema";
import { enviarEmailLead } from "@/lib/email";
import { enviarWhatsAppLead } from "@/lib/whatsapp";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "JSON inválido." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Dados inválidos.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 422 },
    );
  }

  const lead = parsed.data;

  // Honeypot — se preenchido, é bot. Fingir sucesso.
  if (lead.website) {
    return NextResponse.json({ ok: true });
  }

  // Email é crítico; WhatsApp é best-effort (não bloqueia a inscrição).
  try {
    await enviarEmailLead(lead);
  } catch (err) {
    console.error("[leads] falha no envio de email:", err);
    return NextResponse.json(
      { ok: false, error: "Não foi possível registar a inscrição. Tente novamente." },
      { status: 502 },
    );
  }

  try {
    await enviarWhatsAppLead(lead);
  } catch (err) {
    console.error("[leads] falha no envio de WhatsApp (ignorado):", err);
  }

  // TODO(CRM): persistir o lead em base de dados quando o CRM for desenvolvido.

  return NextResponse.json({ ok: true });
}
