import Link from "next/link";
import { portfolio } from "../data";

export function Portfolio() {
  return (
    <section id="portfolio" className="border-b-2 border-ink px-6 py-20 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-4xl font-black uppercase tracking-tight sm:text-5xl">
          Proyectos
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-7 text-muted">
          Algunos de los negocios que ya confían en nosotros.
        </p>
        <div className="mt-12 grid border-t-2 border-ink sm:grid-cols-2">
          {portfolio.map((project, i) => (
            <Link
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-baseline justify-between gap-4 border-b-2 border-ink p-6 cursor-pointer transition-colors duration-200 hover:bg-acid ${
                i % 2 === 0 ? "sm:border-r-2" : ""
              }`}
            >
              <span>
                <span className="block text-lg font-bold uppercase tracking-tight">
                  {project.name}
                </span>
                <span className="block font-mono text-sm text-muted">
                  {project.sector}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="font-mono text-xl transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
