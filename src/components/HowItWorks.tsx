const PASSOS = [
  {
    n: "01",
    titulo: "Diga-nos o que procura",
    texto:
      "Preencha o formulário com o tipo de casa que deseja, a zona e o que mais valoriza.",
  },
  {
    n: "02",
    titulo: "Eu analiso o seu perfil",
    texto:
      "Estudo o seu pedido e seleciono imóveis e oportunidades que encaixam no que pretende.",
  },
  {
    n: "03",
    titulo: "Entro em contacto consigo",
    texto:
      "Falo consigo por telefone, email ou WhatsApp para avançarmos juntos para a sua nova casa.",
  },
];

export default function HowItWorks() {
  return (
    <section id="como-funciona" className="bg-white py-24">
      <div className="mx-auto max-w-content px-6">
        <div className="mb-14 max-w-2xl">
          <p className="section-eyebrow">Como funciona</p>
          <h2 className="font-display text-4xl font-bold text-c21-black md:text-5xl">
            Três passos simples
          </h2>
          <p className="mt-4 text-lg text-stone-600">
            Sem complicações. Trata de tudo a partir de casa e deixe o resto comigo.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {PASSOS.map((p) => (
            <div
              key={p.n}
              className="group relative rounded-sm border border-c21-beige-dark bg-c21-beige/40 p-8 transition hover:border-c21-gold hover:shadow-lg"
            >
              <span className="font-display text-5xl font-bold text-c21-gold">{p.n}</span>
              <h3 className="mt-4 text-xl font-semibold text-c21-black">{p.titulo}</h3>
              <p className="mt-3 text-stone-600">{p.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
