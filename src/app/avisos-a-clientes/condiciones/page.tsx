import type { Metadata } from "next";
import { LegalPage, type Section } from "../legal-page";

export const metadata: Metadata = {
  title: "Condiciones de Avisos a clientes",
  description: "Condiciones de uso de la aplicación Avisos a clientes.",
  alternates: { canonical: "/avisos-a-clientes/condiciones" },
};

const sections: Section[] = [
  {
    title: "El servicio",
    body: [
      "Es una herramienta de apoyo, gratuita y de uso privado, que se ofrece tal como está y sin garantías.",
    ],
  },
  {
    title: "Responsabilidades de quien la usa",
    body: [
      "Verificar importes, vencimientos y destinatarios antes de enviar, y cotejar las fechas con las fuentes oficiales.",
      "Contar con el consentimiento de los destinatarios y cumplir las condiciones de Google y de WhatsApp.",
      "Tener en cuenta que «Enviado» no garantiza que el destinatario haya recibido el mensaje.",
    ],
  },
  {
    title: "Limitación de responsabilidad",
    body: [
      "El desarrollador no responde por daños derivados del uso, en la medida permitida por la ley.",
    ],
  },
];

export default function AppTermsPage() {
  return <LegalPage title="Condiciones del servicio" sections={sections} />;
}
