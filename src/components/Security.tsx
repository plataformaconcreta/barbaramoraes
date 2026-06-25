import { ShieldIcon, LockIcon, PersonIcon } from "./Icons";

const GARANTIAS = [
  {
    Icon: LockIcon,
    titulo: "Informação protegida",
    texto: "Os seus dados são tratados com total confidencialidade e usados apenas para o seu acompanhamento.",
  },
  {
    Icon: ShieldIcon,
    titulo: "Discrição absoluta",
    texto: "Um espaço reservado, sem exposição pública. O que partilha comigo fica entre nós.",
  },
  {
    Icon: PersonIcon,
    titulo: "Relação de confiança",
    texto: "Acompanhamento pessoal e direto, com a transparência que merece em cada decisão.",
  },
];

export default function Security() {
  return (
    <section id="seguranca" className="relative overflow-hidden border-y border-c21-line bg-c21-ink-soft py-28">
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 bg-radial-gold blur-2xl" aria-hidden />
      <div className="relative mx-auto max-w-content px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-c21-gold/40 text-c21-gold">
            <LockIcon className="h-8 w-8" />
          </div>
          <p className="eyebrow">Privacidade em primeiro lugar</p>
          <h2 className="heading text-4xl md:text-5xl text-balance">
            Aqui, a sua informação está segura
          </h2>
          <p className="mt-5 text-lg text-c21-cream-dim">
            Discrição, confiança e resultados. O seu objetivo é a minha prioridade.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {GARANTIAS.map(({ Icon, titulo, texto }) => (
            <div key={titulo} className="text-center md:text-left">
              <Icon className="mx-auto h-8 w-8 text-c21-gold md:mx-0" />
              <h3 className="mt-4 text-lg font-semibold text-c21-cream">{titulo}</h3>
              <p className="mt-2 leading-relaxed text-c21-cream-dim">{texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
