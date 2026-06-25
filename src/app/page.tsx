import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Pillars from "@/components/Pillars";
import Security from "@/components/Security";
import About from "@/components/About";
import LeadForm from "@/components/LeadForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Pillars />
      <Security />
      <About />

      {/* Secção de inscrição */}
      <section id="inscricao" className="relative overflow-hidden bg-c21-ink-soft py-28">
        <div className="absolute right-0 top-0 h-96 w-96 bg-radial-gold blur-2xl" aria-hidden />
        <div className="relative mx-auto max-w-content px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="eyebrow">Espaço privado</p>
            <h2 className="heading text-4xl md:text-5xl text-balance">
              Comece o seu acompanhamento personalizado
            </h2>
            <p className="mt-5 text-lg text-c21-cream-dim">
              Partilhe comigo o que procura — ou o que pretende vender. Com toda a
              discrição, entro em contacto consigo para avançarmos juntos.
            </p>
          </div>
          <div className="mx-auto max-w-3xl">
            <LeadForm />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
