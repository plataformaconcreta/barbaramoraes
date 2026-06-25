"use client";

import { useState } from "react";
import {
  CARACTERISTICAS,
  OBJETIVOS,
  OBJETIVO_LABEL,
  PRAZOS,
  TIPOLOGIAS,
  TIPOS_IMOVEL,
  leadSchema,
  type LeadInput,
} from "@/lib/lead-schema";
import { CheckIcon } from "./Icons";

type Status = "idle" | "sending" | "success" | "error";
type Objetivo = (typeof OBJETIVOS)[number];

const initialState = {
  nome: "",
  email: "",
  telefone: "",
  objetivo: "comprar" as Objetivo,
  tipoImovel: TIPOS_IMOVEL[0] as (typeof TIPOS_IMOVEL)[number],
  tipologia: "" as "" | (typeof TIPOLOGIAS)[number],
  localizacao: "",
  orcamentoMin: "",
  orcamentoMax: "",
  prazo: "" as "" | (typeof PRAZOS)[number],
  caracteristicas: [] as string[],
  mensagem: "",
  consentimento: false,
  website: "", // honeypot
};

export default function LeadForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);

  const aVender = form.objetivo === "vender";

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function toggleCaracteristica(c: string) {
    setForm((f) => ({
      ...f,
      caracteristicas: f.caracteristicas.includes(c)
        ? f.caracteristicas.filter((x) => x !== c)
        : [...f.caracteristicas, c],
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);

    const payload: Record<string, unknown> = {
      nome: form.nome,
      email: form.email,
      telefone: form.telefone,
      objetivo: form.objetivo,
      tipoImovel: form.tipoImovel,
      localizacao: form.localizacao,
      caracteristicas: aVender ? [] : form.caracteristicas,
      consentimento: form.consentimento,
      website: form.website,
    };
    if (form.tipologia) payload.tipologia = form.tipologia;
    if (form.prazo) payload.prazo = form.prazo;
    if (form.orcamentoMin) payload.orcamentoMin = form.orcamentoMin;
    if (form.orcamentoMax) payload.orcamentoMax = form.orcamentoMax;
    if (form.mensagem) payload.mensagem = form.mensagem;

    const parsed = leadSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      const flat: Record<string, string> = {};
      for (const [k, v] of Object.entries(fieldErrors)) {
        if (v && v[0]) flat[k] = v[0];
      }
      setErrors(flat);
      const first = document.querySelector(`[data-field="${Object.keys(flat)[0]}"]`);
      first?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setErrors({});
    setStatus("sending");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data satisfies LeadInput),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setServerError(data?.error ?? "Ocorreu um erro. Tente novamente.");
        return;
      }
      setStatus("success");
      setForm(initialState);
    } catch {
      setStatus("error");
      setServerError("Sem ligação ao servidor. Verifique a internet e tente novamente.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-sm border border-c21-gold/50 bg-c21-ink-card p-12 text-center shadow-2xl">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gold-sheen">
          <CheckIcon className="h-8 w-8 text-c21-ink" />
        </div>
        <h3 className="font-display text-3xl font-bold text-c21-cream">Inscrição recebida</h3>
        <p className="mx-auto mt-3 max-w-md text-c21-cream-dim">
          Obrigada pela sua confiança. Vou analisar o seu pedido com toda a discrição e
          entrar em contacto consigo o mais breve possível.
        </p>
        <button onClick={() => setStatus("idle")} className="btn-ghost mt-8">
          Fazer nova inscrição
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-sm border border-c21-line bg-c21-ink-card p-6 shadow-2xl sm:p-10"
    >
      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={form.website}
        onChange={(e) => update("website", e.target.value)}
        className="hidden"
        aria-hidden
      />

      {/* Objetivo */}
      <fieldset className="border-b border-c21-line pb-8">
        <legend className="field-label !mb-3">Como o posso ajudar?</legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {OBJETIVOS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => update("objetivo", opt)}
              className={`rounded-sm border px-5 py-4 text-sm font-semibold uppercase tracking-wide transition-all ${
                form.objetivo === opt
                  ? "border-c21-gold bg-c21-gold/10 text-c21-gold"
                  : "border-c21-line text-c21-cream-dim hover:border-c21-gold/50"
              }`}
            >
              {OBJETIVO_LABEL[opt]}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Dados pessoais */}
      <fieldset className="border-b border-c21-line py-8">
        <legend className="mb-5 font-display text-xl font-bold text-c21-cream">Os seus dados</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Nome *" error={errors.nome} field="nome">
            <input
              className="field-input"
              value={form.nome}
              onChange={(e) => update("nome", e.target.value)}
              placeholder="O seu nome completo"
            />
          </Field>
          <Field label="Telefone *" error={errors.telefone} field="telefone">
            <input
              className="field-input"
              value={form.telefone}
              onChange={(e) => update("telefone", e.target.value)}
              placeholder="912 345 678"
              inputMode="tel"
            />
          </Field>
          <Field label="Email *" error={errors.email} field="email" className="sm:col-span-2">
            <input
              className="field-input"
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="o.seu@email.pt"
            />
          </Field>
        </div>
      </fieldset>

      {/* Detalhes do imóvel */}
      <fieldset className="border-b border-c21-line py-8">
        <legend className="mb-5 font-display text-xl font-bold text-c21-cream">
          {aVender ? "O imóvel que pretende vender" : "O imóvel que procura"}
        </legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Tipo de imóvel" field="tipoImovel">
            <select
              className="field-input"
              value={form.tipoImovel}
              onChange={(e) => update("tipoImovel", e.target.value as typeof form.tipoImovel)}
            >
              {TIPOS_IMOVEL.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </Field>

          <Field
            label={aVender ? "Localização do imóvel *" : "Localização pretendida *"}
            error={errors.localizacao}
            field="localizacao"
          >
            <input
              className="field-input"
              value={form.localizacao}
              onChange={(e) => update("localizacao", e.target.value)}
              placeholder="Bairro, cidade ou concelho"
            />
          </Field>
        </div>

        <div className="mt-5">
          <span className="field-label">Tipologia</span>
          <div className="flex flex-wrap gap-2">
            {TIPOLOGIAS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => update("tipologia", form.tipologia === t ? "" : t)}
                className={`rounded-sm border px-4 py-2 text-sm font-medium transition ${
                  form.tipologia === t
                    ? "border-c21-gold bg-c21-gold text-c21-ink"
                    : "border-c21-line text-c21-cream-dim hover:border-c21-gold/50"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-3">
          <Field
            label={aVender ? "Valor mínimo esperado (€)" : "Orçamento mínimo (€)"}
            field="orcamentoMin"
          >
            <input
              className="field-input"
              inputMode="numeric"
              value={form.orcamentoMin}
              onChange={(e) => update("orcamentoMin", e.target.value.replace(/\D/g, ""))}
              placeholder="Ex: 150000"
            />
          </Field>
          <Field
            label={aVender ? "Valor máximo esperado (€)" : "Orçamento máximo (€)"}
            field="orcamentoMax"
          >
            <input
              className="field-input"
              inputMode="numeric"
              value={form.orcamentoMax}
              onChange={(e) => update("orcamentoMax", e.target.value.replace(/\D/g, ""))}
              placeholder="Ex: 300000"
            />
          </Field>
          <Field label="Prazo" field="prazo">
            <select
              className="field-input"
              value={form.prazo}
              onChange={(e) => update("prazo", e.target.value as typeof form.prazo)}
            >
              <option value="">Selecione…</option>
              {PRAZOS.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </Field>
        </div>
      </fieldset>

      {/* O que valoriza — só para quem procura */}
      {!aVender && (
        <fieldset className="border-b border-c21-line py-8">
          <legend className="mb-1 font-display text-xl font-bold text-c21-cream">
            O que valoriza numa casa
          </legend>
          <p className="mb-5 text-sm text-c21-cream-dim">Selecione tudo o que for importante para si.</p>
          <div className="flex flex-wrap gap-2.5">
            {CARACTERISTICAS.map((c) => {
              const active = form.caracteristicas.includes(c);
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => toggleCaracteristica(c)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    active
                      ? "border-c21-gold bg-c21-gold text-c21-ink"
                      : "border-c21-line text-c21-cream-dim hover:border-c21-gold/50"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {/* Mensagem */}
      <fieldset className="py-8">
        <Field label="Mensagem (opcional)" field="mensagem">
          <textarea
            className="field-input min-h-28 resize-y"
            value={form.mensagem}
            onChange={(e) => update("mensagem", e.target.value)}
            placeholder={aVender ? "Conte-me mais sobre o imóvel que pretende vender…" : "Conte-me mais sobre a casa que procura…"}
          />
        </Field>
      </fieldset>

      {/* RGPD + submit */}
      <div className="space-y-5">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-c21-cream-dim" data-field="consentimento">
          <input
            type="checkbox"
            checked={form.consentimento}
            onChange={(e) => update("consentimento", e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-c21-gold"
          />
          <span>
            Autorizo a Bárbara Moraes a contactar-me e a tratar os meus dados, com total
            confidencialidade, para o efeito deste pedido. *
          </span>
        </label>
        {errors.consentimento && (
          <p className="text-sm font-medium text-red-400">{errors.consentimento}</p>
        )}

        {serverError && (
          <p className="rounded-sm border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-300">
            {serverError}
          </p>
        )}

        <button type="submit" disabled={status === "sending"} className="btn-gold w-full sm:w-auto">
          {status === "sending" ? "A enviar…" : "Enviar pedido"}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  field,
  className = "",
  children,
}: {
  label: string;
  error?: string;
  field: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className} data-field={field}>
      <span className="field-label">{label}</span>
      {children}
      {error && <p className="mt-1 text-sm font-medium text-red-400">{error}</p>}
    </div>
  );
}
