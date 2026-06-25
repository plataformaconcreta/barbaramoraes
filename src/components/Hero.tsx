import Image from "next/image";
import { LockIcon } from "./Icons";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-c21-ink">
      {/* Imagem de fundo — moradia de luxo ao anoitecer */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=80')",
        }}
        aria-hidden
      />
      {/* Overlays de profundidade */}
      <div className="absolute inset-0 bg-gradient-to-r from-c21-ink via-c21-ink/92 to-c21-ink/55" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-c21-ink via-transparent to-c21-ink/40" aria-hidden />
      {/* Brilho dourado atrás da figura */}
      <div className="absolute -right-20 top-1/4 h-[42rem] w-[42rem] bg-radial-gold blur-2xl" aria-hidden />

      {/* Bárbara — figura de corpo inteiro, ancorada em baixo (desktop) */}
      <div className="pointer-events-none absolute bottom-0 right-0 z-10 hidden h-[94%] w-[44%] max-w-2xl lg:right-6 lg:block xl:right-16">
        {/* sombra/apoio dourado subtil sob os pés */}
        <div className="absolute bottom-6 left-1/2 h-24 w-3/4 -translate-x-1/2 rounded-[100%] bg-radial-gold blur-xl" aria-hidden />
        <Image
          src="/barbara.png"
          alt="Bárbara Moraes, consultora imobiliária Century 21"
          fill
          priority
          sizes="(min-width: 1024px) 44vw, 0px"
          className="object-contain object-bottom drop-shadow-2xl"
        />
      </div>

      <div className="relative z-20 mx-auto w-full max-w-content px-6 py-32">
        <div className="max-w-2xl">
          <h1 className="heading animate-fade-up text-6xl leading-[0.95] sm:text-7xl lg:text-8xl">
            Bárbara
            <span className="block text-c21-gold">Moraes</span>
          </h1>

          <div className="mt-6 flex items-center gap-4">
            <span className="hairline" />
            <span className="text-sm font-semibold uppercase tracking-[0.28em] text-c21-cream/90">
              Encontro a sua casa por si
            </span>
          </div>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-c21-cream/85 md:text-xl">
            A sua assistente imobiliária dedicada. Diga-me o que procura e eu trato de tudo
            por si — com um{" "}
            <span className="text-c21-gold-light">acompanhamento personalizado</span> e
            soluções à sua medida.
          </p>

          <div className="mt-6 inline-flex items-center gap-3 rounded-sm border border-c21-gold/30 bg-c21-ink-soft/60 px-4 py-2.5 backdrop-blur-sm">
            <LockIcon className="h-5 w-5 text-c21-gold" />
            <span className="text-sm font-medium uppercase tracking-wider text-c21-cream/90">
              Aqui, a sua informação está segura
            </span>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#inscricao" className="btn-gold">
              Entrar no espaço privado
            </a>
            <a href="#servicos" className="btn-ghost">
              Como posso ajudar
            </a>
          </div>

          {/* Lema */}
          <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-[0.25em] text-c21-cream-dim">
            <span>Discrição</span>
            <span className="text-c21-gold">·</span>
            <span>Confiança</span>
            <span className="text-c21-gold">·</span>
            <span>Resultados</span>
          </div>
        </div>
      </div>
    </section>
  );
}
