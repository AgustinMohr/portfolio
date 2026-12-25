import Link from "next/link";
import { profile } from "@/lib/data";

export type Section = { title: string; body: string[] };

const links = [
  { href: "/avisos-a-clientes", label: "Sobre la aplicación" },
  { href: "/avisos-a-clientes/privacidad", label: "Política de privacidad" },
  { href: "/avisos-a-clientes/condiciones", label: "Condiciones del servicio" },
];

export function LegalPage({
  title,
  sections,
  children,
}: Readonly<{
  title: string;
  sections: Section[];
  children?: React.ReactNode;
}>) {
  return (
    <main
      id="contenido"
      className="relative z-10 min-h-dvh border-t border-line"
    >
      <div className="shell max-w-3xl py-24 md:py-32">
        <p className="label text-acid">Avisos a clientes</p>
        <h1 className="section-title mt-6 text-bone">{title}</h1>
        <p className="mt-6 text-sm leading-relaxed text-ash">
          Última actualización: diciembre de 2026. Contacto: {profile.email}
        </p>

        <div className="mt-12 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl tracking-tight text-bone">
                {section.title}
              </h2>
              {section.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-3 text-sm leading-7 text-ash md:text-base md:leading-8"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
          {children}
        </div>

        <nav
          aria-label="Avisos a clientes"
          className="mt-14 flex flex-wrap gap-6 text-sm"
        >
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="underline text-ash">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
