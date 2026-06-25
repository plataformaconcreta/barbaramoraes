import { z } from "zod";

/**
 * Schema partilhado entre o formulário (cliente) e a API route (servidor).
 * Define a estrutura de uma inscrição/lead.
 */

export const OBJETIVOS = ["comprar", "arrendar", "vender"] as const;

export const OBJETIVO_LABEL: Record<(typeof OBJETIVOS)[number], string> = {
  comprar: "Comprar",
  arrendar: "Arrendar",
  vender: "Vender",
};

export const TIPOS_IMOVEL = [
  "Apartamento",
  "Moradia",
  "Terreno",
  "Loja / Comércio",
  "Escritório",
  "Outro",
] as const;

export const TIPOLOGIAS = ["T0", "T1", "T2", "T3", "T4", "T5+"] as const;

export const PRAZOS = [
  "O quanto antes",
  "Nos próximos 3 meses",
  "Nos próximos 6 meses",
  "Apenas a explorar",
] as const;

/** Características que a pessoa pode valorizar numa casa */
export const CARACTERISTICAS = [
  "Varanda / Terraço",
  "Garagem / Estacionamento",
  "Elevador",
  "Jardim / Quintal",
  "Piscina",
  "Boa exposição solar",
  "Vista desafogada",
  "Cozinha equipada",
  "Arrecadação",
  "Ar condicionado",
  "Perto de transportes",
  "Perto de escolas",
  "Zona tranquila",
  "Pronto a habitar",
] as const;

export const leadSchema = z.object({
  // Dados pessoais
  nome: z.string().trim().min(2, "Indique o seu nome.").max(120),
  email: z.string().trim().email("Email inválido."),
  telefone: z
    .string()
    .trim()
    .min(6, "Indique um telefone válido.")
    .max(30),

  // O que procura
  objetivo: z.enum(OBJETIVOS),
  tipoImovel: z.enum(TIPOS_IMOVEL),
  tipologia: z.enum(TIPOLOGIAS).optional(),
  localizacao: z.string().trim().min(2, "Indique a zona pretendida.").max(160),
  orcamentoMin: z.coerce.number().int().nonnegative().optional(),
  orcamentoMax: z.coerce.number().int().nonnegative().optional(),
  prazo: z.enum(PRAZOS).optional(),

  // O que valoriza
  caracteristicas: z.array(z.enum(CARACTERISTICAS)).default([]),

  // Extra
  mensagem: z.string().trim().max(2000).optional().or(z.literal("")),

  // RGPD
  consentimento: z.literal(true, {
    errorMap: () => ({ message: "É necessário aceitar para submeter." }),
  }),

  // Honeypot anti-spam (deve vir vazio)
  website: z.string().max(0).optional().or(z.literal("")),
});

export type LeadInput = z.infer<typeof leadSchema>;
