import Link from "next/link";

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <nav className="mx-auto flex max-w-content items-center justify-between px-6 py-7">
        <Link href="/" className="flex items-center leading-none">
          <span className="text-[11px] font-semibold uppercase tracking-[0.32em] text-c21-gold sm:text-xs">
            Century 21 · Grupo Aliados V
          </span>
        </Link>

        <div className="hidden items-center gap-9 lg:flex">
          <a href="#servicos" className="text-sm font-medium text-c21-cream/80 transition hover:text-c21-gold">
            Serviços
          </a>
          <a href="#seguranca" className="text-sm font-medium text-c21-cream/80 transition hover:text-c21-gold">
            Privacidade
          </a>
          <a href="#sobre" className="text-sm font-medium text-c21-cream/80 transition hover:text-c21-gold">
            Sobre
          </a>
          <a href="#inscricao" className="btn-gold !px-6 !py-3 text-xs">
            Espaço privado
          </a>
        </div>

        <a href="#inscricao" className="btn-gold !px-5 !py-2.5 text-xs lg:hidden">
          Entrar
        </a>
      </nav>
    </header>
  );
}
