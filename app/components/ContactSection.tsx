import { contact } from "../data";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  return (
    <section id="contacto" className="px-6 py-20 sm:px-10">
      <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tight sm:text-5xl">
            Hablemos de
            <br />
            tu proyecto
          </h2>
          <p className="mt-6 max-w-md text-lg leading-7 text-muted">
            Cuéntanos qué necesitas y te respondemos en menos de 24h con una
            propuesta concreta, sin compromiso.
          </p>
          <div className="mt-10 grid gap-3 font-mono text-sm">
            <a href={`mailto:${contact.email}`} className="cursor-pointer underline-offset-4 hover:underline">
              {contact.email}
            </a>
            <a href={`tel:${contact.phoneHref}`} className="cursor-pointer underline-offset-4 hover:underline">
              {contact.phone}
            </a>
            <span className="text-muted">{contact.location}</span>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
