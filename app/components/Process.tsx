import { process } from "../data";

export function Process() {
  return (
    <section id="proceso" className="border-b-2 border-ink bg-ink px-6 py-20 text-paper sm:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-4xl font-black uppercase tracking-tight sm:text-5xl">
          Cómo trabajamos
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((item) => (
            <div key={item.step}>
              <p className="font-mono text-3xl font-bold text-acid">{item.step}</p>
              <h3 className="mt-3 text-xl font-bold uppercase tracking-tight">
                {item.title}
              </h3>
              <p className="mt-2 leading-7 text-zinc-300">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
