import type { Metadata } from "next";
import { LegalPage, type Section } from "../legal-page";

export const metadata: Metadata = {
  title: "Privacidad de Avisos a clientes",
  description:
    "Qué datos usa la aplicación Avisos a clientes, dónde se guardan y con quién se comparten.",
  alternates: { canonical: "/avisos-a-clientes/privacidad" },
};

const sections: Section[] = [
  {
    title: "Qué datos usa",
    body: [
      "Los del archivo Excel que carga la usuaria: nombre, CUIT, email, teléfono e importes de sus clientes.",
    ],
  },
  {
    title: "Acceso a la cuenta de Google",
    body: [
      "La aplicación pide el permiso gmail.send, para enviar los correos que la usuaria confirma, y la dirección de la cuenta (permisos openid y userinfo.email), solo para mostrar en pantalla desde qué cuenta se envía. No puede leer, buscar, modificar ni borrar correos, ni acceder a sus contactos ni a sus archivos.",
    ],
  },
  {
    title: "Lectura del Excel en Google Drive",
    body: [
      "De forma opcional, la aplicación lee el archivo Excel mediante una cuenta de servicio de Google con permiso de solo lectura. Solo accede a los archivos que la usuaria comparte con esa cuenta y no puede modificarlos. Puede dejar de compartirlos en cualquier momento.",
    ],
  },
  {
    title: "Dónde se guardan",
    body: [
      "El historial de envíos, sus copias de seguridad y la autorización de Google se guardan en la computadora de la usuaria. La aplicación no tiene servidores propios y su desarrollador no recibe esos datos.",
    ],
  },
  {
    title: "Con quién se comparten",
    body: [
      "Los datos de cada aviso se entregan a Google (Gmail) para enviar el correo, y a WhatsApp cuando la usuaria abre un chat con el mensaje preparado. No se venden, no se usan para publicidad ni para entrenar modelos, y no se ceden con otros fines.",
    ],
  },
  {
    title: "Conservación y borrado",
    body: [
      "Los datos se conservan hasta que la usuaria borre la carpeta de datos de la aplicación. El botón «Desconectar» borra la autorización guardada en la computadora, y el acceso se puede revocar en myaccount.google.com/permissions.",
      "Los clientes del estudio pueden pedir acceder, corregir o suprimir sus datos escribiendo al contacto.",
    ],
  },
];

export default function AppPrivacyPage() {
  return (
    <LegalPage title="Política de privacidad" sections={sections}>
      <p className="text-sm leading-7 text-ash md:text-base md:leading-8">
        El uso de la información recibida de las API de Google cumple la{" "}
        <a
          className="underline"
          href="https://developers.google.com/terms/api-services-user-data-policy"
        >
          Política de datos de usuario de los servicios de API de Google
        </a>
        , incluidos los requisitos de uso limitado.
      </p>
    </LegalPage>
  );
}
