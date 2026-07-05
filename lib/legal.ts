import type { Localized } from "@/lib/i18n";

export type LegalSection = { heading: Localized; body: Localized };
export type LegalDoc = {
  title: Localized;
  updated: string;
  intro: Localized;
  sections: LegalSection[];
};

// Nota: contenido base, pensado para revisarse con asesoría legal antes de
// producción. Refleja el modelo acordado (vitrina + WhatsApp + reembolsos con
// verificación humana).

export const TERMS: LegalDoc = {
  title: { es: "Términos y Condiciones", en: "Terms & Conditions" },
  updated: "2026-07-04",
  intro: {
    es: "Al usar Raíces Vivas aceptas estos términos. Te pedimos leerlos con atención.",
    en: "By using Raíces Vivas you accept these terms. Please read them carefully.",
  },
  sections: [
    {
      heading: { es: "1. Qué es Raíces Vivas", en: "1. What Raíces Vivas is" },
      body: {
        es: "Raíces Vivas es una plataforma que muestra el trabajo de artesanas y artesanos del Perú y conecta al público directamente con ellos. No es una tienda con carrito de compra: el contacto y la coordinación de cada pieza se realizan por WhatsApp. Los precios mostrados son referenciales.",
        en: "Raíces Vivas is a platform that showcases the work of Peruvian artisans and connects the public directly with them. It is not a shopping-cart store: contact and coordination for each piece happen over WhatsApp. Displayed prices are for reference.",
      },
    },
    {
      heading: { es: "2. Compras y coordinación", en: "2. Purchases and coordination" },
      body: {
        es: "Las compras se coordinan directamente entre la persona interesada y el artesano a través de WhatsApp. Raíces Vivas facilita ese contacto y acompaña el proceso para asegurar una experiencia justa y transparente.",
        en: "Purchases are coordinated directly between the interested person and the artisan via WhatsApp. Raíces Vivas facilitates that contact and supports the process to ensure a fair, transparent experience.",
      },
    },
    {
      heading: {
        es: "3. Responsabilidad y reembolsos",
        en: "3. Responsibility and refunds",
      },
      body: {
        es: "En las compras gestionadas a través de la plataforma, si ocurren problemas administrativos durante la entrega del producto —por ejemplo, que la pieza no llegue o llegue en malas condiciones por una falla logística o administrativa— la empresa se hace responsable de la devolución del dinero y de resolver los demás inconvenientes. Todo reembolso está sujeto a la verificación de la veracidad de la solicitud por parte de una persona, a través del canal de reclamos. Los detalles se describen en la Política de devoluciones.",
        en: "For purchases handled through the platform, if administrative problems occur during delivery —for example, the piece does not arrive or arrives damaged due to a logistics or administrative failure— the company takes responsibility for refunding the money and resolving any other inconvenience. Every refund is subject to human verification of the request’s validity, through the claims channel. Details are described in the Refund Policy.",
      },
    },
    {
      heading: { es: "4. Reseñas y contenido", en: "4. Reviews and content" },
      body: {
        es: "Las reseñas y calificaciones pasan por moderación antes de publicarse. Podemos no publicar o retirar contenido ofensivo, falso o que no corresponda a una experiencia real con la pieza.",
        en: "Reviews and ratings are moderated before publishing. We may withhold or remove offensive, false content, or content that does not reflect a genuine experience with the piece.",
      },
    },
    {
      heading: { es: "5. Propiedad intelectual", en: "5. Intellectual property" },
      body: {
        es: "Los diseños, técnicas e imágenes de cada pieza pertenecen a sus autoras y autores. No está permitido reproducirlos sin autorización.",
        en: "The designs, techniques and images of each piece belong to their creators. They may not be reproduced without permission.",
      },
    },
    {
      heading: { es: "6. Datos personales", en: "6. Personal data" },
      body: {
        es: "Usamos tus datos (contacto y solicitudes) únicamente para gestionar tus consultas, reseñas y reclamos. No los compartimos más allá de lo necesario para atenderte.",
        en: "We use your data (contact details and requests) only to handle your enquiries, reviews and claims. We do not share it beyond what is needed to assist you.",
      },
    },
  ],
};

export const REFUND: LegalDoc = {
  title: { es: "Política de devoluciones", en: "Refund Policy" },
  updated: "2026-07-04",
  intro: {
    es: "Queremos que compres con confianza. Así funcionan las devoluciones y reembolsos.",
    en: "We want you to buy with confidence. Here is how returns and refunds work.",
  },
  sections: [
    {
      heading: { es: "1. Cuándo aplica", en: "1. When it applies" },
      body: {
        es: "Aplica ante problemas administrativos en la entrega gestionada por la plataforma: que la pieza no llegue, llegue incompleta, equivocada o dañada por una falla logística o administrativa.",
        en: "It applies to administrative problems in delivery handled by the platform: the piece not arriving, arriving incomplete, wrong, or damaged due to a logistics or administrative failure.",
      },
    },
    {
      heading: { es: "2. Cómo solicitarlo", en: "2. How to request it" },
      body: {
        es: "Completa el formulario de reclamo indicando tus datos, la pieza o el artesano y una descripción de lo ocurrido. Si tienes fotos o comprobantes, puedes enviarlos a nuestro correo. Cada solicitud queda registrada con un número de seguimiento interno.",
        en: "Fill out the claim form with your details, the piece or artisan, and a description of what happened. If you have photos or receipts, you can send them to our email. Every request is logged with an internal tracking record.",
      },
    },
    {
      heading: { es: "3. Verificación", en: "3. Verification" },
      body: {
        es: "Cada solicitud es revisada por una persona de nuestro equipo, que confirma la veracidad del caso antes de aprobar un reembolso. Podemos contactarte para pedir más información.",
        en: "Every request is reviewed by a member of our team, who confirms the validity of the case before approving a refund. We may contact you for more information.",
      },
    },
    {
      heading: { es: "4. Plazos", en: "4. Timeframe" },
      body: {
        es: "Respondemos a tu solicitud en un plazo de hasta 7 días hábiles. Si se aprueba el reembolso, se realiza por el mismo medio de pago o el que acordemos contigo.",
        en: "We respond to your request within up to 7 business days. If the refund is approved, it is issued through the same payment method or one we agree with you.",
      },
    },
  ],
};
