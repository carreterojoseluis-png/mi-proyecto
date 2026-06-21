import { contact } from "../data";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t-2 border-ink px-6 py-10 sm:px-10">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <Logo className="text-lg" />
        <p className="font-mono text-sm text-muted">
          © {new Date().getFullYear()} Pecas Verdes · {contact.location}
        </p>
      </div>
    </footer>
  );
}
