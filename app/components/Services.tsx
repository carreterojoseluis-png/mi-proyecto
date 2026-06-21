import { services } from "../data";

export function Services() {
  return (
    <section id="servicios" className="border-b-2 border-ink px-6 py-20 sm:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-4xl font-black uppercase tracking-tight sm:text-5xl">
          Qué hacemos
        </h2>
        <div className="mt-12 grid gap-0 sm:grid-cols-3">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`border-ink p-8 ${
                i > 0 ? "border-t-2 sm:border-l-2 sm:border-t-0" : ""
              }`}
            >
              <p className="font-mono text-sm text-muted">0{i + 1}</p>
              <h3 className="mt-4 text-2xl font-bold uppercase tracking-tight">
                {service.title}
              </h3>
              <p className="mt-3 leading-7 text-muted">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
