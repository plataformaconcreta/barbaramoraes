import { HouseIcon, TagIcon, PersonIcon } from "./Icons";

const PILARES = [
  {
    Icon: HouseIcon,
    titulo: "Procuro por si",
    texto: "Ouço o que procura e parto à descoberta do imóvel ideal — seleciono e apresento-lhe apenas o que vale a pena ver.",
  },
  {
    Icon: TagIcon,
    titulo: "Vendo por si",
    texto: "Trato de todo o processo de venda com estratégia, avaliação rigorosa e marketing dedicado, para os melhores resultados.",
  },
  {
    Icon: PersonIcon,
    titulo: "Trato de tudo por si",
    texto: "Acompanho-o pessoalmente em cada etapa, do primeiro contacto à entrega das chaves. Você decide, eu trato de tudo.",
  },
];

export default function Pillars() {
  return (
    <section id="servicos" className="relative bg-c21-ink py-28">
      <div className="mx-auto max-w-content px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <p className="eyebrow">O que posso fazer por si</p>
          <h2 className="heading text-4xl md:text-5xl">Deixe que trate de tudo por si</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-c21-cream-dim">
            Como a sua assistente imobiliária dedicada, poupo-lhe tempo e tomo conta de
            cada detalhe — para que só tenha de dizer sim à casa certa.
          </p>
          <div className="mx-auto mt-6 hairline" />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {PILARES.map(({ Icon, titulo, texto }) => (
            <div
              key={titulo}
              className="group relative overflow-hidden rounded-sm border border-c21-line bg-c21-ink-card p-9 transition-all duration-300 hover:border-c21-gold/60 hover:shadow-xl hover:shadow-black/40"
            >
              <div className="absolute -right-16 -top-16 h-40 w-40 bg-radial-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-sm border border-c21-gold/40 text-c21-gold transition-colors group-hover:bg-c21-gold group-hover:text-c21-ink">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mt-7 font-display text-2xl font-bold text-c21-cream">{titulo}</h3>
                <p className="mt-3 leading-relaxed text-c21-cream-dim">{texto}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
