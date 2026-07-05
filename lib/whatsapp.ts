import type { Artisan, Product } from "@/lib/catalog";
import { tr, type Lang } from "@/lib/i18n";

const DEFAULT_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "51963936718"
).replace(/[^0-9]/g, "");

// Número del artesano si lo registró; si no, el de la plataforma.
// Normaliza a solo dígitos y antepone 51 a móviles peruanos de 9 dígitos.
function resolveNumber(whatsapp?: string | null): string {
  let digits = ((whatsapp && whatsapp.trim()) || DEFAULT_NUMBER).replace(
    /[^0-9]/g,
    "",
  );
  if (!digits) digits = DEFAULT_NUMBER;
  if (digits.length === 9 && digits.startsWith("9")) digits = `51${digits}`;
  return digits;
}

function link(number: string, message: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function waProduct(product: Product, artisan: Artisan, lang: Lang): string {
  const name = tr(product.name, lang);
  const msg =
    lang === "es"
      ? `Hola ${artisan.name}, vi tu pieza «${name}» en Raíces Vivas y me gustaría recibir más información. ¡Gracias!`
      : `Hi ${artisan.name}, I saw your piece "${name}" on Raíces Vivas and would love more information. Thank you!`;
  return link(resolveNumber(artisan.whatsapp), msg);
}

export function waArtisan(artisan: Artisan, lang: Lang): string {
  const role = tr(artisan.role, lang).toLowerCase();
  const msg =
    lang === "es"
      ? `Hola ${artisan.name}, vi tu trabajo como ${role} de ${artisan.region} en Raíces Vivas y me gustaría conocer más. ¡Gracias!`
      : `Hi ${artisan.name}, I saw your work as a ${role} from ${artisan.region} on Raíces Vivas and would love to know more. Thank you!`;
  return link(resolveNumber(artisan.whatsapp), msg);
}
