"use client";

import { useState, type FormEvent } from "react";
import { contact } from "../data";

type Status = "idle" | "sent";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setError("Rellena nombre, email y mensaje para continuar.");
      return;
    }

    setError("");
    const subject = encodeURIComponent(`Nuevo lead web — ${name}`);
    const body = encodeURIComponent(
      `Nombre: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="border-2 border-ink bg-acid p-8">
        <p className="font-mono text-sm uppercase tracking-wide">¡Gracias!</p>
        <p className="mt-2 text-xl font-bold">
          Se ha abierto tu cliente de correo con el mensaje listo para enviar.
          Si no se abrió, escríbenos directamente a {contact.email}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6">
      <div className="grid gap-2">
        <label htmlFor="name" className="font-mono text-sm uppercase tracking-wide">
          Nombre *
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          className="border-2 border-ink bg-paper px-4 py-3 text-base outline-none focus:bg-acid/20"
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="email" className="font-mono text-sm uppercase tracking-wide">
          Email *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="border-2 border-ink bg-paper px-4 py-3 text-base outline-none focus:bg-acid/20"
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="message" className="font-mono text-sm uppercase tracking-wide">
          ¿Qué necesitas? *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className="border-2 border-ink bg-paper px-4 py-3 text-base outline-none focus:bg-acid/20"
        />
      </div>
      {error && (
        <p role="alert" className="font-mono text-sm text-red-600">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="cursor-pointer border-2 border-ink bg-ink px-8 py-4 font-mono text-sm font-bold uppercase tracking-wide text-paper transition-colors duration-200 hover:bg-acid hover:text-ink"
      >
        Enviar mensaje
      </button>
    </form>
  );
}
