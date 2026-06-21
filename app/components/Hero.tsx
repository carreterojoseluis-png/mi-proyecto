import Link from "next/link";

export function Hero() {
  return (
    <section id="top" className="border-b-2 border-ink px-6 py-20 sm:px-10 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <p className="mb-6 font-mono text-sm uppercase tracking-widest text-muted">
          Diseño · Desarrollo · Branding — Valencia
        </p>
        <h1 className="text-[clamp(2.5rem,9vw,6.5rem)] font-black uppercase leading-[0.95] tracking-tight">
          Webs que <span className="bg-acid px-2">venden</span>,
          <br />
          no solo lucen bien.
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
          Diseñamos y construimos sitios web pensados para convertir visitas en
          clientes. Sin plantillas genéricas, sin relleno: resultados.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="#contacto"
            className="cursor-pointer border-2 border-ink bg-ink px-8 py-4 font-mono text-sm font-bold uppercase tracking-wide text-paper transition-colors duration-200 hover:bg-acid hover:text-ink"
          >
            Pide tu propuesta gratis
          </Link>
          <Link
            href="#portfolio"
            className="cursor-pointer border-2 border-ink px-8 py-4 font-mono text-sm font-bold uppercase tracking-wide text-ink transition-colors duration-200 hover:bg-ink hover:text-paper"
          >
            Ver portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
