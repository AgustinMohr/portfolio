import type { Metadata } from "next";
import { LegalPage, type Section } from "./legal-page";

export const metadata: Metadata = {
  title: "Avisos a clientes",
  description:
    "Aplicación de uso privado para avisar importes y vencimientos a los clientes de un estudio contable.",
  alternates: { canonical: "/avisos-a-clientes" },
};

const sections: Section[] = [
  {
    title: "Qué es",
    body: [
      "Una aplicación de escritorio de uso privado para un estudio contable. Prepara los avisos de importes y vencimientos de cada cliente.",
      "Los envía por email desde la cuenta de Gmail que la usuaria autoriza, después de que ella los revisa y confirma. Por WhatsApp prepara el mensaje y la usuaria lo envía a mano.",
    ],
  },
  {
    title: "Para qué pide acceso a Google",
    body: [
      "Para enviar esos correos (permiso gmail.send) y mostrar desde qué dirección se envían. No puede leer, modificar ni borrar correos.",
    ],
  },
];

export default function AppPage() {
  return <LegalPage title="Avisos a clientes" sections={sections} />;
}
