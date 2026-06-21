import Link from "next/link";
import { Logo } from "./Logo";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#proceso", label: "Proceso" },
  { href: "#portfolio", label: "Portfolio" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between border-b-2 border-ink bg-paper px-6 py-4 sm:px-10">
      <Link href="#top" className="cursor-pointer">
        <Logo className="text-xl sm:text-2xl" />
      </Link>
      <nav className="hidden items-center gap-8 font-mono text-sm uppercase tracking-wide md:flex">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="cursor-pointer transition-colors duration-200 hover:text-acid"
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <Link
        href="#contacto"
        className="cursor-pointer border-2 border-ink bg-ink px-4 py-2 font-mono text-sm font-bold uppercase tracking-wide text-paper transition-colors duration-200 hover:bg-acid hover:text-ink sm:px-6"
      >
        Pide presupuesto
      </Link>
    </header>
  );
}
