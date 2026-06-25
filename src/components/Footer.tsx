export default function Footer() {
  const ano = 2026;
  return (
    <footer className="border-t border-c21-line bg-c21-ink-soft">
      {/* Lema */}
      <div className="border-b border-c21-line py-10">
        <p className="mx-auto max-w-content px-6 text-center text-sm font-semibold uppercase tracking-[0.3em] text-c21-cream-dim">
          Discrição <span className="text-c21-gold">·</span> Confiança{" "}
          <span className="text-c21-gold">·</span> Resultados
          <span className="mt-2 block font-normal normal-case tracking-normal text-c21-cream-dim/70">
            O seu objetivo é a minha prioridade.
          </span>
        </p>
      </div>

      <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-8 px-6 py-12 md:flex-row">
        <div className="flex flex-col leading-none">
          <span className="font-display text-xl text-c21-cream">Bárbara Moraes</span>
          <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-c21-gold">
            Century 21 · Grupo Aliados V
          </span>
        </div>

        <p className="text-center text-sm text-c21-cream-dim md:text-right">
          © {ano} Bárbara Moraes · Consultora Imobiliária.
          <br className="hidden md:block" />
          <span className="text-c21-cream-dim/60">
            Os dados recolhidos são usados apenas para o seu acompanhamento e contacto.
          </span>
        </p>
      </div>
    </footer>
  );
}
