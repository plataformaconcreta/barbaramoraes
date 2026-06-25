import Image from "next/image";
import { CheckIcon } from "./Icons";

const DESTAQUES = [
  "Procuro e seleciono os imóveis por si — só vê o que realmente interessa",
  "Trato de todo o processo de venda, da avaliação à escritura",
  "Acompanhamento pessoal e dedicado, do primeiro contacto às chaves",
  "Total discrição e confidencialidade em cada processo",
];

export default function About() {
  return (
    <section id="sobre" className="relative bg-c21-ink py-28">
      <div className="mx-auto grid max-w-content items-center gap-14 px-6 lg:grid-cols-2">
        {/* Retrato */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-3 rounded-sm border border-c21-gold/30" aria-hidden />
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm bg-gradient-to-b from-c21-ink-card to-c21-ink shadow-2xl shadow-black/50">
            {/* brilho dourado atrás da figura */}
            <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 bg-radial-gold blur-2xl" aria-hidden />
            <Image
              src="/barbara.png"
              alt="Bárbara Moraes, Consultora Imobiliária Century 21"
              fill
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="object-contain object-bottom"
            />
            {/* Placa de identificação */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-c21-ink via-c21-ink/80 to-transparent p-6">
              <p className="font-display text-2xl font-bold text-c21-cream">Bárbara Moraes</p>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-c21-gold">
                Consultora Imobiliária
              </p>
            </div>
          </div>
        </div>

        {/* Texto */}
        <div>
          <p className="eyebrow">A sua consultora</p>
          <h2 className="heading text-4xl md:text-5xl">Bárbara Moraes</h2>
          <p className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-c21-gold">
            Century 21 · Grupo Aliados V
          </p>

          <p className="mt-7 text-lg leading-relaxed text-c21-cream/85">
            Funciono como a sua assistente imobiliária pessoal: ouço o que procura e trato de
            tudo por si — desde encontrar e selecionar os imóveis certos até negociar nas
            melhores condições. Quer compre ou venda, poupo-lhe tempo e preocupações, com
            estratégia, discrição e total atenção ao detalhe.
          </p>

          <ul className="mt-8 space-y-4">
            {DESTAQUES.map((d) => (
              <li key={d} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-c21-gold/15 text-c21-gold">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span className="text-c21-cream-dim">{d}</span>
              </li>
            ))}
          </ul>

          <a href="#inscricao" className="btn-gold mt-10">
            Falar com a Bárbara
          </a>
        </div>
      </div>
    </section>
  );
}
